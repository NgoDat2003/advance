#!/usr/bin/env node
// @ts-check
/**
 * fb-tracker.mjs — Stateful JD lifecycle tracker (`NEW`, `WATCHING`, `APPLIED`, `SKIPPED`)
 * and blocked-contact ledger for local Facebook Group & Search job scanning.
 *
 * Persists user-layer state in:
 *   - `data/fb-jobs.tsv`
 *   - `data/fb-blocked-contacts.tsv`
 *   - `data/fb-shortlist.md` (rendered view)
 */

import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { getCareerOpsRoot } from '../../path-resolver.mjs';
import { flagValue, hasFlag, validateFlags } from '../../lib/cli-flags.mjs';
import { isMainModule } from '../../lib/is-main-module.mjs';
import { localToday } from '../../lib/local-today.mjs';
import { extractContactsAndLinks, extractNormalizedContacts } from './fb-jd-filter.mjs';
import { renderFbDashboardHtml, startFbDashboardServer } from './fb-dashboard.mjs';

export const VALID_STATUSES = new Set(['NEW', 'WATCHING', 'APPLIED', 'SKIPPED']);

export const JOBS_COLUMNS = [
  'id',
  'status',
  'score',
  'date',
  'company',
  'role',
  'yoe_hint',
  'location_salary',
  'contacts',
  'permalink',
  'jd_file',
  'post_key',
  'summary',
  'note',
  'updated_at',
  'scan_batch',
];

export const BLOCKED_COLUMNS = ['pattern', 'reason', 'date'];

const SUBCOMMANDS = new Set(['list', 'upsert', 'apply', 'skip', 'watch', 'render', 'seed-initial', 'serve']);

const USAGE = `Usage:
  node local/fb-groups/fb-tracker.mjs list [--status NEW|WATCHING|APPLIED|SKIPPED] [--json] [--data-root <dir>]
  node local/fb-groups/fb-tracker.mjs upsert (--json '<payload>' | --file <path>) [--data-root <dir>]
  node local/fb-groups/fb-tracker.mjs apply <FB-ID...> [--note "..."] [--json] [--data-root <dir>]
  node local/fb-groups/fb-tracker.mjs watch <FB-ID...> [--note "..."] [--json] [--data-root <dir>]
  node local/fb-groups/fb-tracker.mjs skip <FB-ID...> [--reason "..."] [--block-contact] [--pattern "..."] [--json] [--data-root <dir>]
  node local/fb-groups/fb-tracker.mjs render [--json] [--data-root <dir>]
  node local/fb-groups/fb-tracker.mjs seed-initial [--json] [--data-root <dir>]
  node local/fb-groups/fb-tracker.mjs serve [--port 4321] [--auto-scan] [--scan-on-start] [--force-scan-on-start] [--interval-min 60] [--data-root <dir>]
`;

/**
 * Sanitize a cell so tabs/newlines never corrupt TSV structure.
 * @param {unknown} value
 * @returns {string}
 */
function sanitizeCell(value) {
  return String(value ?? '')
    .replace(/[\t\r\n]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Normalize text for company+role fuzzy matching.
 * @param {string} value
 * @returns {string}
 */
function normalizeMatchKey(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Format contacts whether given as string or `{ emails, phones, externalUrls }`.
 * @param {unknown} contacts
 * @returns {string}
 */
function formatContactsInput(contacts) {
  if (!contacts) return '';
  if (typeof contacts === 'string') return sanitizeCell(contacts);
  if (typeof contacts === 'object') {
    const obj = /** @type {{ emails?: string[], phones?: string[], externalUrls?: string[], raw?: string }} */ (contacts);
    if (obj.raw) return sanitizeCell(obj.raw);
    const parts = [];
    if (Array.isArray(obj.emails) && obj.emails.length > 0) parts.push(`Email ${obj.emails.join(', ')}`);
    if (Array.isArray(obj.phones) && obj.phones.length > 0) parts.push(`Zalo/SĐT ${obj.phones.join(', ')}`);
    if (Array.isArray(obj.externalUrls) && obj.externalUrls.length > 0) parts.push(obj.externalUrls.join(', '));
    return sanitizeCell(parts.join(' · '));
  }
  return '';
}

/**
 * Normalize an ISO timestamp or string into local scan batch ID `"YYYY-MM-DD HH:mm"`.
 * @param {string} [isoOrBatch]
 * @returns {string}
 */
export function formatScanBatchId(isoOrBatch) {
  const raw = String(isoOrBatch ?? '').trim();
  if (/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}$/.test(raw)) return raw;
  const d = raw ? new Date(raw) : new Date();
  if (Number.isNaN(d.getTime())) return `${localToday()} 00:00`;
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/**
 * Format `"YYYY-MM-DD HH:mm"` as `"Đợt HH:mm (DD/MM)"`.
 * @param {string} batchId
 * @returns {string}
 */
export function formatScanBatchLabel(batchId) {
  const clean = formatScanBatchId(batchId);
  const m = clean.match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}:\d{2})$/);
  if (!m) return `Đợt ${clean}`;
  return `Đợt ${m[4]} (${m[3]}/${m[2]})`;
}

/**
 * Resolve tracker file paths inside `dataRoot`.
 * @param {string} dataRoot
 */
function getPaths(dataRoot) {
  return {
    jobsPath: join(dataRoot, 'data', 'fb-jobs.tsv'),
    blockedPath: join(dataRoot, 'data', 'fb-blocked-contacts.tsv'),
    shortlistPath: join(dataRoot, 'data', 'fb-shortlist.md'),
  };
}

/**
 * Load all tracked FB jobs from `data/fb-jobs.tsv`.
 * @param {string} [dataRoot]
 * @returns {Array<Record<string, string>>}
 */
export function loadFbJobs(dataRoot = getCareerOpsRoot()) {
  const { jobsPath } = getPaths(dataRoot);
  if (!existsSync(jobsPath)) return [];
  const lines = readFileSync(jobsPath, 'utf-8').split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return [];

  const firstParts = lines[0].split('\t');
  const hasHeader = firstParts[0] === 'id' && firstParts.includes('status');
  const columns = hasHeader ? firstParts : JOBS_COLUMNS;
  const startIdx = hasHeader ? 1 : 0;

  const rows = [];
  for (let i = startIdx; i < lines.length; i++) {
    const parts = lines[i].split('\t');
    /** @type {Record<string, string>} */
    const row = {};
    for (let c = 0; c < JOBS_COLUMNS.length; c++) {
      const colName = JOBS_COLUMNS[c];
      const idx = columns.indexOf(colName);
      row[colName] = idx >= 0 ? (parts[idx] ?? '').trim() : (parts[c] ?? '').trim();
    }
    if (!row.id) continue;
    if (!VALID_STATUSES.has(row.status)) row.status = 'NEW';
    rows.push(row);
  }
  return rows;
}

/**
 * Persist rows to `data/fb-jobs.tsv`.
 * @param {string} dataRoot
 * @param {Array<Record<string, string>>} rows
 */
export function saveFbJobs(dataRoot, rows) {
  const { jobsPath } = getPaths(dataRoot);
  mkdirSync(dirname(jobsPath), { recursive: true });
  const lines = [JOBS_COLUMNS.join('\t')];
  for (const row of rows) {
    lines.push(JOBS_COLUMNS.map((col) => sanitizeCell(row[col] ?? '')).join('\t'));
  }
  writeFileSync(jobsPath, `${lines.join('\n')}\n`, 'utf-8');
}

/**
 * Allocate the next sequential `FB-XXX` ID.
 * @param {Array<Record<string, string>>} rows
 * @returns {string}
 */
function nextJobId(rows) {
  let maxNum = 0;
  for (const row of rows) {
    const m = String(row.id || '').match(/^FB-(\d+)$/i);
    if (m) {
      const n = Number(m[1]);
      if (n > maxNum) maxNum = n;
    }
  }
  return `FB-${String(maxNum + 1).padStart(3, '0')}`;
}

/**
 * Load blocked contacts from `data/fb-blocked-contacts.tsv`.
 * @param {string} [dataRoot]
 * @returns {Array<{ pattern: string, reason: string, date: string }>}
 */
export function loadBlockedContacts(dataRoot = getCareerOpsRoot()) {
  const { blockedPath } = getPaths(dataRoot);
  if (!existsSync(blockedPath)) return [];
  const lines = readFileSync(blockedPath, 'utf-8').split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return [];
  const startIdx = lines[0].startsWith('pattern\t') ? 1 : 0;
  const entries = [];
  for (let i = startIdx; i < lines.length; i++) {
    const [pattern = '', reason = '', date = ''] = lines[i].split('\t');
    const cleanPattern = pattern.trim();
    if (!cleanPattern) continue;
    entries.push({
      pattern: cleanPattern,
      reason: reason.trim(),
      date: date.trim(),
    });
  }
  return entries;
}

/**
 * Append new blocked contact patterns cleanly (deduped case-insensitively).
 * @param {string} dataRoot
 * @param {string[]} patterns
 * @param {string} [reason]
 * @param {string} [date]
 * @returns {{ added: string[], total: number }}
 */
export function addBlockedContacts(dataRoot, patterns, reason = '', date = localToday()) {
  const { blockedPath } = getPaths(dataRoot);
  const existing = loadBlockedContacts(dataRoot);
  const seen = new Set(existing.map((e) => e.pattern.toLowerCase()));
  const added = [];

  for (const raw of patterns) {
    const p = sanitizeCell(raw).toLowerCase();
    if (!p || seen.has(p)) continue;
    seen.add(p);
    existing.push({
      pattern: p,
      reason: sanitizeCell(reason),
      date: sanitizeCell(date),
    });
    added.push(p);
  }

  mkdirSync(dirname(blockedPath), { recursive: true });
  const lines = [BLOCKED_COLUMNS.join('\t')];
  for (const item of existing) {
    lines.push(`${sanitizeCell(item.pattern)}\t${sanitizeCell(item.reason)}\t${sanitizeCell(item.date)}`);
  }
  writeFileSync(blockedPath, `${lines.join('\n')}\n`, 'utf-8');
  return { added, total: existing.length };
}

/**
 * Upsert one JD entry into `data/fb-jobs.tsv`.
 * Preserves existing `APPLIED`, `SKIPPED`, and `WATCHING` statuses on re-upsert unless `forceStatus: true`.
 *
 * @param {string} dataRoot
 * @param {Record<string, any>} item
 * @returns {{ action: 'inserted' | 'updated', row: Record<string, string> }}
 */
export function upsertFbJob(dataRoot, item) {
  const rows = loadFbJobs(dataRoot);
  const nowIso = new Date().toISOString();
  const today = localToday();

  const itemId = sanitizeCell(item.id).toUpperCase();
  const itemPostKey = sanitizeCell(item.post_key || item.postKey);
  const itemJdFile = sanitizeCell(item.jd_file || item.jdFile);
  const itemCompanyRoleKey = normalizeMatchKey(`${item.company || ''} ${item.role || ''}`);

  let existing = rows.find((r) => {
    if (itemId && r.id.toUpperCase() === itemId) return true;
    if (itemPostKey && r.post_key && r.post_key === itemPostKey) return true;
    if (itemJdFile && r.jd_file && r.jd_file === itemJdFile) return true;
    if (itemCompanyRoleKey && item.company && item.role) {
      const rowKey = normalizeMatchKey(`${r.company} ${r.role}`);
      if (rowKey === itemCompanyRoleKey) return true;
    }
    return false;
  });

  const normalizedScore = item.score !== undefined && item.score !== null && item.score !== ''
    ? String(item.score).replace(/\/5$/i, '').trim()
    : '';
  const requestedStatus = sanitizeCell(item.status || 'NEW').toUpperCase();
  const safeRequestedStatus = VALID_STATUSES.has(requestedStatus) ? requestedStatus : 'NEW';
  const contactsStr = formatContactsInput(item.contacts || (item.emails || item.phones ? { emails: item.emails, phones: item.phones, externalUrls: item.externalUrls } : ''));
  const rawBatch = sanitizeCell(item.scan_batch || item.scanBatch);
  const computedBatch = rawBatch
    ? formatScanBatchId(rawBatch)
    : formatScanBatchId(item.scannedAt || nowIso);

  if (existing) {
    const protectedStatus = existing.status !== 'NEW';
    const nextStatus = (!protectedStatus || item.forceStatus === true) ? safeRequestedStatus : existing.status;

    existing.status = nextStatus;
    if (normalizedScore) existing.score = normalizedScore;
    if (item.date) existing.date = sanitizeCell(item.date);
    if (item.company) existing.company = sanitizeCell(item.company);
    if (item.role) existing.role = sanitizeCell(item.role);
    if (item.yoe_hint || item.yoeHint) existing.yoe_hint = sanitizeCell(item.yoe_hint || item.yoeHint);
    if (item.location_salary || item.locationSalary) existing.location_salary = sanitizeCell(item.location_salary || item.locationSalary);
    if (contactsStr && (!existing.contacts || contactsStr.length >= existing.contacts.length)) existing.contacts = contactsStr;
    const isDirectPostPermalink = (url) => /\/posts\/(\d+|pfbid)/i.test(String(url || ''));
    const isBareSearchPermalink = (url) => /^https?:\/\/(?:www\.)?facebook\.com\/search\/posts\/?$/i.test(String(url || '').trim());
    if (
      item.permalink &&
      (!existing.permalink ||
        existing.permalink === '—' ||
        isBareSearchPermalink(existing.permalink) ||
        (isDirectPostPermalink(item.permalink) && !isDirectPostPermalink(existing.permalink)))
    ) {
      existing.permalink = sanitizeCell(item.permalink);
    }
    if (itemJdFile) existing.jd_file = itemJdFile;
    if (itemPostKey && (!existing.post_key || !existing.post_key.startsWith('fb:'))) existing.post_key = itemPostKey;
    if (item.summary) existing.summary = sanitizeCell(item.summary);
    if (item.note && !existing.note) existing.note = sanitizeCell(item.note);
    if (!existing.scan_batch) existing.scan_batch = computedBatch;
    existing.updated_at = nowIso;

    saveFbJobs(dataRoot, rows);
    return { action: 'updated', row: existing };
  }

  /** @type {Record<string, string>} */
  const newRow = {
    id: itemId && /^FB-\d+$/i.test(itemId) ? itemId : nextJobId(rows),
    status: safeRequestedStatus,
    score: normalizedScore || '0.0',
    date: sanitizeCell(item.date || today),
    company: sanitizeCell(item.company || item.groupName || 'Chưa rõ công ty'),
    role: sanitizeCell(item.role || 'Developer'),
    yoe_hint: sanitizeCell(item.yoe_hint || item.yoeHint || 'không ghi rõ'),
    location_salary: sanitizeCell(item.location_salary || item.locationSalary || 'Chưa nêu rõ'),
    contacts: contactsStr || '—',
    permalink: sanitizeCell(item.permalink || '—'),
    jd_file: itemJdFile || '—',
    post_key: itemPostKey || '',
    summary: sanitizeCell(item.summary || ''),
    note: sanitizeCell(item.note || ''),
    updated_at: nowIso,
    scan_batch: computedBatch,
  };

  rows.push(newRow);
  saveFbJobs(dataRoot, rows);
  return { action: 'inserted', row: newRow };
}

/**
 * Transition one or more FB job IDs to a new status and re-render `data/fb-shortlist.md`.
 *
 * @param {string} dataRoot
 * @param {string[]} ids
 * @param {'NEW' | 'WATCHING' | 'APPLIED' | 'SKIPPED'} status
 * @param {{ note?: string, blockContact?: boolean, extraPatterns?: string[] }} [opts]
 */
export function updateFbJobStatus(dataRoot, ids, status, opts = {}) {
  if (!VALID_STATUSES.has(status)) {
    throw new Error(`Invalid status "${status}". Expected: NEW | WATCHING | APPLIED | SKIPPED`);
  }
  const rows = loadFbJobs(dataRoot);
  const nowIso = new Date().toISOString();
  const updated = [];
  const notFound = [];
  const blockedPatterns = [];

  for (const rawId of ids) {
    const cleanId = sanitizeCell(rawId).toUpperCase();
    const row = rows.find((r) => r.id.toUpperCase() === cleanId);
    if (!row) {
      notFound.push(rawId);
      continue;
    }
    row.status = status;
    row.updated_at = nowIso;
    if (opts.note) {
      row.note = sanitizeCell(opts.note);
    }

    if (opts.blockContact) {
      const extracted = extractNormalizedContacts(`${row.contacts} ${row.summary}`);
      for (const email of extracted.emails) blockedPatterns.push(email);
      for (const phone of extracted.phones) blockedPatterns.push(phone);
      if (Array.isArray(opts.extraPatterns)) {
        for (const pat of opts.extraPatterns) {
          if (pat && pat.trim()) blockedPatterns.push(pat.trim());
        }
      }
    }
    updated.push(row);
  }

  saveFbJobs(dataRoot, rows);

  let blockedResult = { added: /** @type {string[]} */ ([]), total: loadBlockedContacts(dataRoot).length };
  if (opts.blockContact && blockedPatterns.length > 0) {
    blockedResult = addBlockedContacts(
      dataRoot,
      blockedPatterns,
      opts.note || `Blocked when skipping ${updated.map((r) => r.id).join(', ')}`,
    );
  }

  const renderInfo = renderFbShortlist(dataRoot);
  return {
    updated,
    notFound,
    blockedContactsAdded: blockedResult.added,
    shortlistPath: renderInfo.shortlistPath,
  };
}

/**
 * Format a relative link from `data/fb-shortlist.md` to `jds/...`.
 * @param {string} jdFile
 * @returns {string}
 */
function formatJdLink(jdFile) {
  const clean = (jdFile || '').trim();
  if (!clean || clean === '—') return '—';
  const rel = clean.startsWith('jds/') ? `../${clean}` : clean;
  return `[${clean}](${rel})`;
}

/**
 * Format one shortlist card section in Vietnamese Markdown.
 * @param {Record<string, string>} row
 * @returns {string}
 */
function formatJobEntryMd(row) {
  const scoreDisplay = row.score ? `${row.score}/5` : '?/5';
  const lines = [
    `- **\`[${row.id}]\` [${scoreDisplay}] ${row.role} — ${row.company}** _(${row.date})_`,
    `  - **Yêu cầu / Lương / Địa điểm:** YoE: ${row.yoe_hint || '—'} · ${row.location_salary || '—'}`,
  ];
  if (row.summary) {
    lines.push(`  - **Đánh giá nhanh:** ${row.summary}`);
  }
  const linkPart = row.permalink && row.permalink !== '—' && !row.permalink.endsWith('/search/posts/')
    ? `[Link bài FB](${row.permalink})`
    : `Link bài FB: ${row.permalink || '—'}`;
  lines.push(`  - **Liên hệ & File:** ${row.contacts || '—'} · ${linkPart} · ${formatJdLink(row.jd_file)}`);
  if (row.note) {
    lines.push(`  - **Trạng thái / Ghi chú:** ${row.note}`);
  }
  return lines.join('\n');
}

/**
 * Render `data/fb-shortlist.md` from `data/fb-jobs.tsv` and `data/fb-blocked-contacts.tsv`.
 * @param {string} [dataRoot]
 */
export function renderFbShortlist(dataRoot = getCareerOpsRoot()) {
  const { shortlistPath } = getPaths(dataRoot);
  const rows = loadFbJobs(dataRoot);
  const blocked = loadBlockedContacts(dataRoot);

  const byScoreDescThenDate = (a, b) => {
    const diffScore = Number(b.score || 0) - Number(a.score || 0);
    if (diffScore !== 0) return diffScore;
    return String(b.date || '').localeCompare(String(a.date || ''));
  };

  const newRows = rows.filter((r) => r.status === 'NEW').sort(byScoreDescThenDate);
  const watchingRows = rows.filter((r) => r.status === 'WATCHING').sort(byScoreDescThenDate);
  const appliedRows = rows.filter((r) => r.status === 'APPLIED').sort(byScoreDescThenDate);
  const skippedRows = rows.filter((r) => r.status === 'SKIPPED').sort(byScoreDescThenDate);

  const out = [
    '# Facebook Groups & Search — JD Radar & Tracker',
    '',
    '> Tự động quét hàng giờ trên **49 Facebook Groups + 7 Search Queries**, chống trùng 4 tầng và đối chiếu với [cv.md](../cv.md) + [profile.yml](../config/profile.yml).',
    `> Cập nhật lần cuối: \`${new Date().toISOString()}\` | Tổng theo dõi: **${rows.length}** JD | 🆕 NEW: **${newRows.length}** | ⏳ WATCHING: **${watchingRows.length}** | ✅ APPLIED: **${appliedRows.length}** | ❌ SKIPPED: **${skippedRows.length}** | 🚫 Contact chặn: **${blocked.length}**`,
    '',
    '## 🆕 Chờ bạn duyệt (NEW)',
    '',
    ...(newRows.length > 0 ? newRows.map(formatJobEntryMd) : ['_Hiện chưa có JD mới nào chưa xử lý._']),
    '',
    '## ⏳ Đang theo dõi / Chờ phản hồi (WATCHING)',
    '',
    ...(watchingRows.length > 0 ? watchingRows.map(formatJobEntryMd) : ['_Chưa có JD nào ở trạng thái theo dõi._']),
    '',
    '## ✅ Đã Apply (APPLIED)',
    '',
    ...(appliedRows.length > 0 ? appliedRows.map(formatJobEntryMd) : ['_Chưa có JD nào được đánh dấu đã apply._']),
    '',
    '## ❌ Đã Bỏ qua / Loại (SKIPPED)',
    '',
    ...(skippedRows.length > 0 ? skippedRows.map(formatJobEntryMd) : ['_Chưa có JD nào bị bỏ qua._']),
    '',
    '---',
    '',
    '### Lệnh cập nhật trạng thái nhanh',
    '',
    '```powershell',
    'node local/fb-groups/fb-tracker.mjs apply FB-004 --note "Đã gửi CV qua email"',
    'node local/fb-groups/fb-tracker.mjs watch FB-005 --note "Đang nhắn Zalo HR hỏi JD"',
    'node local/fb-groups/fb-tracker.mjs skip FB-006 --reason "Lệch stack / xa" --block-contact',
    '```',
    '',
  ];

  mkdirSync(dirname(shortlistPath), { recursive: true });
  writeFileSync(shortlistPath, out.join('\n'), 'utf-8');
  const dashboardInfo = renderFbDashboardHtml(dataRoot, { jobs: rows, blockedContacts: blocked });
  return {
    shortlistPath,
    dashboardPath: dashboardInfo.dashboardPath,
    reportDashboardPath: dashboardInfo.reportDashboardPath,
    counts: {
      total: rows.length,
      NEW: newRows.length,
      WATCHING: watchingRows.length,
      APPLIED: appliedRows.length,
      SKIPPED: skippedRows.length,
      blockedContacts: blocked.length,
    },
  };
}

/**
 * Extract role, company, and location/salary snippets cleanly from raw FB inbox item text.
 * @param {Record<string, any>} item
 */
function stripRelativeAgePrefix(text) {
  return String(text || '')
    .replace(/^(?:khoảng\s+)?\d+\s*(?:giây|phút|giờ|ngày|tuần|tháng)\s+trước(?:\s*[·•|\-–]\s*)?/iu, '')
    .replace(/\s*[·•|\-–]\s*(?:khoảng\s+)?\d+\s*(?:giây|phút|giờ|ngày|tuần|tháng)\s+trước\b/iu, '')
    .replace(/^[·•|\-–\s]+|[·•|\-–\s]+$/g, '')
    .trim();
}

function extractInboxMetadata(item) {
  const lines = String(item.text || '')
    .split(/\r?\n/)
    .map((l) => stripRelativeAgePrefix(l.trim()))
    .filter((l) =>
      l.length > 2 &&
      !/^(\d+|·|:|đã chia sẻ bài viết|viết bình luận.*|hãy gửi bình luận.*|ẩn bớt|xem thêm)$/iu.test(l) &&
      !/^(vừa xong|(?:khoảng\s+)?\d+\s*(?:giây|phút|giờ|ngày|tuần|tháng)(?:\s+trước)?|thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ\s+nhật)$/iu.test(l),
    );

  const fullText = lines.join('\n');
  const titleLine =
    lines.find((l) => /(?:tuyển|hiring|developer|engineer|fullstack|full-stack|frontend|backend|lập trình)/i.test(l) && l.length >= 10) ||
    lines[0] ||
    'Developer (Facebook)';
  const role = titleLine.replace(/^\[[^\]]+\]\s*/, '').slice(0, 90);

  const compMatch = fullText.match(/(?:công ty\s+(?:tnhh|cổ phần|cp)?[^\n,.;(]{3,55})/i);
  const company = compMatch
    ? compMatch[0].trim()
    : (item.groupName ? `Từ group: ${String(item.groupName).slice(0, 48)}` : 'Công ty trên Facebook');

  const salaryLine = stripRelativeAgePrefix(
    lines.find((l) => /(?:lương|salary|rate|offer|triệu|tr\b|\$|usd|upto)/i.test(l)) || '',
  );
  const locLine = stripRelativeAgePrefix(
    lines.find((l) => /(?:quận\s*\d|thủ đức|tân bình|bình thạnh|gò vấp|phú nhuận|tp\.?\s*hcm|hồ chí minh|remote)/i.test(l)) || 'TP.HCM',
  );
  const locationSalary = [salaryLine.slice(0, 45), locLine.slice(0, 45)].filter(Boolean).join(' · ') || 'TP.HCM · Chưa nêu rõ';

  return { role, company, locationSalary };
}

/**
 * Deterministic rule-based CV fit scorer for unattended/hourly background inbox ingestion.
 * Strictly filters non-HCM onsite, Senior 4+/5+ only, and incompatible backend stacks.
 *
 * @param {Record<string, any>} item
 * @returns {{ score: number, pass: boolean, reason: string, role: string, company: string, locationSalary: string, summary: string }}
 */
export function scoreFbInboxItemAgainstCv(item) {
  const text = String(item.text || '');
  const kws = Array.isArray(item.matchedKeywords) ? item.matchedKeywords.map((k) => String(k).toLowerCase()) : [];
  const meta = extractInboxMetadata(item);

  // 1. Disqualify non-HCM onsite (when no HCM / Remote signal is present)
  const hasNonHcmLoc = /(?:(?:^|[\s\[,(])hn(?=$|[\s\],).:])|hà nội|ha noi|hanoi|kim mã|lý thường kiệt|nguyễn tuân|cầu giấy|nam từ liêm|thanh xuân|đống đa|bến cát|bình dương|nha trang|đà nẵng|da nang)/iu.test(text);
  const hasHcmOrRemote = /(?<![\p{L}\p{N}])(hcm|tp\.?hcm|tphcm|hồ chí minh|ho chi minh|sài gòn|saigon|thủ đức|thu duc|tân bình|bình thạnh|phú nhuận|gò vấp|quận\s*[1237]|remote|wfh)(?![\p{L}\p{N}])/iu.test(text);
  if (hasNonHcmLoc && !hasHcmOrRemote) {
    return {
      score: 1.5,
      pass: false,
      reason: 'location_non_hcm',
      ...meta,
      summary: 'Loại tự động: Địa điểm ngoài TP.HCM (Hà Nội/tỉnh khác, không có HCM/Remote).',
    };
  }

  // 2. Disqualify Senior 4+/5+ YoE or Architect/Lead-only posts
  const highYoe = /(?:từ\s*[4-9]\s*(?:năm|nam|y|yoe)|[4-9]\s*[-–~]\s*[5-9]\s*(?:năm|nam|y|yoe)|[4-9]\+\s*(?:năm|nam|y|yoe|exp)|technical\s+architect|solution\s+architect|tech\s+lead)/iu.test(text);
  const juniorSignal = /(?<![\p{L}\p{N}])(?:fresher|junior|0\.5|1(?:\.5)?\s*[-–~]?\s*[23]\s*(?:năm|nam|y|yoe)|6\s*tháng)(?![\p{L}\p{N}])/iu.test(`${item.yoeHint || ''} ${text}`);
  if (highYoe && !juniorSignal) {
    return {
      score: 2.0,
      pass: false,
      reason: 'senior_or_high_yoe',
      ...meta,
      summary: 'Loại tự động: Yêu cầu Senior 4–5+ năm / Tech Lead vượt mức ~1.7 năm KN.',
    };
  }

  // 3. Disqualify off-stack backend (Java Spring Boot, .NET C#, Angular, Rust, PHP-only) without any core CV target stack (Node/Nest/Next, React, or ERPNext/SAP B1/n8n)
  const coreTargetKeywords = [
    'nodejs', 'node.js', 'node', 'nestjs', 'nest.js', 'nextjs', 'next.js', 'express', 'expressjs',
    'react', 'reactjs', 'react.js', 'erpnext', 'sap b1', 'sap business one', 'n8n', 'prisma',
  ];
  const hasCoreTargetStack = kws.some((k) => coreTargetKeywords.includes(k))
    || /(?<![\p{L}\p{N}])(node\.?js|nest\.?js|next\.?js|express|react(?:\.?js)?|erpnext|sap\s*b1|sap\s+business\s+one|n8n|prisma)(?![\p{L}\p{N}])/iu.test(text);
  const hasOffBackend = /(?<![\p{L}\p{N}])(spring\s*boot|java\s+developer|c#|\.net(?:\s+core)?|asp\.net|angular|rust|golang|php|laravel)(?![\p{L}\p{N}])/iu.test(text);
  if (hasOffBackend && !hasCoreTargetStack) {
    return {
      score: 2.0,
      pass: false,
      reason: 'stack_mismatch',
      ...meta,
      summary: 'Loại tự động: Lệch stack chính (Java/C#/Angular/Golang/PHP) và thiếu Node/Nest/Next/React/ERPNext.',
    };
  }

  // 4. Positive CV alignment scoring (3.2 .. 4.5)
  let score = 3.2;
  const hasNestOrNext = kws.some((k) => ['nestjs', 'nest.js', 'nextjs', 'next.js'].includes(k)) || /\b(nest\.?js|next\.?js)\b/i.test(text);
  if (hasNestOrNext) score += 0.3;

  const hasTsAndReactOrNode = (kws.includes('typescript') || /\btypescript\b/i.test(text))
    && (kws.some((k) => ['react', 'reactjs', 'react.js', 'nodejs', 'node.js', 'node'].includes(k)) || /\b(react(?:\.?js)?|node\.?js)\b/i.test(text));
  if (hasTsAndReactOrNode) score += 0.2;

  const hasDataOrInfra = kws.some((k) => ['postgresql', 'prisma', 'drizzle', 'n8n', 'mongodb', 'mysql', 'sql server', 'erpnext', 'sap b1'].includes(k))
    || /\b(postgresql|postgres|prisma|redis|n8n|docker|mongodb|mysql|sql\s*server|socket\.io|rest(?:ful)?\s*api|graphql|erpnext|sap\s*b1)\b/i.test(text);
  if (hasDataOrInfra) score += 0.2;

  if (juniorSignal) score += 0.2;

  const hasPrimeArea = /(thủ đức|quận 2|quận 1|bình thạnh|quận 7|remote|wfh)/iu.test(text);
  if (hasPrimeArea) score += 0.2;

  const clampedScore = Number(Math.min(4.5, score).toFixed(1));
  return {
    score: clampedScore,
    pass: clampedScore >= 3.2,
    reason: 'matched_cv_rules',
    ...meta,
    summary: `Tự động chấm từ đợt quét — Khớp stack: ${kws.slice(0, 6).join(', ') || 'Fullstack JS'}${juniorSignal ? ' · Phù hợp Junior/1-3 năm' : ''}.`,
  };
}

/**
 * Automatically score all pending items in `data/fb-jd-inbox.jsonl`, upsert matches (`>= 3.2`)
 * as `NEW` into `data/fb-jobs.tsv`, move evaluated items to `data/fb-evaluated.jsonl`,
 * and re-render `data/fb-shortlist.md` + `data/fb-jd-dashboard.html`.
 *
 * @param {string} [dataRoot]
 * @param {{ batchId?: string }} [opts]
 */
export function autoIngestInboxToTracker(dataRoot = getCareerOpsRoot(), opts = {}) {
  const inboxPath = join(dataRoot, 'data', 'fb-jd-inbox.jsonl');
  const evaluatedPath = join(dataRoot, 'data', 'fb-evaluated.jsonl');
  if (!existsSync(inboxPath)) {
    return { processed: 0, upsertedNew: 0, discarded: 0 };
  }

  const lines = readFileSync(inboxPath, 'utf-8').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) {
    return { processed: 0, upsertedNew: 0, discarded: 0 };
  }

  const nowIso = new Date().toISOString();
  const batchIdOverride = opts?.batchId ? formatScanBatchId(opts.batchId) : '';
  let upsertedNew = 0;
  let processed = 0;
  const evaluatedLines = [];

  for (const line of lines) {
    let item;
    try {
      item = JSON.parse(line);
    } catch {
      continue;
    }
    processed++;
    const scored = scoreFbInboxItemAgainstCv(item);
    const contactInfo = extractContactsAndLinks(`${item.text || ''}`, item.externalUrls || []);
    const emails = Array.isArray(item.emails) && item.emails.length > 0 ? item.emails : contactInfo.emails;
    const phones = Array.isArray(item.phones) && item.phones.length > 0 ? item.phones : contactInfo.phones;

    if (scored.pass) {
      const res = upsertFbJob(dataRoot, {
        status: 'NEW',
        score: scored.score.toFixed(1),
        date: item.date || localToday(),
        company: scored.company,
        role: scored.role,
        yoe_hint: item.yoeHint || 'không ghi rõ',
        location_salary: scored.locationSalary,
        contacts: { emails, phones, externalUrls: contactInfo.externalUrls },
        permalink: item.permalink,
        jd_file: item.jdFile,
        post_key: item.postKey,
        summary: scored.summary,
        scan_batch: batchIdOverride || formatScanBatchId(item.scannedAt || nowIso),
        scannedAt: item.scannedAt,
      });
      if (res.action === 'inserted' || res.row.status === 'NEW') {
        upsertedNew++;
      }
    }

    evaluatedLines.push(JSON.stringify({
      ...item,
      evaluatedAt: nowIso,
      autoScore: scored.score,
      autoPass: scored.pass,
      autoReason: scored.reason,
    }));
  }

  if (evaluatedLines.length > 0) {
    mkdirSync(dirname(evaluatedPath), { recursive: true });
    appendFileSync(evaluatedPath, `${evaluatedLines.join('\n')}\n`, 'utf-8');
  }
  writeFileSync(inboxPath, '', 'utf-8');
  renderFbShortlist(dataRoot);

  return {
    processed,
    upsertedNew,
    discarded: Math.max(0, processed - upsertedNew),
  };
}

/**
 * Initial seed dataset reconciled from verified 2026-11-26 JDs.
 */
const INITIAL_SEEDS = [
  {
    id: 'FB-001',
    status: 'WATCHING',
    score: '4.1',
    date: '2026-11-26',
    company: 'Công ty TNHH Khoa học & Kỹ thuật REECO (REECOTECH)',
    role: 'Lập trình viên Fullstack (ReactJS + NodeJS)',
    yoe_hint: 'Từ 2 năm (Middle)',
    location_salary: 'Thỏa thuận · 39/2/4 Đường số 3, P. Thủ Đức, TP.HCM',
    contacts: 'hr@reecotech.com.vn · Zalo 0356010754 (Uyên)',
    permalink: `https://www.facebook.com/search/posts/?q=${encodeURIComponent('"REECOTECH" "LẬP TRÌNH VIÊN FULLSTACK"')}`,
    jd_file: 'jds/fb-2026-11-26-fbhash_0ab149481b86fdd3.md',
    post_key: 'fbhash:0ab149481b86fdd3',
    summary: 'Khớp ReactJS + NodeJS + PostgreSQL + Docker + GitHub Actions CI + AI Agent SDLC; rất gần nhà Thủ Đức/Cát Lái.',
    note: 'Đã soạn email & thư ứng tuyển (chờ hỏi còn slot trước khi gửi do bài gốc 06/11)',
    scan_batch: '2026-11-26 16:10',
  },
  {
    id: 'FB-002',
    status: 'WATCHING',
    score: '4.4',
    date: '2026-11-26',
    company: 'Công ty TNHH Hiệp Lực Phát Triển Việt (SDVICO)',
    role: 'Lập trình viên Thương mại Điện tử (Node.js/NestJS + React/Next.js)',
    yoe_hint: '1 đến 2 năm',
    location_salary: '10–15 triệu · 198/55 Thoại Ngọc Hầu, Tân Phú, TP.HCM',
    contacts: 'sdvicotuyendung@gmail.com · Zalo 0589329291',
    permalink: `https://www.facebook.com/search/posts/?q=${encodeURIComponent('"Tuyển dụng SDViCo" "LẬP TRÌNH VIÊN THƯƠNG MẠI ĐIỆN TỬ"')}`,
    jd_file: 'jds/fb-2026-11-26-fbhash_b071e2bf098a2faa.md',
    post_key: 'fbhash:b071e2bf098a2faa',
    summary: 'Khớp trực tiếp kinh nghiệm OmniChat 5 sàn (Shopee, Lazada, TikTok Shop) + NestJS + React/Next.js + SQL.',
    note: 'Đã soạn email & thư ứng tuyển (hỏi còn tuyển không do bài gốc 03/11; đi làm Q2->Tân Phú ~15km)',
    scan_batch: '2026-11-26 16:10',
  },
  {
    id: 'FB-003',
    status: 'APPLIED',
    score: '4.0',
    date: '2026-11-26',
    company: 'HEMIDI',
    role: 'Junior NodeJS Developer (NestJS / PostgreSQL / TypeORM)',
    yoe_hint: 'Tối thiểu 1 năm (Junior)',
    location_salary: '13–15 triệu · 483 Nguyễn Oanh, Gò Vấp, TP.HCM',
    contacts: 'tramtran@hemidi.com · SĐT 0343270345',
    permalink: `https://www.facebook.com/search/posts/?q=${encodeURIComponent('"HEMIDI TUYỂN DỤNG JUNIOR NODEJS DEVELOPER"')}`,
    jd_file: 'jds/fb-2026-11-26-fbhash_8b8c09a5cee4e2c6.md',
    post_key: 'fbhash:8b8c09a5cee4e2c6',
    summary: 'Khớp mạnh Node.js/NestJS, PostgreSQL, đối soát dữ liệu & AI coding có trách nhiệm.',
    note: 'Đã hoàn thành phỏng vấn trực tiếp vòng 1 onsite (40m38s) sáng 26/11, chờ kết quả vòng 2 cuối tuần',
    scan_batch: '2026-11-26 16:10',
  },
  {
    id: 'FB-004',
    status: 'NEW',
    score: '3.4',
    date: '2026-11-26',
    company: 'FPT Software (HCM)',
    role: 'NodeJS Developer (Middle)',
    yoe_hint: 'Middle',
    location_salary: 'Thỏa thuận · TP.HCM (CNC Thủ Đức / Tân Thuận Q7)',
    contacts: 'NhanPTT@fpt.com · Zalo 0352817407',
    permalink: 'https://www.facebook.com/groups/laptrinhvienit/posts/30858381463752018/',
    jd_file: 'jds/fb-2026-11-26-fb_30858381463752018.md',
    post_key: 'fb:30858381463752018',
    summary: 'Bài mới 26/11 gần nhà (CNC Thủ Đức); lưu ý yêu cầu Tiếng Anh/Nhật tốt (TOEIC hiện 475) & ghi hỗ trợ onboard sau Tết.',
    note: 'Nên nhắn Zalo HR Nhàn hỏi có dự án nhận tháng 12 & mức TOEIC 475 có đạt không',
    scan_batch: '2026-11-26 16:10',
  },
  {
    id: 'FB-005',
    status: 'NEW',
    score: '3.3',
    date: '2026-11-26',
    company: 'Van Duyen (HR/Headhunter)',
    role: 'Lập trình viên PHP, Node.js, Next.js (1 năm KN)',
    yoe_hint: '1 năm',
    location_salary: 'Chưa nêu rõ · TP.HCM',
    contacts: 'Inbox Van Duyen (group Tuyển dụng IT - Việc làm PHP, Java, NET...)',
    permalink: `https://www.facebook.com/search/posts/?q=${encodeURIComponent('"Van Duyen" "Cần tuyển 1 năm kinh nghiệm PHP, Nodejs, Nextjs"')}`,
    jd_file: 'jds/fb-2026-11-26-fbhash_e4d9783ae4775e58.md',
    post_key: 'fbhash:e4d9783ae4775e58',
    summary: 'Đăng 25/11 đang cần gấp; khớp Node.js + Next.js nhưng có từ khóa PHP (không có trong CV).',
    note: 'Cần inbox Van Duyen xin JD đầy đủ xem có nhận thuần Node.js + Next.js không',
    scan_batch: '2026-11-26 16:10',
  },
  {
    id: 'FB-006',
    status: 'NEW',
    score: '3.2',
    date: '2026-11-26',
    company: 'Công ty CP Đầu tư và Xây dựng Thiên Sứ',
    role: 'Junior Golang Backend (PostgreSQL / Redis / WebSocket)',
    yoe_hint: '6 tháng - 2 năm',
    location_salary: '12–15 triệu · 15 Kinh Dương Vương, P. Phú Lâm, TP.HCM',
    contacts: 'admin.hr@mail.thiensu.com.vn · Zalo 0981258400 (Katie)',
    permalink: `https://www.facebook.com/search/posts/?q=${encodeURIComponent('"CÔNG TY CỔ PHẦN ĐẦU TƯ VÀ XÂY DỰNG THIÊN SỨ TUYỂN JUNIOR GOLANG BACKEND"')}`,
    jd_file: 'jds/fb-2026-11-26-fbhash_66f401979c42dd39.md',
    post_key: 'fbhash:66f401979c42dd39',
    summary: 'Khớp PostgreSQL, Redis, WebSocket, Docker; gap: ngôn ngữ chính Golang + đi xa (~16km từ Q2) + 2 T7/tháng.',
    note: '',
    scan_batch: '2026-11-26 16:10',
  },
  {
    id: 'FB-007',
    status: 'SKIPPED',
    score: '2.5',
    date: '2026-11-26',
    company: 'MTC Group (Vinhomes Grand Park Q.9)',
    role: 'Full-stack Developer (Maximum & CRM)',
    yoe_hint: '2–4 năm',
    location_salary: '12–17 triệu · Vinhomes Grand Park Q.9 (T2–T7 + deploy sau 20h)',
    contacts: 'Anh Trần Thế Cường · 0868416097',
    permalink: 'https://app.notion.com/p/JD-L-p-tr-nh-vi-n-Full-stack-Maximum-CRM-MTC-Group-41e2f8f92e608182a750cd0fdd1c232a',
    jd_file: 'jds/mtc-group-fullstack-maximum-crm.md',
    post_key: 'manual:mtc-group-2026-11',
    summary: 'Stack khớp (React/Next.js + NestJS + PostgreSQL + n8n) nhưng kẹt đường Nguyễn Duy Trinh 16.4km, deploy đêm sau 20h & T7.',
    note: 'Đã nhắn Zalo từ chối phỏng vấn ngày 26/11 (format gọi 5 ứng viên vào 1 room Meet)',
    scan_batch: '2026-11-26 16:10',
  },
];

/**
 * CLI entry point.
 * @param {string[]} args
 */
async function main(args) {
  const firstNonFlag = args.find((a) => !a.startsWith('-'));
  const subcommand = firstNonFlag && SUBCOMMANDS.has(firstNonFlag) ? firstNonFlag : '';
  const remainingArgs = subcommand ? args.filter((a, i) => !(a === subcommand && i === args.indexOf(subcommand))) : args;

  if (subcommand === 'upsert') {
    validateFlags(
      remainingArgs,
      ['--json', '--file', '--data-root', '--help', '-h'],
      USAGE,
      { valueFlags: ['--json', '--file', '--data-root'], requireOperand: true },
    );
    const dataRoot = flagValue(remainingArgs, '--data-root') || getCareerOpsRoot();
    const jsonStr = flagValue(remainingArgs, '--json');
    const jsonFile = flagValue(remainingArgs, '--file');
    if (!jsonStr && !jsonFile) {
      console.error('Error: upsert requires --json <payload> or --file <path>');
      process.exitCode = 1;
      return;
    }
    const parsed = JSON.parse(jsonFile ? readFileSync(jsonFile, 'utf-8') : /** @type {string} */ (jsonStr));
    const items = Array.isArray(parsed) ? parsed : [parsed];
    const results = items.map((item) => upsertFbJob(dataRoot, item));
    const renderInfo = renderFbShortlist(dataRoot);
    console.log(JSON.stringify({ status: 'ok', count: results.length, results, ...renderInfo }, null, 2));
    return;
  }

  validateFlags(
    remainingArgs,
    [
      '--status', '--note', '--reason', '--block-contact', '--pattern',
      '--port', '--auto-scan', '--scan-on-start', '--force-scan-on-start', '--interval-min',
      '--json', '--data-root', '--help', '-h',
    ],
    USAGE,
    { valueFlags: ['--status', '--note', '--reason', '--pattern', '--port', '--interval-min', '--data-root'], requireOperand: true },
  );

  if (!subcommand) {
    console.error('Error: missing subcommand. Expected: list | upsert | apply | watch | skip | render | seed-initial | serve');
    console.error(USAGE);
    process.exitCode = 1;
    return;
  }

  const dataRoot = flagValue(remainingArgs, '--data-root') || getCareerOpsRoot();
  const valueFlagSet = new Set(['--status', '--note', '--reason', '--pattern', '--port', '--interval-min', '--data-root']);
  /** @type {string[]} */
  const positionalIds = [];
  for (let i = 0; i < remainingArgs.length; i++) {
    const tok = remainingArgs[i];
    if (valueFlagSet.has(tok)) {
      i++;
      continue;
    }
    if (tok.startsWith('-')) continue;
    positionalIds.push(tok);
  }

  if (subcommand === 'list') {
    const statusFilter = flagValue(remainingArgs, '--status')?.toUpperCase();
    let rows = loadFbJobs(dataRoot);
    if (statusFilter) {
      if (!VALID_STATUSES.has(statusFilter)) {
        console.error(`Error: invalid --status "${statusFilter}"`);
        process.exitCode = 1;
        return;
      }
      rows = rows.filter((r) => r.status === statusFilter);
    }
    if (hasFlag(remainingArgs, '--json')) {
      console.log(JSON.stringify({ count: rows.length, rows }, null, 2));
    } else {
      for (const r of rows) {
        console.log(`${r.id}\t[${r.status}]\t${r.score}/5\t${r.role} — ${r.company}\t(${r.contacts})`);
      }
    }
    return;
  }

  if (subcommand === 'render') {
    const info = renderFbShortlist(dataRoot);
    console.log(JSON.stringify({ status: 'ok', ...info }, null, 2));
    return;
  }

  if (subcommand === 'seed-initial') {
    const results = INITIAL_SEEDS.map((item) => upsertFbJob(dataRoot, item));
    const renderInfo = renderFbShortlist(dataRoot);
    console.log(JSON.stringify({ status: 'ok', seeded: results.length, ...renderInfo }, null, 2));
    return;
  }

  if (subcommand === 'serve') {
    const portRaw = Number(flagValue(remainingArgs, '--port') || 4321);
    const port = Number.isFinite(portRaw) && portRaw > 0 ? portRaw : 4321;
    const intervalRaw = Number(flagValue(remainingArgs, '--interval-min') || 180);
    const intervalMinutes = Number.isFinite(intervalRaw) && intervalRaw > 0 ? intervalRaw : 180;
    const scanOnStart = hasFlag(remainingArgs, '--scan-on-start');
    const forceScanOnStart = hasFlag(remainingArgs, '--force-scan-on-start');
    const autoScan = true;
    await startFbDashboardServer(dataRoot, {
      port,
      autoScan,
      scanOnStart,
      forceScanOnStart,
      intervalMinutes,
    });
    return;
  }

  // apply / watch / skip
  if (positionalIds.length === 0) {
    console.error(`Error: "${subcommand}" requires at least one FB-ID (e.g. FB-004).`);
    process.exitCode = 1;
    return;
  }

  const statusMap = { apply: 'APPLIED', watch: 'WATCHING', skip: 'SKIPPED' };
  const targetStatus = /** @type {'APPLIED' | 'WATCHING' | 'SKIPPED'} */ (statusMap[subcommand]);
  const note = flagValue(remainingArgs, '--note') || flagValue(remainingArgs, '--reason') || '';
  const blockContact = hasFlag(remainingArgs, '--block-contact');
  const patternVal = flagValue(remainingArgs, '--pattern');
  const extraPatterns = patternVal ? patternVal.split(',').map((s) => s.trim()).filter(Boolean) : [];

  const result = updateFbJobStatus(dataRoot, positionalIds, targetStatus, {
    note,
    blockContact,
    extraPatterns,
  });

  if (result.notFound.length > 0 && result.updated.length === 0) {
    console.error(JSON.stringify({ status: 'not_found', notFound: result.notFound }));
    process.exitCode = 1;
    return;
  }

  console.log(JSON.stringify({ status: 'ok', ...result }, null, 2));
}

if (isMainModule(import.meta.url)) {
  main(process.argv.slice(2)).catch((err) => {
    console.error(JSON.stringify({ status: 'error', error: String(err?.message || err) }));
    process.exitCode = 1;
  });
}
