// @ts-check
/**
 * fb-jd-filter.mjs — Pure filtering, today-window parsing, and 3-layer JD deduplication
 * for local Facebook Group job scraping.
 *
 * Kept 100% browser-free so all parsing, timestamp math, cross-group Jaccard
 * deduplication, and stack/location pre-filtering are deterministic and unit-tested.
 */

import { createHash } from 'crypto';
import { existsSync, mkdirSync, readFileSync, appendFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { localToday } from '../../lib/local-today.mjs';

const VIETNAMESE_MONTH_MAP = new Map([
  ['1', 1], ['2', 2], ['3', 3], ['4', 4], ['5', 5], ['6', 6],
  ['7', 7], ['8', 8], ['9', 9], ['10', 10], ['11', 11], ['12', 12],
]);

const ENGLISH_MONTH_MAP = new Map([
  ['jan', 1], ['january', 1],
  ['feb', 2], ['february', 2],
  ['mar', 3], ['march', 3],
  ['apr', 4], ['april', 4],
  ['may', 5],
  ['jun', 6], ['june', 6],
  ['jul', 7], ['july', 7],
  ['aug', 8], ['august', 8],
  ['sep', 9], ['sept', 9], ['september', 9],
  ['oct', 10], ['october', 10],
  ['nov', 11], ['november', 11],
  ['dec', 12], ['december', 12],
]);

const PINNED_PATTERNS = [
  /(?<![\p{L}\p{N}])đáng chú ý(?![\p{L}\p{N}])/iu,
  /(?<![\p{L}\p{N}])bài viết đã ghim(?![\p{L}\p{N}])/iu,
  /(?<![\p{L}\p{N}])đã ghim(?![\p{L}\p{N}])/iu,
  /(?<![\p{L}\p{N}])quản trị viên đã ghim(?![\p{L}\p{N}])/iu,
  /\bpinned post\b/i,
  /\bpinned by\b/i,
  /\bfeatured\b/i,
];

const UI_NOISE_LINES = [
  /^(thích|like|bình luận|comment|chia sẻ|share|gửi|send)$/i,
  /^(xem thêm|see more|ẩn bớt|see less|xem bản dịch|see translation)$/i,
  /^\d+\s*(bình luận|comments?|lượt chia sẻ|shares?)$/i,
  /^tất cả cảm xúc:/i,
  /^all reactions:/i,
  /^facebook$/i,
  /^sắp xếp bảng feed nhóm theo$/i,
  /^bài viết mới$/i,
  /^(theo dõi|follow|đáng chú ý|tác giả)$/i,
  /^(chỉ báo trạng thái online|đang hoạt động)$/i,
];

/**
 * Detect whether a feed card is a pinned/featured banner at the top of a group.
 * Old pinned posts must never trigger chronological early-stop.
 *
 * @param {string} headerOrCardText
 * @returns {boolean}
 */
export function isPinnedOrFeaturedPost(headerOrCardText) {
  const sample = String(headerOrCardText ?? '').slice(0, 350);
  return PINNED_PATTERNS.some((re) => re.test(sample));
}

const VI_MONTH_DATE_RE = /\b(\d{1,2})\s*(?:tháng|thg)\s*(\d{1,2})(?:\s*,?\s*(\d{4}))?(?:\s+lúc\s+(\d{1,2})[:：](\d{2}))?(?![\p{L}\p{N}])/giu;
const DATE_NOISE_BEFORE_RE = /\b(?:thử việc|hợp đồng|kinh nghiệm|đặt cọc|tối thiểu|tối đa|làm việc|học việc|trong)\s+$/iu;
const DATE_NOISE_AFTER_RE = /^\s*(?:%|lương|thử việc|kinh nghiệm|kn\b|hợp đồng|bảo hiểm|triệu|tr\b|m\b|năm|tuần|ngày|tháng|lần|dự án|bạn|slot|vị trí)/iu;
const REL_DURATION_LOOKAHEAD_RE = /(?!\s*(?:nữa|sau|khi|tết|lễ|%|lương|kinh nghiệm|kn\b|yoe|tuổi|thử việc|hợp đồng|làm việc|phép|\/))/iu;

/**
 * Find the first valid Vietnamese calendar date match in `text`.
 * Rejects JD phrases like "Thử việc 2 tháng 100% lương" or invalid month/day pairs.
 *
 * @param {string} text
 * @param {Date} now
 * @param {number} cutoffMs
 * @param {number | null} maxAgeHours
 * @param {{ requireTimeSuffix?: boolean }} [opts]
 */
function matchExplicitViDate(text, now, cutoffMs, maxAgeHours, opts = {}) {
  const requireTimeSuffix = Boolean(opts.requireTimeSuffix);
  for (const m of text.matchAll(VI_MONTH_DATE_RE)) {
    const day = Number(m[1]);
    const rawMonth = m[2];
    const month = VIETNAMESE_MONTH_MAP.get(rawMonth) ?? Number(rawMonth);
    const hasTime = m[4] !== undefined;
    if (requireTimeSuffix && !hasTime) continue;
    if (!Number.isInteger(day) || day < 1 || day > 31) continue;
    if (!Number.isInteger(month) || month < 1 || month > 12) continue;

    if (!hasTime) {
      const idx = m.index ?? 0;
      const before = text.slice(Math.max(0, idx - 32), idx);
      const after = text.slice(idx + m[0].length, idx + m[0].length + 32);
      if (DATE_NOISE_BEFORE_RE.test(before) || DATE_NOISE_AFTER_RE.test(after)) continue;
    }

    const year = m[3] ? Number(m[3]) : now.getFullYear();
    const hour = m[4] !== undefined ? Number(m[4]) : 23;
    const minute = m[5] !== undefined ? Number(m[5]) : 59;
    const sameDay = year === now.getFullYear() && month === (now.getMonth() + 1) && day === now.getDate();
    let ok = sameDay;
    if (!ok && maxAgeHours != null && maxAgeHours >= 24) {
      const postDateMs = new Date(year, month - 1, day, hour, minute, 0).getTime();
      ok = postDateMs >= cutoffMs && postDateMs <= now.getTime() + 60_000;
    }
    return {
      inWindow: ok,
      isOlder: !ok,
      uncertain: false,
      reason: sameDay ? 'vi_date_today' : (ok ? `vi_date_in_window:${year}-${month}-${day}` : `vi_date_older:${year}-${month}-${day}`),
    };
  }
  return null;
}

/**
 * Parse Facebook relative or absolute timestamps (VI + EN) and decide whether
 * the post belongs to TODAY (same local calendar day, or within optional maxAgeHours).
 *
 * @param {string} rawMeta - Timestamp text / aria-label / header snippet from post card
 * @param {Date} [now] - Reference wall-clock instant (injectable for tests)
 * @param {{ maxAgeHours?: number | null }} [options] - Optional rolling-hours override; null = strict local calendar day (00:00..now)
 * @returns {{ inWindow: boolean, isOlder: boolean, uncertain: boolean, reason: string, estimatedDate?: string }}
 */
export function parseFbPostAge(rawMeta, now = new Date(), options = {}) {
  const todayStr = localToday(now);
  const startOfTodayMs = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0).getTime();
  const maxAgeHours = options.maxAgeHours ?? null;
  const cutoffMs = maxAgeHours != null && maxAgeHours > 0
    ? now.getTime() - maxAgeHours * 3_600_000
    : startOfTodayMs;

  const text = String(rawMeta ?? '')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!text) {
    return { inWindow: true, isOlder: false, uncertain: true, reason: 'missing_timestamp' };
  }

  // 1a. Authoritative Facebook tooltip Vietnamese date WITH explicit `lúc HH:mm` FIRST
  const tooltipViDate = matchExplicitViDate(text, now, cutoffMs, maxAgeHours, { requireTimeSuffix: true });
  if (tooltipViDate) return tooltipViDate;

  // 1b. Explicit "Just now" / seconds / minutes / Today / Yesterday / Hours BEFORE generic calendar patterns
  if (/(?<![\p{L}\p{N}])(vừa xong|just now|mới đây)(?![\p{L}\p{N}])/iu.test(text)) {
    return { inWindow: true, isOlder: false, uncertain: false, reason: 'just_now', estimatedDate: todayStr };
  }

  const hasDurationNoiseBefore = (idx) => {
    const before = text.slice(Math.max(0, idx - 28), idx);
    return /\b(?:chậm|load\s+chậm|tối\s+đa|tối\s+thiểu|sau|hơn|dưới|trong\s+vòng)\s*$/iu.test(before);
  };

  const rawSecMatch = text.match(/(?:^|\s|\||·)(\d{1,2})\s*(giây|secs?|seconds?)(?![\p{L}\p{N}])/iu)
    || text.match(/(?:^|\s|\||·)(\d{1,2})s(?=\s*(?:trước|ago|\||·|$))/);
  const secMatch = rawSecMatch && !hasDurationNoiseBefore(rawSecMatch.index ?? 0) ? rawSecMatch : null;
  if (secMatch) {
    const postMs = now.getTime() - Number(secMatch[1]) * 1000;
    const ok = postMs >= cutoffMs;
    return { inWindow: ok, isOlder: !ok, uncertain: false, reason: `${secMatch[1]}s_ago`, estimatedDate: localToday(new Date(postMs)) };
  }

  const fullMinMatch = text.match(/(?:^|\s|\||·)(\d{1,2})\s*(phút|mins?|minutes?)(?![\p{L}\p{N}])/iu);
  const shortMinMatch = text.match(/(?:^|\s|\||·)(\d{1,2})m(?=\s*(?:trước|ago|\||·|$))/);
  const rawMinMatch = fullMinMatch
    || (shortMinMatch && Number(shortMinMatch[1]) <= 59 && !/(?:up\s+to|upto|lương|rate|thu\s+nhập|đến|từ|[-–~])\s*$/i.test(text.slice(0, shortMinMatch.index))
      ? shortMinMatch
      : null);
  const minMatch = rawMinMatch && !hasDurationNoiseBefore(rawMinMatch.index ?? 0) ? rawMinMatch : null;
  if (minMatch) {
    const postMs = now.getTime() - Number(minMatch[1]) * 60_000;
    const ok = postMs >= cutoffMs;
    return { inWindow: ok, isOlder: !ok, uncertain: false, reason: `${minMatch[1]}m_ago`, estimatedDate: localToday(new Date(postMs)) };
  }

  if (/(?:hôm nay\s+lúc|today\s+at|(?:^|\||·)\s*(?:hôm nay|today)\s*(?:\||·|$))/iu.test(text)) {
    return { inWindow: true, isOlder: false, uncertain: false, reason: 'explicit_today', estimatedDate: todayStr };
  }

  if (/(?<![\p{L}\p{N}])(hôm qua|yesterday)(?![\p{L}\p{N}])/iu.test(text)) {
    const yestTimeMatch = text.match(/(?:hôm qua|yesterday)\s+(?:lúc|at)\s+(\d{1,2})[:：](\d{2})(?:\s*(am|pm))?/iu);
    let approxYesterday = now.getTime() - 18 * 3_600_000;
    if (yestTimeMatch) {
      let h = Number(yestTimeMatch[1]);
      const m = Number(yestTimeMatch[2]);
      const ampm = (yestTimeMatch[3] || '').toLowerCase();
      if (ampm === 'pm' && h < 12) h += 12;
      if (ampm === 'am' && h === 12) h = 0;
      approxYesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, h, m, 0).getTime();
    }
    const ok = maxAgeHours != null && maxAgeHours >= 12 ? approxYesterday >= cutoffMs : false;
    return { inWindow: ok, isOlder: !ok, uncertain: false, reason: 'yesterday' };
  }

  const fullHourMatch = text.match(/(?:^|\s|\||·)(\d{1,2})\s*(giờ|hrs?|hours?)(?![\p{L}\p{N}])/iu);
  const shortHourMatch = text.match(/(?:^|\s|\||·)(\d{1,2})h(?=\s*(?:trước|ago|\||·|$))(?!\s*[-–~]\s*\d|\d)/i);
  const rawHourMatch = fullHourMatch
    || (shortHourMatch && Number(shortHourMatch[1]) <= 23 && !/(?:[-–~]|đến|từ|lúc|from|to)\s*$/i.test(text.slice(0, shortHourMatch.index))
      ? shortHourMatch
      : null);
  const hourMatch = rawHourMatch && !hasDurationNoiseBefore(rawHourMatch.index ?? 0) ? rawHourMatch : null;
  if (hourMatch) {
    const hours = Number(hourMatch[1]);
    const postMs = now.getTime() - hours * 3_600_000;
    const ok = postMs >= cutoffMs;
    return {
      inWindow: ok,
      isOlder: !ok,
      uncertain: false,
      reason: `${hours}h_ago`,
      estimatedDate: localToday(new Date(postMs)),
    };
  }

  // 2a. Explicit calendar dates (guarded against JD probation/salary phrases)
  const viDateRes = matchExplicitViDate(text, now, cutoffMs, maxAgeHours, { requireTimeSuffix: false });
  if (viDateRes) return viDateRes;

  const enMonthFirst = text.match(/\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+(\d{1,2})(?:\s*,\s*(\d{4}))?(?![\p{L}\p{N}])/i);
  if (enMonthFirst) {
    const month = ENGLISH_MONTH_MAP.get(enMonthFirst[1].toLowerCase());
    const day = Number(enMonthFirst[2]);
    if (month != null && day >= 1 && day <= 31) {
      const year = enMonthFirst[3] ? Number(enMonthFirst[3]) : now.getFullYear();
      const sameDay = year === now.getFullYear() && month === (now.getMonth() + 1) && day === now.getDate();
      let ok = sameDay;
      if (!ok && maxAgeHours != null && maxAgeHours >= 24) {
        const postDateMs = new Date(year, month - 1, day, 23, 59, 0).getTime();
        ok = postDateMs >= cutoffMs && postDateMs <= now.getTime() + 60_000;
      }
      return {
        inWindow: ok,
        isOlder: !ok,
        uncertain: false,
        reason: sameDay ? 'en_date_today' : (ok ? `en_date_in_window:${year}-${month}-${day}` : `en_date_older:${year}-${month}-${day}`),
      };
    }
  }

  // 2b. Relative days / weeks / months / years: require explicit `trước/ago` OR standalone header token
  const explicitRelMatch = text.match(
    new RegExp(
      `(?:^|\\s|\\||·)(?:khoảng\\s+)?(\\d{1,2})\\s*(ngày|days?|d|tuần|weeks?|w|tháng|months?|năm|years?|y)\\s+(?:trước|ago)(?![\\p{L}\\p{N}])${REL_DURATION_LOOKAHEAD_RE.source}`,
      'iu',
    ),
  );
  const standaloneHeaderMatch = text.match(
    new RegExp(
      `(?:^|\\||·)\\s*(?:khoảng\\s+)?(\\d{1,2})\\s*(ngày|days?|d|tuần|weeks?|w|tháng|months?|năm|years?|y)(?:\\s+(?:trước|ago))?\\s*(?=\\||·|$)${REL_DURATION_LOOKAHEAD_RE.source}`,
      'iu',
    ),
  );
  const dayWeekMatch = explicitRelMatch || standaloneHeaderMatch;
  if (dayWeekMatch) {
    const qty = Number(dayWeekMatch[1]);
    const unit = dayWeekMatch[2].toLowerCase();
    const afterRel = text.slice((dayWeekMatch.index ?? 0) + dayWeekMatch[0].length);
    if (!DATE_NOISE_AFTER_RE.test(afterRel) && !/^\s*(?:nữa|sau|khi|tết|lễ|\/)/iu.test(afterRel)) {
      if (/^(ngày|days?|d)$/i.test(unit) && maxAgeHours != null && maxAgeHours >= 24) {
        const postMs = now.getTime() - qty * 24 * 3_600_000;
        const ok = postMs >= cutoffMs;
        return {
          inWindow: ok,
          isOlder: !ok,
          uncertain: false,
          reason: ok ? `${qty}d_in_window` : `older_relative:${dayWeekMatch[0].trim()}`,
          estimatedDate: localToday(new Date(postMs)),
        };
      }
      return { inWindow: false, isOlder: true, uncertain: false, reason: `older_relative:${dayWeekMatch[0].trim()}` };
    }
  }

  return { inWindow: true, isOlder: false, uncertain: true, reason: 'unparsed_timestamp' };
}

/**
 * Clean Facebook card text by removing UI button labels and collapsing whitespace.
 *
 * @param {string} rawText
 * @returns {string}
 */
export function cleanFbPostText(rawText) {
  const lines = String(rawText ?? '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .filter((l) => !/^\s*[\p{L}\p{N}\s\u00a0]{1,3}\u034f\s*$/u.test(l))
    .map((l) =>
      l
        .replace(/(?:[\p{L}\p{N}\s\u00a0]\u034f){3,}[\p{L}\p{N}\s\u00a0\u034f]*/gu, '')
        .replace(/\u034f/g, '')
        .replace(/[\t\u00a0]+/g, ' ')
        .trim(),
    )
    .filter((l) => l.length > 0 && !UI_NOISE_LINES.some((re) => re.test(l)));
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * Extract canonical post identity from hrefs in a Facebook group post card.
 * Falls back to a deterministic content hash when Facebook masks permalink hrefs.
 *
 * @param {string} groupIdOrSlug
 * @param {string[]} hrefs
 * @param {string} cleanedText
 * @returns {{ postKey: string, permalink: string }}
 */
export function extractCanonicalPostKey(groupIdOrSlug, hrefs = [], cleanedText = '') {
  for (const rawHref of hrefs) {
    if (!rawHref || typeof rawHref !== 'string') continue;
    let urlObj;
    try {
      urlObj = new URL(rawHref, 'https://www.facebook.com');
    } catch {
      continue;
    }

    const pathname = urlObj.pathname;
    const postMatch = pathname.match(/\/groups\/([^/?#]+)\/(?:posts|permalink)\/(\d+|pfbid[A-Za-z0-9]+)/i);
    if (postMatch) {
      const grp = postMatch[1];
      const pid = postMatch[2];
      return {
        postKey: `fb:${pid}`,
        permalink: `https://www.facebook.com/groups/${grp}/posts/${pid}/`,
      };
    }

    const pagePostMatch = pathname.match(/^\/([^/?#]+)\/posts\/(\d+|pfbid[A-Za-z0-9]+)/i);
    if (pagePostMatch) {
      const owner = pagePostMatch[1];
      const pid = pagePostMatch[2];
      return {
        postKey: `fb:${pid}`,
        permalink: `https://www.facebook.com/${owner}/posts/${pid}/`,
      };
    }

    const multi = urlObj.searchParams.get('multi_permalinks') || urlObj.searchParams.get('story_fbid');
    if (multi && /^(\d+|pfbid[A-Za-z0-9]+)$/i.test(multi)) {
      const ownerId = urlObj.searchParams.get('id');
      const permalink = ownerId && pathname.includes('permalink.php')
        ? `https://www.facebook.com/permalink.php?story_fbid=${multi}&id=${ownerId}`
        : `https://www.facebook.com/groups/${groupIdOrSlug}/posts/${multi}/`;
      return {
        postKey: `fb:${multi}`,
        permalink,
      };
    }

    const setParam = urlObj.searchParams.get('set') || '';
    const gmMatch = setParam.match(/^gm\.(\d+)$/i);
    if (gmMatch) {
      return {
        postKey: `fb:${gmMatch[1]}`,
        permalink: `https://www.facebook.com/groups/${groupIdOrSlug}/posts/${gmMatch[1]}/`,
      };
    }
  }

  const normalizedHead = normalizeTextForDedup(cleanedText).slice(0, 300);
  const fallbackId = createHash('sha256')
    .update(`${groupIdOrSlug}|${normalizedHead}`)
    .digest('hex')
    .slice(0, 16);
  const snippet = String(cleanedText ?? '')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 3 && !/^(\d+|·|:)$/u.test(l))
    .slice(0, 2)
    .join(' ')
    .slice(0, 90);
  const fallbackPermalink = groupIdOrSlug.startsWith('search-')
    ? (snippet ? `https://www.facebook.com/search/posts/?q=${encodeURIComponent(snippet)}` : 'https://www.facebook.com/search/posts/')
    : `https://www.facebook.com/groups/${groupIdOrSlug}/`;
  return {
    postKey: `fbhash:${fallbackId}`,
    permalink: fallbackPermalink,
  };
}

/**
 * Normalize JD text so cross-posted identical JDs in different groups produce
 * the same hash and comparable word shingles even when greetings/emojis change.
 *
 * @param {string} text
 * @returns {string}
 */
export function normalizeTextForDedup(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/https?:\/\/\S+/g, ' ')
    // Strip relative timestamps ("1 giờ trước", "37 phút trước", "2 days ago") so hourly fbhash stays time-invariant
    .replace(/(?:^|\s)(?:khoảng\s+)?\d{1,3}\s*(?:giây|phút|giờ|ngày|tuần|tháng|năm|secs?|seconds?|mins?|minutes?|hrs?|hours?|days?|weeks?)\s*(?:trước|ago)(?![\p{L}\p{N}])/giu, ' ')
    .replace(/^\s*(?:khoảng\s+)?\d{1,2}\s*(?:giây|phút|giờ|ngày|h|m|d)\s*$/gimu, ' ')
    .replace(/(?<![\p{L}\p{N}])(?:vừa xong|just now|mới đây|hôm qua|yesterday)(?![\p{L}\p{N}])/giu, ' ')
    // Strip Vietnamese day-of-week + date-time header lines
    .replace(/^\s*(?:thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ\s+nhật)\s*,?\s*\d{1,2}\s*(?:tháng|thg)\s*\d{1,2}(?:\s*,?\s*\d{4})?(?:\s+lúc\s+\d{1,2}[:：]\d{2})?\s*$/gimu, ' ')
    .replace(/^\s*(?:hôm nay\s+lúc|today\s+at)\s+\d{1,2}[:：]\d{2}(?:\s*(?:am|pm))?\s*$/gimu, ' ')
    // Strip trailing Facebook UI footer noise & dynamic reaction/comment counters
    .replace(/(?<![\p{L}\p{N}])(?:đã chia sẻ bài viết|viết bình luận công khai|viết câu trả lời|hãy gửi bình luận đầu tiên của bạn|nội dung do ai tạo|ẩn bớt|xem thêm)[^\n]*/giu, ' ')
    .replace(/(?<![\p{L}\p{N}])có thể là (?:hình ảnh|đồ họa|bản đồ|ảnh) về[^\n]*/giu, ' ')
    .replace(/(?:\n\s*[+\d.,]+\s*)+$/g, ' ')
    // Strip common Vietnamese/English group greeting lines at the top of posts
    .replace(/^\s*(chào mọi người|chào anh em|chào cả nhà|hi mọi người|hi anh em|hello anh em|chào ad|xin phép admin)[^\n]*\n?/gim, ' ')
    // Keep Vietnamese letters, ASCII letters, digits; turn punctuation/emojis into spaces
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Compute 2-word bigrams for near-duplicate JD detection across 30 groups
 * (resilient even on short 35-60 word Facebook HR posts when group greetings change).
 *
 * @param {string} normalizedText
 * @param {number} [shingleSize]
 * @returns {Set<string>}
 */
export function computeWordShingles(normalizedText, shingleSize = 2) {
  const words = normalizedText.split(' ').filter((w) => w.length > 1);
  const shingles = new Set();
  if (words.length < shingleSize) {
    if (words.length > 0) shingles.add(words.join(' '));
    return shingles;
  }
  for (let i = 0; i <= words.length - shingleSize; i++) {
    shingles.add(words.slice(i, i + shingleSize).join(' '));
  }
  return shingles;
}

/**
 * Jaccard similarity between two shingle sets (0..1).
 *
 * @param {Set<string>} setA
 * @param {Set<string>} setB
 * @returns {number}
 */
export function jaccardSimilarity(setA, setB) {
  if (setA.size === 0 || setB.size === 0) return 0;
  const [smaller, larger] = setA.size <= setB.size ? [setA, setB] : [setB, setA];
  let intersection = 0;
  for (const item of smaller) {
    if (larger.has(item)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

/**
 * Extract normalized emails and VN phone numbers from any raw text.
 * Shared between `extractContactsAndLinks`, `FbDedupStore`, and `fb-tracker.mjs`.
 *
 * @param {string} text
 * @returns {{ emails: string[], phones: string[] }}
 */
export function extractNormalizedContacts(text) {
  const source = String(text ?? '');
  const emails = Array.from(
    new Set((source.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || []).map((e) => e.toLowerCase())),
  );

  const phones = Array.from(
    new Set(
      (source.match(/(?:\(?\+?84\)?|0)(?:[\s.-]*\d){8,9}\b/g) || [])
        .map((p) => p.replace(/[^\d+]/g, '').replace(/^\+840?(\d{8,9})$/, '0$1').replace(/^840?(\d{8,9})$/, '0$1')),
    ),
  );

  return { emails, phones };
}

/**
 * Extract external URLs (non-Facebook) and HR contact info (emails, VN phone numbers).
 *
 * @param {string} text
 * @param {string[]} [hrefs]
 * @returns {{ externalUrls: string[], emails: string[], phones: string[] }}
 */
export function extractContactsAndLinks(text, hrefs = []) {
  const rawUrls = [
    ...(String(text ?? '').match(/https?:\/\/[^\s)>\]"']+/gi) || []),
    ...hrefs,
  ];
  const externalSet = new Set();
  for (const raw of rawUrls) {
    try {
      const u = new URL(raw);
      // Unwrap Facebook link shim: https://l.facebook.com/l.php?u=...
      if ((u.hostname === 'l.facebook.com' || u.hostname === 'lm.facebook.com') && u.searchParams.get('u')) {
        const unwrapped = new URL(u.searchParams.get('u') || '');
        unwrapped.searchParams.delete('fbclid');
        externalSet.add(unwrapped.toString());
        continue;
      }
      if (/(^|\.)facebook\.com$|(^|\.)fb\.com$|(^|\.)fbcdn\.net$|(^|\.)messenger\.com$/i.test(u.hostname)) {
        continue;
      }
      u.searchParams.delete('fbclid');
      externalSet.add(u.toString());
    } catch {
      // ignore malformed URLs
    }
  }

  const { emails, phones } = extractNormalizedContacts(text);

  return {
    externalUrls: Array.from(externalSet),
    emails,
    phones,
  };
}

const DEFAULT_HIRING_SIGNALS = [
  'tuyển', 'tuyen dung', 'hiring', 'we are hiring', 'looking for', 'cần tìm đồng đội',
  'tìm đồng đội', 'ứng tuyển', 'apply', 'gửi cv', 'send cv', 'inbox cv', 'jd',
  'mức lương', 'range lương', 'salary', 'gross', 'net', 'upto', 'up to', 'onboard',
  'phỏng vấn', 'interview', 'quyền lợi', 'yêu cầu', 'requirements',
];

const DEFAULT_JOB_SEEKER_SIGNALS = [
  'em đang tìm việc', 'mình đang tìm việc', 'cần tìm việc', 'xin việc', 'xin thực tập',
  'tìm chỗ thực tập', 'open to work', 'looking for a job', 'looking for new opportunity',
  'em mới ra trường cần tìm', 'nhận làm đồ án', 'nhận code thuê', 'nhận dự án freelance',
  'pass lại khóa học', 'nhượng lại khóa học',
  'mong muốn tìm 1 công việc', 'mong muốn tìm công việc', 'tìm cơ hội intern',
  'đang tìm cơ hội', 'xin review cv', 'chờ lấy bằng',
  'giảm 70% học phí', 'giảm 50% học phí', 'ưu đãi học phí', 'đóng học phí',
  'thu học phí', 'ctv du lịch', 'bán tour', 'booking tour',
];

const DEFAULT_TARGET_KEYWORDS = [
  'typescript', 'javascript', 'react', 'reactjs', 'react.js', 'next', 'nextjs', 'next.js',
  'nest', 'nestjs', 'nest.js', 'node', 'nodejs', 'node.js', 'express', 'expressjs',
  'fullstack', 'full-stack', 'full stack', 'frontend', 'front-end', 'front end',
  'backend', 'back-end', 'back end', 'web developer', 'software engineer', 'lập trình viên',
  'postgresql', 'postgres', 'mysql', 'sql server', 'mongodb', 'redis',
  'prisma', 'drizzle', 'rest api', 'restful api', 'graphql', 'socket.io',
  'zustand', 'tailwind', 'python', 'erp', 'erpnext', 'sap', 'sap b1',
  'turborepo', 'docker', 'n8n',
];

const CONFLICTING_DEV_STACK_KEYWORDS = [
  'php', 'laravel', 'wordpress', 'magento', 'shopify liquid',
  '.net', 'c#', 'asp.net', 'blazor',
  'golang only', 'rust only', 'c++', 'embedded', 'firmware',
  'ios developer', 'swift', 'android developer', 'kotlin', 'flutter',
  'brse n1', 'brse n2', 'tiếng nhật n1', 'tiếng nhật n2',
];

const DEFAULT_HARD_EXCLUDE_ROLES = [
  ...CONFLICTING_DEV_STACK_KEYWORDS,
  'manual tester', 'qa manual', 'automation qa', 'qc engineer',
  'comtor', 'it comtor',
  'business analyst', 'telesale', 'hr intern', 'talent acquisition', 'kế toán',
];

/**
 * Escape regex metacharacters in user-supplied keyword strings.
 *
 * @param {string} s
 * @returns {string}
 */
function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Match a keyword cleanly against text (respecting token boundaries for short words like "node", "c#").
 *
 * @param {string} lowerText
 * @param {string} keyword
 * @returns {boolean}
 */
function containsKeyword(lowerText, keyword) {
  const kw = keyword.toLowerCase().trim();
  if (!kw) return false;
  if (/^[a-z0-9]+$/i.test(kw)) {
    return new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegex(kw)}(?![\\p{L}\\p{N}])`, 'iu').test(lowerText);
  }
  return lowerText.includes(kw);
}

const TARGET_SENIORITY_PATTERNS = [
  /(?<![\p{L}\p{N}])(fresher|junior|jr|middle|mid-level|mid level)(?![\p{L}\p{N}])/iu,
  /(?<![\p{L}\p{N}.])(?:0(?:\.5)?\s*[-–~]\s*[123]|0(?:\.5)?\s+đến\s+[123]|1(?:\.5)?\s*[-–~]\s*[234]|1(?:\.5)?\s+đến\s+[234]|2(?:\.5)?\s*[-–~]\s*[34]|2(?:\.5)?\s+đến\s+[34])\s*(?:năm|nam|years?|yrs?|yoe)(?![\p{L}\p{N}])/iu,
  /(?<![\p{L}\p{N}.\-–~])(?:(?:từ|ít nhất|tối thiểu|trên|min|at least|hơn)\s+)?(6\s*tháng|0\.5|1(?:\.5)?|2(?:\.5)?|3)\s*\+?\s*(?:năm|nam|years?|yrs?|yoe)(?![\p{L}\p{N}])/iu,
];

const HIGH_YOE_PATTERNS = [
  /(?<![\p{L}\p{N}])(?:từ|ít nhất|tối thiểu|trên|min|minimum|at least|over|hơn)\s*([4-9]|1\d)\s*\+?\s*(?:năm|nam|years?|yrs?|yoe)(?![\p{L}\p{N}])/iu,
  /(?<![\p{L}\p{N}.\-–~])([4-9]|1\d)\s*\+\s*(?:năm|nam|years?|yrs?|yoe)(?![\p{L}\p{N}])/iu,
  /(?<![\p{L}\p{N}.])([4-9])\s*(?:[-–~]|đến)\s*([5-9]|1\d)\s*(?:năm|nam|years?|yrs?|yoe)(?![\p{L}\p{N}])/iu,
  /(?<![\p{L}\p{N}])(?:kinh nghiệm|kn|experience|yoe)\s*[:：]?\s*(?:từ\s*)?([4-9]|1\d)\s*(?:\+|\s*(?:năm|nam|years?|yrs?))(?![\p{L}\p{N}])/iu,
  /(?<![\p{L}\p{N}.\-–~])([4-9]|1\d)\s*\+?\s*(?:năm|nam|years?|yrs?|yoe)\s*(?:kinh nghiệm|kn|experience|exp)(?![\p{L}\p{N}])/iu,
];

/**
 * Analyze seniority / years-of-experience hints in a Facebook JD post.
 * Rejects pure Senior 4+/5+ year posts when no Junior/Middle (0.5-3.5y) signal is present.
 *
 * @param {string} rawText
 * @returns {{ rejectSeniorOnly: boolean, yoeHint: string }}
 */
export function analyzePostSeniority(rawText) {
  const text = cleanFbPostText(rawText).replace(/\s+/g, ' ');

  let matchedTarget = '';
  for (const re of TARGET_SENIORITY_PATTERNS) {
    const m = text.match(re);
    if (m) {
      matchedTarget = m[0].trim();
      break;
    }
  }

  let matchedHigh = '';
  for (const re of HIGH_YOE_PATTERNS) {
    const m = text.match(re);
    if (m) {
      matchedHigh = m[0].trim();
      break;
    }
  }

  if (matchedHigh && !matchedTarget) {
    return { rejectSeniorOnly: true, yoeHint: matchedHigh };
  }
  if (matchedHigh && matchedTarget) {
    return { rejectSeniorOnly: false, yoeHint: matchedTarget };
  }
  return { rejectSeniorOnly: false, yoeHint: matchedTarget || 'không ghi rõ số năm' };
}

/**
 * Zero-token pre-filter classifying whether a Facebook post is a relevant JD
 * worth sending to the AI CV evaluator.
 *
 * @param {string} rawText
 * @param {{
 *   minChars?: number,
 *   hasJdImage?: boolean,
 *   targetKeywords?: string[],
 *   hardExcludeKeywords?: string[],
 *   allowedLocations?: string[],
 *   blockedOnlyLocations?: string[],
 *   rejectSenior4PlusOnly?: boolean,
 * }} [config]
 * @returns {{ accept: boolean, reason: string, matchedKeywords: string[], yoeHint?: string }}
 */
export function classifyFbJobPost(rawText, config = {}) {
  const text = cleanFbPostPostBodyForFilter(rawText);
  const hasJdImage = Boolean(config.hasJdImage);
  const minChars = config.minChars ?? (hasJdImage ? 30 : 70);

  if (text.length < minChars) {
    return { accept: false, reason: 'too_short', matchedKeywords: [] };
  }

  const lower = text.toLowerCase();

  // 1. Job-seeker / spam check (unless unambiguous recruiter framing also appears)
  const isJobSeeker = DEFAULT_JOB_SEEKER_SIGNALS.some((s) => lower.includes(s));
  const strongRecruiter = /\b(gửi cv về|send cv to|apply tại|tuyển gấp|đang tuyển|hiring)\b/i.test(lower);
  if (isJobSeeker && !strongRecruiter) {
    return { accept: false, reason: 'job_seeker_or_spam', matchedKeywords: [] };
  }

  // 2. Must look like a job/hiring post
  const hasHiringSignal = DEFAULT_HIRING_SIGNALS.some((s) => containsKeyword(lower, s));
  if (!hasHiringSignal) {
    return { accept: false, reason: 'not_hiring_post', matchedKeywords: [] };
  }

  // 3. Location check: reject if ONLY Hanoi / Da Nang onsite with zero HCM or Remote signal
  const allowedLocs = config.allowedLocations ?? [
    'hcm', 'hồ chí minh', 'ho chi minh', 'sài gòn', 'saigon', 'tp.hcm', 'tphcm',
    'thủ đức', 'thu duc', 'tân bình', 'quận 1', 'quận 2', 'quận 3', 'quận 7', 'quận 10',
    'bình thạnh', 'phú nhuận', 'gò vấp', 'remote', 'work from home', 'wfh', 'anywhere',
  ];
  const blockedLocs = config.blockedOnlyLocations ?? [
    'hà nội', 'ha noi', 'hanoi', 'cầu giấy', 'nam từ liêm', 'thanh xuân', 'đống đa', 'ba đình', 'hoàng mai',
    'đà nẵng', 'da nang', 'danang', 'hải phòng',
  ];

  const hasAllowedLoc = allowedLocs.some((loc) => containsKeyword(lower, loc));
  const hasBlockedLoc = blockedLocs.some((loc) => containsKeyword(lower, loc));
  if (hasBlockedLoc && !hasAllowedLoc) {
    return { accept: false, reason: 'location_mismatch_non_hcm', matchedKeywords: [] };
  }

  // 4. Tech stack match
  const targetKws = config.targetKeywords ?? DEFAULT_TARGET_KEYWORDS;
  const hardExcludeKws = config.hardExcludeKeywords ?? DEFAULT_HARD_EXCLUDE_ROLES;

  const matchedKeywords = targetKws.filter((kw) => containsKeyword(lower, kw));
  if (
    matchedKeywords.length === 1 &&
    matchedKeywords[0].toLowerCase() === 'express' &&
    !/\b(node|nodejs|node\.js|nestjs|react|nextjs|next\.js|typescript|javascript|backend|back-end|fullstack|full-stack|frontend|front-end|api|dev|developer|engineer|lập trình|code|sql|mongodb|postgresql)\b/i.test(lower)
  ) {
    return { accept: false, reason: 'non_it_express_name', matchedKeywords: [] };
  }

  if (matchedKeywords.length === 0) {
    const excludedHit = hardExcludeKws.find((kw) => containsKeyword(lower, kw));
    if (excludedHit) {
      return {
        accept: false,
        reason: `off_stack:${excludedHit}`,
        matchedKeywords: [],
      };
    }
    const generalDevHiring = /\b(tuyển|hiring)\b[\s\S]{0,60}\b(dev|developer|engineer|lập trình viên|it|fullstack|full-stack|frontend|backend)\b/i.test(lower);
    if (hasJdImage && generalDevHiring) {
      matchedKeywords.push('jd_image_attached');
    } else {
      return {
        accept: false,
        reason: 'no_target_stack_keyword',
        matchedKeywords: [],
      };
    }
  }

  // Guard against generic role titles ("Frontend/Fullstack/Backend/Web Developer/Lập trình viên") where the ONLY dev stack is conflicting (PHP/.NET/C++)
  const genericRoleTitles = new Set([
    'fullstack', 'full-stack', 'full stack',
    'frontend', 'front-end', 'front end',
    'backend', 'back-end', 'back end',
    'web developer', 'software engineer', 'lập trình viên',
  ]);
  const specificStackHits = matchedKeywords.filter(
    (k) => !genericRoleTitles.has(k.toLowerCase()),
  );
  if (specificStackHits.length === 0) {
    const offStack = CONFLICTING_DEV_STACK_KEYWORDS.find((kw) => containsKeyword(lower, kw));
    if (offStack) {
      return { accept: false, reason: `generic_role_but_off_stack:${offStack}`, matchedKeywords: [] };
    }
  }

  // 5. Seniority / YoE check: filter out Senior 4+/5+ only posts
  const seniority = analyzePostSeniority(text);
  if ((config.rejectSenior4PlusOnly ?? true) && seniority.rejectSeniorOnly) {
    return {
      accept: false,
      reason: `senior_4plus_only:${seniority.yoeHint}`,
      matchedKeywords: [],
      yoeHint: seniority.yoeHint,
    };
  }

  if (hasJdImage && !matchedKeywords.includes('jd_image_attached')) {
    matchedKeywords.push('jd_image_attached');
  }

  return { accept: true, reason: 'matched', matchedKeywords, yoeHint: seniority.yoeHint };
}

/**
 * Strip hashtags block at tail only if huge, preserving core body.
 *
 * @param {string} rawText
 * @returns {string}
 */
function cleanFbPostPostBodyForFilter(rawText) {
  return cleanFbPostText(rawText);
}

/**
 * Persistent 3-layer deduplication ledger stored in User Layer (`data/`):
 *   1. `data/fb-seen-posts.tsv` — every postKey ever scanned (accepted or rejected)
 *   2. `data/fb-seen-jds.tsv`   — contentHash + normalized text of accepted JDs for cross-group Jaccard dedup
 *   3. Optional external URL set (`data/scan-history.tsv` + `data/pipeline.md`)
 */
export class FbDedupStore {
  /**
   * @param {{
   *   dataRoot: string,
   *   jaccardThreshold?: number,
   * }} opts
   */
  constructor({ dataRoot, jaccardThreshold = 0.70 }) {
    this.dataRoot = dataRoot;
    this.jaccardThreshold = jaccardThreshold;
    this.seenPostsPath = join(dataRoot, 'data', 'fb-seen-posts.tsv');
    this.seenJdsPath = join(dataRoot, 'data', 'fb-seen-jds.tsv');
    this.blockedContactsPath = join(dataRoot, 'data', 'fb-blocked-contacts.tsv');
    this.fbJobsPath = join(dataRoot, 'data', 'fb-jobs.tsv');

    /** @type {Set<string>} */
    this.seenPostKeys = new Set();
    /** @type {Map<string, string>} contentHash -> original postKey */
    this.seenContentHashes = new Map();
    /** @type {Array<{ postKey: string, date: string, shingles: Set<string> }>} */
    this.seenJdShingles = [];
    /** @type {Set<string>} */
    this.seenExternalUrls = new Set();
    /** @type {Set<string>} */
    this.blockedContactPatterns = new Set();
    /** @type {Map<string, { id: string, status: string }>} */
    this.handledContactTokens = new Map();

    this._load();
  }

  _load() {
    if (existsSync(this.seenPostsPath)) {
      const lines = readFileSync(this.seenPostsPath, 'utf-8').split(/\r?\n/);
      for (const line of lines) {
        if (!line || line.startsWith('#') || line.startsWith('post_key\t')) continue;
        const [postKey] = line.split('\t');
        if (postKey) this.seenPostKeys.add(postKey.trim());
      }
    }

    if (existsSync(this.seenJdsPath)) {
      const lines = readFileSync(this.seenJdsPath, 'utf-8').split(/\r?\n/);
      for (const line of lines) {
        if (!line || line.startsWith('#') || line.startsWith('post_key\t')) continue;
        const [postKey, date, contentHash, normalizedSample] = line.split('\t');
        if (!postKey || !contentHash) continue;
        this.seenContentHashes.set(contentHash.trim(), postKey.trim());
        if (normalizedSample) {
          this.seenJdShingles.push({
            postKey: postKey.trim(),
            date: (date || '').trim(),
            shingles: computeWordShingles(normalizedSample.trim()),
          });
        }
      }
    }

    const scanHistoryPath = join(this.dataRoot, 'data', 'scan-history.tsv');
    if (existsSync(scanHistoryPath)) {
      const lines = readFileSync(scanHistoryPath, 'utf-8').split(/\r?\n/);
      for (const line of lines) {
        if (!line || line.startsWith('url\t')) continue;
        const [url] = line.split('\t');
        if (url) this.seenExternalUrls.add(this._normUrl(url));
      }
    }

    if (existsSync(this.blockedContactsPath)) {
      const lines = readFileSync(this.blockedContactsPath, 'utf-8').split(/\r?\n/);
      for (const line of lines) {
        if (!line || line.startsWith('#') || line.startsWith('pattern\t')) continue;
        const [pattern] = line.split('\t');
        const clean = (pattern || '').trim().toLowerCase();
        if (!clean) continue;
        this.blockedContactPatterns.add(clean);
        const { emails, phones } = extractNormalizedContacts(clean);
        for (const e of emails) this.blockedContactPatterns.add(e);
        for (const p of phones) this.blockedContactPatterns.add(p);
      }
    }

    if (existsSync(this.fbJobsPath)) {
      const lines = readFileSync(this.fbJobsPath, 'utf-8').split(/\r?\n/).filter((l) => l.trim().length > 0);
      if (lines.length > 0) {
        const header = lines[0].split('\t');
        const hasHeader = header[0] === 'id' && header.includes('status');
        const idIdx = hasHeader ? header.indexOf('id') : 0;
        const statusIdx = hasHeader ? header.indexOf('status') : 1;
        const contactsIdx = hasHeader ? header.indexOf('contacts') : 8;
        for (let i = hasHeader ? 1 : 0; i < lines.length; i++) {
          const parts = lines[i].split('\t');
          const id = (parts[idIdx] || '').trim();
          const status = (parts[statusIdx] || '').trim().toUpperCase();
          const contacts = contactsIdx >= 0 ? (parts[contactsIdx] || '') : '';
          if (!id || (status !== 'APPLIED' && status !== 'SKIPPED')) continue;
          const { emails, phones } = extractNormalizedContacts(contacts);
          for (const e of emails) this.handledContactTokens.set(e, { id, status });
          for (const p of phones) this.handledContactTokens.set(p, { id, status });
        }
      }
    }
  }

  /**
   * @param {string} url
   * @returns {string}
   */
  _normUrl(url) {
    try {
      const u = new URL(url.trim());
      u.hash = '';
      u.searchParams.delete('fbclid');
      u.searchParams.delete('utm_source');
      u.searchParams.delete('utm_medium');
      u.searchParams.delete('utm_campaign');
      return u.toString().replace(/\/$/, '').toLowerCase();
    } catch {
      return url.trim().toLowerCase();
    }
  }

  /**
   * Fast check if exact Facebook postKey was already processed in any previous run.
   *
   * @param {string} postKey
   * @returns {boolean}
   */
  hasSeenPost(postKey) {
    return this.seenPostKeys.has(postKey);
  }

  /**
   * Check whether a candidate JD duplicates any previously collected JD (same group,
   * cross-posted across another group, or already-tracked external ATS URL).
   *
   * @param {{ postKey: string, text: string, externalUrls?: string[] }} item
   * @returns {{ duplicate: boolean, reason: string, matchedPostKey?: string, contentHash: string, normalizedText: string }}
   */
  checkJdDuplicate({ postKey, text, externalUrls = [] }) {
    const normalizedText = normalizeTextForDedup(text);
    const contentHash = createHash('sha256').update(normalizedText).digest('hex').slice(0, 24);

    if (this.seenPostKeys.has(postKey)) {
      return { duplicate: true, reason: 'seen_post_id', matchedPostKey: postKey, contentHash, normalizedText };
    }

    const exactHit = this.seenContentHashes.get(contentHash);
    if (exactHit) {
      return { duplicate: true, reason: 'exact_content_hash', matchedPostKey: exactHit, contentHash, normalizedText };
    }

    for (const extUrl of externalUrls) {
      const norm = this._normUrl(extUrl);
      if (norm && this.seenExternalUrls.has(norm)) {
        return { duplicate: true, reason: `seen_external_url:${extUrl}`, contentHash, normalizedText };
      }
    }

    const shingles = computeWordShingles(normalizedText);
    if (shingles.size >= 4) {
      for (const prev of this.seenJdShingles) {
        const sim = jaccardSimilarity(shingles, prev.shingles);
        if (sim >= this.jaccardThreshold) {
          return {
            duplicate: true,
            reason: `near_duplicate_jaccard:${sim.toFixed(2)}`,
            matchedPostKey: prev.postKey,
            contentHash,
            normalizedText,
          };
        }
      }
    }

    return { duplicate: false, reason: 'unique', contentHash, normalizedText };
  }

  /**
   * Check whether a candidate JD matches a user-blocked contact (`data/fb-blocked-contacts.tsv`)
   * or contacts belonging to an already `APPLIED`/`SKIPPED` job (`data/fb-jobs.tsv`).
   *
   * @param {{ emails?: string[], phones?: string[], text?: string }} item
   * @returns {{ blocked: boolean, reason: string }}
   */
  checkContactBlockedOrHandled({ emails = [], phones = [], text = '' }) {
    const extracted = text ? extractNormalizedContacts(text) : { emails: [], phones: [] };
    const candidateEmails = new Set([
      ...emails.map((e) => String(e).trim().toLowerCase()).filter(Boolean),
      ...extracted.emails,
    ]);
    const candidatePhones = new Set([
      ...phones.map((p) => String(p).replace(/[^\d+]/g, '').replace(/^\+840?(\d{8,9})$/, '0$1').replace(/^840?(\d{8,9})$/, '0$1')).filter(Boolean),
      ...extracted.phones,
    ]);

    for (const email of candidateEmails) {
      if (this.blockedContactPatterns.has(email)) {
        return { blocked: true, reason: `blocked_contact:${email}` };
      }
      const handled = this.handledContactTokens.get(email);
      if (handled) {
        return { blocked: true, reason: `handled_job:${handled.id}:${handled.status}:${email}` };
      }
    }

    for (const phone of candidatePhones) {
      if (this.blockedContactPatterns.has(phone)) {
        return { blocked: true, reason: `blocked_contact:${phone}` };
      }
      const handled = this.handledContactTokens.get(phone);
      if (handled) {
        return { blocked: true, reason: `handled_job:${handled.id}:${handled.status}:${phone}` };
      }
    }

    if (text && this.blockedContactPatterns.size > 0) {
      const lowerText = String(text).toLowerCase();
      for (const pattern of this.blockedContactPatterns) {
        if (pattern.length < 4 || pattern.includes('@') || /^0\d{8,9}$/.test(pattern)) continue;
        if (containsKeyword(lowerText, pattern)) {
          return { blocked: true, reason: `blocked_pattern:${pattern}` };
        }
      }
    }

    return { blocked: false, reason: 'ok' };
  }

  /**
   * Record a scanned post in `data/fb-seen-posts.tsv` (called for BOTH accepted and rejected posts).
   *
   * @param {{ postKey: string, groupSlug: string, verdict: string, date?: string, dryRun?: boolean }} entry
   */
  recordSeenPost({ postKey, groupSlug, verdict, date = localToday(), dryRun = false }) {
    this.seenPostKeys.add(postKey);
    if (dryRun) return;
    mkdirSync(dirname(this.seenPostsPath), { recursive: true });
    if (!existsSync(this.seenPostsPath)) {
      writeFileSync(this.seenPostsPath, 'post_key\tdate\tgroup\tverdict\n', 'utf-8');
    }
    const safeVerdict = String(verdict ?? '').replace(/[\t\r\n]+/g, ' ').trim();
    appendFileSync(this.seenPostsPath, `${postKey}\t${date}\t${groupSlug}\t${safeVerdict}\n`, 'utf-8');
  }

  /**
   * Record an accepted unique JD in `data/fb-seen-jds.tsv` so cross-posts in the
   * remaining 29 groups (today or tomorrow) are caught immediately.
   *
   * @param {{ postKey: string, contentHash: string, normalizedText: string, externalUrls?: string[], date?: string, dryRun?: boolean }} entry
   */
  recordAcceptedJd({ postKey, contentHash, normalizedText, externalUrls = [], date = localToday(), dryRun = false }) {
    this.seenContentHashes.set(contentHash, postKey);
    const trimmedNorm = normalizedText.slice(0, 1200);
    this.seenJdShingles.push({
      postKey,
      date,
      shingles: computeWordShingles(trimmedNorm),
    });
    for (const u of externalUrls) {
      const norm = this._normUrl(u);
      if (norm) this.seenExternalUrls.add(norm);
    }

    if (dryRun) return;
    mkdirSync(dirname(this.seenJdsPath), { recursive: true });
    if (!existsSync(this.seenJdsPath)) {
      writeFileSync(this.seenJdsPath, 'post_key\tdate\tcontent_hash\tnormalized_sample\n', 'utf-8');
    }
    const oneLineNorm = trimmedNorm.replace(/[\t\r\n]+/g, ' ');
    appendFileSync(this.seenJdsPath, `${postKey}\t${date}\t${contentHash}\t${oneLineNorm}\n`, 'utf-8');
  }
}
