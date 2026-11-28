import { chromium } from 'playwright';

async function testLayout(fontSizePt, lineHeight, bulletMargin, sectionMargin) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  const html = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<style>
  @page {
    size: A4;
    margin: 8.5mm 11mm;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Arial, sans-serif;
    font-size: ${fontSizePt}pt;
    line-height: ${lineHeight};
    color: #000;
    background: #fff;
    -webkit-font-smoothing: antialiased;
  }
  .header {
    text-align: center;
    margin-bottom: ${sectionMargin}px;
  }
  .header h1 {
    font-size: 23pt;
    font-weight: 700;
    letter-spacing: 0.3px;
    margin-bottom: 2px;
  }
  .header .headline {
    font-size: 12.5pt;
    font-weight: 600;
    font-style: italic;
    margin-bottom: 5px;
  }
  .contact-line {
    font-size: 9.2pt;
    color: #111;
    white-space: nowrap;
  }
  .contact-line a {
    color: #000;
    text-decoration: underline;
  }
  .contact-line span {
    margin: 0 4px;
    color: #555;
  }
  .section {
    margin-top: ${sectionMargin}px;
  }
  .section-title {
    font-size: 10.8pt;
    font-weight: 700;
    text-transform: uppercase;
    border-bottom: 1.2px solid #000;
    padding-bottom: 2px;
    margin-bottom: 5px;
    letter-spacing: 0.2px;
  }
  .summary-text {
    font-size: ${fontSizePt}pt;
    line-height: ${lineHeight};
    text-align: justify;
  }
  .job-block {
    margin-bottom: 6px;
  }
  .row-between {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .company-name {
    font-size: ${fontSizePt + 0.5}pt;
    font-weight: 700;
    text-transform: uppercase;
  }
  .job-dates {
    font-size: ${fontSizePt}pt;
    font-weight: 600;
  }
  .job-role {
    font-size: ${fontSizePt}pt;
    font-style: italic;
    font-weight: 600;
  }
  .job-location {
    font-size: ${fontSizePt - 0.3}pt;
    font-style: italic;
  }
  .job-context {
    font-size: ${fontSizePt - 0.7}pt;
    font-style: italic;
    color: #222;
    margin: 2px 0 3px 0;
    line-height: 1.32;
  }
  ul.bullets {
    list-style-type: disc;
    padding-left: 17px;
  }
  ul.bullets li {
    font-size: ${fontSizePt}pt;
    line-height: ${lineHeight};
    text-align: justify;
    margin-bottom: ${bulletMargin}px;
  }
  .edu-row {
    margin-bottom: 2px;
  }
  .edu-title {
    font-size: ${fontSizePt + 0.3}pt;
    font-weight: 700;
  }
  .edu-school {
    font-style: italic;
    font-weight: normal;
  }
  .edu-details {
    font-size: ${fontSizePt - 0.2}pt;
  }
  .skills-list {
    font-size: ${fontSizePt}pt;
    line-height: ${lineHeight + 0.05};
  }
  .skills-item {
    margin-bottom: 2px;
  }
  .ref-block {
    font-size: ${fontSizePt - 0.2}pt;
    line-height: 1.38;
  }
  b, strong {
    font-weight: 700;
  }
</style>
</head>
<body>

  <!-- HEADER -->
  <div class="header">
    <h1>Ngô Quốc Đạt</h1>
    <div class="headline">Fullstack Web Developer</div>
    <div class="contact-line">
      <a href="tel:(+84)377574337">(+84) 377 574 337</a><span>|</span>
      <a href="mailto:ngodat200319@gmail.com">ngodat200319@gmail.com</a><span>|</span>
      <a href="https://linkedin.com/in/dat-ngo-028b3427b">linkedin.com/in/dat-ngo-028b3427b</a><span>|</span>
      <a href="https://github.com/NgoDat2003">github.com/NgoDat2003</a><span>|</span>
      <a href="https://ngodat-portfolio.vercel.app">ngodat-portfolio.vercel.app</a><span>|</span>
      TP. Hồ Chí Minh
    </div>
  </div>

  <!-- PROFESSIONAL SUMMARY -->
  <div class="section">
    <div class="section-title">TÓM TẮT CHUYÊN MÔN (PROFESSIONAL SUMMARY)</div>
    <div class="summary-text">
      Lập trình viên Fullstack Web có kinh nghiệm thực chiến phát triển các hệ thống Cổng thông tin doanh nghiệp (Web Portal), Hệ thống quản lý hợp đồng và số hóa quy trình vận hành chuỗi bán lẻ F&amp;B (<b>300+ cửa hàng</b>). Thành thạo TypeScript, Next.js (App Router), NestJS, PostgreSQL (Prisma/Drizzle ORM) và Monorepo (<b>Turborepo</b>). Có thế mạnh về tích hợp xác thực doanh nghiệp (Microsoft Entra ID / Azure AD SSO), xây dựng API chuẩn Contract-First (OpenAPI / Orval), tối ưu luồng dữ liệu bán lẻ và xây dựng tự động hóa quy trình với <b>n8n</b>.
    </div>
  </div>

  <!-- WORK EXPERIENCE -->
  <div class="section">
    <div class="section-title">KINH NGHIỆM LÀM VIỆC (WORK EXPERIENCE)</div>

    <!-- Company 1 -->
    <div class="job-block">
      <div class="row-between">
        <span class="company-name">TẬP ĐOÀN THỊNH THẾ VINH HOA</span>
        <span class="job-dates">04/2026 - Hiện tại</span>
      </div>
      <div class="row-between">
        <span class="job-role">Fullstack Web Developer</span>
        <span class="job-location">TP. Hồ Chí Minh</span>
      </div>
      <div class="job-context">
        Tập đoàn F&amp;B đa thương hiệu vận hành chuỗi <b>300+ cửa hàng</b> trên toàn quốc (MayCha, Tam Hảo, Thức Coffee 24/7) tích hợp hệ thống quản trị SAP Business One.
      </div>
      <ul class="bullets">
        <li>
          <b>Cổng Thông Tin Điều Hành Doanh Nghiệp (Turborepo, Next.js 15, NestJS 10):</b> Phát triển các phân hệ điều phối vận hành và phân quyền truy cập nội bộ cho chuỗi <b>300+ cửa hàng</b>; triển khai xác thực tập trung với <b>Microsoft Entra ID (Azure AD SSO via MSAL)</b>.
        </li>
        <li>
          <b>Xây Dựng Hệ Thống Quản Lý Hợp Đồng (Next.js 15, NestJS, Prisma, PostgreSQL):</b> Số hóa quy trình quản lý <b>100+ hợp đồng</b> thuê mặt bằng thay thế bảng tính Excel; phát triển module Phụ lục (Addendum) với tính năng <b>mô phỏng chi phí trước (Dry-run)</b> và cơ chế <b>Period-locking</b> bảo đảm tính bất biến của số liệu tài chính trước khi đồng bộ.
        </li>
        <li>
          <b>Xây Dựng Website Thương Hiệu Thức Coffee &amp; CMS (React 19, Express, Drizzle ORM, PostgreSQL):</b> Xây dựng website thương hiệu cùng hệ thống CMS quản trị nội dung; thiết kế cơ sở dữ liệu mới và thực hiện chuyển đổi dữ liệu (<b>Data Migration</b>) từ nền tảng cũ, giúp doanh nghiệp chủ động mã nguồn và tối ưu chi phí vận hành.
        </li>
        <li>
          <b>Tự Động Hóa Giám Sát Luồng Dữ Liệu Bán Hàng (iPOS → DB Trung Gian → SAP B1):</b> Giám sát luồng đồng bộ hóa đơn và doanh thu hàng ngày từ chuỗi POS qua CSDL trung gian vào SAP B1; xây dựng các workflow tự động bằng <b>n8n</b> để kiểm tra tính đầy đủ của dữ liệu theo từng cửa hàng, kịp thời phát hiện các giao dịch lỗi đồng bộ và tự động gửi cảnh báo tức thì.
        </li>
      </ul>
    </div>

    <!-- Company 2 -->
    <div class="job-block">
      <div class="row-between">
        <span class="company-name">TADALABS</span>
        <span class="job-dates">06/2025 - 03/2026</span>
      </div>
      <div class="row-between">
        <span class="job-role">Frontend Developer</span>
        <span class="job-location">TP. Hồ Chí Minh</span>
      </div>
      <div class="job-context">
        Công ty công nghệ phát triển giải pháp phần mềm quản trị bán lẻ đa kênh (Omni-channel Retail Tech) và hệ sinh thái máy bán hàng Inno POS Enterprise.
      </div>
      <ul class="bullets">
        <li>
          <b>Phân Hệ Bán Hàng &amp; Kho Hàng Đa Kênh (React, TypeScript, Vite):</b> Phát triển các module cốt lõi của hệ thống POS doanh nghiệp: Bán hàng (Sales Order), Quản lý Kho (Inventory) và quy trình xử lý đơn đổi trả / bảo hành sản phẩm đa chi nhánh.
        </li>
        <li>
          <b>Quản Lý Trạng Thái Giao Dịch Thu Ngân (Zustand Slice Pattern):</b> Tổ chức state giỏ hàng và xử lý nhiều tab order song song; xây dựng module thanh toán linh hoạt hỗ trợ chia tách hóa đơn và tích hợp đa cổng thanh toán (Tiền mặt, Thẻ POS, Quét mã QR).
        </li>
        <li>
          <b>Tối Ưu Hiệu Năng Danh Mục Bán Lẻ:</b> Áp dụng <b>TanStack Query caching</b> kết hợp kỹ thuật <b>Virtualized Lists</b> để render danh mục hàng nghìn sản phẩm, giúp giao diện thu ngân cuộn mượt và phản hồi tìm kiếm tức thì.
        </li>
        <li>
          <b>Xử Lý Form Nghiệp Vụ &amp; Kiểm Thử E2E (React Hook Form, Zod, Playwright):</b> Xây dựng hệ thống form chính sách bán hàng với <b>React Hook Form + Zod</b>; viết các kịch bản kiểm thử tự động với <b>Playwright E2E</b> mô phỏng luồng từ tạo đơn đến hoàn tất thanh toán nhằm hạn chế rủi ro lỗi khi release.
        </li>
      </ul>
    </div>
  </div>

  <!-- EDUCATION -->
  <div class="section">
    <div class="section-title">HỌC VẤN (EDUCATION)</div>
    <div class="edu-row">
      <div class="row-between">
        <div>
          <b>Kỹ sư Kỹ thuật Phần mềm</b> <span class="edu-school">— Đại học Công nghiệp TP.HCM (IUH)</span>
        </div>
        <span class="job-dates">2021 - 2025</span>
      </div>
      <div class="edu-details">
        GPA: 3.53 / 4.00 (Tốt nghiệp loại Giỏi) | Tiếng Anh: Đọc hiểu tài liệu chuyên ngành &amp; giao tiếp kỹ thuật tốt
      </div>
    </div>
  </div>

  <!-- TECHNICAL SKILLS -->
  <div class="section">
    <div class="section-title">KỸ NĂNG CHUYÊN MÔN (TECHNICAL SKILLS)</div>
    <div class="skills-list">
      <div class="skills-item"><b>Ngôn ngữ:</b> TypeScript, JavaScript, HTML5/CSS3, SQL</div>
      <div class="skills-item"><b>Frontend:</b> React.js (18/19), Next.js (App Router), TanStack Query, Zustand, React Hook Form, Zod, Tailwind CSS, Radix UI, Ant Design, MSAL, Orval</div>
      <div class="skills-item"><b>Backend:</b> NestJS 10, Node.js, Express.js, RESTful APIs, Microsoft Entra ID (Azure AD SSO), JWT, Argon2, RBAC, Cron Jobs</div>
      <div class="skills-item"><b>Cơ sở dữ liệu:</b> PostgreSQL, MySQL, MongoDB, Prisma ORM, Drizzle ORM</div>
      <div class="skills-item"><b>Testing &amp; DevOps:</b> Playwright E2E, n8n Automation, Docker (cơ bản), CI/CD, Postman, Git/GitHub, Vite, Turborepo</div>
    </div>
  </div>

  <!-- REFERENCES -->
  <div class="section">
    <div class="section-title">NGƯỜI THAM CHIẾU (REFERENCES)</div>
    <div class="ref-block">
      <div><b>Trần Quang Trí</b> — IT Manager, Tập đoàn Thịnh Thế Vinh Hoa <i>(Cấp quản lý trực tiếp)</i></div>
      <div>LinkedIn: <a href="https://www.linkedin.com/in/quang-tri-tr%E1%BA%A7n-226952182/" style="color: #000; text-decoration: underline;">linkedin.com/in/quang-tri-trần-226952182</a> | Thông tin liên hệ (SĐT / Email): <i>Sẵn sàng cung cấp trong vòng xác minh</i></div>
    </div>
  </div>

</body>
</html>`;

  await page.setContent(html, { waitUntil: 'networkidle' });
  const pdfBuf = await page.pdf({
    format: 'A4',
    printBackground: true,
    margin: { top: '0', bottom: '0', left: '0', right: '0' },
    preferCSSPageSize: true
  });
  
  const str = pdfBuf.toString('latin1');
  const pages = (str.match(/\/Type\s*\/Page\b/g) || []).length;
  
  // Measure body height in px
  const height = await page.evaluate(() => document.body.scrollHeight);
  await browser.close();
  return { pages, height };
}

async function run() {
  for (const fontSize of [10.2, 10.4, 10.6, 10.8]) {
    for (const lh of [1.4, 1.42, 1.45]) {
      for (const bm of [3.5, 4, 4.5]) {
        for (const sm of [8, 9, 10]) {
          const res = await testLayout(fontSize, lh, bm, sm);
          if (res.pages === 1 && res.height > 1030 && res.height < 1090) {
            console.log(`MATCH: fontSize=${fontSize}, lh=${lh}, bm=${bm}, sm=${sm} -> pages=${res.pages}, height=${res.height}px`);
          }
        }
      }
    }
  }
}
run();
