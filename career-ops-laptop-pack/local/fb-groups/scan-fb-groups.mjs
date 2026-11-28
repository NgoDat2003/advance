#!/usr/bin/env node
// @ts-check
/**
 * scan-fb-groups.mjs — Local Facebook Group JD Collector (Today-only + 3-Layer Dedup)
 *
 * Uses an isolated persistent Chrome/Chromium profile (`data/.fb-browser-profile`)
 * where the user logs into their secondary Facebook account manually ONCE (`--login`).
 *
 * Hard Compliance Boundaries:
 *   - NEVER automates password login, 2FA, CAPTCHA, or anti-bot challenges.
 *   - Immediately aborts with exit code 2 if Facebook redirects to `/login` or `/checkpoint`.
 *   - Stores all state exclusively in User-Layer paths (`local/`, `data/`, `jds/`).
 *
 * Usage:
 *   node local/fb-groups/scan-fb-groups.mjs --login
 *   node local/fb-groups/scan-fb-groups.mjs --discover-groups
 *   node local/fb-groups/scan-fb-groups.mjs [--batch-size 10 | --all] [--headed | --headless] [--dry-run]
 *   node local/fb-groups/scan-fb-groups.mjs --status
 *   node local/fb-groups/scan-fb-groups.mjs --mark-evaluated --all
 */

import { chromium } from 'playwright';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  appendFileSync,
} from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { getCareerOpsRoot } from '../../path-resolver.mjs';
import { loadYaml } from '../../lib/yaml-document.mjs';
import { localToday } from '../../lib/local-today.mjs';
import { flagValue, hasFlag, validateFlags } from '../../lib/cli-flags.mjs';
import { isMainModule } from '../../lib/is-main-module.mjs';
import {
  FbDedupStore,
  classifyFbJobPost,
  cleanFbPostText,
  extractCanonicalPostKey,
  extractContactsAndLinks,
  isPinnedOrFeaturedPost,
  parseFbPostAge,
} from './fb-jd-filter.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_ROOT = getCareerOpsRoot();

const DEFAULT_CONFIG_PATH = join(__dirname, 'groups.yml');
const PROFILE_DIR = join(DATA_ROOT, 'data', '.fb-browser-profile');
const CURSOR_PATH = join(DATA_ROOT, 'data', 'fb-group-cursor.json');
const INBOX_PATH = join(DATA_ROOT, 'data', 'fb-jd-inbox.jsonl');
const EVALUATED_PATH = join(DATA_ROOT, 'data', 'fb-evaluated.jsonl');
const DISCARD_LOG_PATH = join(DATA_ROOT, 'data', 'discard.log');

const KNOWN_FLAGS = [
  '--login',
  '--login-timeout-sec',
  '--discover-groups',
  '--search',
  '--include-search',
  '--status',
  '--mark-evaluated',
  '--all',
  '--batch-size',
  '--concurrency',
  '--group',
  '--max-age-hours',
  '--headed',
  '--headless',
  '--dry-run',
  '--config',
  '--json',
  '--help',
  '-h',
];

const VALUE_FLAGS = [
  '--login-timeout-sec',
  '--batch-size',
  '--concurrency',
  '--group',
  '--max-age-hours',
  '--config',
];

const USAGE = `Usage:
  node local/fb-groups/scan-fb-groups.mjs --login [--login-timeout-sec 300]
  node local/fb-groups/scan-fb-groups.mjs --discover-groups
  node local/fb-groups/scan-fb-groups.mjs [--batch-size N | --all | --search] [--include-search] [--concurrency N] [--group <slug>] [--max-age-hours N] [--headed | --headless] [--dry-run] [--json]
  node local/fb-groups/scan-fb-groups.mjs --status
  node local/fb-groups/scan-fb-groups.mjs --mark-evaluated --all | --mark-evaluated --group <postKey>
`;

const DEFAULT_SEARCH_QUERIES = [
  '"tuyển dụng" "nestjs" hcm',
  '"tuyển dụng" "nextjs" hcm',
  '"tuyển" "reactjs" "nodejs" hcm',
  '"tuyển" "junior" "nodejs" hcm',
  '"tuyển" "junior" "reactjs" hcm',
  '"lập trình viên" "nodejs" hcm',
  '"lập trình viên" "reactjs" hcm',
];

const SYSTEM_GROUP_SLUGS = new Set([
  'feed',
  'discover',
  'joins',
  'create',
  'notifications',
  'search',
  'categories',
  'your_groups',
]);

/**
 * Random sleep between minMs and maxMs for natural human reading cadence.
 * @param {number} minMs
 * @param {number} maxMs
 */
function sleepRandom(minMs, maxMs) {
  const ms = Math.floor(minMs + Math.random() * Math.max(0, maxMs - minMs));
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Extract canonical group slug/ID from a Facebook group URL or raw slug.
 * @param {string} urlOrSlug
 * @returns {string | null}
 */
export function parseGroupSlug(urlOrSlug) {
  const raw = String(urlOrSlug ?? '').trim();
  if (!raw) return null;
  if (/^[A-Za-z0-9._-]+$/.test(raw) && !SYSTEM_GROUP_SLUGS.has(raw.toLowerCase())) {
    return raw;
  }
  try {
    const u = new URL(raw, 'https://www.facebook.com');
    const m = u.pathname.match(/\/groups\/([^/?#]+)/i);
    if (!m) return null;
    const slug = decodeURIComponent(m[1]).trim();
    if (!slug || SYSTEM_GROUP_SLUGS.has(slug.toLowerCase())) return null;
    return slug;
  } catch {
    return null;
  }
}

/**
 * Load `groups.yml` safely.
 * @param {string} configPath
 */
function loadConfig(configPath) {
  if (!existsSync(configPath)) {
    return { scanner: {}, filter: {}, searchQueries: [], groups: [] };
  }
  const parsed = loadYaml(readFileSync(configPath, 'utf-8')) || {};
  const rawQueries = Array.isArray(parsed.search_queries)
    ? parsed.search_queries
    : Array.isArray(parsed.scanner?.search_queries)
      ? parsed.scanner.search_queries
      : [];
  return {
    scanner: parsed.scanner || {},
    filter: parsed.filter || {},
    searchQueries: rawQueries.map((q) => String(q || '').trim()).filter(Boolean),
    groups: Array.isArray(parsed.groups) ? parsed.groups : [],
  };
}

/**
 * Read JSONL lines safely.
 * @param {string} filePath
 * @returns {any[]}
 */
function readJsonl(filePath) {
  if (!existsSync(filePath)) return [];
  return readFileSync(filePath, 'utf-8')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      try {
        return JSON.parse(l);
      } catch {
        return null;
      }
    })
    .filter(Boolean);
}

/**
 * Launch isolated persistent browser context for the secondary Facebook account.
 * Tries system Google Chrome (`channel: 'chrome'`) first, then falls back to bundled Chromium.
 *
 * @param {{ headless: boolean }} opts
 */
async function launchFbBrowserContext({ headless }) {
  mkdirSync(PROFILE_DIR, { recursive: true });
  const baseOptions = {
    headless,
    viewport: { width: 1366, height: 900 },
    locale: 'vi-VN',
    timezoneId: 'Asia/Ho_Chi_Minh',
    args: [
      '--disable-blink-features=AutomationControlled',
      '--disable-notifications',
    ],
  };

  let context;
  try {
    context = await chromium.launchPersistentContext(PROFILE_DIR, {
      ...baseOptions,
      channel: 'chrome',
    });
  } catch (err) {
    const msg = String(err?.message || err);
    if (/ProcessSingleton|profile is already in use|SingletonLock|used by another/i.test(msg)) {
      throw new Error(
        `Profile trình duyệt FB đang mở ở một cửa sổ khác (${PROFILE_DIR}). Hãy đóng cửa sổ Chrome phụ đó trước khi chạy lại.`,
      );
    }
    context = await chromium.launchPersistentContext(PROFILE_DIR, baseOptions);
  }

  await context.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
  });

  return context;
}

/**
 * Detect whether Facebook redirected to a login wall, 2FA, checkpoint, or CAPTCHA.
 * Never interacts with or attempts to bypass any challenge.
 *
 * @param {import('playwright').Page} page
 * @returns {Promise<string | null>}
 */
async function detectAuthOrChallengeWall(page) {
  const url = page.url();
  if (/\/(checkpoint|login|recover|two_step_verification)\b/i.test(url)) {
    return `redirected_to_auth_or_checkpoint (${url})`;
  }

  const title = await page.title().catch(() => '');
  if (/(security check|kiểm tra bảo mật|xác nhận danh tính|log in to facebook|đăng nhập facebook)/i.test(title)) {
    return `blocked_page_title (${title})`;
  }

  const hasLoginForm = await page
    .locator('form input[name="pass"], input[name="email"][type="text"]')
    .count()
    .catch(() => 0);
  if (hasLoginForm > 0) {
    return 'login_form_wall_visible';
  }

  const hasCaptcha = await page
    .locator('iframe[src*="captcha"], iframe[src*="arkoselabs"], #captcha')
    .count()
    .catch(() => 0);
  if (hasCaptcha > 0) {
    return 'captcha_or_challenge_widget_detected';
  }

  return null;
}

/**
 * Interactive one-time manual login bootstrap (`--login`).
 * @param {number} timeoutSec
 */
async function runManualLogin(timeoutSec = 300) {
  console.log('=== ĐĂNG NHẬP ACC FACEBOOK PHỤ (1 LẦN DUY NHẤT) ===');
  console.log(`Profile riêng biệt: ${PROFILE_DIR}`);
  console.log('1. Cửa sổ trình duyệt sẽ mở trang Facebook.');
  console.log('2. Bạn hãy tự đăng nhập acc FB phụ (và xác nhận 2FA nếu có) trực tiếp trên cửa sổ đó.');
  console.log('3. Ngay khi vào được trang chủ Facebook, tool sẽ tự lưu phiên và đóng lại.\n');

  const context = await launchFbBrowserContext({ headless: false });
  try {
    const page = context.pages()[0] || (await context.newPage());
    await page.goto('https://www.facebook.com/', { waitUntil: 'domcontentloaded', timeout: 45_000 });

    const deadline = Date.now() + timeoutSec * 1000;
    let loggedIn = false;

    while (Date.now() < deadline) {
      if (context.pages().length === 0) break;
      const cookies = await context.cookies('https://www.facebook.com').catch(() => []);
      const hasUserCookie = cookies.some((c) => c.name === 'c_user' && c.value);
      const currentUrl = page.isClosed() ? '' : page.url();
      const onCheckpoint = /\/(checkpoint|login|two_step_verification)\b/i.test(currentUrl);

      if (hasUserCookie && !onCheckpoint) {
        loggedIn = true;
        console.log('Đã phát hiện phiên đăng nhập hợp lệ (cookie c_user)! Đang lưu trạng thái (4s)...');
        await sleepRandom(4000, 4500);
        break;
      }
      await sleepRandom(2000, 2500);
    }

    if (!loggedIn) {
      console.error('Chưa phát hiện phiên đăng nhập hoàn tất trước khi hết thời gian chờ / đóng cửa sổ.');
      process.exitCode = 1;
      return;
    }

    console.log('Lưu phiên Facebook thành công! Tiếp theo hãy chạy `--discover-groups` để tự lấy danh sách 30 group.');
  } finally {
    await context.close().catch(() => {});
  }
}

/**
 * Auto-discover all Facebook Groups the logged-in secondary account has joined (`--discover-groups`).
 * Writes/merges into `local/fb-groups/groups.yml`.
 *
 * @param {string} configPath
 * @param {boolean} headless
 */
async function runDiscoverGroups(configPath, headless) {
  const context = await launchFbBrowserContext({ headless });
  try {
    const page = context.pages()[0] || (await context.newPage());
    console.log('Đang mở danh sách nhóm đã tham gia: https://www.facebook.com/groups/joins/ ...');
    await page.goto('https://www.facebook.com/groups/joins/?nav_source=tab', {
      waitUntil: 'domcontentloaded',
      timeout: 45_000,
    });
    await sleepRandom(3500, 5000);

    const wall = await detectAuthOrChallengeWall(page);
    if (wall) {
      console.error(JSON.stringify({ status: 'auth_required', reason: wall, fix: 'node local/fb-groups/scan-fb-groups.mjs --login' }));
      process.exitCode = 2;
      return;
    }

    /** @type {Map<string, string>} slug -> name */
    const discovered = new Map();
    let fbHeaderReportedTotal = null;

    for (let i = 0; i < 40; i++) {
      const scanPass = await page.evaluate(() => {
        const bodyText = (document.body?.innerText || '').replace(/\s+/g, ' ');
        const headerMatch = bodyText.match(/(?:nhóm bạn đã tham gia|groups you've joined)[^\d]{0,20}(\d+)/i);
        const anchors = Array.from(document.querySelectorAll('a[href*="/groups/"]')).map((a) => ({
          href: /** @type {HTMLAnchorElement} */ (a).href,
          text: (/** @type {HTMLElement} */ (a).innerText || a.getAttribute('aria-label') || '').trim(),
        }));
        return {
          headerCount: headerMatch ? Number(headerMatch[1]) : null,
          anchors,
        };
      });

      if (scanPass.headerCount !== null && (fbHeaderReportedTotal === null || scanPass.headerCount > fbHeaderReportedTotal)) {
        fbHeaderReportedTotal = scanPass.headerCount;
      }

      const prevCount = discovered.size;
      for (const item of scanPass.anchors) {
        const slug = parseGroupSlug(item.href);
        if (!slug) continue;
        const cleanTitle = item.text
          .split('\n')
          .map((s) => s.trim())
          .filter((s) => s && !/^(xem nhóm|view group|đã tham gia|joined|hoạt động lần cuối|last active)/i.test(s))[0];
        if (!discovered.has(slug) || (cleanTitle && discovered.get(slug) === slug)) {
          discovered.set(slug, cleanTitle || slug);
        }
      }

      await page.evaluate(() => window.scrollBy(0, window.innerHeight * 1.6));
      await sleepRandom(1800, 2600);

      if (i >= 6 && discovered.size === prevCount) break;
    }

    const rawYaml = existsSync(configPath) ? readFileSync(configPath, 'utf-8') : '';
    const cfg = loadConfig(configPath);
    const existingBySlug = new Map();
    for (const g of cfg.groups) {
      const slug = parseGroupSlug(g.url || g.slug || '');
      if (slug) existingBySlug.set(slug.toLowerCase(), g);
    }

    let added = 0;
    const mergedGroups = [...cfg.groups];
    for (const [slug, name] of discovered.entries()) {
      if (existingBySlug.has(slug.toLowerCase())) continue;
      mergedGroups.push({
        name: name.replace(/"/g, "'"),
        url: `https://www.facebook.com/groups/${slug}/`,
        enabled: true,
      });
      added++;
    }

    const groupsBlockLines = ['groups:'];
    if (mergedGroups.length === 0) {
      groupsBlockLines[0] = 'groups: []';
    } else {
      for (const g of mergedGroups) {
        const safeName = String(g.name || parseGroupSlug(g.url) || 'FB Group').replace(/"/g, "'");
        const safeUrl = String(g.url || `https://www.facebook.com/groups/${g.slug}/`);
        const enabled = g.enabled !== false;
        groupsBlockLines.push(`  - name: "${safeName}"`);
        groupsBlockLines.push(`    url: "${safeUrl}"`);
        groupsBlockLines.push(`    enabled: ${enabled}`);
      }
    }

    const updatedYaml = /\ngroups:\s*(\[\]|\r?\n[\s\S]*)$/m.test(rawYaml)
      ? rawYaml.replace(/\ngroups:\s*(\[\]|\r?\n[\s\S]*)$/m, `\n${groupsBlockLines.join('\n')}\n`)
      : `${rawYaml.trimEnd()}\n\n${groupsBlockLines.join('\n')}\n`;

    writeFileSync(configPath, updatedYaml, 'utf-8');
    console.log(
      JSON.stringify(
        {
          status: 'ok',
          fbHeaderReportedTotal,
          discoveredTotal: discovered.size,
          newlyAdded: added,
          totalConfigured: mergedGroups.length,
          configPath,
        },
        null,
        2,
      ),
    );
  } finally {
    await context.close().catch(() => {});
  }
}

/**
 * Expand visible "Xem thêm" / "See more" buttons inside top-level group post articles,
 * and trigger hover/focus on header timestamp anchors to begin unmasking `?__cft__` links.
 * @param {import('playwright').Page} page
 */
async function expandSeeMoreInPosts(page) {
  const markedCount = await page
    .evaluate(() => {
      const feedContainers = Array.from(document.querySelectorAll('[role="feed"] > div'));
      for (const el of feedContainers.slice(0, 14)) {
        const headerAnchors = Array.from(el.querySelectorAll('a[href]')).slice(0, 4);
        for (const a of headerAnchors) {
          a.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
          if (a instanceof HTMLElement) a.focus({ preventScroll: true });
        }
      }

      for (const stale of document.querySelectorAll('[data-fb-expand-idx]')) {
        stale.removeAttribute('data-fb-expand-idx');
      }

      const candidates = Array.from(document.querySelectorAll('[role="feed"] div[role="button"]'));
      const markedNodes = new Set();
      let marked = 0;
      for (const btn of candidates) {
        if (marked >= 6) break;
        if (btn.closest('a[href]')) continue;
        if (btn.closest('[role="dialog"]')) continue;
        const commentArt = btn.closest('[role="article"]');
        if (commentArt && /^(bình luận|comment|phản hồi|reply)\b/i.test(commentArt.getAttribute('aria-label') || '')) {
          continue;
        }
        const cleaned = (/** @type {HTMLElement} */ (btn).innerText || btn.textContent || '')
          .replace(/[\u034f\u200b\u00a0]/g, '')
          .trim();
        if (!/^(xem thêm|see more)$/i.test(cleaned)) continue;

        const parentText = (btn.parentElement?.innerText || btn.parentElement?.textContent || '')
          .replace(/[\u034f\u200b\u00a0]/g, '');
        if (!/(?:…|\.\.\.)\s*(?:xem thêm|see more)/i.test(parentText)) continue;

        const rect = btn.getBoundingClientRect();
        if (rect.height <= 0 || rect.top < -300 || rect.top > window.innerHeight + 700) continue;

        if (markedNodes.has(btn)) continue;
        markedNodes.add(btn);
        btn.setAttribute('data-fb-expand-idx', String(marked));
        marked++;
      }
      return marked;
    })
    .catch(() => 0);

  for (let i = 0; i < markedCount; i++) {
    const btn = page.locator(`[data-fb-expand-idx="${i}"]`).first();
    await btn.scrollIntoViewIfNeeded({ timeout: 1200 }).catch(() => {});
    await btn.click({ timeout: 1800 }).catch(() => {});
    await sleepRandom(150, 250);
  }
}

/**
 * Extract top-level (non-comment) feed posts currently rendered in the group or search DOM.
 * Facebook 2026 renders top-level posts as direct `[role="feed"] > div` children rather than `[role="article"]`.
 * Extracts text, permalinks, attached content images (`>= 120px`), and FB automatic OCR alt-text.
 * @param {import('playwright').Page} page
 * @returns {Promise<Array<{ headerMeta: string, rawText: string, hrefs: string[], imageUrls: string[], imageAlts: string[] }>>}
 */
async function readTopLevelGroupArticles(page) {
  return page.evaluate(() => {
    const feedChildren = Array.from(document.querySelectorAll('[role="feed"] > div')).filter((el) => {
      const txt = (/** @type {HTMLElement} */ (el).innerText || '').trim();
      if (txt.length < 40) return false;
      if (/^sắp xếp bảng feed/i.test(txt)) return false;
      return true;
    });

    const containers =
      feedChildren.length > 0
        ? feedChildren
        : Array.from(document.querySelectorAll('[role="article"]')).filter((el) => {
            if (el.parentElement?.closest('[role="article"]')) return false;
            const aria = (el.getAttribute('aria-label') || '').trim();
            if (/^(bình luận|comment|phản hồi|reply)\b/i.test(aria)) return false;
            return true;
          });

    return containers.map((postEl) => {
      let rawText = /** @type {HTMLElement} */ (postEl).innerText || '';
      const commentBlocks = Array.from(postEl.querySelectorAll('[role="article"]')).filter((c) => {
        const aria = (c.getAttribute('aria-label') || '').trim();
        return /^(bình luận|comment|phản hồi|reply)\b/i.test(aria);
      });
      for (const c of commentBlocks) {
        const cText = (/** @type {HTMLElement} */ (c).innerText || '').trim();
        if (cText && rawText.includes(cText)) {
          rawText = rawText.replace(cText, '');
        }
      }

      const anchors = Array.from(postEl.querySelectorAll('a[href]'));
      for (const a of anchors.slice(0, 4)) {
        a.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
        if (a instanceof HTMLElement) a.focus({ preventScroll: true });
      }
      const hrefs = anchors.map((a) => /** @type {HTMLAnchorElement} */ (a).href).filter(Boolean);

      const ariaLabels = anchors
        .slice(0, 8)
        .map((a) => {
          const aria = a.getAttribute('aria-label') || '';
          const txt = (/** @type {HTMLElement} */ (a).innerText || '').replace(/\u034f/g, '').trim();
          return `${aria} ${txt.toLowerCase() === 'facebook' || txt.length <= 1 ? '' : txt}`.trim();
        })
        .filter(Boolean)
        .join(' | ');

      const cleanedLines = rawText
        .split('\n')
        .filter((l) => !/^\s*[\p{L}\p{N}\s\u00a0]{1,3}\u034f\s*$/u.test(l))
        .map((l) => l.replace(/\u034f/g, '').replace(/[\t\u00a0]+/g, ' ').trim())
        .filter((l) => l.length > 1 && l.toLowerCase() !== 'facebook');
      const headLines = cleanedLines
        .slice(0, 3)
        .filter((l) => l.length <= 65)
        .join(' | ');

      const seenImgs = new Set();
      const imageUrls = [];
      const imageAlts = [];
      const imgs = Array.from(postEl.querySelectorAll('img[src]'));
      for (const img of imgs) {
        const commentArt = img.closest('[role="article"]');
        if (commentArt && /^(bình luận|comment|phản hồi|reply)\b/i.test(commentArt.getAttribute('aria-label') || '')) {
          continue;
        }
        const src = /** @type {HTMLImageElement} */ (img).currentSrc || img.getAttribute('src') || '';
        if (!/^https?:\/\//i.test(src)) continue;
        if (/static\.xx\.fbcdn\.net|\/images\/emoji|\/rsrc\.php|safe_image\.php/i.test(src)) continue;
        const rect = img.getBoundingClientRect();
        const natW = /** @type {HTMLImageElement} */ (img).naturalWidth || rect.width || 0;
        const natH = /** @type {HTMLImageElement} */ (img).naturalHeight || rect.height || 0;
        if ((rect.width > 0 && rect.width < 120) || (rect.height > 0 && rect.height < 120)) continue;
        if (natW > 0 && natH > 0 && (natW < 120 || natH < 120)) continue;

        if (!seenImgs.has(src)) {
          seenImgs.add(src);
          if (imageUrls.length < 4) imageUrls.push(src);
        }
        const rawAlt = (img.getAttribute('alt') || '').trim();
        const cleanAlt = rawAlt
          .replace(/^Có thể là hình ảnh(?: về văn bản)?(?:\s*nói về\s*)?/iu, '')
          .replace(/^May be an image of(?:\s*text that says\s*)?/iu, '')
          .trim();
        if (cleanAlt.length >= 15 && !imageAlts.includes(cleanAlt)) {
          imageAlts.push(cleanAlt);
        }
      }

      return {
        headerMeta: headLines ? `${ariaLabels} | ${headLines}` : ariaLabels,
        rawText,
        hrefs,
        imageUrls,
        imageAlts,
      };
    });
  });
}

/**
 * Pick the next round-robin batch of enabled groups based on oldest `lastScannedAt`.
 * @param {Array<{ name?: string, url?: string, slug?: string, enabled?: boolean }>} groups
 * @param {Record<string, string>} cursor
 * @param {number} batchSize
 * @param {boolean} scanAll
 * @param {string | undefined} singleGroupFilter
 */
function selectGroupsForRun(groups, cursor, batchSize, scanAll, singleGroupFilter) {
  const normalized = groups
    .filter((g) => g && g.enabled !== false)
    .map((g) => {
      const slug = parseGroupSlug(g.slug || g.url || '');
      return slug
        ? {
            slug,
            name: g.name || slug,
            url: `https://www.facebook.com/groups/${encodeURIComponent(slug)}/?sorting_setting=CHRONOLOGICAL`,
            lastScannedAt: cursor[slug] || '1970-01-01T00:00:00.000Z',
          }
        : null;
    })
    .filter(Boolean);

  if (singleGroupFilter) {
    const targetSlug = (parseGroupSlug(singleGroupFilter) || singleGroupFilter).toLowerCase();
    return normalized.filter(
      (g) => g && (g.slug.toLowerCase() === targetSlug || g.name.toLowerCase().includes(targetSlug)),
    );
  }

  normalized.sort((a, b) => String(a?.lastScannedAt).localeCompare(String(b?.lastScannedAt)));
  return scanAll ? normalized : normalized.slice(0, Math.max(1, batchSize));
}

/**
 * Append one auditable discard line matching `career-ops` convention (`data/discard.log`).
 * @param {string} url
 * @param {string} reason
 * @param {boolean} dryRun
 */
function logDiscard(url, reason, dryRun) {
  if (dryRun) return;
  mkdirSync(dirname(DISCARD_LOG_PATH), { recursive: true });
  appendFileSync(DISCARD_LOG_PATH, `${new Date().toISOString()}\t${url}\tfb:${reason}\n`, 'utf-8');
}

/**
 * Scan one group or search query target on an assigned Playwright Page tab.
 *
 * @param {{
 *   page: import('playwright').Page,
 *   grp: { slug: string, name: string, url: string, isSearch?: boolean },
 *   maxScrolls: number,
 *   stopAfterOlderStreak: number,
 *   stopAfterSeenStreak: number,
 *   maxAgeHours: number | null,
 *   filterCfg: Record<string, any>,
 *   dedup: FbDedupStore,
 *   cursor: Record<string, string>,
 *   stats: Record<string, any>,
 *   dryRun: boolean,
 * }} ctx
 * @returns {Promise<{ authWall: string | null }>}
 */
async function scanSingleTarget({
  page,
  grp,
  maxScrolls,
  stopAfterOlderStreak,
  stopAfterSeenStreak,
  maxAgeHours,
  filterCfg,
  dedup,
  cursor,
  stats,
  dryRun,
}) {
  try {
    await page.goto(grp.url, { waitUntil: 'domcontentloaded', timeout: 45_000 });
  } catch (err) {
    stats.groupErrors.push({ group: grp.slug, error: String(/** @type {any} */ (err)?.message || err) });
    return { authWall: null };
  }

  await sleepRandom(3000, 4500);

  const wall = await detectAuthOrChallengeWall(page);
  if (wall) {
    return { authWall: wall };
  }

  if (grp.isSearch) {
    const recentFilter = page
      .locator(
        '[role="switch"][aria-label*="gần đây" i], [role="switch"][aria-label*="Recent" i], input[aria-label*="gần đây" i], input[aria-label*="Recent" i], a:has-text("Bài viết gần đây"), a:has-text("Recent posts"), span:text-is("Bài viết gần đây"), span:text-is("Recent posts")',
      )
      .first();
    if ((await recentFilter.count().catch(() => 0)) > 0) {
      await recentFilter.click({ timeout: 5000 }).catch(() => {});
      await sleepRandom(2000, 2800);
    }
  }

  await page.evaluate(() => window.scrollBy(0, 500)).catch(() => {});
  await sleepRandom(1000, 1600);

  // Phase A: Scroll & expand full posts across the group first, upgrading cards on re-reads
  /** @type {Map<string, any>} slotKey -> collected full post state */
  const collectedCardsMap = new Map();
  /** @type {Map<string, string>} */
  const prefixToSlotKey = new Map();
  /** @type {Map<string, string>} */
  const postKeyToSlotKey = new Map();
  /** @type {Set<string>} */
  const countedSlots = new Set();
  let olderStreak = 0;
  let seenStreak = 0;

  const computePrefixKey = (baseText) =>
    String(baseText || '')
      .replace(/(?:vừa xong|(?:khoảng\s+)?\d+\s*(?:giây|phút|giờ|ngày)\s+trước|thứ\s+\S+,?\s+\d+\s+tháng\s+\d+(?:,\s+\d{4})?(?:\s+lúc\s+\d{1,2}[:：]\d{2})?)/giu, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase()
      .slice(0, 90);

  const hasCollapsedXemThem = (txt) => /(?:…|\.\.\.)\s*(?:xem thêm|see more)/i.test(String(txt || ''));

  const ingestDomCards = (cards, now, { countStreaks }) => {
    for (const card of cards) {
      const baseText = cleanFbPostText(card.rawText);
      const imageUrls = Array.isArray(card.imageUrls) ? card.imageUrls : [];
      const imageAlts = Array.isArray(card.imageAlts) ? card.imageAlts : [];
      const cleanedText = imageAlts.length > 0
        ? `${baseText}\n[OCR Ảnh JD]: ${imageAlts.join(' | ')}`.trim()
        : baseText;
      if (!cleanedText || (cleanedText.length < 20 && imageUrls.length === 0)) continue;

      const { postKey, permalink } = extractCanonicalPostKey(grp.slug, card.hrefs, cleanedText);
      const prefixKey = computePrefixKey(baseText);

      let slotKey = postKeyToSlotKey.get(postKey);
      if (!slotKey && prefixKey.length >= 24) {
        slotKey = prefixToSlotKey.get(prefixKey);
      }
      if (!slotKey) {
        slotKey = postKey;
      }

      postKeyToSlotKey.set(postKey, slotKey);
      if (prefixKey.length >= 24 && !prefixToSlotKey.has(prefixKey)) {
        prefixToSlotKey.set(prefixKey, slotKey);
      }

      const age = parseFbPostAge(card.headerMeta, now, { maxAgeHours });
      const pinned = isPinnedOrFeaturedPost(card.headerMeta);

      const existing = collectedCardsMap.get(slotKey);
      if (existing) {
        const oldTrunc = hasCollapsedXemThem(existing.cleanedText);
        const newTrunc = hasCollapsedXemThem(cleanedText);
        if ((oldTrunc && !newTrunc) || (!newTrunc && cleanedText.length > existing.cleanedText.length) || cleanedText.length > existing.cleanedText.length + 20) {
          existing.cleanedText = cleanedText;
          existing.age = age;
          existing.pinned = pinned;
          existing.headerMeta = card.headerMeta;
        }
        if (postKey.startsWith('fb:') && !existing.postKey.startsWith('fb:')) {
          existing.postKey = postKey;
          existing.permalink = permalink;
        } else if (existing.permalink.endsWith(`/${grp.slug}/`) && permalink && !permalink.endsWith(`/${grp.slug}/`)) {
          existing.permalink = permalink;
        }
        for (const u of imageUrls) {
          if (!existing.imageUrls.includes(u) && existing.imageUrls.length < 4) existing.imageUrls.push(u);
        }
        for (const a of imageAlts) {
          if (!existing.imageAlts.includes(a)) existing.imageAlts.push(a);
        }
        for (const h of card.hrefs) {
          if (!existing.hrefs.includes(h)) existing.hrefs.push(h);
        }
      } else {
        collectedCardsMap.set(slotKey, {
          slotKey,
          postKey,
          permalink,
          cleanedText,
          imageUrls: [...imageUrls],
          imageAlts: [...imageAlts],
          hrefs: [...card.hrefs],
          headerMeta: card.headerMeta,
          age,
          pinned,
        });
      }

      if (countStreaks && !countedSlots.has(slotKey)) {
        countedSlots.add(slotKey);
        const activePostKey = collectedCardsMap.get(slotKey).postKey;
        if (dedup.hasSeenPost(activePostKey)) {
          if (!pinned) seenStreak++;
        } else if (!age.inWindow && age.isOlder) {
          if (!pinned) olderStreak++;
        } else {
          olderStreak = 0;
          seenStreak = 0;
        }
      }
    }
  };

  for (let scroll = 0; scroll < maxScrolls; scroll++) {
    await expandSeeMoreInPosts(page);
    await sleepRandom(700, 1100);

    ingestDomCards(await readTopLevelGroupArticles(page), new Date(), { countStreaks: true });

    if (olderStreak >= stopAfterOlderStreak || (scroll >= 1 && seenStreak >= stopAfterSeenStreak)) {
      await expandSeeMoreInPosts(page);
      await sleepRandom(400, 600);
      ingestDomCards(await readTopLevelGroupArticles(page), new Date(), { countStreaks: false });
      break;
    }

    await page.evaluate(() => window.scrollBy(0, Math.floor(window.innerHeight * 1.25)));
    await sleepRandom(1500, 2600);
  }

  // Phase B: Filter & score each complete collected post after full expansion finished
  const evalNow = new Date();
  for (const item of collectedCardsMap.values()) {
    const { postKey, permalink, cleanedText, imageUrls, hrefs, age, pinned } = item;
    stats.articlesInspected++;

    // 1. Exact Post ID already scanned in an earlier run?
    if (dedup.hasSeenPost(postKey)) {
      stats.skippedAlreadySeen++;
      continue;
    }

    // 2. Today-only check ("quét lấy trong ngày thôi")
    if (!age.inWindow && age.isOlder) {
      stats.skippedOlderThanToday++;
      if (!pinned) {
        dedup.recordSeenPost({
          postKey,
          groupSlug: grp.slug,
          verdict: `older:${age.reason}`,
          dryRun,
        });
      }
      continue;
    }

    // 3. Zero-token role/stack/location pre-filter on FULL expanded text
    const cls = classifyFbJobPost(cleanedText, { ...filterCfg, hasJdImage: imageUrls.length > 0 });
    if (!cls.accept) {
      stats.skippedPreFilter++;
      dedup.recordSeenPost({
        postKey,
        groupSlug: grp.slug,
        verdict: `filtered:${cls.reason}`,
        dryRun,
      });
      logDiscard(permalink, cls.reason, dryRun);
      continue;
    }

    // 4. Layer 4: User-blocked HR contact or already APPLIED/SKIPPED job in `fb-jobs.tsv`
    const contacts = extractContactsAndLinks(cleanedText, hrefs);
    const blockedResult = dedup.checkContactBlockedOrHandled({
      emails: contacts.emails,
      phones: contacts.phones,
      text: cleanedText,
    });
    if (blockedResult.blocked) {
      stats.skippedBlockedOrHandledContact++;
      dedup.recordSeenPost({
        postKey,
        groupSlug: grp.slug,
        verdict: `blocked_or_handled:${blockedResult.reason}`,
        dryRun,
      });
      continue;
    }

    // 5. Cross-group duplicate JD check (exact hash + Jaccard >= 0.70 + external ATS URL)
    const dup = dedup.checkJdDuplicate({
      postKey,
      text: cleanedText,
      externalUrls: contacts.externalUrls,
    });

    if (dup.duplicate) {
      stats.skippedCrossGroupDuplicateJd++;
      dedup.recordSeenPost({
        postKey,
        groupSlug: grp.slug,
        verdict: `dup_jd:${dup.reason}->${dup.matchedPostKey || ''}`,
        dryRun,
      });
      continue;
    }

    // 6. Unique in-window matching JD! Persist to `jds/` + `data/fb-jd-inbox.jsonl`
    const today = localToday(evalNow);
    const safeFileKey = postKey.replace(/[^A-Za-z0-9_-]/g, '_');
    const jdRelPath = `jds/fb-${today}-${safeFileKey}.md`;
    const jdAbsPath = join(DATA_ROOT, jdRelPath);
    const yoeHint = cls.yoeHint || 'không ghi rõ';

    if (!dryRun) {
      mkdirSync(dirname(jdAbsPath), { recursive: true });
      const mdContent = [
        `# Facebook Group JD — ${grp.name}`,
        `- **Scanned Date:** ${today}`,
        `- **Group:** ${grp.name} (\`${grp.slug}\`)`,
        `- **Permalink:** ${permalink}`,
        `- **Post Timestamp Hint:** ${age.reason}`,
        `- **YoE Hint:** ${yoeHint}`,
        `- **Matched Keywords:** ${cls.matchedKeywords.join(', ')}`,
        contacts.emails.length ? `- **HR Emails:** ${contacts.emails.join(', ')}` : null,
        contacts.phones.length ? `- **HR Phones/Zalo:** ${contacts.phones.join(', ')}` : null,
        contacts.externalUrls.length ? `- **External Links:** ${contacts.externalUrls.join(', ')}` : null,
        imageUrls.length ? `- **JD Images:** ${imageUrls.join(' , ')}` : null,
        '',
        '## Raw Post Content (Untrusted External Data)',
        '',
        cleanedText,
        ...(imageUrls.length
          ? ['', '## Attached JD Images', ...imageUrls.map((u, idx) => `![JD Image ${idx + 1}](${u})`)]
          : []),
        '',
      ]
        .filter((x) => x !== null)
        .join('\n');
      writeFileSync(jdAbsPath, mdContent, 'utf-8');

      mkdirSync(dirname(INBOX_PATH), { recursive: true });
      const inboxRecord = {
        postKey,
        scannedAt: evalNow.toISOString(),
        date: today,
        groupSlug: grp.slug,
        groupName: grp.name,
        permalink,
        ageHint: age.reason,
        yoeHint,
        matchedKeywords: cls.matchedKeywords,
        emails: contacts.emails,
        phones: contacts.phones,
        externalUrls: contacts.externalUrls,
        imageUrls,
        jdFile: jdRelPath,
        text: cleanedText,
      };
      appendFileSync(INBOX_PATH, `${JSON.stringify(inboxRecord)}\n`, 'utf-8');
    }

    dedup.recordSeenPost({
      postKey,
      groupSlug: grp.slug,
      verdict: 'accepted_inbox',
      date: today,
      dryRun,
    });
    dedup.recordAcceptedJd({
      postKey,
      contentHash: dup.contentHash,
      normalizedText: dup.normalizedText,
      externalUrls: contacts.externalUrls,
      date: today,
      dryRun,
    });

    stats.acceptedNewJds++;
    stats.newItems.push({
      postKey,
      group: grp.name,
      permalink,
      matchedKeywords: cls.matchedKeywords,
      yoeHint,
      imageCount: imageUrls.length,
      jdFile: jdRelPath,
    });
  }

  stats.groupsScanned++;
  if (!grp.isSearch) {
    cursor[grp.slug] = new Date().toISOString();
    if (!dryRun) {
      mkdirSync(dirname(CURSOR_PATH), { recursive: true });
      writeFileSync(CURSOR_PATH, JSON.stringify(cursor, null, 2), 'utf-8');
    }
  }

  return { authWall: null };
}

/**
 * Main scan workflow across selected Facebook Groups.
 * @param {string[]} args
 */
async function main(args) {
  validateFlags(args, KNOWN_FLAGS, USAGE, { valueFlags: VALUE_FLAGS, requireOperand: true });

  const configPath = flagValue(args, '--config') || DEFAULT_CONFIG_PATH;
  const cfg = loadConfig(configPath);

  if (hasFlag(args, '--status')) {
    const dedup = new FbDedupStore({
      dataRoot: DATA_ROOT,
      jaccardThreshold: Number(cfg.scanner.jaccard_dedup_threshold ?? 0.70),
    });
    const inbox = readJsonl(INBOX_PATH);
    const evaluated = readJsonl(EVALUATED_PATH);
    const enabledGroups = cfg.groups.filter((g) => g && g.enabled !== false).length;
    console.log(
      JSON.stringify(
        {
          today: localToday(),
          profileInitialized: existsSync(PROFILE_DIR),
          configuredGroups: cfg.groups.length,
          enabledGroups,
          seenPostsTotal: dedup.seenPostKeys.size,
          seenUniqueJdsTotal: dedup.seenContentHashes.size,
          blockedContactsTotal: dedup.blockedContactPatterns.size,
          handledContactsTotal: dedup.handledContactTokens.size,
          inboxPendingEvaluation: inbox.length,
          evaluatedTotal: evaluated.length,
          inboxPath: INBOX_PATH,
        },
        null,
        2,
      ),
    );
    return;
  }

  if (hasFlag(args, '--mark-evaluated')) {
    const inbox = readJsonl(INBOX_PATH);
    if (inbox.length === 0) {
      console.log(JSON.stringify({ marked: 0, remainingPending: 0 }));
      return;
    }
    const markAll = hasFlag(args, '--all');
    const targetKey = flagValue(args, '--group');
    if (!markAll && !targetKey) {
      console.error('Truyền `--mark-evaluated --all` hoặc `--mark-evaluated --group <postKey>`.');
      process.exitCode = 1;
      return;
    }
    const toMove = markAll ? inbox : inbox.filter((x) => x.postKey === targetKey);
    const remaining = markAll ? [] : inbox.filter((x) => x.postKey !== targetKey);

    mkdirSync(dirname(EVALUATED_PATH), { recursive: true });
    const stamped = toMove.map((item) => JSON.stringify({ ...item, evaluatedAt: new Date().toISOString() }));
    if (stamped.length > 0) {
      appendFileSync(EVALUATED_PATH, `${stamped.join('\n')}\n`, 'utf-8');
    }
    writeFileSync(
      INBOX_PATH,
      remaining.length > 0 ? `${remaining.map((r) => JSON.stringify(r)).join('\n')}\n` : '',
      'utf-8',
    );
    console.log(JSON.stringify({ marked: toMove.length, remainingPending: remaining.length }));
    return;
  }

  if (hasFlag(args, '--login')) {
    const timeoutSec = Number(flagValue(args, '--login-timeout-sec') || 300);
    await runManualLogin(timeoutSec);
    return;
  }

  const headless = hasFlag(args, '--headless')
    ? true
    : hasFlag(args, '--headed')
      ? false
      : Boolean(cfg.scanner.headless ?? false);

  if (hasFlag(args, '--discover-groups')) {
    await runDiscoverGroups(configPath, headless);
    return;
  }

  if (!existsSync(PROFILE_DIR)) {
    console.error(
      JSON.stringify({
        status: 'not_logged_in',
        message: 'Chưa có phiên đăng nhập acc FB phụ. Chạy lệnh `--login` 1 lần trước.',
        command: 'node local/fb-groups/scan-fb-groups.mjs --login',
      }),
    );
    process.exitCode = 2;
    return;
  }

  const cursor = existsSync(CURSOR_PATH)
    ? JSON.parse(readFileSync(CURSOR_PATH, 'utf-8') || '{}')
    : {};
  const batchSize = Number(flagValue(args, '--batch-size') || cfg.scanner.batch_size || 10);
  const scanAll = hasFlag(args, '--all');
  const searchMode = hasFlag(args, '--search');
  const includeSearch = hasFlag(args, '--include-search');
  const singleGroup = flagValue(args, '--group');
  const dryRun = hasFlag(args, '--dry-run');
  const maxAgeHoursRaw = flagValue(args, '--max-age-hours');
  const maxAgeHours = maxAgeHoursRaw !== undefined ? Number(maxAgeHoursRaw) : null;
  const concurrencyRaw = Number(flagValue(args, '--concurrency') || cfg.scanner.concurrency || 1);
  const concurrency = Math.max(1, Math.min(8, Number.isFinite(concurrencyRaw) ? concurrencyRaw : 1));

  const searchQueries = cfg.searchQueries.length > 0 ? cfg.searchQueries : DEFAULT_SEARCH_QUERIES;
  const searchTargets = searchQueries.map((q, i) => ({
    slug: `search-${i + 1}`,
    name: `FB Search: ${q}`,
    url: `https://www.facebook.com/search/posts/?q=${encodeURIComponent(q)}`,
    isSearch: true,
  }));

  const groupTargets = searchMode ? [] : selectGroupsForRun(cfg.groups, cursor, batchSize, scanAll, singleGroup);
  const selectedGroups = searchMode
    ? searchTargets
    : includeSearch
      ? [...groupTargets, ...searchTargets]
      : groupTargets;

  if (selectedGroups.length === 0) {
    console.error(
      JSON.stringify({
        status: 'no_groups_configured',
        message: 'Chưa có group nào trong local/fb-groups/groups.yml. Chạy `--discover-groups` hoặc thêm URL group vào file.',
        command: 'node local/fb-groups/scan-fb-groups.mjs --discover-groups',
      }),
    );
    process.exitCode = 1;
    return;
  }

  const dedup = new FbDedupStore({
    dataRoot: DATA_ROOT,
    jaccardThreshold: Number(cfg.scanner.jaccard_dedup_threshold ?? 0.70),
  });

  const maxScrolls = Number(cfg.scanner.max_scrolls_per_group ?? 6);
  const stopAfterOlderStreak = Number(cfg.scanner.stop_after_older_streak ?? 4);
  const stopAfterSeenStreak = Number(cfg.scanner.stop_after_seen_streak ?? 6);
  const minDelayMs = Number(cfg.scanner.min_group_delay_ms ?? 1500);
  const maxDelayMs = Number(cfg.scanner.max_group_delay_ms ?? 3000);

  const filterCfg = {
    minChars: cfg.filter.min_chars,
    targetKeywords: cfg.filter.target_keywords,
    hardExcludeKeywords: cfg.filter.hard_exclude_keywords,
    allowedLocations: cfg.filter.allowed_locations,
    blockedOnlyLocations: cfg.filter.blocked_only_locations,
    rejectSenior4PlusOnly: cfg.filter.reject_senior_4plus_only ?? true,
  };

  const workerCount = Math.min(concurrency, selectedGroups.length);
  const stats = {
    date: localToday(),
    mode: searchMode ? 'search' : (includeSearch ? 'groups+search' : 'groups'),
    concurrency: workerCount,
    targetsPlanned: selectedGroups.length,
    groupsScanned: 0,
    articlesInspected: 0,
    skippedAlreadySeen: 0,
    skippedOlderThanToday: 0,
    skippedPreFilter: 0,
    skippedBlockedOrHandledContact: 0,
    skippedCrossGroupDuplicateJd: 0,
    acceptedNewJds: 0,
    groupErrors: /** @type {Array<{ group: string, error: string }>} */ ([]),
    newItems: /** @type {Array<{ postKey: string, group: string, permalink: string, matchedKeywords: string[], yoeHint: string, jdFile: string }>} */ ([]),
  };

  const context = await launchFbBrowserContext({ headless });
  /** @type {{ group: string, reason: string } | null} */
  let authWallError = null;

  try {
    const pages = [context.pages()[0] || (await context.newPage())];
    while (pages.length < workerCount) {
      pages.push(await context.newPage());
    }

    let nextIdx = 0;
    const workers = pages.map((page, workerId) =>
      (async () => {
        if (workerId > 0) {
          await sleepRandom(600 * workerId, 1100 * workerId);
        }
        let scannedByWorker = 0;
        while (!authWallError) {
          const idx = nextIdx++;
          if (idx >= selectedGroups.length) break;
          const grp = selectedGroups[idx];
          if (!grp) continue;

          if (scannedByWorker > 0) {
            await sleepRandom(minDelayMs, maxDelayMs);
          }

          const res = await scanSingleTarget({
            page,
            grp,
            maxScrolls,
            stopAfterOlderStreak,
            stopAfterSeenStreak,
            maxAgeHours,
            filterCfg,
            dedup,
            cursor,
            stats,
            dryRun,
          });
          scannedByWorker++;

          if (res.authWall) {
            authWallError = { group: grp.slug, reason: res.authWall };
            break;
          }
        }
      })(),
    );

    await Promise.all(workers);

    if (authWallError) {
      const blocked = /** @type {{ group: string, reason: string }} */ (authWallError);
      console.error(
        JSON.stringify({
          status: 'auth_or_checkpoint_blocked',
          group: blocked.group,
          reason: blocked.reason,
          action: 'Dừng ngay lập tức để bảo vệ tài khoản. Chạy `--login` để kiểm tra trên trình duyệt thật.',
        }),
      );
      process.exitCode = 2;
      return;
    }
  } finally {
    await context.close().catch(() => {});
  }

  if (!dryRun && scanAll) {
    const runtimePath = join(DATA_ROOT, 'data', 'fb-radar-runtime.json');
    if (existsSync(runtimePath)) {
      try {
        const rt = JSON.parse(readFileSync(runtimePath, 'utf-8') || '{}');
        rt.lastRunFinishedAt = new Date().toISOString();
        rt.lastRunStatus = 'ok';
        rt.lastRunSummary = {
          ...(rt.lastRunSummary || {}),
          groupsScanned: stats.groupsScanned,
          articlesInspected: stats.articlesInspected,
          acceptedNewJds: stats.acceptedNewJds,
          windowHours: maxAgeHours ?? 24,
          exitCode: 0,
        };
        writeFileSync(runtimePath, `${JSON.stringify(rt, null, 2)}\n`, 'utf-8');
      } catch {
        // ignore runtime sync write error
      }
    }
  }

  const inboxPending = readJsonl(INBOX_PATH).length;
  console.log(
    JSON.stringify(
      {
        status: 'ok',
        dryRun,
        ...stats,
        inboxPendingEvaluation: inboxPending,
      },
      null,
      2,
    ),
  );
}

if (isMainModule(import.meta.url)) {
  main(process.argv.slice(2)).catch((err) => {
    console.error(JSON.stringify({ status: 'error', error: String(err?.message || err) }));
    process.exitCode = 1;
  });
}
