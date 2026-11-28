// @ts-check
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import {
  FbDedupStore,
  analyzePostSeniority,
  classifyFbJobPost,
  cleanFbPostText,
  extractCanonicalPostKey,
  extractContactsAndLinks,
  isPinnedOrFeaturedPost,
  parseFbPostAge,
} from './fb-jd-filter.mjs';
import {
  autoIngestInboxToTracker,
  loadBlockedContacts,
  loadFbJobs,
  renderFbShortlist,
  scoreFbInboxItemAgainstCv,
  updateFbJobStatus,
  upsertFbJob,
} from './fb-tracker.mjs';
import { parseGroupSlug } from './scan-fb-groups.mjs';

describe('parseFbPostAge — today-only ("trong ngày") filter', () => {
  // Pin reference clock: 2026-11-11 17:30:00 local time
  const now = new Date(2026, 10, 11, 17, 30, 0);

  it('accepts "Vừa xong", minutes, and hours still within today', () => {
    assert.equal(parseFbPostAge('Vừa xong', now).inWindow, true);
    assert.equal(parseFbPostAge('Just now', now).inWindow, true);
    assert.equal(parseFbPostAge('25 phút', now).inWindow, true);
    assert.equal(parseFbPostAge('15m', now).inWindow, true);
    assert.equal(parseFbPostAge('6 giờ', now).inWindow, true); // 11:30 today
    assert.equal(parseFbPostAge('16h', now).inWindow, true);   // 01:30 today
    assert.equal(parseFbPostAge('Hôm nay lúc 09:15', now).inWindow, true);
    assert.equal(parseFbPostAge('11 tháng 11 lúc 08:00', now).inWindow, true);
    assert.equal(parseFbPostAge('November 11 at 10:00 AM', now).inWindow, true);
  });

  it('rejects hours crossing into yesterday, "Hôm qua", days/weeks, and older dates', () => {
    const crossMidnight = parseFbPostAge('20 giờ', now); // 21:30 yesterday
    assert.equal(crossMidnight.inWindow, false);
    assert.equal(crossMidnight.isOlder, true);

    assert.equal(parseFbPostAge('Hôm qua lúc 21:00', now).isOlder, true);
    assert.equal(parseFbPostAge('Yesterday at 5:00 PM', now).isOlder, true);
    assert.equal(parseFbPostAge('2 ngày', now).isOlder, true);
    assert.equal(parseFbPostAge('3d', now).isOlder, true);
    assert.equal(parseFbPostAge('1 tuần', now).isOlder, true);
    assert.equal(parseFbPostAge('10 tháng 11', now).isOlder, true);
    assert.equal(parseFbPostAge('Nov 9', now).isOlder, true);
  });

  it('allows relative days and recent calendar dates when maxAgeHours > 24', () => {
    assert.equal(parseFbPostAge('2 ngày', now, { maxAgeHours: 72 }).inWindow, true);
    assert.equal(parseFbPostAge('4 ngày', now, { maxAgeHours: 72 }).inWindow, false);
    assert.equal(parseFbPostAge('10 tháng 11', now, { maxAgeHours: 48 }).inWindow, true);
    assert.equal(parseFbPostAge('Nov 9', now, { maxAgeHours: 72 }).inWindow, true);
  });

  it('prevents old-post leakage from salary ("23M"), hours ("9h - 17h"), or "ngay hôm nay"', () => {
    const nov26 = new Date(2026, 10, 26, 16, 0, 0);
    const leakedPostMeta = 'Tuyển dụng SDViCo | Thứ Ba, 3 Tháng 11, 2026 lúc 15:01 | Lương 10 đến 15M | 9h - 17h | Gia nhập ngay hôm nay!';
    const strictRes = parseFbPostAge(leakedPostMeta, nov26);
    assert.equal(strictRes.inWindow, false);
    assert.equal(strictRes.isOlder, true);
    assert.match(strictRes.reason, /^vi_date_older:2026-11-3/);

    const rollingRes = parseFbPostAge(leakedPostMeta, nov26, { maxAgeHours: 72 });
    assert.equal(rollingRes.inWindow, false);
    assert.equal(rollingRes.isOlder, true);

    const noDateHeader = 'Tuyển Dũng | Rate: Up to 23M | Làm việc 9h – 17h | Gia nhập ngay hôm nay!';
    const noDateRes = parseFbPostAge(noDateHeader, nov26);
    assert.equal(noDateRes.reason, 'unparsed_timestamp');
  });

  it('captures overnight cross-midnight posts accurately on morning boot scan (maxAgeHours = 24)', () => {
    const nextMorning = new Date(2026, 10, 27, 8, 0, 0); // 2026-11-27 08:00
    const yestNight = parseFbPostAge('Hôm qua lúc 22:30', nextMorning, { maxAgeHours: 24 });
    assert.equal(yestNight.inWindow, true);

    const viDateLastNight = parseFbPostAge('Thứ Năm, 26 Tháng 11, 2026 lúc 22:30', nextMorning, { maxAgeHours: 24 });
    assert.equal(viDateLastNight.inWindow, true);

    const twoNightsAgo = parseFbPostAge('Thứ Tư, 25 Tháng 11, 2026 lúc 20:00', nextMorning, { maxAgeHours: 24 });
    assert.equal(twoNightsAgo.inWindow, false);
  });

  it('ignores JD body probation/YoE/schedule numbers ("01 NĂM kinh nghiệm", "Thử việc 2 tháng 85%", "5 ngày/tuần")', () => {
    const nowRef = new Date(2026, 10, 26, 20, 0, 0);
    const leakedRel = parseFbPostAge(
      '2 giờ trước | Tuyển Dev 01 NĂM kinh nghiệm | Thử việc 2 tháng 100% lương | Làm việc 5 ngày/tuần',
      nowRef,
      { maxAgeHours: 24 },
    );
    assert.equal(leakedRel.inWindow, true);
    assert.equal(leakedRel.isOlder, false);
    assert.equal(leakedRel.reason, '2h_ago');

    const bodyOnly = parseFbPostAge(
      'Tuyển Fullstack 2 năm kinh nghiệm | Thử việc 2 tháng 85% lương',
      nowRef,
      { maxAgeHours: 24 },
    );
    assert.equal(bodyOnly.inWindow, true);
    assert.equal(bodyOnly.isOlder, false);

    const slowSeconds = parseFbPostAge(
      'TAT Team | 24 Tháng 9 | Phỏng vấn IT: Website của công ty load chậm 8 giây - em sẽ xử lý như thế nào?',
      nowRef,
      { maxAgeHours: 24 },
    );
    assert.notEqual(slowSeconds.reason, '8s_ago');
    assert.equal(slowSeconds.isOlder, true);
  });
});

describe('isPinnedOrFeaturedPost', () => {
  it('detects Vietnamese and English pinned banners', () => {
    assert.equal(isPinnedOrFeaturedPost('Đáng chú ý · Quản trị viên · 3 tháng'), true);
    assert.equal(isPinnedOrFeaturedPost('Pinned post · Admin'), true);
    assert.equal(isPinnedOrFeaturedPost('Nguyễn Văn A · 2 giờ'), false);
  });
});

describe('classifyFbJobPost — tailored to Fullstack TS/React/Next/Nest/Node in HCM', () => {
  it('accepts a matching HCM Fullstack Next.js + NestJS JD', () => {
    const jd = `
      [HCM - Quận 1 / Hybrid] Công ty Product tuyển gấp 02 Fullstack Developer (Next.js / NestJS / PostgreSQL)
      - Kinh nghiệm từ 1 - 3 năm với TypeScript, React, Next.js, Node.js (NestJS), Prisma ORM.
      - Mức lương: 18 - 28M Gross + thưởng dự án.
      - Gửi CV về email: hr@techproduct.vn hoặc Zalo 0909123456.
    `;
    const res = classifyFbJobPost(jd);
    assert.equal(res.accept, true);
    assert.ok(res.matchedKeywords.includes('typescript'));
    assert.ok(res.matchedKeywords.includes('nestjs'));
  });

  it('rejects job-seeker ("tìm việc") posts even when matching stack keywords appear', () => {
    const seeker = `
      Chào mọi người, hiện tại em đang tìm việc vị trí Frontend / Fullstack ReactJS, NextJS, NestJS tại TP.HCM.
      Em có 1 năm kinh nghiệm làm dự án thực tế với TypeScript và PostgreSQL. Mong anh chị kết nối giúp em ạ!
    `;
    const res = classifyFbJobPost(seeker);
    assert.equal(res.accept, false);
    assert.equal(res.reason, 'job_seeker_or_spam');
  });

  it('rejects Hanoi-only onsite JDs when HCM/Remote is absent', () => {
    const hanoiOnly = `
      [Cầu Giấy - Hà Nội] Tuyển dụng Frontend ReactJS / Next.js Developer (1-3 năm KN)
      Lương upto 25M, làm việc onsite từ thứ 2 - thứ 6. Gửi CV về hr@hncompany.vn
    `;
    const res = classifyFbJobPost(hanoiOnly);
    assert.equal(res.accept, false);
    assert.equal(res.reason, 'location_mismatch_non_hcm');
  });

  it('rejects generic "Web Developer" post whose actual stack is PHP Laravel only', () => {
    const phpOnly = `
      [TP.HCM] Tuyển dụng Web Developer có ít nhất 2 năm kinh nghiệm PHP Laravel, WordPress.
      Thu nhập 15 - 22M. Ứng tuyển gửi CV về tuyendung@agency.vn.
    `;
    const res = classifyFbJobPost(phpOnly);
    assert.equal(res.accept, false);
    assert.match(res.reason, /off_stack/);
  });

  it('rejects pure Senior 4+ / 5+ year headhunter posts while accepting 1-3y, 2-4y, and multi-role posts', () => {
    const senior4Plus = `
      [HCM - Headhunter] Tuyển Senior Fullstack Node.js / ReactJS cho khách hàng Fintech.
      Yêu cầu tối thiểu 4 năm kinh nghiệm làm việc thực tế với TypeScript, Next.js, PostgreSQL.
      Thu nhập up to 45M. Gửi CV về talent@headhunt.vn.
    `;
    const resSenior = classifyFbJobPost(senior4Plus);
    assert.equal(resSenior.accept, false);
    assert.match(resSenior.reason, /^senior_4plus_only/);

    const senior5PlusRange = `
      [Quận 1, TP.HCM] Tuyển gấp Senior Backend NestJS, kinh nghiệm 4 - 6 năm PostgreSQL & Redis.
      Lương 35-50 triệu. Inbox hoặc gửi CV hr@outsource.vn.
    `;
    const resRange = classifyFbJobPost(senior5PlusRange);
    assert.equal(resRange.accept, false);
    assert.match(resRange.reason, /^senior_4plus_only/);

    const range2to4 = `
      [TP.HCM] Tuyển Lập trình viên Full-stack (React / Next.js + NestJS + PostgreSQL).
      Yêu cầu: 2 - 4 năm kinh nghiệm làm web full-stack, đã đưa sản phẩm thật lên chạy.
      Lương 14-20 triệu. Gửi CV về hr@product.vn.
    `;
    const res2to4 = classifyFbJobPost(range2to4);
    assert.equal(res2to4.accept, true);
    assert.ok(res2to4.yoeHint);

    const multiRole = `
      [HCM - Quận 3] Tuyển 01 Junior (1-2 năm) và 01 Senior (4+ năm) ReactJS / NodeJS / TypeScript.
      Gửi CV về jobs@company.vn.
    `;
    const resMulti = classifyFbJobPost(multiRole);
    assert.equal(resMulti.accept, true);
    assert.equal(analyzePostSeniority(multiRole).rejectSeniorOnly, false);
  });

  it('rejects non-IT Express tour posts & course ads while accepting short image-attached IT JDs', () => {
    const expressTour = `
      VIETNAM EXPRESS TOUR HỒ CHÍ MINH TUYỂN CTV DU LỊCH
      Đăng bài tìm khách booking tour du lịch, hoa hồng hấp dẫn. Liên hệ 0886268944.
    `;
    const resTour = classifyFbJobPost(expressTour);
    assert.equal(resTour.accept, false);

    const imgCaption = 'Tuyển gấp Lập trình viên IT tại TP.HCM, xem JD trong ảnh';
    const resImg = classifyFbJobPost(imgCaption, { hasJdImage: true });
    assert.equal(resImg.accept, true);
    assert.ok(resImg.matchedKeywords.includes('jd_image_attached'));

    const resShortFail = classifyFbJobPost(imgCaption, { hasJdImage: false });
    assert.equal(resShortFail.accept, false);
  });
});

describe('FbDedupStore — 3-layer deduplication across 30 groups & across runs', () => {
  it('blocks exact seen post_id AND near-duplicate cross-posted JDs across different groups, persisting across reloads', () => {
    const tempRoot = mkdtempSync(join(tmpdir(), 'fb-dedup-test-'));
    try {
      const store1 = new FbDedupStore({ dataRoot: tempRoot, jaccardThreshold: 0.70 });

      const jdGroupA = `
        Chào anh em group ReactJS Việt Nam!
        Bên mình đang tuyển Fullstack Web Developer (TypeScript, Next.js 15, NestJS, PostgreSQL) làm việc tại Quận 3, TP.HCM.
        Yêu cầu 1+ năm kinh nghiệm, lương 18-25 triệu net, đóng BHXH full lương.
        Gửi CV qua hr@fnbcorp.vn hoặc liên hệ Zalo 0987654321.
      `;

      const { postKey: keyA } = extractCanonicalPostKey(
        'reactjs.vn',
        ['https://www.facebook.com/groups/reactjs.vn/posts/111111111/'],
        jdGroupA,
      );
      assert.equal(keyA, 'fb:111111111');

      const checkA = store1.checkJdDuplicate({ postKey: keyA, text: jdGroupA });
      assert.equal(checkA.duplicate, false);

      store1.recordSeenPost({ postKey: keyA, groupSlug: 'reactjs.vn', verdict: 'accepted_inbox', date: '2026-11-11' });
      store1.recordAcceptedJd({
        postKey: keyA,
        contentHash: checkA.contentHash,
        normalizedText: checkA.normalizedText,
        date: '2026-11-11',
      });

      // Reload from disk in a brand-new run (simulating the next scheduled scan)
      const store2 = new FbDedupStore({ dataRoot: tempRoot, jaccardThreshold: 0.70 });
      assert.equal(store2.hasSeenPost('fb:111111111'), true);

      // Same HR cross-posts into Group B with a slightly modified greeting & post_id 222222222
      const jdGroupB = `
        Hi mọi người trong group IT Việc Làm Sài Gòn nhé!
        Bên mình đang tuyển Fullstack Web Developer (TypeScript, Next.js 15, NestJS, PostgreSQL) làm việc tại Quận 3, TP.HCM.
        Yêu cầu 1+ năm kinh nghiệm, lương 18-25 triệu net, đóng BHXH full lương.
        Gửi CV qua hr@fnbcorp.vn hoặc liên hệ Zalo 0987654321.
      `;

      const checkB = store2.checkJdDuplicate({ postKey: 'fb:222222222', text: jdGroupB });
      assert.equal(checkB.duplicate, true);
      assert.equal(checkB.matchedPostKey, 'fb:111111111');
      assert.match(checkB.reason, /exact_content_hash|near_duplicate_jaccard/);

      // Same masked-link post scanned at Hour 1 vs Hour 3 with changed relative timestamp & share counters
      const hour1Text = [
        'Nhàn Phan',
        '1 giờ trước',
        'Thứ Năm, 26 Tháng 11, 2026 lúc 14:46',
        'FPT Software HCM tuyển NodeJS Developer (NestJS, PostgreSQL, 1-3 năm).',
        'Gửi CV về hr@fpt.com',
        'Đã chia sẻ bài viết',
        '5',
        '2',
      ].join('\n');
      const hour3Text = [
        'Nhàn Phan',
        '3 giờ trước',
        'Thứ Năm, 26 Tháng 11, 2026 lúc 14:46',
        'FPT Software HCM tuyển NodeJS Developer (NestJS, PostgreSQL, 1-3 năm).',
        'Gửi CV về hr@fpt.com',
        'Đã chia sẻ bài viết',
        '19',
        '8',
      ].join('\n');

      const keyHour1 = extractCanonicalPostKey('search-1', ['https://www.facebook.com/?__cft__=abc#?ebc'], hour1Text);
      const keyHour3 = extractCanonicalPostKey('search-1', ['https://www.facebook.com/?__cft__=xyz#?def'], hour3Text);
      assert.equal(keyHour1.postKey, keyHour3.postKey);

      const dupHour1 = store2.checkJdDuplicate({ postKey: keyHour1.postKey, text: hour1Text });
      assert.equal(dupHour1.duplicate, false);
      store2.recordSeenPost({ postKey: keyHour1.postKey, groupSlug: 'search-1', verdict: 'accepted_inbox', date: '2026-11-26' });
      store2.recordAcceptedJd({
        postKey: keyHour1.postKey,
        contentHash: dupHour1.contentHash,
        normalizedText: dupHour1.normalizedText,
        date: '2026-11-26',
      });

      const dupHour3 = store2.checkJdDuplicate({ postKey: keyHour3.postKey, text: hour3Text });
      assert.equal(dupHour3.contentHash, dupHour1.contentHash);
      assert.equal(dupHour3.duplicate, true);
      assert.equal(dupHour3.reason, 'seen_post_id');
    } finally {
      rmSync(tempRoot, { recursive: true, force: true });
    }
  });
});

describe('Helpers — group slug & contact extraction', () => {
  it('parses group slugs and non-group page post URLs cleanly', () => {
    assert.equal(parseGroupSlug('https://www.facebook.com/groups/itjobs.hcm/?ref=share'), 'itjobs.hcm');
    assert.equal(parseGroupSlug('https://www.facebook.com/groups/123456789012345/'), '123456789012345');
    assert.equal(parseGroupSlug('https://www.facebook.com/groups/joins/'), null);
    assert.equal(parseGroupSlug('https://www.facebook.com/groups/feed/'), null);

    const pagePost = extractCanonicalPostKey(
      'search-1',
      ['https://www.facebook.com/techcorp.vn/posts/pfbid02AbCdEf123?__cft__=abc'],
      'Tuyển dev ReactJS NodeJS',
    );
    assert.equal(pagePost.postKey, 'fb:pfbid02AbCdEf123');
    assert.equal(pagePost.permalink, 'https://www.facebook.com/techcorp.vn/posts/pfbid02AbCdEf123/');

    const gmPhotoPost = extractCanonicalPostKey(
      'laptrinhvienit',
      ['https://www.facebook.com/photo/?fbid=1524801666370994&set=gm.30858757457047752'],
      'Tuyển dev NestJS',
    );
    assert.equal(gmPhotoPost.postKey, 'fb:30858757457047752');
    assert.equal(gmPhotoPost.permalink, 'https://www.facebook.com/groups/laptrinhvienit/posts/30858757457047752/');

    const searchFallback = extractCanonicalPostKey(
      'search-1',
      ['https://www.facebook.com/?__cft__=1'],
      'Tuyển Fullstack NextJS NestJS\nCông ty ABC HCM',
    );
    assert.match(searchFallback.postKey, /^fbhash:/);
    assert.match(searchFallback.permalink, /^https:\/\/www\.facebook\.com\/search\/posts\/\?q=/);
  });

  it('cleanFbPostText strips Facebook decoy lines and U+034F obfuscation sequences', () => {
    const raw = [
      'Facebook',
      'Facebook',
      'Diep Ng',
      '26 phút trước',
      'o\u034f',
      'S\u034f',
      't\u034f',
      '\u00a0\u034f',
      'Tuyển Fullstack NestJS & ReactJS tại HCM',
      '#ITJobs\u006f\u034f\u0053\u034f\u0074\u034f\u0073\u034f\u0072\u034f',
      'Thích',
      'Bình luận',
    ].join('\n');
    const cleaned = cleanFbPostText(raw);
    assert.equal(
      cleaned,
      ['Diep Ng', '26 phút trước', 'Tuyển Fullstack NestJS & ReactJS tại HCM', '#ITJobs'].join('\n'),
    );
  });

  it('unwraps l.facebook.com shim URLs and extracts HR email + VN phone', () => {
    const info = extractContactsAndLinks(
      'Ứng tuyển gửi CV về talent@acme.io hoặc Zalo (+84) 912 345 678',
      ['https://l.facebook.com/l.php?u=https%3A%2F%2Fitviec.com%2Fnha-tuyen-dung%2Facme%3Ffbclid%3DIwAR123&h=AT1'],
    );
    assert.deepEqual(info.emails, ['talent@acme.io']);
    assert.deepEqual(info.phones, ['0912345678']);
    assert.deepEqual(info.externalUrls, ['https://itviec.com/nha-tuyen-dung/acme']);
  });
});

describe('fb-tracker & Layer-4 contact/job blocking', () => {
  it('assigns sequential FB-IDs, preserves APPLIED/SKIPPED on re-upsert, blocks handled/blocked contacts, and renders shortlist', () => {
    const tempRoot = mkdtempSync(join(tmpdir(), 'fb-tracker-test-'));
    try {
      const r1 = upsertFbJob(tempRoot, {
        company: 'Acme Tech',
        role: 'Fullstack NextJS / NestJS',
        score: '4.3',
        date: '2026-11-26',
        contacts: 'hr@acme.vn · Zalo 0909 111 222',
        permalink: 'https://www.facebook.com/groups/reactjs.vn/posts/101010101/',
        jd_file: 'jds/fb-2026-11-26-fb_101.md',
        post_key: 'fb:101',
      });
      assert.equal(r1.action, 'inserted');
      assert.equal(r1.row.id, 'FB-001');
      assert.equal(r1.row.status, 'NEW');

      const r2 = upsertFbJob(tempRoot, {
        company: 'SpamAgency',
        role: 'Junior NodeJS',
        score: '3.2',
        date: '2026-11-26',
        contacts: 'spam@agency.io · 098.877.6655',
        jd_file: 'jds/fb-2026-11-26-fb_202.md',
        post_key: 'fb:202',
      });
      assert.equal(r2.row.id, 'FB-002');

      // Apply FB-001 and Skip FB-002 with --block-contact
      const applyRes = updateFbJobStatus(tempRoot, ['FB-001'], 'APPLIED', { note: 'Đã gửi CV' });
      assert.equal(applyRes.updated[0].status, 'APPLIED');

      const skipRes = updateFbJobStatus(tempRoot, ['FB-002'], 'SKIPPED', {
        note: 'Xa quá',
        blockContact: true,
      });
      assert.equal(skipRes.updated[0].status, 'SKIPPED');
      assert.ok(skipRes.blockedContactsAdded.includes('spam@agency.io'));
      assert.ok(skipRes.blockedContactsAdded.includes('0988776655'));

      // Re-upsert FB-001 with default status NEW -> must preserve APPLIED!
      const reUpsert = upsertFbJob(tempRoot, {
        post_key: 'fb:101',
        status: 'NEW',
        score: '4.4',
      });
      assert.equal(reUpsert.action, 'updated');
      assert.equal(reUpsert.row.status, 'APPLIED');
      assert.equal(reUpsert.row.score, '4.4');

      // Render shortlist and verify markdown + HTML dashboard output
      const rendered = renderFbShortlist(tempRoot);
      assert.equal(existsSync(rendered.shortlistPath), true);
      const md = readFileSync(rendered.shortlistPath, 'utf-8');
      assert.match(md, /## 🆕 Chờ bạn duyệt \(NEW\)/);
      assert.match(md, /## ✅ Đã Apply \(APPLIED\)/);
      assert.match(md, /FB-001/);

      assert.equal(existsSync(rendered.dashboardPath), true);
      assert.equal(existsSync(rendered.reportDashboardPath), true);
      const html = readFileSync(rendered.dashboardPath, 'utf-8');
      assert.match(html, /FB-001/);
      assert.match(html, /https:\/\/www\.facebook\.com\/groups\/reactjs\.vn\/posts\/101010101\//);
      assert.match(html, /https:\/\/zalo\.me\//);
      assert.match(html, /data-action=.*apply|\/api\/status/);

      assert.equal(loadFbJobs(tempRoot).length, 2);
      assert.equal(loadBlockedContacts(tempRoot).length, 2);

      // Verify FbDedupStore blocks reposts with APPLIED or SKIPPED/blocked contacts
      const dedup = new FbDedupStore({ dataRoot: tempRoot });
      const hitAppliedPhone = dedup.checkContactBlockedOrHandled({
        emails: [],
        phones: ['0909111222'],
        text: 'Tuyển gấp Fullstack liên hệ 0909 111 222',
      });
      assert.equal(hitAppliedPhone.blocked, true);
      assert.match(hitAppliedPhone.reason, /handled_job:FB-001:APPLIED/);

      const hitBlockedEmail = dedup.checkContactBlockedOrHandled({
        emails: ['spam@agency.io'],
        phones: [],
        text: 'Gửi CV qua spam@agency.io',
      });
      assert.equal(hitBlockedEmail.blocked, true);
      assert.match(hitBlockedEmail.reason, /blocked_contact:spam@agency\.io/);

      const cleanCheck = dedup.checkContactBlockedOrHandled({
        emails: ['fresh@newco.vn'],
        phones: ['0911222333'],
        text: 'Tuyển ReactJS gửi fresh@newco.vn',
      });
      assert.equal(cleanCheck.blocked, false);
    } finally {
      rmSync(tempRoot, { recursive: true, force: true });
    }
  });

  it('autoIngestInboxToTracker scores matching HCM NestJS/NextJS JD >= 3.2 as NEW and rejects [HN] JD', () => {
    const tempRoot = mkdtempSync(join(tmpdir(), 'fb-auto-ingest-test-'));
    try {
      const goodItem = {
        postKey: 'fb:777888',
        date: '2026-11-26',
        groupName: 'ReactJS & NodeJS VN',
        permalink: 'https://www.facebook.com/groups/reactjs/posts/777888/',
        yoeHint: '1-2 năm',
        matchedKeywords: ['typescript', 'nextjs', 'nestjs', 'postgresql'],
        emails: ['hr@saasvn.io'],
        phones: ['0908777666'],
        jdFile: 'jds/fb-2026-11-26-fb_777888.md',
        text: 'Công ty TNHH SaaS Tech tuyển Junior Fullstack Next.js + NestJS + TypeScript + PostgreSQL tại Thủ Đức TP.HCM. 1-2 năm KN, lương 16-22M. Gửi CV hr@saasvn.io',
      };
      const hnItem = {
        postKey: 'fb:999000',
        date: '2026-11-26',
        groupName: 'Fullstack Jobs',
        permalink: 'https://www.facebook.com/groups/fs/posts/999000/',
        yoeHint: '5 năm',
        matchedKeywords: ['javascript', 'fullstack'],
        emails: [],
        phones: ['0912000111'],
        jdFile: 'jds/fb-2026-11-26-fb_999000.md',
        text: '[HN] Tuyển Senior Fullstack Golang JavaScript 5 năm KN tại Cầu Giấy Hà Nội',
      };

      assert.equal(scoreFbInboxItemAgainstCv(goodItem).pass, true);
      assert.ok(scoreFbInboxItemAgainstCv(goodItem).score >= 3.8);
      assert.equal(scoreFbInboxItemAgainstCv(hnItem).pass, false);

      mkdirSync(join(tempRoot, 'data'), { recursive: true });
      writeFileSync(
        join(tempRoot, 'data', 'fb-jd-inbox.jsonl'),
        `${JSON.stringify(goodItem)}\n${JSON.stringify(hnItem)}\n`,
        'utf-8',
      );

      const res = autoIngestInboxToTracker(tempRoot, { batchId: '2026-11-26 19:08' });
      assert.equal(res.processed, 2);
      assert.equal(res.upsertedNew, 1);
      assert.equal(res.discarded, 1);

      const jobs = loadFbJobs(tempRoot);
      assert.equal(jobs.length, 1);
      assert.equal(jobs[0].id, 'FB-001');
      assert.equal(jobs[0].status, 'NEW');
      assert.equal(jobs[0].scan_batch, '2026-11-26 19:08');
      assert.equal(readFileSync(join(tempRoot, 'data', 'fb-jd-inbox.jsonl'), 'utf-8').trim(), '');
      const html = readFileSync(join(tempRoot, 'data', 'fb-jd-dashboard.html'), 'utf-8');
      assert.match(html, /Quét ngay bây giờ/);
      assert.match(html, /batchSelect/);
      assert.match(html, /Đợt 19:08 \(26\/11\)/);
      assert.match(html, /data-tab="ACTIVE"/);
      assert.match(html, /table\.jd-table/);
      assert.match(html, /table-actions-grid/);
      assert.match(html, /renderBatchHeaderHtml/);
      assert.match(html, /intervalSelect/);
      assert.match(html, /modalImages/);
      assert.match(html, /api\/set-interval/);

      // Verify newly added student job-seeker phrase + relative timestamp cleaning in extractInboxMetadata
      const seekerPost = classifyFbJobPost(
        'Em là sinh viên năm cuối KHTN TP.HCM. Nên hiện tại em mong muốn tìm 1 công việc frontend hoặc Qc/Tester, để thử sức và cọ xát nhiều hơn ạ.',
      );
      assert.equal(seekerPost.accept, false);
      assert.match(seekerPost.reason, /job_seeker_or_spam/);

      const noisyTsItem = {
        postKey: 'fb:888999',
        date: '2026-11-26',
        groupName: 'Fullstack Tech VN',
        permalink: 'https://www.facebook.com/groups/ftv/posts/888999/',
        yoeHint: '1 năm',
        matchedKeywords: ['react', 'node.js', 'typescript'],
        emails: ['hr@cleanmeta.vn'],
        phones: [],
        jdFile: 'jds/fb-2026-11-26-fb_888999.md',
        text: 'Công ty Cổ phần CleanMeta tuyển Fullstack React + Node.js + TypeScript\nLương 15-20 triệu\nkhoảng 1 giờ trước · TP.HCM\nGửi CV hr@cleanmeta.vn',
      };
      writeFileSync(join(tempRoot, 'data', 'fb-jd-inbox.jsonl'), `${JSON.stringify(noisyTsItem)}\n`, 'utf-8');
      autoIngestInboxToTracker(tempRoot, { batchId: '2026-11-26 19:30' });
      const latestJob = loadFbJobs(tempRoot).find((j) => j.post_key === 'fb:888999');
      assert.ok(latestJob);
      assert.doesNotMatch(latestJob.location_salary, /giờ trước/i);
      assert.match(latestJob.location_salary, /TP\.HCM/);

      // Regression checks: multi-role co-hiring posts, Backend Node/Nest shorthand, and Frontend React with .NET/Java backend
      const multiRolePost = classifyFbJobPost(
        'Công ty phần mềm tại Thủ Đức TP.HCM tuyển:\n1. Business Analyst / Manual Tester\n2. Fullstack Developer / Lập trình viên Web (1-2 năm KN)\nGửi CV về hr@company.vn',
      );
      assert.equal(multiRolePost.accept, true);

      const backendShortPost = classifyFbJobPost(
        'Tuyển gấp Backend Developer (Node / Nest / MongoDB / Redis) làm việc tại TP.HCM, 1-2 năm KN, gửi CV hr@nodeco.vn',
      );
      assert.equal(backendShortPost.accept, true);

      const reactWithDotNetBackend = scoreFbInboxItemAgainstCv({
        text: 'Tuyển Frontend ReactJS (TypeScript, Tailwind) phối hợp team Backend .NET / Java tại Thủ Đức, TP.HCM. KN 1-2 năm, gửi CV hr@reactteam.vn',
        matchedKeywords: ['frontend', 'react', 'reactjs', 'typescript', 'tailwind'],
        yoeHint: '1-2 năm',
      });
      assert.equal(reactWithDotNetBackend.pass, true);
      assert.ok(reactWithDotNetBackend.score >= 3.2);
    } finally {
      rmSync(tempRoot, { recursive: true, force: true });
    }
  });
});
