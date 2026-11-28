# Story Bank — Master STAR+R Stories

Your reusable interview stories. Evaluations (Block F), `interview-prep` and `interview/debrief` add to this file; `npm run star`, `negotiation-roi.mjs` and `story-provenance-check.mjs` read it. Aim for 5-10 deep stories you can bend to almost any behavioral question, not 100 shallow ones.

## Entry format

Every story is a `### ` block in exactly this shape. The readers match it literally, so:

- One field per line, each starting with its bold label.
- `**A (Action):**` is required. A block without it is invisible to `npm run star`.
- The `### ` heading and the field labels stay in **English**, whatever language the story itself is written in.
- Never paste Block F table rows here. Turn each row into a block.
- Do not add a `**Provenance:**` line when writing from an evaluation: an evaluation does not get to vouch for its own figures. Without a marker, `story-provenance-check.mjs` sorts each figure by `cv.md`: `existing` when the same number appears there in context, `supportedByResume` when `cv.md` supports the fact but not the number, otherwise `derived-unverified`.
- When the user answers for a story's figures, add `**Provenance:**` followed by exactly one of `source: cv.md`, `user-stated YYYY-MM-DD` or `user-cannot-confirm`, alone on its line. Any text after the value makes the readers ignore the marker.
- Other single-line `**Label:** value` lines are allowed and ignored by the readers. Keep tables and `#`/`##` headings out of a story, since the readers stop at them, and keep code fences out too, since their content is skipped.

## Stories

### [Product Discovery & System Design] End-to-End Lease Contract Lifecycle System for SAP B1
**Source:** Report #004 — MarketEnterprise Vietnam — Fullstack Engineer
**S (Situation):** Các phòng ban Pháp chế và Kế toán tại Tập đoàn Thịnh Thế Vinh Hoa cần quản lý xuyên suốt vòng đời hợp đồng thuê mặt bằng và xuất bút toán sang SAP B1 chính xác.
**T (Task):** Thu thập yêu cầu nghiệp vụ thực tế từ người dùng nội bộ và thiết kế, phát triển toàn bộ hệ thống quản lý hợp đồng từ đầu đến cuối.
**A (Action):** Trực tiếp trao đổi với các phòng ban Pháp chế và Kế toán để phân tích quy trình từ ký mới, phụ lục đến thanh lý; thiết kế cơ sở dữ liệu PostgreSQL và phát triển ứng dụng bằng Next.js cùng REST API NestJS.
**R (Result):** Quản lý trọn vòng đời 100+ hợp đồng thuê mặt bằng, giúp kế toán xuất bút toán sang SAP B1 đúng kỳ và không trùng lặp.
**Reflection:** Làm rõ bài toán gốc rễ của người dùng trước khi thiết kế schema cơ sở dữ liệu giúp ngăn chặn lỗi trùng lặp dữ liệu tài chính ngay từ tầng kiến trúc.
**Best for questions about:** stakeholder collaboration, product owner alignment, database design, end-to-end ownership

### [Data Reliability & Automation] Automated Daily Revenue Reconciliation Across Intermediate Databases
**Source:** Report #004 — MarketEnterprise Vietnam — Fullstack Engineer
**S (Situation):** Quy trình đối soát doanh thu hằng ngày từ hệ thống bán hàng iPOS vào SAP B1 đi qua nhiều tầng cơ sở dữ liệu và dễ phát sinh chứng từ bị kẹt trong quy trình mua bán.
**T (Task):** Triển khai công cụ giám sát dữ liệu SAP B1 để tự động hóa việc đối soát doanh thu hằng ngày và phát hiện sớm sự cố.
**A (Action):** Phân tích luồng đồng bộ dữ liệu đi qua 6 DB trung gian và xây dựng công cụ giám sát tự động bằng n8n để đối soát doanh thu hằng ngày cũng như cảnh báo các chứng từ bị kẹt.
**R (Result):** Tự động hóa khâu kiểm tra dữ liệu hằng ngày, giúp bộ phận kế toán tiết kiệm 1-2 giờ/ngày.
**Reflection:** Với hệ thống tích hợp nhiều cơ sở dữ liệu, xây dựng công cụ tự động đối soát và giám sát chủ động mang lại giá trị vận hành rõ rệt mỗi ngày cho người dùng nội bộ.
**Best for questions about:** database optimization, automation, debugging distributed data flows, operational impact

### [Frontend UX & State Management] Multi-Invoice Retail POS and Multi-Channel OmniChat
**Source:** Report #004 — MarketEnterprise Vietnam — Fullstack Engineer
**S (Situation):** Nhân viên thu ngân tại quầy và đội ngũ chăm sóc khách hàng của chuỗi bán lẻ cần xử lý đồng thời nhiều hóa đơn và tin nhắn từ nhiều sàn thương mại điện tử.
**T (Task):** Xây dựng giao diện POS tốc độ cao và hệ thống chat đa kênh trực quan trên một màn hình thống nhất.
**A (Action):** Phát triển phân hệ POS bằng React, TypeScript, Zustand, TanStack Query hỗ trợ xử lý nhiều hóa đơn cùng lúc, tra cứu tồn kho liên chi nhánh, khuyến mãi 3 tầng, thanh toán nhiều đợt qua VietQR, hoàn tiền đổi trả; đồng thời phát triển OmniChat dùng Socket.IO tích hợp Shopee, Lazada, TikTok Shop, Facebook, Zalo OA.
**R (Result):** Giúp thu ngân thao tác mượt nhiều hóa đơn song song tại quầy và nhân viên CSKH trả lời tin nhắn đa kênh trên cùng một màn hình.
**Reflection:** Thiết kế giao diện trực quan cho nghiệp vụ nhiều trạng thái đòi hỏi phân tách rõ state cục bộ và server cache để tránh sai sót thao tác của người dùng.
**Best for questions about:** frontend architecture, complex state management, realtime websocket, intuitive UI

### [AI-Assisted Engineering & Quality] Responsible AI Workflow with Independent Verification
**Source:** Report #004 — MarketEnterprise Vietnam — Fullstack Engineer
**S (Situation):** Khối lượng phát triển đồng thời nhiều hệ thống quản trị cho chuỗi 200+ cửa hàng đòi hỏi tốc độ triển khai cao nhưng vẫn phải đảm bảo độ chính xác của nghiệp vụ kế toán và vận hành.
**T (Task):** Ứng dụng các công cụ AI hiện đại để tăng tốc độ phát triển phần mềm mà không làm giảm chất lượng mã nguồn.
**A (Action):** Kết hợp Claude Code, Cursor, Gemini và Oh My Pi để research giải pháp, refactor và debug nhanh, đồng thời luôn tự review độc lập logic nghiệp vụ, đóng gói bằng Docker và kiểm tra chất lượng bằng Playwright cùng GitHub Actions CI.
**R (Result):** Bàn giao ổn định các phân hệ quản lý hợp đồng, Dashboard QA/QC tính phí và xuất bảng lương cho 200+ cửa hàng cũng như website thương hiệu Thức Coffee thay thế hệ thống cũ.
**Reflection:** Công cụ AI giúp nhân đôi tốc độ thực thi, nhưng tư duy kiểm định độc lập và trách nhiệm của kỹ sư mới là chốt chặn quyết định chất lượng sản phẩm.
**Best for questions about:** AI coding tools, code review ownership, testing, continuous delivery
