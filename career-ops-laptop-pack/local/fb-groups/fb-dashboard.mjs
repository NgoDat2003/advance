#!/usr/bin/env node
// @ts-check
/**
 * fb-dashboard.mjs — Interactive HTML dashboard generator and live localhost HTTP API server
 * for managing Facebook Group & Search JDs tracked by `fb-tracker.mjs`.
 *
 * Outputs self-contained HTML to:
 *   - `data/fb-jd-dashboard.html`
 *   - `reports/fb-jd-dashboard.html`
 */

import { spawn } from 'child_process';
import { createServer } from 'http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { getCareerOpsRoot } from '../../path-resolver.mjs';
import { extractContactsAndLinks } from './fb-jd-filter.mjs';

/**
 * Safely serialize JSON for inline HTML `<script>` tags (prevents script breakout & line-separator syntax errors).
 * @param {unknown} value
 * @returns {string}
 */
function safeJsonForScript(value) {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/**
 * Fallback reader when `renderFbDashboardHtml(dataRoot)` is invoked directly without preloaded data.
 * @param {string} dataRoot
 */
function readTsvFallback(dataRoot) {
  const jobsPath = join(dataRoot, 'data', 'fb-jobs.tsv');
  const blockedPath = join(dataRoot, 'data', 'fb-blocked-contacts.tsv');

  const jobs = [];
  if (existsSync(jobsPath)) {
    const lines = readFileSync(jobsPath, 'utf-8').split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length > 0) {
      const headers = lines[0].split('\t');
      const hasHeader = headers[0] === 'id' && headers.includes('status');
      for (let i = hasHeader ? 1 : 0; i < lines.length; i++) {
        const parts = lines[i].split('\t');
        /** @type {Record<string, string>} */
        const row = {};
        const cols = hasHeader
          ? headers
          : [
              'id', 'status', 'score', 'date', 'company', 'role', 'yoe_hint',
              'location_salary', 'contacts', 'permalink', 'jd_file', 'post_key',
              'summary', 'note', 'updated_at', 'scan_batch',
            ];
        cols.forEach((col, idx) => {
          row[col] = (parts[idx] ?? '').trim();
        });
        if (row.id) jobs.push(row);
      }
    }
  }

  const blockedContacts = [];
  if (existsSync(blockedPath)) {
    const lines = readFileSync(blockedPath, 'utf-8').split(/\r?\n/).filter((l) => l.trim().length > 0);
    const startIdx = lines[0]?.startsWith('pattern\t') ? 1 : 0;
    for (let i = startIdx; i < lines.length; i++) {
      const [pattern = '', reason = '', date = ''] = lines[i].split('\t');
      if (pattern.trim()) {
        blockedContacts.push({ pattern: pattern.trim(), reason: reason.trim(), date: date.trim() });
      }
    }
  }

  return { jobs, blockedContacts };
}

/**
 * Count non-empty data lines in a TSV file (excluding header).
 * @param {string} filePath
 * @returns {number}
 */
function countTsvDataRows(filePath) {
  if (!existsSync(filePath)) return 0;
  const lines = readFileSync(filePath, 'utf-8')
    .split(/\r?\n/)
    .filter((l) => l.trim().length > 0 && !l.startsWith('#'));
  return Math.max(0, lines.length - 1);
}

/**
 * Count enabled groups configured in `local/fb-groups/groups.yml`.
 * @param {string} dataRoot
 * @returns {number}
 */
function countConfiguredGroups(dataRoot) {
  const ymlPath = join(dataRoot, 'local', 'fb-groups', 'groups.yml');
  if (!existsSync(ymlPath)) return 49;
  const text = readFileSync(ymlPath, 'utf-8');
  const matches = text.match(/^\s*-\s*name:/gm);
  return matches ? matches.length : 49;
}

/**
 * Convert an ISO timestamp or `"YYYY-MM-DD HH:mm"` string into local scan batch ID `"YYYY-MM-DD HH:mm"`.
 * @param {string} [isoOrBatch]
 * @returns {string}
 */
function toLocalBatchId(isoOrBatch) {
  const raw = String(isoOrBatch ?? '').trim();
  if (/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}$/.test(raw)) return raw;
  const d = raw ? new Date(raw) : new Date();
  if (Number.isNaN(d.getTime())) return '1970-01-01 00:00';
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/**
 * Format `"YYYY-MM-DD HH:mm"` as `"Đợt HH:mm (DD/MM)"`.
 * @param {string} batchId
 * @returns {string}
 */
function toLocalBatchLabel(batchId) {
  const clean = toLocalBatchId(batchId);
  const m = clean.match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}:\d{2})$/);
  if (!m) return `Đợt ${clean}`;
  return `Đợt ${m[4]} (${m[3]}/${m[2]})`;
}

/**
 * Load `postKey -> { scannedAt, evaluatedAt }` from `data/fb-evaluated.jsonl`.
 * @param {string} dataRoot
 * @returns {Map<string, { scannedAt: string, evaluatedAt: string }>}
 */
function loadEvaluatedPostMetaMap(dataRoot) {
  const map = new Map();
  const evalPath = join(dataRoot, 'data', 'fb-evaluated.jsonl');
  if (!existsSync(evalPath)) return map;
  const lines = readFileSync(evalPath, 'utf-8').split(/\r?\n/).filter((l) => l.trim().length > 0);
  for (const line of lines) {
    try {
      const obj = JSON.parse(line);
      if (obj?.postKey) {
        map.set(String(obj.postKey), {
          scannedAt: String(obj.scannedAt || ''),
          evaluatedAt: String(obj.evaluatedAt || ''),
        });
      }
    } catch {
      // ignore malformed JSONL lines
    }
  }
  return map;
}

/**
 * Resolve canonical `scanBatchId`, `scanBatchLabel`, and `scannedAtIso` for a tracker row
 * (backfilling historical rows cleanly from `fb-evaluated.jsonl` and `runHistory`).
 *
 * @param {Record<string, string>} row
 * @param {{ evaluatedMap?: Map<string, { scannedAt: string, evaluatedAt: string }>, runtime?: Record<string, any> }} [ctx]
 */
function resolveScanBatchInfo(row, ctx = {}) {
  const evalMeta = ctx.evaluatedMap?.get(row.post_key);
  const scannedAtIso = evalMeta?.scannedAt || row.updated_at || (row.date ? `${row.date}T00:00:00` : '');

  let scanBatchId = (row.scan_batch || '').trim();
  if (!scanBatchId) {
    if (/^FB-00[1-7]$/i.test(row.id || '')) {
      scanBatchId = '2026-11-26 16:10';
    } else if (/^FB-00[89]$|^FB-010$/i.test(row.id || '')) {
      scanBatchId = '2026-11-26 17:46';
    } else {
      const scannedMs = scannedAtIso ? Date.parse(scannedAtIso) : NaN;
      const runHistory = Array.isArray(ctx.runtime?.runHistory) ? ctx.runtime.runHistory : [];
      const enclosingRun = Number.isFinite(scannedMs)
        ? runHistory.find((r) => {
            const st = r.startedAt ? Date.parse(r.startedAt) - 120_000 : NaN;
            const fin = r.finishedAt ? Date.parse(r.finishedAt) + 120_000 : NaN;
            return Number.isFinite(st) && Number.isFinite(fin) && scannedMs >= st && scannedMs <= fin;
          })
        : null;
      scanBatchId = enclosingRun?.startedAt
        ? toLocalBatchId(enclosingRun.startedAt)
        : toLocalBatchId(scannedAtIso);
    }
  }

  return {
    scanBatchId,
    scanBatchLabel: toLocalBatchLabel(scanBatchId),
    scannedAtIso,
  };
}

/**
 * Enrich one job row with raw JD text, group metadata, scan batch metadata,
 * extracted Zalo/email/external links, and permalink classification.
 *
 * @param {string} dataRoot
 * @param {Record<string, string>} row
 * @param {{ evaluatedMap?: Map<string, { scannedAt: string, evaluatedAt: string }>, runtime?: Record<string, any> }} [ctx]
 */
function enrichJobForDashboard(dataRoot, row, ctx = {}) {
  let rawJdText = '';
  let groupName = '';
  let groupSlug = '';
  /** @type {string[]} */
  const imageUrls = [];
  const pushImageUrl = (u) => {
    const clean = String(u || '').trim();
    if (/^https?:\/\//i.test(clean) && !imageUrls.includes(clean) && imageUrls.length < 4) {
      imageUrls.push(clean);
    }
  };

  const jdFileRel = (row.jd_file || '').trim();
  if (jdFileRel && jdFileRel !== '—') {
    const absJd = join(dataRoot, jdFileRel);
    if (existsSync(absJd)) {
      const content = readFileSync(absJd, 'utf-8');
      const grpMatch = content.match(/^- \*\*Group:\*\*\s*(.+?)\s*\(`([^`]+)`\)/m);
      if (grpMatch) {
        groupName = grpMatch[1].trim();
        groupSlug = grpMatch[2].trim();
      }
      const imgsLineMatch = content.match(/^- \*\*JD Images:\*\*\s*(.+)$/m);
      if (imgsLineMatch) {
        for (const u of imgsLineMatch[1].split(/\s*,\s*/)) {
          pushImageUrl(u);
        }
      }
      for (const m of content.matchAll(/!\[JD Image[^\]]*\]\((https?:\/\/[^)\s]+)\)/gi)) {
        pushImageUrl(m[1]);
      }
      const rawSplit = content.split(/##\s*Raw Post Content[^\n]*\n+/i);
      const bodyRaw = (rawSplit.length > 1 ? rawSplit[1] : content).trim();
      rawJdText = bodyRaw.split(/\n##\s*Attached JD Images\b/i)[0].trim();
    }
  }

  const contactInfo = extractContactsAndLinks(`${row.contacts || ''}\n${rawJdText}`);
  const permalink = (row.permalink || '').trim();
  const externalUrls = contactInfo.externalUrls.filter((u) => u !== permalink);

  let permalinkType = 'other';
  if (/facebook\.com\/search\/posts/i.test(permalink)) {
    permalinkType = 'fb_search';
  } else if (
    /facebook\.com\/groups\/[^/?#]+\/(?:posts|permalink)\//i.test(permalink) ||
    /facebook\.com\/(?!search\/)[^/?#]+\/posts\//i.test(permalink) ||
    /permalink\.php/i.test(permalink)
  ) {
    permalinkType = 'fb_post_direct';
  } else if (/facebook\.com\/groups\//i.test(permalink)) {
    permalinkType = 'fb_group';
  } else if (/notion\.|app\.notion\./i.test(permalink)) {
    permalinkType = 'notion';
  }

  const groupUrl = groupSlug && !groupSlug.startsWith('search-')
    ? `https://www.facebook.com/groups/${encodeURIComponent(groupSlug)}/`
    : '';

  const batchInfo = resolveScanBatchInfo(row, ctx);

  return {
    ...row,
    ...batchInfo,
    groupName,
    groupSlug,
    groupUrl,
    permalinkType,
    emails: contactInfo.emails,
    phones: contactInfo.phones,
    externalUrls,
    imageUrls,
    rawJdText: rawJdText || row.summary || '',
  };
}

/**
 * Read persisted radar runtime telemetry (`data/fb-radar-runtime.json`), falling back
 * to `data/fb-group-cursor.json` for `lastRunFinishedAt` when booting fresh.
 *
 * @param {string} dataRoot
 * @param {{ autoScanEnabled?: boolean, intervalMinutes?: number }} [defaults]
 */
export function loadRuntimeSnapshot(dataRoot = getCareerOpsRoot(), defaults = {}) {
  const runtimePath = join(dataRoot, 'data', 'fb-radar-runtime.json');
  const cursorPath = join(dataRoot, 'data', 'fb-group-cursor.json');
  const intervalMinutes = Number(defaults.intervalMinutes ?? 180);
  const intervalMs = intervalMinutes * 60_000;

  /** @type {Record<string, any>} */
  let saved = {};
  if (existsSync(runtimePath)) {
    try {
      saved = JSON.parse(readFileSync(runtimePath, 'utf-8') || '{}');
    } catch {
      saved = {};
    }
  }

  let latestCursorIso = saved.lastRunFinishedAt || null;
  let scannedGroupCount = 0;
  if (existsSync(cursorPath)) {
    try {
      const cursorObj = JSON.parse(readFileSync(cursorPath, 'utf-8') || '{}');
      const timestamps = Object.values(cursorObj)
        .filter((v) => typeof v === 'string' && !String(v).startsWith('1970-'))
        .sort();
      scannedGroupCount = timestamps.length;
      const maxTs = timestamps[timestamps.length - 1] || null;
      if (maxTs && (!latestCursorIso || maxTs > latestCursorIso)) {
        latestCursorIso = maxTs;
      }
    } catch {
      // ignore cursor parse errors
    }
  }

  const autoScanEnabled = defaults.autoScanEnabled !== undefined
    ? Boolean(defaults.autoScanEnabled)
    : (saved.autoScanEnabled !== undefined ? Boolean(saved.autoScanEnabled) : true);
  const lastFinished = latestCursorIso || null;
  const fallbackNext = lastFinished
    ? new Date(Math.max(Date.now() + 60_000, Date.parse(lastFinished) + intervalMs)).toISOString()
    : new Date(Date.now() + intervalMs).toISOString();
  const intervalChanged = saved.intervalMinutes !== undefined && Number(saved.intervalMinutes) !== intervalMinutes;

  return {
    pid: saved.pid || null,
    serverStartedAt: saved.serverStartedAt || null,
    isScanning: Boolean(saved.isScanning),
    scanPhase: saved.scanPhase || 'idle',
    currentRunStartedAt: saved.currentRunStartedAt || null,
    lastRunStartedAt: saved.lastRunStartedAt || null,
    lastRunFinishedAt: lastFinished,
    lastRunStatus: saved.lastRunStatus || (lastFinished ? 'ok' : 'never_run'),
    lastRunTrigger: saved.lastRunTrigger || (lastFinished ? 'previous_scan' : ''),
    lastRunSummary: saved.lastRunSummary || (scannedGroupCount > 0 ? { groupsScanned: scannedGroupCount } : null),
    nextScheduledRunAt: intervalChanged ? fallbackNext : (saved.nextScheduledRunAt || fallbackNext),
    autoScanEnabled,
    intervalMinutes,
    scanOnStart: Boolean(saved.scanOnStart),
    runHistory: Array.isArray(saved.runHistory) ? saved.runHistory.slice(0, 10) : [],
  };
}

/**
 * Persist radar runtime snapshot to `data/fb-radar-runtime.json`.
 *
 * @param {string} dataRoot
 * @param {Record<string, any>} runtime
 */
function saveRuntimeSnapshot(dataRoot, runtime) {
  const runtimePath = join(dataRoot, 'data', 'fb-radar-runtime.json');
  mkdirSync(dirname(runtimePath), { recursive: true });
  writeFileSync(runtimePath, `${JSON.stringify(runtime, null, 2)}\n`, 'utf-8');
}

/**
 * Build enriched dashboard payload (used both for static HTML rendering and `/api/jobs`).
 *
 * @param {string} dataRoot
 * @param {{ jobs?: Array<Record<string, string>>, blockedContacts?: Array<{ pattern: string, reason: string, date: string }>, defaultPort?: number, runtime?: Record<string, any> } | null} [opts]
 */
function buildDashboardPayload(dataRoot, opts = null) {
  const loaded = opts?.jobs && opts?.blockedContacts
    ? { jobs: opts.jobs, blockedContacts: opts.blockedContacts }
    : readTsvFallback(dataRoot);

  const runtime = opts?.runtime || loadRuntimeSnapshot(dataRoot);
  const evaluatedMap = loadEvaluatedPostMetaMap(dataRoot);
  const jobs = loaded.jobs.map((r) => enrichJobForDashboard(dataRoot, r, { evaluatedMap, runtime }));

  /** @type {Map<string, { id: string, label: string, total: number, newCount: number, appliedCount: number, watchingCount: number, skippedCount: number }>} */
  const batchMap = new Map();
  for (const j of jobs) {
    const existing = batchMap.get(j.scanBatchId) || {
      id: j.scanBatchId,
      label: j.scanBatchLabel,
      total: 0,
      newCount: 0,
      appliedCount: 0,
      watchingCount: 0,
      skippedCount: 0,
    };
    existing.total++;
    if (j.status === 'NEW') existing.newCount++;
    else if (j.status === 'APPLIED') existing.appliedCount++;
    else if (j.status === 'WATCHING') existing.watchingCount++;
    else if (j.status === 'SKIPPED') existing.skippedCount++;
    batchMap.set(j.scanBatchId, existing);
  }
  const batches = Array.from(batchMap.values()).sort((a, b) => String(b.id).localeCompare(String(a.id)));
  const latestBatchId = batches[0]?.id || '';

  return {
    jobs,
    blockedContacts: loaded.blockedContacts,
    runtime,
    batches,
    latestBatchId,
    stats: {
      generatedAt: new Date().toISOString(),
      seenPostsTotal: countTsvDataRows(join(dataRoot, 'data', 'fb-seen-posts.tsv')),
      seenUniqueJdsTotal: countTsvDataRows(join(dataRoot, 'data', 'fb-seen-jds.tsv')),
      configuredGroups: countConfiguredGroups(dataRoot),
      searchQueriesTotal: 7,
      defaultApiPort: opts?.defaultPort ?? 4321,
    },
  };
}

/**
 * Render self-contained interactive HTML dashboard into `data/fb-jd-dashboard.html`
 * and mirror it to `reports/fb-jd-dashboard.html`.
 *
 * @param {string} [dataRoot]
 * @param {{ jobs?: Array<Record<string, string>>, blockedContacts?: Array<{ pattern: string, reason: string, date: string }>, defaultPort?: number } | null} [opts]
 */
export function renderFbDashboardHtml(dataRoot = getCareerOpsRoot(), opts = null) {
  const payload = buildDashboardPayload(dataRoot, opts);

  const html = buildDashboardHtmlDocument(payload);
  const dashboardPath = join(dataRoot, 'data', 'fb-jd-dashboard.html');
  const reportDashboardPath = join(dataRoot, 'reports', 'fb-jd-dashboard.html');

  mkdirSync(dirname(dashboardPath), { recursive: true });
  writeFileSync(dashboardPath, html, 'utf-8');

  mkdirSync(dirname(reportDashboardPath), { recursive: true });
  writeFileSync(reportDashboardPath, html, 'utf-8');

  return { dashboardPath, reportDashboardPath, count: payload.jobs.length };
}

/**
 * Construct full self-contained HTML string.
 * @param {Record<string, any>} payload
 * @returns {string}
 */
function buildDashboardHtmlDocument(payload) {
  const serializedPayload = safeJsonForScript(payload);
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Facebook JD Radar &amp; Tracker — Ngô Quốc Đạt</title>
  <style>
    :root {
      --bg: #070b14;
      --bg-elev: #0f172a;
      --bg-card: #111c33;
      --bg-card-hover: #16233f;
      --border: rgba(148, 163, 184, 0.16);
      --border-strong: rgba(99, 102, 241, 0.42);
      --text: #f1f5f9;
      --text-muted: #94a3b8;
      --text-dim: #64748b;
      --accent: #6366f1;
      --accent-hover: #4f46e5;
      --fb-blue: #2563eb;
      --fb-blue-hover: #1d4ed8;
      --zalo-cyan: #0ea5e9;
      --emerald: #10b981;
      --amber: #f59e0b;
      --rose: #f43f5e;
      --slate: #475569;
      --radius: 14px;
      --shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
    }

    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
      background:
        radial-gradient(1200px 500px at 15% -10%, rgba(99, 102, 241, 0.16), transparent 60%),
        radial-gradient(900px 450px at 90% 0%, rgba(14, 165, 233, 0.12), transparent 55%),
        var(--bg);
      color: var(--text);
      line-height: 1.5;
      min-height: 100vh;
    }

    a { color: inherit; text-decoration: none; }

    .container {
      max-width: 1320px;
      margin: 0 auto;
      padding: 24px 20px 64px;
    }

    /* Header */
    .topbar {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
      padding-bottom: 18px;
      border-bottom: 1px solid var(--border);
    }

    .brand h1 {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .brand p {
      margin: 4px 0 0;
      color: var(--text-muted);
      font-size: 0.875rem;
    }

    .header-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .conn-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.8rem;
      padding: 7px 12px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: rgba(15, 23, 42, 0.85);
      color: var(--text-muted);
    }
    .conn-pill.live {
      border-color: rgba(16, 185, 129, 0.45);
      color: #6ee7b7;
      background: rgba(16, 185, 129, 0.1);
    }
    .conn-pill.offline {
      border-color: rgba(245, 158, 11, 0.45);
      color: #fcd34d;
      background: rgba(245, 158, 11, 0.08);
    }

    /* Radar telemetry strip */
    .telemetry {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: center;
      justify-content: space-between;
      background: rgba(15, 23, 42, 0.72);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 10px 16px;
      margin-bottom: 18px;
      font-size: 0.82rem;
      color: var(--text-muted);
    }
    .telemetry-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
    }
    .telemetry strong { color: var(--text); }

    /* KPI grid */
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(142px, 1fr));
      gap: 12px;
      margin-bottom: 20px;
    }
    .kpi-card {
      background: var(--bg-elev);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 14px 16px;
      cursor: pointer;
      transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
      text-align: left;
    }
    .kpi-card:hover {
      transform: translateY(-2px);
      border-color: var(--border-strong);
      background: var(--bg-card);
    }
    .kpi-card.active {
      border-color: var(--accent);
      box-shadow: 0 0 0 1px rgba(99, 102, 241, 0.4);
      background: rgba(99, 102, 241, 0.1);
    }
    .kpi-label {
      font-size: 0.76rem;
      color: var(--text-muted);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .kpi-value {
      font-size: 1.65rem;
      font-weight: 800;
      margin-top: 4px;
      color: var(--text);
    }

    /* Controls Bar */
    .toolbar {
      position: sticky;
      top: 10px;
      z-index: 20;
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      justify-content: space-between;
      background: rgba(15, 23, 42, 0.92);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 12px 14px;
      margin-bottom: 22px;
      box-shadow: var(--shadow);
    }
    .filter-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .tab-btn {
      border: 1px solid var(--border);
      background: transparent;
      color: var(--text-muted);
      padding: 6px 12px;
      border-radius: 9px;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .tab-btn:hover { color: var(--text); border-color: rgba(148, 163, 184, 0.4); }
    .tab-btn.active {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
    }

    .toolbar-right {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      flex: 1 1 320px;
      justify-content: flex-end;
    }
    .search-input, .select-ctrl {
      background: #090e1a;
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 9px;
      padding: 7px 11px;
      font-size: 0.84rem;
      outline: none;
    }
    .search-input { min-width: 220px; flex: 1 1 220px; max-width: 340px; }
    .search-input:focus, .select-ctrl:focus { border-color: var(--accent); }

    /* Cards Grid */
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(410px, 1fr));
      gap: 16px;
    }
    @media (max-width: 520px) {
      .cards-grid { grid-template-columns: 1fr; }
    }

    .job-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      transition: border-color 0.18s ease, transform 0.18s ease, background 0.18s ease;
      box-shadow: 0 4px 18px rgba(0, 0, 0, 0.25);
    }
    .job-card:hover {
      border-color: var(--border-strong);
      background: var(--bg-card-hover);
      transform: translateY(-1px);
    }

    .card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .badge-group {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .id-badge {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.76rem;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 6px;
      background: rgba(148, 163, 184, 0.14);
      color: #cbd5e1;
      border: 1px solid rgba(148, 163, 184, 0.2);
      white-space: nowrap;
    }
    .status-badge {
      font-size: 0.74rem;
      font-weight: 700;
      padding: 3px 9px;
      border-radius: 999px;
      letter-spacing: 0.03em;
      white-space: nowrap;
    }
    .status-NEW { background: rgba(99, 102, 241, 0.2); color: #a5b4fc; border: 1px solid rgba(99, 102, 241, 0.4); }
    .status-WATCHING { background: rgba(245, 158, 11, 0.18); color: #fcd34d; border: 1px solid rgba(245, 158, 11, 0.4); }
    .status-APPLIED { background: rgba(16, 185, 129, 0.18); color: #6ee7b7; border: 1px solid rgba(16, 185, 129, 0.4); }
    .status-SKIPPED { background: rgba(244, 63, 94, 0.16); color: #fda4af; border: 1px solid rgba(244, 63, 94, 0.35); }

    .score-pill {
      font-size: 0.8rem;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 8px;
      white-space: nowrap;
      display: inline-block;
    }
    .score-high { background: rgba(16, 185, 129, 0.18); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.4); }
    .score-mid { background: rgba(245, 158, 11, 0.16); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.4); }
    .score-low { background: rgba(244, 63, 94, 0.15); color: #fb7185; border: 1px solid rgba(244, 63, 94, 0.35); }

    .job-title {
      margin: 0;
      font-size: 1.05rem;
      font-weight: 700;
      color: #f8fafc;
      line-height: 1.35;
    }
    .job-company {
      font-size: 0.88rem;
      font-weight: 600;
      color: #93c5fd;
      margin-top: 2px;
    }

    .meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 14px;
      font-size: 0.81rem;
      color: var(--text-muted);
      background: rgba(7, 11, 20, 0.45);
      padding: 8px 10px;
      border-radius: 9px;
      border: 1px solid rgba(148, 163, 184, 0.1);
    }

    .summary-box {
      font-size: 0.84rem;
      color: #cbd5e1;
      line-height: 1.5;
    }

    /* Prominent Links Bar (Facebook, Zalo, Email, Raw JD) */
    .links-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      padding-top: 4px;
    }
    .link-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.79rem;
      font-weight: 600;
      padding: 6px 11px;
      border-radius: 8px;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.15s ease;
      white-space: nowrap;
      max-width: 100%;
      min-width: 0;
    }
    .link-btn-group {
      max-width: 260px;
    }
    .link-ellipsis {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
      flex: 1 1 auto;
      text-align: left;
    }
    .btn-fb {
      background: var(--fb-blue);
      color: #fff;
      box-shadow: 0 2px 10px rgba(37, 99, 235, 0.35);
    }
    .btn-fb:hover { background: var(--fb-blue-hover); }
    .btn-fb-search {
      background: rgba(37, 99, 235, 0.2);
      color: #93c5fd;
      border-color: rgba(59, 130, 246, 0.45);
    }
    .btn-fb-search:hover { background: rgba(37, 99, 235, 0.35); color: #fff; }
    .btn-zalo {
      background: rgba(14, 165, 233, 0.15);
      color: #7dd3fc;
      border-color: rgba(14, 165, 233, 0.35);
    }
    .btn-zalo:hover { background: rgba(14, 165, 233, 0.28); color: #fff; }
    .btn-mail {
      background: rgba(16, 185, 129, 0.14);
      color: #6ee7b7;
      border-color: rgba(16, 185, 129, 0.35);
    }
    .btn-mail:hover { background: rgba(16, 185, 129, 0.26); color: #fff; }
    .btn-ghost {
      background: rgba(148, 163, 184, 0.1);
      color: #cbd5e1;
      border-color: rgba(148, 163, 184, 0.22);
    }
    .btn-ghost:hover { background: rgba(148, 163, 184, 0.22); color: #fff; }

    /* Note Editor & Action Row */
    .note-row {
      display: flex;
      gap: 6px;
      align-items: center;
    }
    .note-input {
      flex: 1;
      background: #090e1a;
      border: 1px solid rgba(148, 163, 184, 0.18);
      color: #e2e8f0;
      border-radius: 8px;
      padding: 6px 10px;
      font-size: 0.8rem;
      outline: none;
    }
    .note-input:focus { border-color: var(--accent); }

    .actions-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      border-top: 1px solid rgba(148, 163, 184, 0.12);
      padding-top: 10px;
      margin-top: auto;
    }
    .act-btn {
      flex: 1 1 auto;
      padding: 6px 9px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: rgba(15, 23, 42, 0.7);
      color: var(--text-muted);
      font-size: 0.77rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.14s ease;
      text-align: center;
      white-space: nowrap;
    }
    .act-btn:hover { color: #fff; border-color: rgba(148, 163, 184, 0.45); }
    .act-apply:hover, .act-apply.current { background: rgba(16, 185, 129, 0.22); border-color: rgba(16, 185, 129, 0.55); color: #6ee7b7; }
    .act-watch:hover, .act-watch.current { background: rgba(245, 158, 11, 0.22); border-color: rgba(245, 158, 11, 0.55); color: #fcd34d; }
    .act-skip:hover, .act-skip.current { background: rgba(244, 63, 94, 0.2); border-color: rgba(244, 63, 94, 0.5); color: #fda4af; }
    .act-block:hover { background: rgba(225, 29, 72, 0.28); border-color: rgba(244, 63, 94, 0.65); color: #fecdd3; }

    /* Table View */
    .table-wrap {
      overflow-x: auto;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: 0 4px 18px rgba(0, 0, 0, 0.22);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.84rem;
    }
    table.jd-table {
      min-width: 1160px;
      table-layout: fixed;
    }
    table.jd-table col.col-id { width: 156px; }
    table.jd-table col.col-score { width: 82px; }
    table.jd-table col.col-role { width: auto; }
    table.jd-table col.col-loc { width: 17%; }
    table.jd-table col.col-links { width: 224px; }
    table.jd-table col.col-actions { width: 248px; }
    th, td {
      padding: 13px 12px;
      border-bottom: 1px solid rgba(148, 163, 184, 0.14);
      text-align: left;
      vertical-align: top;
    }
    th {
      background: rgba(15, 23, 42, 0.94);
      color: var(--text-muted);
      font-size: 0.74rem;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      white-space: nowrap;
    }
    tbody tr:hover td { background: rgba(255, 255, 255, 0.025); }
    tr.latest-batch-row { background: rgba(14, 165, 233, 0.035); }
    tr.latest-batch-row td:first-child { box-shadow: inset 3px 0 0 var(--zalo-cyan); }
    .table-id-stack {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 6px;
    }
    .table-role {
      font-weight: 700;
      color: #f8fafc;
      line-height: 1.38;
      font-size: 0.89rem;
    }
    .table-company {
      color: #93c5fd;
      font-weight: 600;
      font-size: 0.81rem;
      margin-top: 3px;
    }
    .table-meta-sub {
      color: #94a3b8;
      font-size: 0.76rem;
      margin-top: 3px;
    }
    .table-summary-preview {
      margin-top: 6px;
      font-size: 0.77rem;
      color: #94a3b8;
      line-height: 1.42;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    td.col-loc {
      color: #e2e8f0;
      line-height: 1.45;
      font-size: 0.82rem;
    }
    .table-links-bar {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 5px;
      min-width: 0;
    }
    .table-links-bar .link-btn {
      width: 100%;
      max-width: 100%;
      justify-content: flex-start;
      padding: 5px 9px;
      font-size: 0.77rem;
    }
    .table-note-preview {
      font-size: 0.78rem;
      color: #cbd5e1;
      line-height: 1.45;
      margin-bottom: 8px;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .table-note-empty {
      color: #64748b;
      font-style: italic;
    }
    .table-actions-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 5px;
    }
    .table-actions-grid .act-btn {
      padding: 5px 6px;
      font-size: 0.74rem;
    }

    /* Modal */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(3, 7, 18, 0.78);
      backdrop-filter: blur(4px);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 50;
      padding: 18px;
    }
    .modal-backdrop.open { display: flex; }
    .modal-box {
      width: 100%;
      max-width: 780px;
      max-height: 88vh;
      background: var(--bg-elev);
      border: 1px solid var(--border-strong);
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
    }
    .modal-header {
      padding: 16px 20px;
      border-bottom: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
    }
    .modal-header h2 { margin: 0; font-size: 1.1rem; }
    .modal-body {
      padding: 18px 20px;
      overflow-y: auto;
    }
    .raw-jd-pre {
      white-space: pre-wrap;
      word-break: break-word;
      font-family: ui-sans-serif, system-ui, sans-serif;
      font-size: 0.88rem;
      line-height: 1.65;
      color: #e2e8f0;
      background: #080d18;
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 16px;
      margin: 12px 0 0;
    }
    .card-thumbs {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 2px;
    }
    .card-thumb-link {
      display: inline-block;
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid rgba(56, 189, 248, 0.35);
      background: #080d18;
      width: 96px;
      height: 68px;
    }
    .card-thumb-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .modal-images {
      display: none;
      flex-direction: column;
      gap: 10px;
      margin-top: 12px;
    }
    .modal-images.has-images {
      display: flex;
    }
    .modal-jd-img {
      width: 100%;
      max-height: 460px;
      object-fit: contain;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: #050811;
    }

    /* Toast */
    .toast {
      position: fixed;
      right: 20px;
      bottom: 20px;
      max-width: 440px;
      background: #0f172a;
      border: 1px solid var(--border-strong);
      color: #f8fafc;
      padding: 12px 16px;
      border-radius: 12px;
      font-size: 0.84rem;
      box-shadow: var(--shadow);
      display: none;
      z-index: 60;
      gap: 10px;
      align-items: center;
      justify-content: space-between;
    }
    .toast.show { display: flex; }

    .empty-state {
      text-align: center;
      padding: 48px 20px;
      color: var(--text-muted);
      background: var(--bg-elev);
      border: 1px dashed var(--border);
      border-radius: var(--radius);
    }

    /* Live Radar Control Panel */
    .radar-panel {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      align-items: center;
      justify-content: space-between;
      background: linear-gradient(135deg, rgba(17, 28, 51, 0.96), rgba(15, 23, 42, 0.94));
      border: 1px solid rgba(99, 102, 241, 0.3);
      border-radius: var(--radius);
      padding: 14px 18px;
      margin-bottom: 18px;
      box-shadow: 0 6px 24px rgba(0, 0, 0, 0.28);
    }
    .radar-panel.scanning {
      border-color: rgba(14, 165, 233, 0.65);
      box-shadow: 0 0 0 1px rgba(14, 165, 233, 0.35), 0 8px 28px rgba(14, 165, 233, 0.16);
    }
    .radar-left {
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1 1 480px;
    }
    .radar-headline {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 0.95rem;
      font-weight: 700;
    }
    .radar-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--emerald);
      flex-shrink: 0;
    }
    .radar-dot.scanning {
      background: var(--zalo-cyan);
      animation: radarPulse 1.2s infinite ease-in-out;
    }
    .radar-dot.paused { background: var(--amber); }
    @keyframes radarPulse {
      0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(14, 165, 233, 0.7); }
      50% { transform: scale(1.25); box-shadow: 0 0 0 8px rgba(14, 165, 233, 0); }
    }
    .radar-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 16px;
      font-size: 0.8rem;
      color: var(--text-muted);
    }
    .radar-chips strong { color: #e2e8f0; }
    .radar-controls {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    .btn-scan-now {
      background: linear-gradient(135deg, #4f46e5, #2563eb);
      color: #fff;
      border: 1px solid rgba(129, 140, 248, 0.5);
      padding: 8px 14px;
      border-radius: 9px;
      font-size: 0.82rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .btn-scan-now:hover:not(:disabled) { filter: brightness(1.1); transform: translateY(-1px); }
    .btn-scan-now:disabled { opacity: 0.65; cursor: not-allowed; }

    /* Scan Batch Sections & Latest Highlight */
    .batch-section {
      margin-bottom: 28px;
    }
    .batch-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 11px 16px;
      margin-bottom: 14px;
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid var(--border);
      border-left: 4px solid var(--accent);
      border-radius: 12px;
    }
    .batch-header.latest-batch-header {
      border-left-color: var(--zalo-cyan);
      border-color: rgba(14, 165, 233, 0.42);
      background: linear-gradient(90deg, rgba(14, 165, 233, 0.14), rgba(15, 23, 42, 0.92));
    }
    .batch-title-wrap {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 0.96rem;
    }
    .batch-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      font-size: 0.8rem;
      color: var(--text-muted);
    }
    .job-card.latest-batch {
      border-color: rgba(14, 165, 233, 0.52);
      box-shadow: 0 0 0 1px rgba(14, 165, 233, 0.2), 0 8px 24px rgba(14, 165, 233, 0.12);
    }
    .batch-pill-latest {
      font-size: 0.72rem;
      font-weight: 800;
      padding: 3px 9px;
      border-radius: 999px;
      background: linear-gradient(135deg, rgba(14, 165, 233, 0.26), rgba(16, 185, 129, 0.24));
      color: #67e8f9;
      border: 1px solid rgba(56, 189, 248, 0.55);
      letter-spacing: 0.02em;
      white-space: nowrap;
    }
    .batch-pill {
      font-size: 0.72rem;
      font-weight: 600;
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(148, 163, 184, 0.12);
      color: #94a3b8;
      border: 1px solid rgba(148, 163, 184, 0.22);
      white-space: nowrap;
    }
  </style>
</head>
<body>
  <div class="container">
    <header class="topbar">
      <div class="brand">
        <h1>📡 Facebook JD Radar &amp; Tracker</h1>
        <p>Quản lý toàn bộ JD trực tiếp từ 49 Facebook Groups · Đối chiếu trực tiếp <strong>cv.md</strong></p>
      </div>
      <div class="header-actions">
        <span id="connStatus" class="conn-pill offline">🟡 Đang kiểm tra Server Local...</span>
        <button id="refreshBtn" class="link-btn btn-ghost" type="button">🔄 Làm mới dữ liệu</button>
      </div>
    </header>

    <section class="radar-panel" id="radarPanel"></section>

    <section class="telemetry" id="telemetryBar"></section>

    <section class="kpi-grid" id="kpiGrid"></section>

    <section class="toolbar">
      <div class="filter-tabs" id="statusTabs">
        <button class="tab-btn active" data-tab="ACTIVE" type="button">🎯 Đáng chú ý</button>
        <button class="tab-btn" data-tab="NEW" type="button">🆕 Chờ duyệt</button>
        <button class="tab-btn" data-tab="WATCHING" type="button">⏳ Theo dõi</button>
        <button class="tab-btn" data-tab="APPLIED" type="button">✅ Đã Apply</button>
        <button class="tab-btn" data-tab="SKIPPED" type="button">❌ Bỏ qua</button>
        <button class="tab-btn" data-tab="ALL" type="button">📋 Tất cả</button>
        <button class="tab-btn" data-tab="BLOCKED" type="button">🚫 Contact chặn</button>
      </div>
      <div class="toolbar-right">
        <input id="searchInput" class="search-input" type="search" placeholder="Tìm công ty, tech, SĐT, email, FB-004..." />
        <select id="batchSelect" class="select-ctrl" aria-label="Lọc theo đợt quét"></select>
        <select id="minScoreSelect" class="select-ctrl" aria-label="Lọc theo điểm">
          <option value="0">Tất cả điểm</option>
          <option value="3.2">&gt;= 3.2/5</option>
          <option value="3.8">&gt;= 3.8/5</option>
          <option value="4.0">&gt;= 4.0/5</option>
        </select>
        <select id="sortSelect" class="select-ctrl" aria-label="Sắp xếp">
          <option value="batch_desc" selected>Đợt mới nhất → điểm cao</option>
          <option value="score_desc">Điểm cao → thấp</option>
          <option value="date_desc">Ngày mới nhất</option>
          <option value="id_asc">Mã FB-ID tăng dần</option>
        </select>
        <button id="groupBatchToggleBtn" class="link-btn btn-ghost" type="button">🗂️ Nhóm theo Đợt: BẬT</button>
        <button id="viewToggleBtn" class="link-btn btn-ghost" type="button">📋 Chế độ Bảng</button>
      </div>
    </section>

    <main id="contentArea"></main>
  </div>

  <!-- Raw JD Modal -->
  <div id="jdModalBackdrop" class="modal-backdrop" role="dialog" aria-modal="true">
    <div class="modal-box">
      <div class="modal-header">
        <div>
          <h2 id="modalTitle">Chi tiết JD</h2>
          <div id="modalSubtitle" style="font-size:0.84rem;color:#93c5fd;margin-top:4px;"></div>
        </div>
        <button id="modalCloseBtn" class="link-btn btn-ghost" type="button">✕ Đóng</button>
      </div>
      <div class="modal-body">
        <div id="modalLinks" class="links-bar"></div>
        <div id="modalImages" class="modal-images"></div>
        <pre id="modalRawText" class="raw-jd-pre"></pre>
      </div>
    </div>
  </div>

  <div id="toast" class="toast">
    <span id="toastMsg"></span>
    <button id="toastCopyBtn" class="link-btn btn-ghost" style="display:none;padding:4px 8px;font-size:0.75rem;" type="button">Copy CLI</button>
  </div>

  <script>
    const INITIAL_DATA = ${serializedPayload};
    const DEFAULT_PORT = INITIAL_DATA.stats?.defaultApiPort || 4321;
    const API_BASE = window.location.protocol.startsWith('http')
      ? window.location.origin
      : 'http://127.0.0.1:' + DEFAULT_PORT;

    const LOCAL_OVERRIDES_KEY = 'fb_jd_radar_local_overrides_v1';

    let state = {
      jobs: INITIAL_DATA.jobs || [],
      blockedContacts: INITIAL_DATA.blockedContacts || [],
      stats: INITIAL_DATA.stats || {},
      runtime: INITIAL_DATA.runtime || {},
      batches: INITIAL_DATA.batches || [],
      latestBatchId: INITIAL_DATA.latestBatchId || '',
      activeTab: 'ACTIVE',
      batchFilter: 'ALL',
      search: '',
      minScore: 0,
      sort: 'batch_desc',
      groupByBatch: true,
      viewMode: 'cards',
      serverConnected: false,
      wasScanning: false,
      lastCliCmd: '',
    };

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function scoreClass(score) {
      const n = Number(score || 0);
      if (n >= 3.8) return 'score-high';
      if (n >= 3.2) return 'score-mid';
      return 'score-low';
    }

    function statusLabel(status) {
      const map = {
        NEW: '🆕 Chờ duyệt',
        WATCHING: '⏳ Theo dõi',
        APPLIED: '✅ Đã Apply',
        SKIPPED: '❌ Bỏ qua',
      };
      return map[status] || status;
    }

    function fbLinkMeta(job) {
      if (job.permalinkType === 'fb_post_direct') {
        return { label: '🔗 Mở bài Facebook ↗', cls: 'btn-fb', hint: 'Link trực tiếp bài viết' };
      }
      if (job.permalinkType === 'fb_search') {
        return { label: '🔍 Tìm đúng bài trên FB ↗', cls: 'btn-fb-search', hint: 'Mở FB Search theo nội dung bài' };
      }
      if (job.permalinkType === 'notion') {
        return { label: '📄 Mở JD Notion ↗', cls: 'btn-fb-search', hint: 'Link JD ngoài' };
      }
      return { label: '🔗 Mở link bài FB ↗', cls: 'btn-fb-search', hint: '' };
    }

    function applyLocalOverrides() {
      if (state.serverConnected) return;
      try {
        const saved = JSON.parse(localStorage.getItem(LOCAL_OVERRIDES_KEY) || '{}');
        state.jobs = state.jobs.map((j) => saved[j.id] ? { ...j, ...saved[j.id] } : j);
      } catch {}
    }

    function saveLocalOverride(id, patch) {
      try {
        const saved = JSON.parse(localStorage.getItem(LOCAL_OVERRIDES_KEY) || '{}');
        saved[id] = { ...(saved[id] || {}), ...patch };
        localStorage.setItem(LOCAL_OVERRIDES_KEY, JSON.stringify(saved));
      } catch {}
    }

    let toastTimer = null;
    function showToast(msg, cliCmd = '') {
      const toast = document.getElementById('toast');
      const msgEl = document.getElementById('toastMsg');
      const copyBtn = document.getElementById('toastCopyBtn');
      msgEl.textContent = msg;
      state.lastCliCmd = cliCmd;
      copyBtn.style.display = cliCmd ? 'inline-flex' : 'none';
      toast.classList.add('show');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 6500);
    }

    async function copyText(text, label) {
      try {
        await navigator.clipboard.writeText(text);
        showToast('Đã copy ' + label + ': ' + text);
      } catch {
        showToast(label + ': ' + text);
      }
    }

    function formatDuration(ms) {
      const totalSec = Math.max(0, Math.floor(ms / 1000));
      const h = Math.floor(totalSec / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const s = totalSec % 60;
      if (h > 0) return h + 'g ' + m + 'p';
      if (m > 0) return m + 'p ' + String(s).padStart(2, '0') + 's';
      return s + 's';
    }

    function renderRadarPanel() {
      const panel = document.getElementById('radarPanel');
      if (!panel) return;
      const rt = state.runtime || {};
      const nowMs = Date.now();
      const scanning = Boolean(rt.isScanning);
      panel.classList.toggle('scanning', scanning);

      const curInterval = Number(rt.intervalMinutes || 180);
      const intervalLabel = curInterval % 60 === 0 ? (curInterval / 60) + ' giờ' : curInterval + ' phút';
      const shortIntervalLabel = curInterval % 60 === 0 ? (curInterval / 60) + 'h' : curInterval + 'p';

      let dotClass = 'radar-dot';
      let headline = '⏸️ Lịch quét tự động (' + intervalLabel + '/lần) đang TẠM DỪNG';
      if (!state.serverConnected) {
        dotClass = 'radar-dot paused';
        headline = '🟡 Đang xem bản HTML tĩnh — Chạy start-fb-radar.cmd để bật job nền & hẹn giờ';
      } else if (scanning) {
        dotClass = 'radar-dot scanning';
        const elapsed = rt.currentRunStartedAt ? formatDuration(nowMs - Date.parse(rt.currentRunStartedAt)) : '0s';
        headline = '🔄 ĐANG CHẠY QUÉT FACEBOOK (' + elapsed + ') — ' + (rt.scanPhase || 'Đang mở Chrome...');
      } else if (rt.autoScanEnabled) {
        dotClass = 'radar-dot';
        headline = '🟢 Job Tự Động: ĐANG BẬT (Chu kỳ ' + intervalLabel + '/lần · Quét trực tiếp 49 Groups)';
      } else {
        dotClass = 'radar-dot paused';
      }

      let lastText = 'Chưa có dữ liệu';
      if (rt.lastRunFinishedAt) {
        const lastMs = Date.parse(rt.lastRunFinishedAt);
        const ago = formatDuration(nowMs - lastMs);
        const timeFmt = new Date(lastMs).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const sum = rt.lastRunSummary || {};
        const sumPart = sum.groupsScanned !== undefined
          ? ' (' + sum.groupsScanned + ' groups' + (sum.acceptedNewJds !== undefined ? ', +' + sum.acceptedNewJds + ' JD mới' : '') + ')'
          : '';
        const statusTag = rt.lastRunStatus === 'auth_required'
          ? ' · ⚠️ Cần chạy --login lại!'
          : (rt.lastRunStatus === 'error' ? ' · ⚠️ Lỗi nhẹ ở đợt trước' : '');
        lastText = timeFmt + ' (' + ago + ' trước)' + sumPart + statusTag;
      }

      let nextText = '—';
      if (scanning) {
        nextText = 'Đang thực thi ngay lúc này...';
      } else if (!rt.autoScanEnabled) {
        nextText = 'Đã tạm dừng';
      } else if (rt.nextScheduledRunAt) {
        const nextMs = Date.parse(rt.nextScheduledRunAt);
        const nextTimeFmt = new Date(nextMs).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const remain = nextMs > nowMs ? 'Còn ' + formatDuration(nextMs - nowMs) : 'Sắp kích hoạt...';
        nextText = nextTimeFmt + ' (' + remain + ')';
      }

      const intervalOpts = [
        { val: 60, text: '⏱️ 1 giờ/lần' },
        { val: 120, text: '⏱️ 2 giờ/lần' },
        { val: 180, text: '⏱️ 3 giờ/lần (Khuyên dùng)' },
        { val: 240, text: '⏱️ 4 giờ/lần' },
        { val: 360, text: '⏱️ 6 giờ/lần' },
      ];
      if (!intervalOpts.some((o) => o.val === curInterval)) {
        intervalOpts.unshift({ val: curInterval, text: '⏱️ ' + intervalLabel + '/lần' });
      }
      const intervalOptionsHtml = intervalOpts
        .map((o) => '<option value="' + o.val + '"' + (o.val === curInterval ? ' selected' : '') + '>' + escapeHtml(o.text) + '</option>')
        .join('');

      panel.innerHTML =
        '<div class="radar-left">' +
          '<div class="radar-headline"><span class="' + dotClass + '"></span><span>' + escapeHtml(headline) + '</span></div>' +
          '<div class="radar-chips">' +
            '<span>🕒 Lần quét gần nhất: <strong>' + escapeHtml(lastText) + '</strong></span>' +
            '<span>⏰ Lần quét kế tiếp: <strong>' + escapeHtml(nextText) + '</strong></span>' +
          '</div>' +
        '</div>' +
        '<div class="radar-controls">' +
          '<select id="intervalSelect" class="select-ctrl" aria-label="Chu kỳ tự động quét" ' + (!state.serverConnected ? 'disabled' : '') + '>' +
            intervalOptionsHtml +
          '</select>' +
          '<button id="scanNowBtn" class="btn-scan-now" type="button" ' + (scanning || !state.serverConnected ? 'disabled' : '') + '>' +
            (scanning ? '⏳ Đang quét...' : '▶️ Quét ngay bây giờ') +
          '</button>' +
          '<button id="toggleAutoScanBtn" class="link-btn btn-ghost" type="button" ' + (!state.serverConnected ? 'disabled' : '') + '>' +
            (rt.autoScanEnabled ? '⏸️ Tạm dừng (' + escapeHtml(shortIntervalLabel) + ')' : '▶️ Bật tự động (' + escapeHtml(shortIntervalLabel) + ')') +
          '</button>' +
        '</div>';

      const scanBtn = document.getElementById('scanNowBtn');
      if (scanBtn) {
        scanBtn.addEventListener('click', triggerManualScan);
      }
      const toggleBtn = document.getElementById('toggleAutoScanBtn');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleAutoScan);
      }
      const intervalSel = document.getElementById('intervalSelect');
      if (intervalSel) {
        intervalSel.addEventListener('change', (e) => setRadarInterval(Number(e.target.value)));
      }
    }

    async function setRadarInterval(minutes) {
      if (!state.serverConnected || !Number.isFinite(minutes)) return;
      try {
        const res = await fetch(API_BASE + '/api/set-interval', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ intervalMinutes: minutes }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to set interval');
        if (data.runtime) state.runtime = data.runtime;
        renderRadarPanel();
        const lbl = minutes % 60 === 0 ? (minutes / 60) + ' giờ' : minutes + ' phút';
        showToast('Đã đổi chu kỳ tự động quét sang mỗi ' + lbl + '.');
      } catch (err) {
        showToast('Lỗi đổi chu kỳ quét: ' + err.message);
      }
    }

    async function triggerManualScan() {
      if (!state.serverConnected) return;
      try {
        const res = await fetch(API_BASE + '/api/scan-now', { method: 'POST' });
        const data = await res.json();
        if (data.runtime) state.runtime = data.runtime;
        state.wasScanning = Boolean(state.runtime.isScanning);
        renderRadarPanel();
        showToast(data.status === 'already_running' ? 'Job quét đang chạy rồi!' : 'Đã khởi chạy quét trực tiếp 49 Facebook Groups! Cửa sổ Chrome sẽ tự thu thập...');
      } catch (err) {
        showToast('Không kích hoạt được job quét: ' + err.message);
      }
    }

    async function toggleAutoScan() {
      if (!state.serverConnected) return;
      try {
        const res = await fetch(API_BASE + '/api/toggle-autoscan', { method: 'POST' });
        const data = await res.json();
        if (data.runtime) state.runtime = data.runtime;
        renderRadarPanel();
        const curInterval = Number(state.runtime.intervalMinutes || 180);
        const lbl = curInterval % 60 === 0 ? (curInterval / 60) + ' giờ' : curInterval + ' phút';
        showToast(state.runtime.autoScanEnabled ? 'Đã BẬT lịch tự động quét mỗi ' + lbl + '.' : 'Đã TẠM DỪNG lịch tự động (' + lbl + ').');
      } catch (err) {
        showToast('Lỗi chuyển trạng thái tự động: ' + err.message);
      }
    }

    async function pollRuntimeOnly() {
      if (!state.serverConnected) return;
      try {
        const res = await fetch(API_BASE + '/api/runtime', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (data.runtime) {
          const prevScanning = Boolean(state.runtime?.isScanning);
          state.runtime = data.runtime;
          renderRadarPanel();
          if (prevScanning && !data.runtime.isScanning) {
            await probeServerAndSync();
            showToast('Đợt quét Facebook đã hoàn tất — vừa cập nhật danh sách JD!');
          }
        }
      } catch {}
    }

    async function probeServerAndSync() {
      const connEl = document.getElementById('connStatus');
      try {
        const res = await fetch(API_BASE + '/api/jobs', { cache: 'no-store' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        if (Array.isArray(data.jobs)) {
          state.jobs = data.jobs;
          state.blockedContacts = data.blockedContacts || state.blockedContacts;
          if (data.stats) state.stats = data.stats;
          if (data.runtime) state.runtime = data.runtime;
          if (Array.isArray(data.batches)) state.batches = data.batches;
          if (data.latestBatchId !== undefined) state.latestBatchId = data.latestBatchId;
        }
        state.serverConnected = true;
        connEl.className = 'conn-pill live';
        connEl.textContent = '🟢 Server Live — Lưu trực tiếp vào fb-jobs.tsv';
      } catch {
        state.serverConnected = false;
        connEl.className = 'conn-pill offline';
        connEl.textContent = '🟡 Chế độ File tĩnh — Chạy serve để lưu trực tiếp';
        applyLocalOverrides();
      }
      render();
    }

    async function updateJob(id, status, note, blockContact = false) {
      const target = state.jobs.find((j) => j.id === id);
      if (!target) return;

      const cliCmd = status === 'SKIPPED'
        ? 'node local/fb-groups/fb-tracker.mjs skip ' + id + (note ? ' --reason ' + JSON.stringify(note) : '') + (blockContact ? ' --block-contact' : '')
        : 'node local/fb-groups/fb-tracker.mjs ' + (status === 'APPLIED' ? 'apply ' : status === 'WATCHING' ? 'watch ' : 'watch ') + id + (note ? ' --note ' + JSON.stringify(note) : '');

      if (state.serverConnected) {
        try {
          const res = await fetch(API_BASE + '/api/status', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, status, note, blockContact }),
          });
          const result = await res.json();
          if (!res.ok) throw new Error(result.error || 'Update failed');
          target.status = status;
          if (note !== undefined && note !== '') target.note = note;
          target.updated_at = new Date().toISOString();
          if (Array.isArray(result.blockedContactsAdded) && result.blockedContactsAdded.length > 0) {
            for (const pat of result.blockedContactsAdded) {
              state.blockedContacts.push({ pattern: pat, reason: note || 'Skipped via Web', date: new Date().toISOString().slice(0, 10) });
            }
          }
          render();
          showToast('Đã lưu ' + id + ' → ' + status + (blockContact ? ' (đã chặn contact HR)' : '') + ' vào fb-jobs.tsv');
          return;
        } catch (err) {
          showToast('Lỗi lưu server: ' + err.message, cliCmd);
        }
      }

      target.status = status;
      if (note !== undefined && note !== '') target.note = note;
      saveLocalOverride(id, { status: target.status, note: target.note });
      render();
      showToast('Đã cập nhật tạm ' + id + ' → ' + status + '. Chạy CLI để ghi TSV:', cliCmd);
    }

    function openModal(id) {
      const job = state.jobs.find((j) => j.id === id);
      if (!job) return;
      document.getElementById('modalTitle').textContent = '[' + job.id + '] ' + job.role;
      document.getElementById('modalSubtitle').textContent = job.company + ' · ' + (job.location_salary || '');
      document.getElementById('modalRawText').textContent = job.rawJdText || job.summary || 'Không có nội dung gốc.';

      const imgsEl = document.getElementById('modalImages');
      const imgList = Array.isArray(job.imageUrls) ? job.imageUrls : [];
      if (imgsEl) {
        if (imgList.length > 0) {
          imgsEl.className = 'modal-images has-images';
          imgsEl.innerHTML = imgList
            .map((u, idx) =>
              '<a href="' + escapeHtml(u) + '" target="_blank" rel="noopener noreferrer" title="Mở ảnh gốc JD ' + (idx + 1) + '">' +
                '<img src="' + escapeHtml(u) + '" class="modal-jd-img" loading="lazy" alt="JD Image ' + (idx + 1) + '" />' +
              '</a>'
            )
            .join('');
        } else {
          imgsEl.className = 'modal-images';
          imgsEl.innerHTML = '';
        }
      }

      const linksEl = document.getElementById('modalLinks');
      linksEl.innerHTML = buildLinksHtml(job, false);
      document.getElementById('jdModalBackdrop').classList.add('open');
    }

    function buildLinksHtml(job, includeViewBtn = true) {
      const parts = [];
      if (job.permalink && job.permalink !== '—') {
        const fbMeta = fbLinkMeta(job);
        parts.push('<a class="link-btn ' + fbMeta.cls + '" href="' + escapeHtml(job.permalink) + '" target="_blank" rel="noopener noreferrer" title="' + escapeHtml(fbMeta.hint) + '">' + escapeHtml(fbMeta.label) + '</a>');
      }
      if (job.groupUrl) {
        const grpName = job.groupName || 'Group FB';
        parts.push('<a class="link-btn btn-ghost link-btn-group" href="' + escapeHtml(job.groupUrl) + '" target="_blank" rel="noopener noreferrer" title="Mở group: ' + escapeHtml(grpName) + '"><span>👥</span><span class="link-ellipsis">' + escapeHtml(grpName) + '</span><span>↗</span></a>');
      }
      for (const phone of (job.phones || [])) {
        parts.push('<a class="link-btn btn-zalo" href="https://zalo.me/' + encodeURIComponent(phone) + '" target="_blank" rel="noopener noreferrer">💬 Zalo ' + escapeHtml(phone) + ' ↗</a>');
      }
      for (const email of (job.emails || [])) {
        const subject = encodeURIComponent('Ứng tuyển vị trí ' + (job.role || 'Developer') + ' - Ngô Quốc Đạt');
        parts.push('<a class="link-btn btn-mail link-btn-group" href="mailto:' + escapeHtml(email) + '?subject=' + subject + '" title="Gửi email tới ' + escapeHtml(email) + '"><span>✉️</span><span class="link-ellipsis">' + escapeHtml(email) + '</span></a>');
      }
      for (const ext of (job.externalUrls || []).slice(0, 2)) {
        parts.push('<a class="link-btn btn-ghost" href="' + escapeHtml(ext) + '" target="_blank" rel="noopener noreferrer">🌐 Link ngoài ↗</a>');
      }
      const imgCount = Array.isArray(job.imageUrls) ? job.imageUrls.length : 0;
      if (includeViewBtn) {
        if (imgCount > 0) {
          parts.push('<button class="link-btn btn-ghost" type="button" data-action="view" data-id="' + escapeHtml(job.id) + '">🖼️ Xem ' + imgCount + ' ảnh JD</button>');
        } else {
          parts.push('<button class="link-btn btn-ghost" type="button" data-action="view" data-id="' + escapeHtml(job.id) + '">📄 Xem full JD gốc</button>');
        }
      }
      return parts.join('');
    }

    function computeBatchesFromJobs() {
      const map = new Map();
      for (const j of state.jobs) {
        const bid = j.scanBatchId || '1970-01-01 00:00';
        const cur = map.get(bid) || {
          id: bid,
          label: j.scanBatchLabel || ('Đợt ' + bid),
          total: 0,
          newCount: 0,
          appliedCount: 0,
          watchingCount: 0,
          skippedCount: 0,
        };
        cur.total++;
        if (j.status === 'NEW') cur.newCount++;
        else if (j.status === 'APPLIED') cur.appliedCount++;
        else if (j.status === 'WATCHING') cur.watchingCount++;
        else if (j.status === 'SKIPPED') cur.skippedCount++;
        map.set(bid, cur);
      }
      const list = Array.from(map.values()).sort((a, b) => String(b.id).localeCompare(String(a.id)));
      state.batches = list;
      state.latestBatchId = list[0]?.id || '';
      return list;
    }

    function renderBatchSelect() {
      const sel = document.getElementById('batchSelect');
      if (!sel) return;
      const batches = computeBatchesFromJobs();
      const latest = batches[0];
      const opts = [
        '<option value="ALL">📡 Tất cả các đợt (' + batches.length + ' đợt)</option>',
      ];
      if (latest) {
        opts.push('<option value="LATEST">🔥 Chỉ đợt mới nhất (' + escapeHtml(latest.label) + ' · ' + latest.total + ' JD)</option>');
      }
      for (const b of batches) {
        opts.push('<option value="' + escapeHtml(b.id) + '">' + escapeHtml(b.label) + ' — ' + b.total + ' JD (' + b.newCount + ' NEW)</option>');
      }
      sel.innerHTML = opts.join('');
      const validValues = new Set(['ALL', 'LATEST', ...batches.map((b) => b.id)]);
      if (!validValues.has(state.batchFilter)) state.batchFilter = 'ALL';
      sel.value = state.batchFilter;
    }

    function formatCompactBatchText(job, isLatest) {
      const bid = String(job.scanBatchId || '');
      const m = bid.match(/^(\\d{4})-(\\d{2})-(\\d{2})\\s+(\\d{2}:\\d{2})$/);
      const hhmm = m ? m[4] : '';
      const ddmm = m ? (m[3] + '/' + m[2]) : '';
      if (isLatest) {
        return hhmm ? ('🔥 Mới · ' + hhmm) : '🔥 Mới quét';
      }
      if (hhmm && ddmm) return '🕒 ' + hhmm + ' (' + ddmm + ')';
      return '🕒 ' + (job.scanBatchLabel || bid || 'Đợt trước');
    }

    function batchBadgeHtml(job, compact = false) {
      const isLatest = Boolean(state.latestBatchId && job.scanBatchId === state.latestBatchId);
      const fullLabel = job.scanBatchLabel || job.scanBatchId || 'Đợt trước';
      if (compact) {
        return '<span class="' + (isLatest ? 'batch-pill-latest' : 'batch-pill') + '" title="' + escapeHtml(fullLabel) + '">' +
          escapeHtml(formatCompactBatchText(job, isLatest)) +
        '</span>';
      }
      if (isLatest) {
        return '<span class="batch-pill-latest">🔥 MỚI QUÉT · ' + escapeHtml(fullLabel) + '</span>';
      }
      return '<span class="batch-pill">🕒 ' + escapeHtml(fullLabel) + '</span>';
    }

    function renderCardHtml(j) {
      const isLatest = Boolean(state.latestBatchId && j.scanBatchId === state.latestBatchId);
      const groupBadge = j.groupName
        ? '<span class="id-badge" title="' + escapeHtml(j.groupName) + '">' + escapeHtml(j.groupName.slice(0, 32)) + (j.groupName.length > 32 ? '…' : '') + '</span>'
        : '';
      return '<article class="job-card ' + (isLatest ? 'latest-batch' : '') + '" data-id="' + escapeHtml(j.id) + '">' +
        '<div class="card-top">' +
          '<div class="badge-group">' +
            '<span class="id-badge">' + escapeHtml(j.id) + '</span>' +
            '<span class="status-badge status-' + escapeHtml(j.status) + '">' + escapeHtml(statusLabel(j.status)) + '</span>' +
            batchBadgeHtml(j) +
            groupBadge +
          '</div>' +
          '<span class="score-pill ' + scoreClass(j.score) + '">' + escapeHtml(j.score) + ' / 5</span>' +
        '</div>' +
        '<div>' +
          '<h3 class="job-title">' + escapeHtml(j.role) + '</h3>' +
          '<div class="job-company">' + escapeHtml(j.company) + '</div>' +
        '</div>' +
        '<div class="meta-row">' +
          '<span>📅 ' + escapeHtml(j.date || '—') + '</span>' +
          '<span>⏳ YoE: ' + escapeHtml(j.yoe_hint || '—') + '</span>' +
          '<span>📍 ' + escapeHtml(j.location_salary || '—') + '</span>' +
        '</div>' +
        '<div class="summary-box">' + escapeHtml(j.summary || '—') + '</div>' +
        (Array.isArray(j.imageUrls) && j.imageUrls.length > 0
          ? '<div class="card-thumbs">' +
              j.imageUrls.slice(0, 3).map((u, idx) =>
                '<a class="card-thumb-link" href="' + escapeHtml(u) + '" target="_blank" rel="noopener noreferrer" title="Xem ảnh JD ' + (idx + 1) + '">' +
                  '<img class="card-thumb-img" src="' + escapeHtml(u) + '" loading="lazy" alt="JD Image" />' +
                '</a>'
              ).join('') +
            '</div>'
          : '') +
        '<div class="links-bar">' + buildLinksHtml(j, true) + '</div>' +
        '<div class="note-row">' +
          '<input class="note-input" type="text" data-note-for="' + escapeHtml(j.id) + '" value="' + escapeHtml(j.note || '') + '" placeholder="Thêm ghi chú cá nhân (đã nhắn Zalo, chờ phản hồi...)" />' +
          '<button class="link-btn btn-ghost" type="button" data-action="save-note" data-id="' + escapeHtml(j.id) + '">💾 Lưu</button>' +
        '</div>' +
        '<div class="actions-row">' +
          '<button type="button" class="act-btn act-apply ' + (j.status === 'APPLIED' ? 'current' : '') + '" data-action="apply" data-id="' + escapeHtml(j.id) + '">✅ Đã Apply</button>' +
          '<button type="button" class="act-btn act-watch ' + (j.status === 'WATCHING' ? 'current' : '') + '" data-action="watch" data-id="' + escapeHtml(j.id) + '">⏳ Theo dõi</button>' +
          '<button type="button" class="act-btn act-skip ' + (j.status === 'SKIPPED' ? 'current' : '') + '" data-action="skip" data-id="' + escapeHtml(j.id) + '">❌ Bỏ qua</button>' +
          '<button type="button" class="act-btn act-block" data-action="block" data-id="' + escapeHtml(j.id) + '" title="Chuyển SKIPPED và chặn SĐT/Email HR ở các lần quét sau">🚫 Skip + Chặn HR</button>' +
        '</div>' +
      '</article>';
    }

    function getFilteredJobs() {
      const q = state.search.trim().toLowerCase();
      let list = state.jobs.filter((j) => {
        if (state.activeTab === 'ACTIVE') {
          if (j.status === 'SKIPPED') return false;
        } else if (state.activeTab !== 'ALL' && state.activeTab !== 'BLOCKED' && j.status !== state.activeTab) {
          return false;
        }
        if (state.batchFilter === 'LATEST' && state.latestBatchId && j.scanBatchId !== state.latestBatchId) return false;
        if (state.batchFilter !== 'ALL' && state.batchFilter !== 'LATEST' && j.scanBatchId !== state.batchFilter) return false;
        if (Number(j.score || 0) < state.minScore) return false;
        if (q) {
          const hay = [j.id, j.company, j.role, j.location_salary, j.contacts, j.summary, j.note, j.groupName, j.scanBatchLabel].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      list.sort((a, b) => {
        if (state.sort === 'batch_desc') {
          const bd = String(b.scanBatchId || '').localeCompare(String(a.scanBatchId || ''));
          if (bd !== 0) return bd;
        } else if (state.sort === 'date_desc') {
          const d = String(b.date || '').localeCompare(String(a.date || ''));
          if (d !== 0) return d;
        } else if (state.sort === 'id_asc') {
          return String(a.id).localeCompare(String(b.id));
        }
        const diff = Number(b.score || 0) - Number(a.score || 0);
        if (diff !== 0) return diff;
        return String(a.id).localeCompare(String(b.id));
      });
      return list;
    }

    function groupJobsByBatch(items) {
      const groupsMap = new Map();
      for (const j of items) {
        const bid = j.scanBatchId || '1970-01-01 00:00';
        if (!groupsMap.has(bid)) {
          groupsMap.set(bid, { id: bid, label: j.scanBatchLabel || ('Đợt ' + bid), items: [] });
        }
        groupsMap.get(bid).items.push(j);
      }
      return Array.from(groupsMap.values()).sort((a, b) => String(b.id).localeCompare(String(a.id)));
    }

    function renderBatchHeaderHtml(g) {
      const isLatest = Boolean(state.latestBatchId && g.id === state.latestBatchId);
      const nNew = g.items.filter((x) => x.status === 'NEW').length;
      const nWatch = g.items.filter((x) => x.status === 'WATCHING').length;
      const nApp = g.items.filter((x) => x.status === 'APPLIED').length;
      const nSkip = g.items.filter((x) => x.status === 'SKIPPED').length;
      return '<div class="batch-header ' + (isLatest ? 'latest-batch-header' : '') + '">' +
        '<div class="batch-title-wrap">' +
          '<span>📡 ' + escapeHtml(g.label) + '</span>' +
          (isLatest ? '<span class="batch-pill-latest">🔥 ĐỢT MỚI NHẤT</span>' : '') +
        '</div>' +
        '<div class="batch-meta">' +
          '<span>Tổng: <strong>' + g.items.length + ' JD</strong></span>' +
          '<span>🆕 NEW: <strong>' + nNew + '</strong></span>' +
          (nWatch > 0 ? '<span>⏳ Watch: <strong>' + nWatch + '</strong></span>' : '') +
          '<span>✅ Applied: <strong>' + nApp + '</strong></span>' +
          (nSkip > 0 ? '<span>❌ Skip: <strong>' + nSkip + '</strong></span>' : '') +
        '</div>' +
      '</div>';
    }

    function renderTableHtml(items) {
      return '<div class="table-wrap"><table class="jd-table">' +
        '<colgroup>' +
          '<col class="col-id" />' +
          '<col class="col-score" />' +
          '<col class="col-role" />' +
          '<col class="col-loc" />' +
          '<col class="col-links" />' +
          '<col class="col-actions" />' +
        '</colgroup>' +
        '<thead><tr>' +
          '<th>Mã &amp; Đợt quét</th><th>Điểm</th><th>Vị trí &amp; Công ty</th><th>Lương / Địa điểm</th><th>Link FB &amp; Liên hệ</th><th>Ghi chú &amp; Thao tác</th>' +
        '</tr></thead><tbody>' +
        items.map((j) => {
          const isLatest = Boolean(state.latestBatchId && j.scanBatchId === state.latestBatchId);
          const noteText = j.note || '';
          return '<tr class="' + (isLatest ? 'latest-batch-row' : '') + '">' +
            '<td class="col-id"><div class="table-id-stack">' +
              '<span class="id-badge">' + escapeHtml(j.id) + '</span>' +
              '<span class="status-badge status-' + escapeHtml(j.status) + '">' + escapeHtml(statusLabel(j.status)) + '</span>' +
              batchBadgeHtml(j, true) +
            '</div></td>' +
            '<td class="col-score"><span class="score-pill ' + scoreClass(j.score) + '">' + escapeHtml(j.score) + '/5</span></td>' +
            '<td class="col-role">' +
              '<div class="table-role">' + escapeHtml(j.role) + '</div>' +
              '<div class="table-company">' + escapeHtml(j.company) + '</div>' +
              '<div class="table-meta-sub">⏳ YoE: ' + escapeHtml(j.yoe_hint || '—') + ' · 📅 ' + escapeHtml(j.date || '—') + '</div>' +
              (j.summary ? '<div class="table-summary-preview" title="' + escapeHtml(j.summary) + '">' + escapeHtml(j.summary) + '</div>' : '') +
            '</td>' +
            '<td class="col-loc">' + escapeHtml(j.location_salary || '—') + '</td>' +
            '<td class="col-links"><div class="table-links-bar">' + buildLinksHtml(j, true) + '</div></td>' +
            '<td class="col-actions">' +
              '<div class="table-note-preview ' + (noteText ? '' : 'table-note-empty') + '" title="' + escapeHtml(noteText || 'Chưa có ghi chú') + '">' +
                escapeHtml(noteText || 'Chưa có ghi chú — chọn trạng thái bên dưới') +
              '</div>' +
              '<div class="table-actions-grid">' +
                '<button type="button" class="act-btn act-apply' + (j.status === 'APPLIED' ? ' current' : '') + '" data-action="apply" data-id="' + escapeHtml(j.id) + '">✅ Apply</button>' +
                '<button type="button" class="act-btn act-watch' + (j.status === 'WATCHING' ? ' current' : '') + '" data-action="watch" data-id="' + escapeHtml(j.id) + '">⏳ Watch</button>' +
                '<button type="button" class="act-btn act-skip' + (j.status === 'SKIPPED' ? ' current' : '') + '" data-action="skip" data-id="' + escapeHtml(j.id) + '">❌ Skip</button>' +
              '</div>' +
            '</td>' +
          '</tr>';
        }).join('') +
        '</tbody></table></div>';
    }

    function render() {
      renderRadarPanel();
      renderBatchSelect();
      const counts = {
        ACTIVE: state.jobs.filter((j) => j.status !== 'SKIPPED').length,
        NEW: state.jobs.filter((j) => j.status === 'NEW').length,
        WATCHING: state.jobs.filter((j) => j.status === 'WATCHING').length,
        APPLIED: state.jobs.filter((j) => j.status === 'APPLIED').length,
        SKIPPED: state.jobs.filter((j) => j.status === 'SKIPPED').length,
        ALL: state.jobs.length,
        BLOCKED: state.blockedContacts.length,
      };

      const st = state.stats || {};
      const genTime = st.generatedAt ? new Date(st.generatedAt).toLocaleString('vi-VN') : '—';
      document.getElementById('telemetryBar').innerHTML =
        '<div class="telemetry-pills">' +
          '<span>🗂️ Phạm vi: <strong>Quét trực tiếp ' + escapeHtml(st.configuredGroups || 105) + ' FB Groups</strong></span>' +
          '<span>🛡️ Cache 4 tầng: <strong>' + escapeHtml(st.seenPostsTotal || 0) + '</strong> bài đã quét · <strong>' + escapeHtml(st.seenUniqueJdsTotal || 0) + '</strong> JD unique</span>' +
          '<span>⏱️ Khi mở máy: <strong>Tự quét bù thời gian tắt máy (tối đa 96h)</strong></span>' +
        '</div>' +
        '<span>Cập nhật: <strong>' + escapeHtml(genTime) + '</strong></span>';

      const kpis = [
        { key: 'ACTIVE', label: '🎯 Đáng chú ý', value: counts.ACTIVE },
        { key: 'NEW', label: '🆕 Chờ duyệt (NEW)', value: counts.NEW },
        { key: 'WATCHING', label: '⏳ Theo dõi (WATCHING)', value: counts.WATCHING },
        { key: 'APPLIED', label: '✅ Đã Apply', value: counts.APPLIED },
        { key: 'SKIPPED', label: '❌ Đã Bỏ qua', value: counts.SKIPPED },
        { key: 'ALL', label: '📋 Tất cả JD', value: counts.ALL },
        { key: 'BLOCKED', label: '🚫 Contact đã chặn', value: counts.BLOCKED },
      ];
      document.getElementById('kpiGrid').innerHTML = kpis.map((k) =>
        '<button type="button" class="kpi-card ' + (state.activeTab === k.key ? 'active' : '') + '" data-tab="' + k.key + '">' +
          '<div class="kpi-label">' + escapeHtml(k.label) + '</div>' +
          '<div class="kpi-value">' + escapeHtml(k.value) + '</div>' +
        '</button>'
      ).join('');

      document.querySelectorAll('#statusTabs .tab-btn').forEach((btn) => {
        const key = btn.getAttribute('data-tab');
        btn.classList.toggle('active', key === state.activeTab);
      });

      const contentEl = document.getElementById('contentArea');

      if (state.activeTab === 'BLOCKED') {
        if (state.blockedContacts.length === 0) {
          contentEl.innerHTML = '<div class="empty-state">Chưa có email hoặc SĐT HR nào trong danh sách chặn (<code>data/fb-blocked-contacts.tsv</code>).<br/>Bấm <strong>🚫 Skip + Chặn HR</strong> trên một JD bất kỳ để chặn tự động các bài đăng lại.</div>';
          return;
        }
        contentEl.innerHTML =
          '<div class="table-wrap"><table><thead><tr><th>Contact Pattern</th><th>Lý do</th><th>Ngày chặn</th></tr></thead><tbody>' +
          state.blockedContacts.map((b) =>
            '<tr><td><code>' + escapeHtml(b.pattern) + '</code></td><td>' + escapeHtml(b.reason || '—') + '</td><td>' + escapeHtml(b.date || '—') + '</td></tr>'
          ).join('') +
          '</tbody></table></div>';
        return;
      }

      const filtered = getFilteredJobs();
      if (filtered.length === 0) {
        const tip = state.activeTab === 'ACTIVE'
          ? '<br/><small>Mẹo: Bấm tab <strong>📋 Tất cả</strong> hoặc <strong>❌ Bỏ qua</strong> để xem các bài đã Skip.</small>'
          : '';
        contentEl.innerHTML = '<div class="empty-state">Không có JD nào khớp bộ lọc hiện tại.' + tip + '</div>';
        return;
      }

      if (state.groupByBatch) {
        const orderedGroups = groupJobsByBatch(filtered);
        contentEl.innerHTML = orderedGroups.map((g) =>
          '<section class="batch-section">' +
            renderBatchHeaderHtml(g) +
            (state.viewMode === 'table'
              ? renderTableHtml(g.items)
              : '<div class="cards-grid">' + g.items.map(renderCardHtml).join('') + '</div>') +
          '</section>'
        ).join('');
        return;
      }

      contentEl.innerHTML = state.viewMode === 'table'
        ? renderTableHtml(filtered)
        : '<div class="cards-grid">' + filtered.map(renderCardHtml).join('') + '</div>';
    }

    // Delegated UI events
    document.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('[data-tab]');
      if (tabBtn) {
        state.activeTab = tabBtn.getAttribute('data-tab');
        render();
        return;
      }

      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      const action = actionEl.getAttribute('data-action');
      const id = actionEl.getAttribute('data-id');
      const noteInput = document.querySelector('[data-note-for="' + id + '"]');
      const noteVal = noteInput ? noteInput.value.trim() : undefined;

      if (action === 'view') openModal(id);
      else if (action === 'apply') updateJob(id, 'APPLIED', noteVal);
      else if (action === 'watch') updateJob(id, 'WATCHING', noteVal);
      else if (action === 'skip') updateJob(id, 'SKIPPED', noteVal, false);
      else if (action === 'block') updateJob(id, 'SKIPPED', noteVal || 'Bỏ qua & chặn contact HR', true);
      else if (action === 'save-note') {
        const job = state.jobs.find((j) => j.id === id);
        if (job) updateJob(id, job.status, noteVal || '');
      }
    });

    document.getElementById('searchInput').addEventListener('input', (e) => {
      state.search = e.target.value;
      render();
    });
    document.getElementById('batchSelect').addEventListener('change', (e) => {
      state.batchFilter = e.target.value;
      render();
    });
    document.getElementById('groupBatchToggleBtn').addEventListener('click', (e) => {
      state.groupByBatch = !state.groupByBatch;
      e.target.textContent = state.groupByBatch ? '🗂️ Nhóm theo Đợt: BẬT' : '🗂️ Nhóm theo Đợt: TẮT';
      render();
    });
    document.getElementById('minScoreSelect').addEventListener('change', (e) => {
      state.minScore = Number(e.target.value || 0);
      render();
    });
    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      render();
    });
    document.getElementById('viewToggleBtn').addEventListener('click', (e) => {
      state.viewMode = state.viewMode === 'cards' ? 'table' : 'cards';
      e.target.textContent = state.viewMode === 'cards' ? '📋 Chế độ Bảng' : '🗂️ Chế độ Thẻ';
      render();
    });
    document.getElementById('refreshBtn').addEventListener('click', () => probeServerAndSync());
    document.getElementById('modalCloseBtn').addEventListener('click', () => {
      document.getElementById('jdModalBackdrop').classList.remove('open');
    });
    document.getElementById('jdModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'jdModalBackdrop') e.target.classList.remove('open');
    });
    document.getElementById('toastCopyBtn').addEventListener('click', () => {
      if (state.lastCliCmd) copyText(state.lastCliCmd, 'lệnh CLI');
    });

    render();
    probeServerAndSync();

    setInterval(() => {
      renderRadarPanel();
    }, 1000);

    let pollTick = 0;
    setInterval(() => {
      pollTick++;
      if (state.runtime?.isScanning || pollTick % 6 === 0) {
        pollRuntimeOnly();
      }
    }, 3000);
  </script>
</body>
</html>
`;
}

/**
 * Start a lightweight local HTTP server with CORS enabled, live hourly background scan scheduler,
 * startup auto-scan trigger, and 1-click browser persistence into `data/fb-jobs.tsv`.
 *
 * @param {string} [dataRoot]
 * @param {{
 *   port?: number,
 *   maxRetries?: number,
 *   autoScan?: boolean,
 *   scanOnStart?: boolean,
 *   forceScanOnStart?: boolean,
 *   intervalMinutes?: number,
 * }} [opts]
 */
export async function startFbDashboardServer(dataRoot = getCareerOpsRoot(), opts = {}) {
  const { loadFbJobs, loadBlockedContacts, updateFbJobStatus, autoIngestInboxToTracker } = await import('./fb-tracker.mjs');
  const startPort = Number(opts.port ?? 4321);
  const maxRetries = Number(opts.maxRetries ?? 5);
  const intervalMinutes = Number(opts.intervalMinutes ?? 180);
  const autoScanEnabled = opts.autoScan !== undefined ? Boolean(opts.autoScan) : true;
  const scanOnStart = Boolean(opts.scanOnStart);
  const forceScanOnStart = Boolean(opts.forceScanOnStart);

  const initialRuntime = loadRuntimeSnapshot(dataRoot, { autoScanEnabled, intervalMinutes });
  /** @type {Record<string, any>} */
  const runtime = {
    ...initialRuntime,
    pid: process.pid,
    serverStartedAt: new Date().toISOString(),
    isScanning: false,
    scanPhase: 'idle',
    currentRunStartedAt: null,
    autoScanEnabled,
    intervalMinutes: initialRuntime.intervalMinutes || intervalMinutes,
    scanOnStart,
  };
  const getIntervalMs = () => Math.max(30, Number(runtime.intervalMinutes || 180)) * 60_000;
  saveRuntimeSnapshot(dataRoot, runtime);

  /**
   * Spawn `scan-fb-groups.mjs --all --include-search --concurrency 3 --max-age-hours 24`,
   * run automatic rule-based scoring/upsert from `fb-jd-inbox.jsonl`, and update runtime JSON.
   *
   * @param {string} triggerReason
   */
  const triggerRadarScan = (triggerReason) => {
    if (runtime.isScanning) {
      return { started: false, reason: 'already_running', runtime };
    }
    const gapHours = runtime.lastRunFinishedAt
      ? Math.ceil((Date.now() - Date.parse(runtime.lastRunFinishedAt)) / 3_600_000) + 6
      : 24;
    const dynamicMaxAgeHours = Math.max(24, Math.min(96, Number.isFinite(gapHours) ? gapHours : 24));

    const groupCount = countConfiguredGroups(dataRoot) || 105;
    const startedAtIso = new Date().toISOString();
    const runBatchId = toLocalBatchId(startedAtIso);
    runtime.isScanning = true;
    runtime.scanPhase = 'Đang mở Chrome quét trực tiếp ' + groupCount + ' FB Groups (bù khoảng nghỉ ' + dynamicMaxAgeHours + 'h)...';
    runtime.currentRunStartedAt = startedAtIso;
    runtime.lastRunTrigger = triggerReason;
    saveRuntimeSnapshot(dataRoot, runtime);

    const child = spawn(
      process.execPath,
      [
        join(dataRoot, 'local', 'fb-groups', 'scan-fb-groups.mjs'),
        '--all',
        '--concurrency',
        '3',
        '--max-age-hours',
        String(dynamicMaxAgeHours),
      ],
      {
        cwd: dataRoot,
        stdio: ['ignore', 'pipe', 'pipe'],
      },
    );

    let stdoutBuf = '';
    let stderrBuf = '';
    child.stdout?.on('data', (chunk) => {
      stdoutBuf += String(chunk);
    });
    child.stderr?.on('data', (chunk) => {
      stderrBuf += String(chunk);
    });

    const finalizeScan = (exitCode) => {
      let scanStats = {};
      const jsonStart = stdoutBuf.lastIndexOf('\n{');
      const candidateJson = jsonStart >= 0 ? stdoutBuf.slice(jsonStart).trim() : stdoutBuf.trim();
      try {
        scanStats = JSON.parse(candidateJson);
      } catch {
        scanStats = {};
      }

      runtime.scanPhase = 'Đang chấm điểm & cập nhật bảng JD...';
      saveRuntimeSnapshot(dataRoot, runtime);

      let ingestRes = { processed: 0, upsertedNew: 0, discarded: 0 };
      try {
        ingestRes = autoIngestInboxToTracker(dataRoot, { batchId: runBatchId });
      } catch (err) {
        stderrBuf += `\nautoIngest error: ${String(/** @type {any} */ (err)?.message || err)}`;
      }

      const finishedIso = new Date().toISOString();
      const startedIso = runtime.currentRunStartedAt;
      runtime.lastRunStartedAt = startedIso;
      runtime.lastRunFinishedAt = finishedIso;
      runtime.currentRunStartedAt = null;
      runtime.isScanning = false;
      runtime.scanPhase = 'idle';
      runtime.lastRunStatus = exitCode === 0 ? 'ok' : (exitCode === 2 ? 'auth_required' : 'error');
      const cleanErr = stderrBuf.trim().slice(-300);
      runtime.lastRunSummary = {
        groupsScanned: scanStats.groupsScanned ?? 0,
        articlesInspected: scanStats.articlesInspected ?? 0,
        acceptedNewJds: scanStats.acceptedNewJds ?? 0,
        upsertedNew: ingestRes.upsertedNew,
        discarded: ingestRes.discarded,
        windowHours: dynamicMaxAgeHours,
        exitCode,
        ...(exitCode !== 0 && cleanErr ? { lastError: cleanErr } : {}),
      };
      const shouldRetryStartup =
        (triggerReason === 'startup_boot' || triggerReason === 'force_startup') &&
        (exitCode !== 0 || (scanStats.groupsScanned ?? 0) === 0);
      runtime.nextScheduledRunAt = new Date(
        Date.now() + (shouldRetryStartup ? 60_000 : getIntervalMs()),
      ).toISOString();
      if (shouldRetryStartup) {
        const retryTimer = setTimeout(() => {
          if (!runtime.isScanning) {
            triggerRadarScan('startup_boot_retry');
          }
        }, 60_000);
        retryTimer.unref?.();
      }
      runtime.runHistory = [
        {
          startedAt: startedIso,
          finishedAt: finishedIso,
          trigger: triggerReason,
          status: runtime.lastRunStatus,
          ...runtime.lastRunSummary,
        },
        ...(Array.isArray(runtime.runHistory) ? runtime.runHistory : []),
      ].slice(0, 10);

      saveRuntimeSnapshot(dataRoot, runtime);
      try {
        renderFbDashboardHtml(dataRoot, {
          jobs: loadFbJobs(dataRoot),
          blockedContacts: loadBlockedContacts(dataRoot),
          runtime,
        });
      } catch {
        // ignore dashboard render errors
      }
    };

    child.on('close', (code) => {
      finalizeScan(code ?? 1);
    });
    child.on('error', () => {
      finalizeScan(1);
    });

    return { started: true, runtime };
  };

  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  /**
   * Attempt to bind on `port`, retrying `port + 1` on `EADDRINUSE`.
   * @param {number} port
   * @param {number} attempt
   */
  const tryListen = (port, attempt) =>
    new Promise((resolve, reject) => {
      let scheduleTimer = /** @type {ReturnType<typeof setInterval> | null} */ (null);
      let startupTimer = /** @type {ReturnType<typeof setTimeout> | null} */ (null);

      const server = createServer((req, res) => {
        if (req.method === 'OPTIONS') {
          res.writeHead(204, corsHeaders);
          res.end();
          return;
        }

        const reqUrl = new URL(req.url || '/', `http://127.0.0.1:${port}`);

        if (req.method === 'GET' && (reqUrl.pathname === '/' || reqUrl.pathname === '/index.html' || reqUrl.pathname === '/fb-jd-dashboard.html')) {
          const jobs = loadFbJobs(dataRoot);
          const blockedContacts = loadBlockedContacts(dataRoot);
          renderFbDashboardHtml(dataRoot, { jobs, blockedContacts, defaultPort: port, runtime });
          const html = readFileSync(join(dataRoot, 'data', 'fb-jd-dashboard.html'), 'utf-8');
          res.writeHead(200, { ...corsHeaders, 'Content-Type': 'text/html; charset=utf-8' });
          res.end(html);
          return;
        }

        if (req.method === 'GET' && reqUrl.pathname === '/api/jobs') {
          const jobs = loadFbJobs(dataRoot);
          const blockedContacts = loadBlockedContacts(dataRoot);
          const payload = buildDashboardPayload(dataRoot, { jobs, blockedContacts, defaultPort: port, runtime });
          res.writeHead(200, { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ status: 'ok', ...payload }));
          return;
        }

        if (req.method === 'GET' && reqUrl.pathname === '/api/runtime') {
          res.writeHead(200, { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ status: 'ok', runtime }));
          return;
        }

        if (req.method === 'POST' && reqUrl.pathname === '/api/scan-now') {
          const triggered = triggerRadarScan('manual_web_button');
          res.writeHead(200, { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ status: triggered.started ? 'started' : 'already_running', runtime: triggered.runtime }));
          return;
        }

        if (req.method === 'POST' && reqUrl.pathname === '/api/toggle-autoscan') {
          runtime.autoScanEnabled = !runtime.autoScanEnabled;
          if (runtime.autoScanEnabled && (!runtime.nextScheduledRunAt || Date.parse(runtime.nextScheduledRunAt) <= Date.now())) {
            runtime.nextScheduledRunAt = new Date(Date.now() + getIntervalMs()).toISOString();
          }
          saveRuntimeSnapshot(dataRoot, runtime);
          res.writeHead(200, { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ status: 'ok', runtime }));
          return;
        }

        if (req.method === 'POST' && reqUrl.pathname === '/api/set-interval') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
            if (body.length > 16_384) req.destroy();
          });
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body || '{}');
              const val = Number(parsed.intervalMinutes);
              if (!Number.isFinite(val) || val < 30 || val > 1440) {
                res.writeHead(400, { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ status: 'error', error: 'Invalid intervalMinutes (expected 30..1440)' }));
                return;
              }
              runtime.intervalMinutes = Math.round(val);
              const baseMs = runtime.lastRunFinishedAt ? Date.parse(runtime.lastRunFinishedAt) : Date.now();
              const nextMs = Number.isFinite(baseMs)
                ? Math.max(Date.now() + 60_000, baseMs + getIntervalMs())
                : Date.now() + getIntervalMs();
              runtime.nextScheduledRunAt = new Date(nextMs).toISOString();
              saveRuntimeSnapshot(dataRoot, runtime);
              res.writeHead(200, { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
              res.end(JSON.stringify({ status: 'ok', runtime }));
            } catch (err) {
              res.writeHead(400, { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
              res.end(JSON.stringify({ status: 'error', error: String(/** @type {any} */ (err)?.message || err) }));
            }
          });
          return;
        }

        if (req.method === 'POST' && reqUrl.pathname === '/api/status') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
            if (body.length > 65_536) req.destroy();
          });
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body || '{}');
              const id = String(parsed.id || '').trim();
              const status = String(parsed.status || '').trim().toUpperCase();
              const note = parsed.note !== undefined ? String(parsed.note) : '';
              const blockContact = Boolean(parsed.blockContact);
              if (!id || !status) {
                res.writeHead(400, { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ status: 'error', error: 'Missing id or status' }));
                return;
              }
              const result = updateFbJobStatus(dataRoot, [id], /** @type {any} */ (status), { note, blockContact });
              if (result.notFound.length > 0 && result.updated.length === 0) {
                res.writeHead(404, { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ status: 'not_found', notFound: result.notFound }));
                return;
              }
              res.writeHead(200, { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
              res.end(JSON.stringify({ status: 'ok', ...result }));
            } catch (err) {
              res.writeHead(400, { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
              res.end(JSON.stringify({ status: 'error', error: String(/** @type {any} */ (err)?.message || err) }));
            }
          });
          return;
        }

        res.writeHead(404, { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ status: 'not_found' }));
      });

      server.on('close', () => {
        if (scheduleTimer) clearInterval(scheduleTimer);
        if (startupTimer) clearTimeout(startupTimer);
      });

      server.once('error', (err) => {
        if (/** @type {any} */ (err).code === 'EADDRINUSE' && attempt < maxRetries) {
          resolve(tryListen(port + 1, attempt + 1));
        } else {
          reject(err);
        }
      });

      server.listen(port, '127.0.0.1', () => {
        const url = `http://127.0.0.1:${port}`;
        renderFbDashboardHtml(dataRoot, {
          jobs: loadFbJobs(dataRoot),
          blockedContacts: loadBlockedContacts(dataRoot),
          defaultPort: port,
          runtime,
        });

        scheduleTimer = setInterval(() => {
          if (
            runtime.autoScanEnabled &&
            !runtime.isScanning &&
            runtime.nextScheduledRunAt &&
            Date.now() >= Date.parse(runtime.nextScheduledRunAt)
          ) {
            triggerRadarScan('hourly_schedule');
          }
        }, 30_000);

        const ageSinceLastMs = runtime.lastRunFinishedAt
          ? (Date.now() - Date.parse(runtime.lastRunFinishedAt))
          : Infinity;
        if (forceScanOnStart || (scanOnStart && (!Number.isFinite(ageSinceLastMs) || ageSinceLastMs > 45 * 60_000))) {
          runtime.nextScheduledRunAt = new Date(Date.now() + getIntervalMs()).toISOString();
          saveRuntimeSnapshot(dataRoot, runtime);
          startupTimer = setTimeout(() => {
            if (!runtime.isScanning) {
              triggerRadarScan(forceScanOnStart ? 'force_startup' : 'startup_boot');
            }
          }, 20_000);
        }

        console.log(JSON.stringify({ status: 'listening', port, url, api: `${url}/api/jobs`, runtimeApi: `${url}/api/runtime`, autoScanEnabled: runtime.autoScanEnabled, scanOnStart }));
        resolve({ server, port, url, runtime, triggerRadarScan });
      });
    });

  return tryListen(startPort, 0);
}
