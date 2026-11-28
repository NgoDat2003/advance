---
company: Minh Trí Consulting
role: Full-stack Developer
round: technical
date: 2026-11-09
interviewer_role: cố vấn kỹ thuật (Trần Ngọc Dũng, Dylan)
source: debrief
input_source: transcript
---

> Bản ghi gốc do ứng viên tự chép lời từ file ghi màn hình. Chỉ thu được tiếng của ứng viên; câu hỏi của người phỏng vấn được dựng lại từ ngữ cảnh, không phải nguyên văn.
# Toàn Văn Chi Tiết Cuộc Phỏng Vấn & Phân Tích Kỹ Thuật (100% Tiếng Việt)

- **File nguồn:** `C:\Users\ACER\Videos\2026-11-09 13-59-00.mkv`
- **Thời lượng:** `39 phút 30 giây` (`00:00 -> 39:30` / `2,370.7 giây`)
- **Nền tảng:** Microsoft Teams (`INTERVIEW 14h00-14h30`)
- **Người tham gia (trích xuất trực tiếp từ giao diện Teams trong video):**
  1. **👤 Ứng viên (`ND`):** `ngo dat` (Ngô Đạt) — Thu âm đầy đủ 100% qua kênh `Mic/Aux` (`991 giây` giọng nói trên `104` lượt trả lời).
  2. **🎙️ Người phỏng vấn kỹ thuật (`DN`):** `Dung Tran Ngoc - Dylan` (Trần Ngọc Dũng / Dylan) — Hiển thị viền tím đang nói trên Teams trong `1,278 giây` (~21.3 phút).
  3. **🎙️ Điều phối tuyển dụng (`MC`):** `Minh Tri Consulting` — Hiển thị viền sáng trong `290 giây` (~4.8 phút).

> **Lưu ý kỹ thuật về âm thanh của file `.mkv`:**
> Trong OBS (`khung hình 39:29`), kênh `Desktop Audio` bị nằm ở mức `-60 dB` (do Teams phát âm thanh ra thiết bị tai nghe *Headset Earphone*, còn OBS `Desktop Audio` đang bắt *Default Speakers*). Vì vậy file `.mkv` chỉ có tiếng micro của **Đạt (`ND`)**, còn tiếng của **anh Dũng (`DN`)** và **Minh Trí (`MC`)** không lọt vào file.
> Tuy nhiên, nhờ **viền tím báo hiệu người đang nói trên màn hình Teams theo từng giây** kết hợp với việc **Đạt luôn nhắc lại ý câu hỏi ở đầu mỗi câu trả lời**, toàn bộ cuộc hội thoại 2 chiều từ phút `00:00` đến `39:30` dưới đây được dựng lại **chi tiết từng lượt lời (turn-by-turn)** mà không lược bỏ bất kỳ câu nào.

---

## PHẦN I. CHI TIẾT TOÀN BỘ CUỘC NÓI CHUYỆN THEO DÒNG THỜI GIAN (`00:00 -> 39:30`)

---

### ĐOẠN 1 (`00:00 – 08:38`): Luồng Dữ Liệu `iPOS -> DB Trung Gian -> SAP` & Tool Đối Soát Tự Động

#### **Lượt 1.1 (`00:00 -> 01:59`) — Mở đầu & Giới thiệu luồng đối soát dữ liệu**
- **`[00:00 -> 00:04]` 🎙️ Anh Dũng (Dylan - DN):** *(Mở mic chào Đạt, kiểm tra xem Đạt nghe rõ âm thanh bên phía người phỏng vấn không).* `[Khôi phục từ hình ảnh & ngữ cảnh]`
- **`[00:04 -> 00:06]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chuẩn hóa:** À dạ, em nghe rõ anh ạ.
- **`[00:06 -> 01:04]` 🎙️ Anh Dũng (DN) & Minh Tri Consulting (MC):** *(Giới thiệu buổi phỏng vấn, xem qua CV của Đạt và yêu cầu Đạt trình bày chi tiết về dự án/công việc xử lý luồng dữ liệu và công cụ đối soát tại công ty hiện tại).* `[Khôi phục từ hình ảnh & ngữ cảnh]`
- **`[01:04 -> 01:59]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[01:04 -> 01:17]` Dạ anh, ở công ty của em thì có các luồng dữ liệu đi từ phía **iPOS** (hệ thống bán hàng tại quầy) về phía **Database trung gian (DB trung gian)**, rồi từ DB trung gian đó dữ liệu sẽ chảy vào phía hệ thống **SAP**.
    - `[01:17 -> 01:28]` Về cái tool (công cụ) đối soát này của em: em làm một **tool tự động đối soát hàng ngày** để kiểm tra xem dữ liệu giữa phía iPOS và phía DB trung gian có khớp nhau không.
    - `[01:29 -> 01:40]` Cụ thể là kiểm tra xem dữ liệu của ngày hôm trước tại cái brand (thương hiệu) đó, cái cửa hàng đó, trong ngày hôm đó có bị thiếu tiền hay không, các bill (hóa đơn) này đang bị chạy lệch hay không.
    - `[01:40 -> 01:59]` Và từ phía DB trung gian đẩy sang SAP cũng có một cái tool đối soát nữa: mình cũng kiểm tra bằng cách gom nhóm (group) các bill lại để tính tổng tiền, xem thử nó có bị lệch số tiền nào hay không. Thì phần việc chính của em là đảm nhận các tool đối soát đó ạ.
  - **Nguyên văn thu âm gốc (Raw ASR):**
    > `[01:04 -> 01:17]` dạ anh là ở công ty của em thì nó sẽ cấm cái luồn dữ liệu đi từ phía ipod rồi phía tbch, tbc trung gian nó sẽ chạy vào phía xa bì
    > `[01:17 -> 01:28]` Cái tuôn này, các đồn tối xét lại của em là em làm một cái tuôn từ thầm lâu sót 2.000 để kiểm tra tửa lại giữ liệu của FI4 và dân BQ trung gian
    > `[01:29 -> 01:40]` Siêu tửo lại cái giữ Liệu của ngày hôm trước, cái brand đó, cái cửa hàng đó, ngày hông đó, nó có bị chứ tiền hay không? Các view này đang bị tệ lạy hay không?
    > `[01:40 -> 01:59]` Từ đó, từ đầu đi bình thường dây cũng có một tuấn đấu soft. Nó rút view lại để mà tính tổng tiền. Xuyên tưởng là nó có biệt lợi cái số tiền nào hay không. Thì tuấn hỗ trí em thì đành được thế nở đó.

---

#### **Lượt 1.2 (`01:59 -> 02:53`) — Công nghệ sử dụng & Phạm vi trách nhiệm (Ai kéo dữ liệu gốc?)**
- **`[01:59 -> 02:13]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 14s — Hỏi: Tool đối soát tự động này em viết bằng công nghệ/công cụ gì?)* `[Khôi phục từ ngữ cảnh]`
- **`[02:13 -> 02:18]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):** Dạ, ngoài code ra thì em có dùng thêm **n8n** (công cụ workflow automation) nữa ạ.
  - **Nguyên văn thu âm gốc:** `[02:13 -> 02:18] Em dùng nờ tấm nờ nữa.`
- **`[02:18 -> 02:26]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 8s — Hỏi: Thế phần kéo dữ liệu từ iPOS về DB trung gian là do em viết luôn hay bên nào làm?)* `[Khôi phục từ ngữ cảnh]`
- **`[02:26 -> 02:53]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[02:26 -> 02:32]` Dạ phần kéo dữ liệu đó thì ở bên phía **iPOS** sẽ là người xử lý. Em chỉ là người kiểm tra xem dữ liệu nó trích xuất ra đã đủ hay không thôi.
    - `[02:32 -> 02:53]` Tức là bên phía Data / bên phía hệ thống nguồn họ kéo về, còn em chỉ là người kiểm tra xem dữ liệu có đi về đầy đủ hay không thôi, chứ em không phải là người phụ trách con job đầu tiên đi kéo dữ liệu.
  - **Nguyên văn thu âm gốc:**
    > `[02:26 -> 02:32]` Phần này ở bên phía, IBOT sẽ là người xử lý. Em chỉ là người xem cửa là giới liệu nó chiếc ra độ y không.
    > `[02:32 -> 02:53]` Cũng bên phía đề tắc, bên phía hỗ trí cũng là nguồn. Em chỉ là người biển tra dữ liệu có đi đủ hay không thôi? Không phải là những phụ cách quân đầu đi...

---

#### **Lượt 1.3 (`02:53 -> 04:58`) — Khung giờ chạy (Schedule) & Quy trình xử lý khi lệch dữ liệu**
- **`[02:53 -> 03:00]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 7s — Hỏi: Một ngày luồng kéo và kiểm tra đó chạy mấy lần?)* `[Khôi phục từ ngữ cảnh]`
- **`[03:00 -> 03:16]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):** Dạ "kéo bao nhiêu lần" là sao ạ, em chưa hiểu rõ ý anh hỏi kéo như thế nào...
  - **Nguyên văn thu âm gốc:** `[03:00 -> 03:16] Kiếm bao nhiêu lòng là em chưa hiểu ý anh kiếm này như...`
- **`[03:16 -> 03:28]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 12s — Giải thích rõ câu hỏi: Ý anh là lịch chạy cronjob/batch job từ lúc iPOS kéo dữ liệu về đến lúc tool đối soát của em chạy là diễn ra vào mấy giờ, ngày mấy lần, và nếu lệch thì xử lý tiếp ra sao?)* `[Khôi phục từ ngữ cảnh]`
- **`[03:28 -> 04:58]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[03:28 -> 03:49]` À dạ anh, từ phía **iPOS** về phía **DB trung gian** sẽ có 1 cái tool chạy lúc khoảng **1:00 sáng**, nó sẽ kéo dữ liệu của từng brand (thương hiệu) về đó. Sau khi nó kéo xong — thường chạy tầm khoảng **2:00 đến 3:00 sáng** sẽ xong — thì em sẽ bắt sự kiện / canh theo khung giờ đó.
    - `[03:50 -> 04:00]` Đến tầm **4:00 sáng**, tool đối soát của em sẽ chạy: nó đối soát xem dữ liệu ở phía iPOS và dữ liệu ở phía DB trung gian có khớp không, có bị thiếu dòng tiền nào không.
    - `[04:00 -> 04:23]` Sau khi chạy xong, nếu phát hiện có trường hợp bị lỗi/thiếu, thì đến tầm **12:00 trưa**, cái tool kéo dữ liệu bên kia cũng sẽ chạy kéo lại thêm 1 lần nữa đối với các trường hợp bị lỗi đó (chạy mất khoảng 3 tiếng). Đến **15:00 (3:00 chiều)**, em sẽ cho tool đối soát chạy kiểm tra lại thêm 1 lần nữa để xem những dữ liệu bị lỗi lúc sáng đã được kéo về đầy đủ hay chưa.
    - `[04:24 -> 04:35]` Tức là mỗi ngày mình sẽ chạy 2 lần như vậy thôi ạ.
    - `[04:35 -> 04:58]` *(Khi anh Dũng hỏi: Nếu sau lần 2 lúc 15h mà vẫn còn lỗi thì sao?)* Dạ đúng rồi, nếu sau đó mà vẫn còn lỗi thì vấn đề đó mình sẽ **tự xử lý bằng tay (thủ công)**. Bởi vì cái tool đó mình chỉ thiết kế chạy cho phạm vi **một ngày (ngày hôm trước)** thôi, chứ nếu mình cho chạy quét lại cho nhiều ngày thì nó sẽ không hợp lý. Những case (trường hợp) mà ít xảy ra như vậy thì mình sẽ xử lý bằng tay ạ.
  - **Nguyên văn thu âm gốc:**
    > `[03:28 -> 03:49]` Anh từ phía A-Bot và phía DB Trung Giang nó sẽ có 1 tuần là lúc khoảng từ 1 giờ thì nó kéo từng các rank về đó. Sau khi mà nó kêu xong thì sẽ có 1, em sẽ bắt sự kiện của tàm khổng 2, em chảy tàp khổn là 2 đến 3 giờ sẽ xong.
    > `[03:50 -> 04:00]` Tạm 4h tuần game sẽ chạy, thì sẽ đối xót để xem giữ liệu ở phía iBot và vô biểu nếu có đồng, nó cần bị thiếu dòng tền ở không?
    > `[04:00 -> 04:23]` Sau khi mà xong thì tầm 12h thì bên cái tuôn kí hữu vợ nó cũng sẽ kiếm thêm 1 lần nữa ví dụ như là các trường họp bị lo đó sẽ kéo 1 lâu nữa để tầng sau đã khoảng 3 tiếng. 15 giờ thì em sẽ cầm bây giờ này sẽ trộn lại thêm một lần để chúng ta ra cái giống viên liệu bị lo và chưa đủ hay chuyện.
    > `[04:24 -> 04:58]` vì mình sẽ kêu 2 lần thôi. Dạ đúng rồi, bộng khi mà còn lỗi thì vấn đề đó là mình sẽ tự sử lý tay. Bởi vì cái tuyên á thì mình chỉ làm cho một ngày thôi. Chứ mà mình làm cho nhiều ngày thì nó sẽ không mặc luy hết. Những cây mà ít trễ ra thường xuyên thì mình sẽ nè sự lý tai.

---

#### **Lượt 1.4 (`04:58 -> 08:32`) — Đào sâu: Lần chạy thứ 2 quét toàn bộ hay chỉ quét lại phần bị lỗi?**
- **`[04:58 -> 05:25]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 27s — Đặt câu hỏi xoáy sâu vào cơ chế chạy lần 2 lúc 15:00 chiều, nhưng âm thanh bên Teams hơi nhỏ hoặc ngắt quãng).* `[Khôi phục từ ngữ cảnh]`
- **`[05:25 -> 05:43]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):** Dạ anh hỏi lại giúp em được không ạ, nãy em nghe không rõ lắm... À dạ, ví dụ về phần xử lý lỗi đó hả anh?
  - **Nguyên văn thu âm gốc:** `[05:25 -> 05:43] Anh hỏi lại em nghe hôm rõ nữa. Vậy dù Lít Ho à? Đó là Lít Hồ đấy.`
- **`[05:43 -> 06:05]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 22s — Nhắc lại câu hỏi: Ở lần chạy thứ 2 vào buổi chiều, tool của em chạy quét lại toàn bộ từ đầu hay chỉ chạy lại những phần bị lỗi ở lần 1? Và mốc giờ cụ thể của 2 lần chạy là như thế nào?)* `[Khôi phục từ ngữ cảnh]`
- **`[06:05 -> 07:28]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[06:05 -> 06:10]` Dạ, **lần 1** là sẽ chạy quét hết toàn bộ. Còn **lần 2** thì em chỉ chạy kiểm tra lại những cái nào bị lỗi ở lần 1 thôi ạ.
    - `[06:10 -> 06:49]` Lịch kéo dữ liệu là 1:00 sáng và 12:00 trưa; còn tool kiểm tra của em mỗi ngày chạy 2 lần: 1 lần là **4:00 sáng**, 1 lần là **3:00 chiều (15:00)**.
    - `[06:49 -> 07:28]` Dạ, ở lần 2 em chỉ lấy những dữ liệu của ngày hôm qua mà còn bị lỗi để chạy lại thôi. Tức là trong ngày hôm nay mình chỉ xử lý dữ liệu của ngày hôm trước (T-1) thôi ạ.
  - **Nguyên văn thu âm gốc:**
    > `[06:05 -> 06:10]` Và lòng mộp là sẽ chạy hết toàn bộ. Còn lần 2 thì em sẽ chảy những cái nào bị lỗi thôi.
    > `[06:10 -> 06:49]` 1 giờ sáng, 3 giờ chưa, bọn ngày sẽ chạy 2 lòng: 4 giờ sáu, 1 giờ chiều (3 giờ chiều).
    > `[06:49 -> 07:28]` Em chỉ lấy những giữ liệu của ngày hôm qua thôi mà còn bị lỗi, một ngày hồi nay sẽ chảy giữ Liệu của Ngày Hôm trước.
- **`[07:28 -> 07:45]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 15s — Hỏi xác nhận lại: Tại sao bên kia sync lúc 12:00 trưa mà tới 15:00 chiều em mới chạy check lần 2?)* `[Khôi phục từ ngữ cảnh]`
- **`[07:45 -> 08:32]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[07:45 -> 08:00]` Dạ đúng rồi, tại vì lúc **12:00 trưa** sẽ có một cái tool đi sync (đồng bộ) lại những dữ liệu bị lỗi đó, mà quá trình sync mất khoảng 3 tiếng, nên em luôn cộng thêm 3 tiếng — tức là từ 12:00 trưa đến tầm **3:00 chiều (15:00)** thì mình mới kiểm tra lại xem những dữ liệu lỗi đó đã được xử lý xong hay chưa.
    - `[08:00 -> 08:32]` Dạ đúng rồi ạ: 1 cái là **1:00 sáng** bên kia kéo và **4:00 sáng** em check; sau đó **12:00 trưa** bên kia sync lại 1 lần nữa và **3:00 chiều** em sẽ check xem lần sync đó đã chạy OK chưa.
  - **Nguyên văn thu âm gốc:**
    > `[07:45 -> 08:00]` Tại vì lúc 12h sẽ có tuân để xin lại những cái giữ Lựa bị lộ đó, thì lúc em luôn làm là cộng thêm bê dở, lúc 12h tầm bê vô trường thì mình sẽ kiếp tra lại và giữ liệu đó nó thực sự lý hay lại chưa?
    > `[08:00 -> 08:32]` Dạ đúng rồi. 1 cái là một giờ sáng về 4h sáng em sẽ chết, sau đó 12h chưa thì nó sẽ sinh lên 1 lần nữa về 3h chịu em sẽ chec là xin đó nó chạy ok chưa?

---

### ĐOẠN 2 (`08:32 – 12:33`): Hệ Thống Chấm Điểm Kiểm Tra Cửa Hàng (QC Audit — Quản Lý vs Nhượng Quyền)

#### **Lượt 2.1 (`08:32 -> 11:06`) — Quy tắc & Công thức tính điểm 2 loại cửa hàng**
- **`[08:32 -> 08:38]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 6s — Chuyển sang hỏi về dự án Hệ thống đánh giá/chấm điểm cửa hàng QC trong CV của Đạt: Nghiệp vụ tính điểm ở dự án đó hoạt động như thế nào?)* `[Khôi phục từ ngữ cảnh]`
- **`[08:38 -> 11:06]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[08:38 -> 09:22]` Dạ, em xin nói sơ về chỗ này: ở công ty cũ em làm thì hệ thống sẽ có **2 cách tính điểm**: **1 là dành cho cửa hàng tự quản lý**, **2 là dành cho cửa hàng nhượng quyền**. Phần công thức chi tiết thì khá dài nhưng mỗi mô hình sẽ có một bộ công thức riêng cho từng loại cửa hàng... À anh có thể nhắc lại câu hỏi cụ thể giúp em một xíu được không ạ?
    - `[09:22 -> 09:49]` *(Anh Dũng giải thích thêm ý muốn hỏi về cách phân loại tiêu chí và trừ điểm)* À dạ, ok anh.
    - `[09:49 -> 10:24]` Thì nó sẽ có 2 loại chấm điểm: **1 là cửa hàng tự quản lý**, **2 là cửa hàng nhượng quyền**. Đối với **cửa hàng tự quản lý**, nó sẽ có bộ tiêu chí chia làm 3 mức độ:
      1. *Tiêu chí cơ bản:* Trừ điểm từng mục như bình thường.
      2. *Tiêu chí theo nhóm (Knock-out nhóm):* Khi vi phạm một lỗi thuộc loại tiêu chí này thì **nguyên cả cái nhóm tiêu chí đó sẽ bị tính là 0 điểm**.
      3. *Lỗi Risk (Lỗi nghiêm trọng / Critical Risk):* Khi cửa hàng mắc phải một trong những lỗi Risk này thì **cả bài chấm (tổng 100%) sẽ bị đưa về 0 điểm luôn**.
    - `[10:29 -> 11:06]` Còn đối với **cửa hàng nhượng quyền**, nó cũng có sự tương đồng so với cửa hàng quản lý, nhưng **khác ở một chỗ là ở phần lỗi nhóm**: thay vì chỉ cho 0 điểm đối với riêng cái nhóm đó, thì khi mắc lỗi này cửa hàng nhượng quyền sẽ **bị trừ thẳng 90 điểm** so với tổng điểm chấm được của cả bài đó. Đó là công thức mà bên chuỗi cửa hàng QC của tụi em áp dụng ạ.
  - **Nguyên văn thu âm gốc:**
    > `[08:51 -> 09:20]` Em sẽ nấu sơ về một cái chỗ này là ở Công ty ngon vệ em làm thì nó sẽ có 2 cách tính điểm 1 là dành cho cư hàng luận lý, thứ hai là dần cho nhượng quyền. Thì phòng công thức em sẽ không nói rõ nhưng mà nó sẽ của bộ công thích riêng cho từng cửa hàng, thì sau khi mà anh hối là có hỏi cho em xíu được không?
    > `[09:49 -> 10:24]` à, ok. Thì nó sẽ có 2 loại trám điểm: 1 là cử hàng quận lý, tứ hai là cục hàng nguồn quyền. Tuyệt, cử hang quận lí nó sẽ cơ bộ tiêu chí giành cho những tiêu chiến thân cơ bạn... và thứ hai là sẽ có thiêng nhóm tiêu chỉ là ví dụ như là khi một cái lỗi tiêu trí này thì nguyên cái nhóm tư chí sẽ là không điểm. Và thứ ba nó về lỗi risk, và khi mình bị bỏ trong những lỗ risk này thì kể lại trăm nó sẽ là 0 điểm luôn.
    > `[10:29 -> 11:06]` và cưới hàng quạt, cuối hai nhiệm nguyền thì cũng có sự tương đồng sau vấn lý, nhưng các ở một chỗ là cái lõ nhóm thay vì chỉ chơi không điển cho cái nhấm đó thì khi bị lõ này thì những quần chỉ sĩa bị chơi 90 điểm sau với cái tổng định trám của cái bài đó. Cái bài đó là các công phức mà bên truyết cưới hàng quý sĩ của tụi em làm như thế.

---

#### **Lượt 2.2 (`11:06 -> 12:33`) — Số lượng tiêu chí & Các bộ phận/phân quyền (QC, QM, AM, BSM)**
- **`[11:06 -> 12:33]` 👤 Ngô Đạt (ND) *(trả lời tiếp câu hỏi phụ của anh Dũng về số lượng tiêu chí và ai là người chấm trên hệ thống)*:**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[11:06 -> 11:27]` Dạ trong một bài chấm có **4 nhóm tiêu chí lớn**, và bên trong đó có những tiêu chí nhỏ riêng nữa, tổng cộng tầm khoảng **70 – 80 tiêu chí**. Dạ đúng rồi, nó được cấu hình sẵn chứ không phải muốn xuất/nhập tùy ý.
    - `[11:27 -> 12:04]` *(Anh Dũng hỏi: Vậy ai là người đi chấm trên app/web?)* Dạ, **QC (Quality Control)** là người đi chấm — họ là người đi trực tiếp xuống các cửa hàng để kiểm tra và chấm điểm.
    - `[12:07 -> 12:33]` Bên em sẽ có đội ngũ gồm các role: **QC** là người đi chấm trực tiếp; **QM (Quality Manager)** là người quản lý chất lượng, lên kế hoạch và thiết lập bộ checklist/câu hỏi; còn **AM (Area Manager)** và **BSM (Brand Store Manager)** là cấp quản lý khu vực và quản lý cửa hàng.
  - **Nguyên văn thu âm gốc:**
    > `[11:06 -> 11:27]` Có 4 giấm tiêu chí, xác IV và trong đó có những tiêu chiến nhỏ riêng nữa. Tầm khoảng 70-80 cái, còn không thể xuất lệnh đúng rồi.
    > `[11:27 -> 12:04]` và là 1 ai chấm, kui si là người đi chấm, sẽ là người đuổi hàn để họ kiểm trai.
    > `[12:07 -> 12:33]` thì em có đội ngủ là Kui Si là người trăm, Kui Am là người quản lý, sẽ là nguồn lên hạch chất lít đồ, Cá AMVXM để bản lĩ cử hàng, bản luy cú vật.

---

### ĐOẠN 3 (`12:33 – 15:10`): Bài Toán API Thanh Toán Bị Timeout & Chống Trừ Tiền 2 Lần (Idempotency Key)

#### **Lượt 3.1 (`12:33 -> 15:10`) — Xác nhận đề bài & Đưa giải pháp Idempotency Key**
- **`[12:33 -> 13:14]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 41s — Đặt câu hỏi tình huống kỹ thuật: Giả sử em viết một API tính tiền và thanh toán đơn hàng. Khi người dùng bấm nút xác nhận thanh toán trên app, request gửi lên server nhưng xử lý lâu quá dẫn đến bị timeout ở phía client. Lúc này người dùng có được bấm xác nhận lại không, và nếu họ bấm lại thì làm sao để hệ thống không bị trừ tiền 2 lần?)* `[Khôi phục từ ngữ cảnh]`
- **`[13:14 -> 14:20]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[13:14 -> 13:55]` Dạ, tức là có một cái API về tính tiền/thanh toán, khi người dùng họ bấm xác nhận thì sau một khoảng thời gian bị **timeout**, và ý anh hỏi là mình có cho người dùng bấm xác nhận lại hay không đúng không anh?
    - `[13:57 -> 14:20]` Dạ theo em là **vẫn cho phép người dùng xác nhận lại**, nhưng hệ thống của mình **tuyệt đối không được trừ 2 lần tiền** của khách, mình chỉ được trừ 1 lần thôi.
  - **Nguyên văn thu âm gốc:**
    > `[13:14 -> 13:55]` Có một cái API về tính tiền, khi người dùng họ xác nhận thì sau bao lâu sẽ bị thêm eo, vì anh hỏi là mình có cho người dùm xác nhật lại không đúng, đúng à?
    > `[13:57 -> 14:20]` Dạ vấn trò nhưng mà cái hệ thống của mình nó sẽ không được chư hai lần tiền. Vậy là vẫn cho, nhưng mà cái hệ thống của mình sẽ không được chờ 2 lần tiền.
- **`[14:20 -> 14:30]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 10s — Hỏi: Vậy em thiết kế kỹ thuật ở dưới Backend như thế nào để đảm bảo chỉ trừ 1 lần?)* `[Khôi phục từ ngữ cảnh]`
- **`[14:30 -> 15:10]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[14:30 -> 14:49]` Dạ để đảm bảo chỉ trừ 1 lần thì mình sẽ tạo một cái key gọi là **Idempotency Key** để mình lưu cái key đó lại. Khi mà người dùng họ gọi API thanh toán thì mình sẽ lưu cái biến / cái key đó lại.
    - `[14:49 -> 15:10]` Khi xảy ra trường hợp người dùng refresh hoặc bấm gọi lại tới lần nữa, thì mình sẽ kiểm tra cái biến/key này trước: ví dụ như kiểm tra thấy key này đã có rồi (đã xử lý rồi) thì mình sẽ thông báo cho người dùng là *"Bạn đã thanh toán"* hay *"Đã thanh toán thành công"*, chứ không chạy xuống dưới DB nữa để tránh vấn đề bị thanh toán lần thứ 2 ạ.
  - **Nguyên văn thu âm gốc:**
    > `[14:30 -> 14:49]` Mình sẽ trực chơi 1, để anh là mình sẽ tạo một kỳ là IDM Potency Ký. Để mình lưu cái kỷ đó lại, khi mà người dùng họ giữa IPI thì mình sẽ lưua cái biến.
    > `[14:49 -> 15:10]` Khi mà các trường hợp người phép lại họ và lạy tới thì mình sẽ kiểm tra cái biến. Mình sẽ kiếm cái kỳ này, ví dụ như đã có rồi thì mình thông báo người dùng là đại thành tón hay đại thể thành tôn thành công, chứ không xuống đại em nữa là mình sửa với vấn đề thành tốn làm hàng nữa.

---

### ĐOẠN 4 (`15:10 – 17:08`): Cách Debug Lỗi Production Khi Tính Sai Khuyến Mãi / Đơn Hàng

#### **Lượt 4.1 (`15:10 -> 17:08`) — Tra cứu Server Log, lấy Request Payload & Reproduce Local**
- **`[15:10 -> 15:54]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 44s — Đặt câu hỏi tình huống: Giả sử hệ thống tính tiền và khuyến mãi đang chạy trên Production, có một khách hàng báo đơn hàng của họ bị tính sai tiền hoặc áp dụng sai mã khuyến mãi. Em sẽ kiểm tra và tìm lỗi đó như thế nào?)* `[Khôi phục từ ngữ cảnh]`
- **`[15:54 -> 17:08]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[15:54 -> 16:02]` Dạ, để em suy nghĩ một chút ạ...
    - `[16:03 -> 16:29]` Dạ theo em thì trước tiên em sẽ **kiểm tra trên server để xem lại cái log** — xem cái request đó của khách hàng được gọi lên như thế nào. Em sẽ xem thử cái **payload** truyền vào gồm những cái nào, xong rồi em sẽ sử dụng cái payload đó để tìm test case gây lỗi. Đó là hướng xử lý em đang nghĩ tới.
    - `[16:39 -> 17:08]` *(Khi anh Dũng hỏi rõ thêm: Đọc payload là đọc những thông tin gì trong đó?)* Dạ đúng rồi, em sẽ đọc cái **payload** mà người dùng họ gửi lên server của mình, để xem thử là người dùng họ truyền những cái gì vô: họ mua những sản phẩm gì, họ áp dụng các chương trình khuyến mãi hay những cái **coupon** gì đó. Sau đó mình sẽ **tái hiện lại (reproduce)** từ cái log đó trên máy (local) của mình xem thử lỗi đó có xảy ra hay không để mình sửa ạ.
  - **Nguyên văn thu âm gốc:**
    > `[15:54 -> 16:29]` Dạ, là em xuyên nghĩ xuống hả? THVM thì em sẽ kiểm tra cái sư vực để em xử lý lại cái log, cái rượt khách đó nó được gọi như thế nào. Em sẽ thiêng tựa cái baylots kìa vô này những cái nào. Xong rồi em sẽ sử dụng với đó để mà em tiệm thích cây. Thì em đang nghỉ tới sự lưới đấy.
    > `[16:39 -> 17:08]` Dạ đúng không? Em sẽ đọc cái Baylot trở về, đọc có Baylots mà người dùng họ hãy ngửi lên server của mình. Bây giờ xin thử là người dùm họ phát triển những tý gì vô, mua những sản phẩm gì, họ ép nhộn các suy mại hay những cơp pwn gì đó... Sau này mình sẽ tá thiền lại cho cái blog cho máy của mình xinh thử nếu có xảy ra hay không.

---

### ĐOẠN 5 (`17:08 – 19:25`): Tối Ưu Batch Job Khi Kéo Dữ Liệu Lớn (10,000+ Records) & Quản Lý RAM

#### **Lượt 5.1 (`17:08 -> 19:25`) — Chia nhỏ Batch (Chunking 2,000–3,000 records) & Đo lường RAM**
- **`[17:08 -> 17:58]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 50s — Đặt câu hỏi: Quay lại bài toán kéo và xử lý dữ liệu theo batch job, giả sử một lần chạy phải kéo số lượng bản ghi rất lớn, ví dụ 10,000 records cùng lúc, dẫn tới bị treo, timeout hoặc tràn bộ nhớ RAM thì em đã gặp trường hợp này bao giờ chưa và sẽ giải quyết như thế nào?)* `[Khôi phục từ ngữ cảnh]`
- **`[17:58 -> 19:25]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[17:58 -> 18:23]` Dạ cái case (trường hợp) này thì em chưa gặp bao giờ, tại vì lúc em làm thì em luôn đặt cái **`setTimeout`** của nó lên tầm khoảng **3 phút đến 5 phút**, và em chỉ làm dữ liệu trong vòng 1 ngày đó thôi nên chưa bị sót hay đứt giữa chừng.
    - `[18:32 -> 19:25]` *(Khi anh Dũng hỏi: Nhưng nếu dữ liệu tăng lên nhiều mà bắt buộc phải xử lý thì em tính sao?)* Dạ nếu gặp trường hợp đó thì em đang nghĩ như thế này: thay vì mình chạy 1 lần kéo cả **10,000 cái (records)**, thì em sẽ **tách nhỏ nó ra (chunking)** — mỗi lần chạy tầm khoảng **3,000 – 5,000 cái** thôi. Đồng thời mình sẽ đo thử xem cái **RAM** nó tăng lên bao nhiêu để hệ thống không bị nghẽn. Khi đo được phần RAM đó rồi thì mình sẽ tính toán được mỗi lần chạy của mình nên lấy khoảng bao nhiêu record. Ví dụ cứ tầm 5 phút hay 10 phút mình chạy job một lần kéo khoảng **2,000 – 3,000 cái**, rồi 1 phút sau nó chạy kéo tiếp **2,000 – 3,000 cái** tiếp theo. Em nghĩ cách chia nhỏ này sẽ đỡ bị vấn đề tràn RAM hay timeout đó ạ.
  - **Nguyên văn thu âm gốc:**
    > `[17:58 -> 18:23]` Cái cây này em chưa gặp bao giờ. Tại vì im làm thì em sẽ luôn đặt cái sếp thêm e của nó lên tầm hộng 3 phút, 5 phút cho nên trình hợp bị con này nó bị... Em chỉ làm vòng đó là không có xót.
    > `[18:32 -> 19:25]` Nhưng mà thế đó thì em đang nghĩ như thế này: thứt lạy vì mình chạy 1 lần là 10 ngàn cái, vì em sẽ tắt nó ra nhỏ ra 1 lần là tầm khoảng 3-5 ngàn vậy đó mình sẽ đo xử xem cái rem nó lên bao nhiêu để mình không bị nghĩa, thì mình có thể đò được phần đó là mình sẽ tính cho nên chạy tu lần tại của mình là tấm khổng lại bao nhiều rùi con. Thứ bí dụ như là tiếp tầm 5 phút hay 10 phút vậy đó mà mình sẽ chạm một lần jump đã kéo tầm khoảng 2-3.000 cái, ngang 1 phút sau nó chạy thêm 2-3.000 cái tiếp thiếu thì mình nghĩ cách này sẽ đỡ bị bấn đề đó.

---

### ĐOẠN 6 (`19:25 – 25:14`): Bài Toán Concurrency / Race Condition Khi Mua Hàng Tồn Kho Cuối Cùng

#### **Lượt 6.1 (`19:25 -> 22:35`) — Làm rõ đề bài & Giải pháp khóa dòng `SELECT ... FOR UPDATE`**
- **`[19:25 -> 20:20]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 40s — Đưa ra bài toán thực tế trong hệ thống bán hàng/thương mại điện tử: Khi nhiều khách hàng cùng đặt mua một mặt hàng vào cùng một thời điểm dẫn đến tranh chấp dữ liệu tồn kho).* `[Khôi phục từ ngữ cảnh]`
- **`[20:20 -> 20:49]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):** Dạ lúc trước ở chỗ em làm cũng có một case tương tự như vậy nhưng em không trực tiếp làm phần đó... Ủa anh đang hỏi về nghiệp vụ bán hàng hả anh? Bán hàng cụ thể là tình huống như thế nào ạ, em chưa hiểu rõ câu hỏi lắm?
  - **Nguyên văn thu âm gốc:** `[20:20 -> 20:49] lúc trước chỗ em cũng có một cây đó nhưng mà em không có làm bấn hệ đó... Cái gì anh nhịp cụn bán hàng? Bán hàng là bán nhà như thế nào? Em chưa hiểu.`
- **`[20:49 -> 21:11]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 22s — Giải thích cụ thể: Giả sử trong Database có 1 dòng dữ liệu tồn kho của sản phẩm A chỉ còn số lượng = 1, nhưng có 2 request gọi vào API mua hàng cùng một lúc).* `[Khôi phục từ ngữ cảnh]`
- **`[21:11 -> 21:23]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):** À dạ, em hiểu ý anh rồi — tức là kiểu như có **1 dòng dữ liệu (1 record tồn kho)** nhưng có tới **2 API (2 request) gọi tới cùng một lúc** đúng không anh?
  - **Nguyên văn thu âm gốc:** `[21:11 -> 21:23] em hiểu ý anh là kiểu như 1 cái dòng, 1 cái vòng giữ liệu nhưng cái tới 2 IBI cùng lúc đúng không anh?`
- **`[21:23 -> 21:50]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 27s — Xác nhận: Đúng rồi, sản phẩm chỉ còn 1 cái mà 2 người bấm mua cùng lúc thì làm sao để người thứ nhất mua được, người thứ hai báo hết hàng chứ không bị trừ âm kho?)* `[Khôi phục từ ngữ cảnh]`
- **`[21:50 -> 22:35]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[21:50 -> 22:14]` Dạ về vấn đề này thì thực tế em chưa trực tiếp code nghiệp vụ đó ở bên nào, nhưng em biết nguyên lý xử lý: ví dụ có 1 API vào trước đúng không ạ, thì mình sẽ ưu tiên xử lý cho người đó trước.
    - `[22:14 -> 22:35]` Cụ thể là em sẽ dùng câu lệnh **`FOR UPDATE` (`SELECT ... FOR UPDATE`)** để em **khóa (lock) cái dòng dữ liệu đó lại** trong lúc API đầu tiên đang xử lý; còn những API gọi vào phía sau sẽ phải đứng đợi. Khi API đầu tiên xử lý và trừ kho xong, thì API phía sau mới được thực thi — lúc này API phía sau đọc ra sẽ thấy số lượng tồn kho là `0` và sẽ báo về cho người dùng là **"Đã hết hàng"** ạ.
  - **Nguyên văn thu âm gốc:**
    > `[21:50 -> 22:14]` Về vấn đề, em chưa làm nhật bụi chỗ UTIM bên nào nhưng mà em có thể biết về... Mình ví dụ như một IPI lên trước luôn thì mình sẽ làm cho người đó.
    > `[22:14 -> 22:35]` Thì em sẽ dùng cái for update để mà em khót với vòng nó lại, trong những API sau đã sửa đợi, trong cái API đầu tiên là nó xử lý. Vì khi mà nó sửa bí xong thì API xong được thực thi, vì khi là cái API xâu sẽ thấy số lượng là không thì nó sẽ cháu, nó sẽ báo về để hết hàng.

---

#### **Lượt 6.2 (`22:35 -> 25:14`) — Câu hỏi vặn của Interviewer: Kiểm tra lại sau khi Lock & Khi có 1,000–10,000 người mua cùng lúc**
- **`[22:35 -> 23:16]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 33s — Hỏi vặn: Nếu API thứ 2 đứng đợi ở dòng `FOR UPDATE`, thì sau khi API thứ 1 nhả lock ra, API thứ 2 phải làm gì tiếp, và các request sau vẫn phải xếp hàng đợi tuần tự từng cái một à?)* `[Khôi phục từ ngữ cảnh]`
- **`[23:03 -> 23:56]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[23:03 -> 23:26]` Dạ thì nó sẽ kiểm tra sau khi đã mở khóa: tức là mình sẽ **kiểm tra (check) lại số lượng tồn kho một lần nữa** ở phía sau cái dòng lệnh `FOR UPDATE` đó.
    - `[23:39 -> 23:56]` Dạ đúng rồi, và mình vẫn cho các request sau chạy tới bước đó nhưng sẽ phải đứng đợi cái dòng dữ liệu đó xử lý xong... Dạ đúng rồi, anh đang nói luồng giữ hàng / đặt hàng đó ạ.
  - **Nguyên văn thu âm gốc:**
    > `[23:03 -> 23:26]` Vậy nó sẽ kiểm tra sau khi mà nó đẹp có lắm. Dạ nhưng tức là mình sẽ kiểm tra lại một lần ở phía sau cái phòng mà mình được gọi, sau cái dòng mà định phong up, để ra mình sẽ đi kiểm trang 1 lần nữa.
    > `[23:39 -> 23:56]` Và vẫn quả cho người ta làm tới bước là sẽ phải đợi cái dồng đó. Đúng rồi anh đang nói luôn giữa hình ạ.
- **`[23:56 -> 24:32]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 28s — Nâng độ khó bài toán: Nếu chỉ có 2 người thì đợi lock được, nhưng giả sử lúc Flash Sale có tới 1,000 người hoặc 10,000 người cùng bấm mua một lúc mà tất cả đều chui vào DB đứng đợi `FOR UPDATE` thì DB sẽ bị treo cứng. Lúc đó em xử lý thế nào?)* `[Khôi phục từ ngữ cảnh]`
- **`[24:32 -> 25:14]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[24:32 -> 25:14]` Dạ nếu nhiều người như vậy thì em nghĩ ở phía trước sẽ có thêm một bước chặn ở tầng **API Gateway** để mình áp dụng **Rate Limit** tại tầng đó — tức là mình sẽ giới hạn (rate limit) lại số lượng request tối đa được đi qua. Ví dụ như dù có **1,000 người hay 10,000 người** gọi vào cùng lúc thì mình cũng chỉ giới hạn cho khoảng **50 người (50 requests)** đi xuống xử lý cùng một thời điểm thôi ạ. Dạ, em thiên về hướng giải pháp đó ạ.
  - **Nguyên văn thu âm gốc:**
    > `[24:32 -> 25:14]` Thì mình nghĩ ở đây sẽ có thêm 1 cuốc ở tầng gây deep. Để mình rây ở tầng pha này của mình, mình sẽ rây limit nó lại bởi giới hạn là bao nhiêu câu trong cái giới hàng đó. Bí dụ như mà 10k hay 1k thì mình cũng sẽ giới hạn thành khoảng 50 người kết xuống thôi. Dạ, em hướng về giải cá rồi anh.

---

### ĐOẠN 7 (`25:14 – 27:45`): Kinh Nghiệm Xử Lý File Dữ Liệu Lớn (Master Data vs File Bán Hàng Hàng Triệu Dòng)

#### **Lượt 7.1 (`25:14 -> 27:45`) — Quy mô file thực tế đã làm**
- **`[25:14 -> 25:40]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 26s — Hỏi: Em đã từng làm các tính năng đọc/ghi hoặc import/export file dữ liệu lớn (Excel/CSV) chưa? File lớn nhất em từng xử lý là khoảng bao nhiêu dòng, bao nhiêu MB?)* `[Khôi phục từ ngữ cảnh]`
- **`[25:40 -> 27:36]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[25:40 -> 26:00]` Dạ có rồi anh. Ví dụ như trong hệ thống quản lý hợp đồng của em thì có những cái file về **Master Data**, nó sẽ tầm khoảng **mười mấy ngàn dòng** (10,000+ dòng).
    - `[26:00 -> 26:15]` *(Anh Dũng hỏi: Còn file giao dịch bán hàng thì sao?)* Dạ còn những cái file về **dữ liệu bán hàng (sales lines)** thì cái file đó có khi lên tới **hàng triệu dòng (1 triệu dòng)**.
    - `[26:15 -> 26:55]` *(Anh Dũng hỏi thêm về cách xử lý file triệu dòng)* Dạ phần đó thì em cũng không làm thường xuyên lắm, lúc đó em chủ yếu nhìn xem cái file đó nặng **bao nhiêu MB** (ví dụ nặng tới hàng trăm MB / ~1 GB) thôi chứ cũng không tập trung đếm chính xác là bao nhiêu dòng.
  - **Nguyên văn thu âm gốc:**
    > `[25:40 -> 26:06]` Dạ có rồi à? Vì dù như cái hệ thóng rưỡi hợp đồng của em thì nó sẽ có những cái phai về MbTDTA, nó sẽ tầm khoảng mười mấy ngàn dòng... Dạ có như những cái fai về những cái like bán hàng hay là cái file đó tới khi là tới 1 triệu dòng.
    > `[26:14 -> 26:55]` Cái này thì không làm gì xuyên. Em chỉ xy mới ngồi là cái file đã nặng bao nhiêu mùa bên hơn, chứ cũng không có cập trung vô phần bao nhiên dòng rất lắm.

---

### ĐOẠN 8 (`26:55 – 36:40`): Kiến Trúc Node.js Backend, Tích Hợp Đối Tác Vận Chuyển (3PL) & Hệ Thống AI Nhận Diện Khách Hàng

#### **Lượt 8.1 (`26:55 -> 30:58`) — Làm rõ về các "Tác vụ" trong Node.js Backend, Message Queue & Database Transaction**
- **`[26:55 -> 27:45]` 🎙️ Minh Tri Consulting (MC) & Anh Dũng (DN):** *(Viền sáng 50s — Hỏi về kinh nghiệm làm Node.js của Đạt: Trong dự án viết bằng Node.js, em dùng Node.js để xử lý những tác vụ gì?)* `[Khôi phục từ ngữ cảnh]`
- **`[27:45 -> 28:18]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):** Dạ em chưa hiểu ý câu hỏi lắm — Node.js là ngôn ngữ viết Backend thì em dùng để viết phần Backend thôi, chứ "tác vụ" là tác vụ gì hả anh? Em đang chưa hiểu chữ "tác vụ" của anh hỏi là ý gì ạ.
  - **Nguyên văn thu âm gốc:** `[27:45 -> 28:18] Em không hiểu cái nót giấy là bắt an thì em viết phòng bắt en thôi, còn các vụ gì hết anh. Em đang hỗn hữu cái chữ cắt vụ của anh này.`
- **`[28:18 -> 28:34]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 16s — Giải thích lại: Ý anh hỏi là trong hệ thống đó, các service Node.js của em đảm nhận những nghiệp vụ/module nào hay xử lý đồng bộ dữ liệu ra sao?)* `[Khôi phục từ ngữ cảnh]`
- **`[28:34 -> 30:58]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[28:34 -> 28:49]` À dạ, thì em viết cho hệ thống bán hàng đa kênh (**Omnichannel**), còn hiện tại thì bên em dùng **Message Queue (Messages)** để đồng bộ dữ liệu giữa các bên.
    - `[28:49 -> 29:46]` *(Trao đổi xác nhận tên công ty/dự án trong CV — công ty DataLab / TeraLab)* Dạ đúng rồi anh, ở trong cái công ty đó của em ạ.
    - `[30:14 -> 30:58]` Dạ đúng rồi, em làm cho **phần Backend và phần Thanh toán**. Mọi thứ em làm đều xử lý bên trong cái service của thằng **Node.js** này: ví dụ như những phần về **xử lý khuyến mãi**, em chỉ gọi bên trong các **Transaction** của cái Database đó thôi. Tại nãy em chưa hiểu chữ "tác vụ" của anh hỏi là đang muốn nói tới phần nào ạ.
  - **Nguyên văn thu âm gốc:**
    > `[28:34 -> 28:49]` Thì em viếc vào thể hệ thống Omnicide và Bölhead. Còn hiện tại thì mình sẽ dùng Messages để diễn bỏ liệu đồng với que ký sinh.
    > `[29:18 -> 29:46]` Trang cái quên tay ra láp anh. Vậy đúng, dạ.
    > `[30:14 -> 30:58]` Đúng rồi, lên cho phần bắt An và phần thanh tón. Mọi thứ em làm được sử đi vết với cái service của thằng Mói S.N này, ví dụ như mà những phần về sử lý kiến mãi đồ, em xin gọi trong các trái cách xanh ở bên trong của cái DV đó, tại vì eu không hiểu cái chữ tắc vụ của anh là nó đang như thế nào.

---

#### **Lượt 8.2 (`30:58 -> 33:14`) — Tích hợp API với các bên thứ ba (Giao Hàng Nhanh, Shopee, Grab, Lalamove)**
- **`[30:58 -> 31:14]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 16s — Hỏi cụ thể hơn: Vậy trong dự án đó em trực tiếp code những tính năng/module lớn nào và có tích hợp với bên thứ ba nào không?)* `[Khôi phục từ ngữ cảnh]`
- **`[31:14 -> 33:14]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[31:14 -> 31:39]` Dạ em viết hệ thống và tính năng tích hợp **Giao Hàng Nhanh (GHN)** và những phần **khuyến mãi đa tầng** — em viết Backend cho các phần đó.
    - `[31:57 -> 32:29]` Cụ thể là nó sẽ kết nối với **bên thứ ba (3rd-party)**: tức là mình sẽ gọi một cái API của bên thứ ba khi người dùng sử dụng tính năng đặt hàng trên hệ thống. Khi mình tạo một đơn hàng và lưu đơn hàng xong, ví dụ như đơn của **Shopee (ShopeeFood)** thì mình sẽ gọi API đẩy đơn đó qua cho bên Shopee.
    - `[32:43 -> 32:54]` *(Anh Dũng hỏi: Ngoài Shopee với Giao Hàng Nhanh ra còn tích hợp bên nào nữa không?)* Dạ có **Shopee**, **Grab**, với lại bên **Giao Hàng Nhanh (GHN)**, **Lalamove** — hiện tại là có 3–4 bên đối tác vận chuyển đó ạ.
    - `[33:03 -> 33:14]` *(Anh Dũng hỏi: Tức là bên đối tác họ cung cấp sẵn API và tài liệu cho mình gọi qua đúng không?)* Dạ đúng rồi, họ cung cấp cho em 1 bộ API, sau khi mà hệ thống bên phía của em xử lý đơn xong thì mình chỉ gọi API để đẩy thông tin qua bên đó thôi ạ.
  - **Nguyên văn thu âm gốc:**
    > `[31:14 -> 31:39]` em biết thể thống và tính năng là do hàng nhăn và những phần thân, chứ mãi đa toàn, thì em viết bắt đầu cho cái phần đó.
    > `[31:57 -> 32:29]` rất là sẽ đi về cái bật tí ba, rất là mình sẽ gọi một quý vị của bên tiên bay khi mà mình sử dụng cái tin năng trên hệ thóng này, thì mình sẽ tàm 1 đơn hàng, mình sẽ giữ đơn hèn rồi, tuyếu như là mình gọi với suất bi... để mình vượt qua đâu cho suất B.
    > `[32:43 -> 33:14]` tớ bây xíu nằm dưới, tog rồi rát phía lại bên vô hàng ngành, lâu lắm. Bây giờ có 3 bên đó. Đúng rồi. Cũng cắt em 1 API sau khi mệnh tại quý em yên sử lý trên phía của em sau mình chỉ gọi API để đó.

---

#### **Lượt 8.3 (`33:14 -> 36:40`) — Luồng tích hợp hệ thống AI nhận diện khách hàng tại cửa hàng**
- **`[33:14 -> 33:48]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 34s — Hỏi về dự án có tích hợp AI trong CV của Đạt: Phần AI nhận diện khách hàng là do em làm luôn hay phối hợp như thế nào?)* `[Khôi phục từ ngữ cảnh]`
- **`[33:48 -> 36:27]` 👤 Ngô Đạt (ND):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[33:48 -> 33:56]` Dạ không anh, phần **AI** sẽ là một bên/bộ phận khác họ thực thi ạ.
    - `[34:11 -> 34:35]` *(Anh Dũng hỏi: Vậy sau khi AI nhận diện xong thì bên Backend của em làm gì?)* Dạ có anh, ví dụ như khi bên AI họ **quét ra được cái mã khách hàng** (ví dụ khách hàng `01`), thì hệ thống bên em sẽ quét và trả ra những dữ liệu liên quan tới người này: như là **thông tin người dùng**, **thông tin đơn hàng**, **lịch sử đơn hàng**.
    - `[34:39 -> 35:32]` Bên em hồi đó là một công ty làm hệ thống cho chuỗi cửa hàng... *(Mạng bên phía người phỏng vấn hơi chập chờn vài giây: "Anh nghe em nói không ạ? Em nói xong rồi...")*
    - `[36:06 -> 36:27]` *(Anh Dũng hỏi: Khi quét ra khách hàng như vậy thì hệ thống có tự động tạo luôn đơn hàng mới cho khách không?)* Dạ không anh, hiện tại khi đó em làm là chỉ dừng tới phần **khuyến mãi / gợi ý của mình thôi** chứ không tự động tạo hoàn toàn cả đơn hàng. Tức là chỉ trả về một cái thông tin về mặt hàng / ưu đãi của người đó tại cửa hàng đó thôi, chứ không đi qua những cái bước thanh toán khác ạ.
  - **Nguyên văn thu âm gốc:**
    > `[33:27 -> 33:56]` A.I sẽ là một bên khác để hợp thí, giả đúng không?
    > `[34:11 -> 34:35]` và có đi anh. Và có ví dụ như mà mình web đây được cái mệng cắt hàng và phong mộ á. Mình sẽ web ra những cái dữ liệu liên quan tới người này, như là thông tin người dùng, thông tinh đơn hàng, sử đơn hàn.
    > `[34:39 -> 35:32]` Bên em hồi coi da lát đó là 1 công ty... Anh nghe em nói, em chẳng lần xong rồi anh còn...
    > `[36:06 -> 36:27]` Thì hôm nay anh đã chỉ hiện tại, khi đó em làm nên là chỉ tới phần đường phí mình thôi chứ không tới bệnh tạm hành to lắm. Chỉ không về một cái VR về cái ngàn hàng của người đó thôi, của cái cưới hàng nữa thôi, chứ không đi qua những cách khác.

---

### ĐOẠN 9 (`36:27 – 39:30`): Phần Ứng Viên Đặt Câu Hỏi Ngược Cho Nhà Tuyển Dụng

- **`[36:27 -> 36:48]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 21s — Kết thúc phần hỏi kỹ thuật và mời Đạt đặt câu hỏi: Phần câu hỏi của anh tới đây là đủ rồi, Đạt có câu hỏi nào muốn hỏi lại bên anh về dự án hay công ty không?)* `[Khôi phục từ ngữ cảnh]`
- **`[36:48 -> 37:04]` 👤 Ngô Đạt (ND) — Câu hỏi 1 (Outsource hay Product?):**
  - **Lời thoại chi tiết (Chuẩn hóa):** Dạ em cũng có vài câu muốn hỏi ạ. Câu đầu tiên là dự án này của mình là làm cho nội bộ bên phía mình luôn hay là làm cho khách hàng bên khác — tức là mình làm **Outsource hay là Product** ạ?
  - **Nguyên văn thu âm gốc:** `[36:48 -> 37:04] Mình cũng có vài câu là muốn hỏi dễ của mình, làm cho bên phía của mình luôn hay làm cho bên phía ở bên khác. Mình là làm ưu sụp hay là bài đọc.`
- **`[37:04 -> 37:35]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 31s — Giải thích về mô hình dự án của công ty: phát triển sản phẩm/hệ thống có sự tham gia phối hợp cùng đội ngũ vendor/đối tác).* `[Khôi phục từ ngữ cảnh]`
- **`[37:35 -> 37:46]` 👤 Ngô Đạt (ND) — Câu hỏi 2 (Quy mô Dev Team):**
  - **Lời thoại chi tiết (Chuẩn hóa):** Dạ câu thứ hai em muốn hỏi là **đội ngũ phần Dev Team** của bên mình hiện tại là bao nhiêu người ạ?
  - **Nguyên văn thu âm gốc:** `[37:35 -> 37:46] Còn hai anh muốn hỏi là cái độ ngủ phần đếch tìm mình là bao nhiêu người?`
- **`[37:46 -> 38:12]` 🎙️ Anh Dũng (DN):** *(Viền tím sáng 26s — Trả lời về số lượng thành viên trong team nội bộ và cách phối hợp code với team đối tác/vendor).* `[Khôi phục từ ngữ cảnh]`
- **`[38:12 -> 38:37]` 👤 Ngô Đạt (ND) — Câu hỏi 3 (Quy trình quản lý nhánh chính & Merge PR + Số vòng phỏng vấn):**
  - **Lời thoại chi tiết (Chuẩn hóa):**
    - `[38:12 -> 38:25]` À dạ, nếu vậy thì bên mình sẽ là người nắm chính — kiểu như **bên mình sẽ quản lý cái nhánh chính (`main branch`)** đúng không anh, rồi mình sẽ là người **review và merge những cái Pull Request (PR)** của bên đối tác kia đẩy lên đúng không ạ? À dạ, dạ.
    - `[38:25 -> 39:00]` Với lại cho em hỏi thêm một câu là **sau buổi phỏng vấn hôm nay thì mình sẽ còn bao nhiêu vòng nữa**, hay là khi nào thì em sẽ nhận được phản hồi — tầm bao lâu em sẽ nhận được kết quả phản hồi vậy ạ?
  - **Nguyên văn thu âm gốc:**
    > `[38:12 -> 38:25]` Nếu vậy thì bên mình sẽ là người, kiểu như mình sẽ vận lý cái nhánh chính đúng không mà, mình sẽ là một người xịt mợp những rùi khác của VBD đúng hông? À dạ. Dạ.
    > `[38:25 -> 39:00]` Với là anh muốn hỏi một câu là sao bộ phòng quán hôm nay thì mình sẽ còn bên nu vọng hay là khi nãy em xin nhận các phản hội, tầm bao lâu em sẽ thấy nhận được phản hội vậy?
- **`[38:37 -> 38:58]` & `[39:00 -> 39:30]` 🎙️ Anh Dũng (DN) & Minh Tri Consulting (MC) $\leftrightarrow$ 👤 Ngô Đạt (ND):**
  - *(Bên phía anh Dũng và Minh Tri Consulting giải thích quy trình phản hồi kết quả qua HR/Recruiter và chào tạm biệt kết thúc buổi phỏng vấn lúc `39:30`).*

---

## PHẦN II. PHÂN TÍCH CHUYÊN SÂU & ĐÁP ÁN MẪU ĐỂ GỠ ĐIỂM (100% TIẾNG VIỆT)

### 1. Bảng Chấm Điểm Từng Câu Trả Lời Của Bạn

| Đoạn | Chủ đề câu hỏi | Đánh giá | Điểm bạn đã làm tốt | Điểm bị hụt / Cần rút kinh nghiệm ngay |
|---|---|---|---|---|
| **Đoạn 1** (`00:00–08:38`) | Luồng đối soát `iPOS -> Staging DB -> SAP` & Retry 2 lần/ngày | 🟡 **Khá (Solid)** | Nắm rất chắc nghiệp vụ thực tế, giải thích rõ mốc giờ (`1h -> 4h` quét toàn bộ, `12h -> 15h` chỉ quét lại các bản ghi lỗi). | Nói *"còn lỗi thì xử lý bằng tay"* và *"chỉ chạy được cho 1 ngày"* dễ làm người phỏng vấn đánh giá code thiếu linh hoạt. Nên nói job cho phép truyền tham số `fromDate` / `toDate` để chạy bù (backfill) bất kỳ ngày nào và gửi cảnh báo tự động (Telegram/Lark/Slack). |
| **Đoạn 2** (`08:38–12:33`) | Hệ thống chấm điểm QC Cửa hàng (Quản lý vs Nhượng quyền) | 🟡 **Khá (Solid)** | Hiểu sâu nghiệp vụ chuỗi F&B (QC, QM, AM, BSM) và phân biệt rõ 3 tầng điểm (Cơ bản, Knock-out nhóm = 0 điểm nhóm, Risk = 0 điểm toàn bài; Nhượng quyền trừ 90 điểm). | Mở đầu hơi ngập ngừng (*"công thức em không nói rõ... anh hỏi lại giúp em"*). Khi trình bày hệ thống nhiều rule, hãy gọi tên nó là **Rule Engine / Ma trận trọng số (Scoring Matrix)** để nghe chuyên nghiệp hơn. |
| **Đoạn 3** (`12:33–15:10`) | API Tính tiền bị Timeout & Chống trừ tiền 2 lần | ✅ **Tốt (Strong)** | Phản xạ bật ra ngay từ khóa **Idempotency Key** rất nhanh và chính xác. | Chưa nói rõ **lưu Idempotency Key ở đâu** (`Redis SETNX` + `Unique Constraint` trong DB) và **trạng thái đang xử lý (`PROCESSING`)** nếu request 1 vẫn chưa chạy xong mà khách đã bấm lần 2. |
| **Đoạn 4** (`15:10–17:08`) | Debug lỗi tính sai tiền/khuyến mãi trên Production | 🟡 **Khá (Solid)** | Quy trình chuẩn thực tế: tra Server Log $\rightarrow$ lấy Request Payload $\rightarrow$ Reproduce trên máy local để bắt lỗi. | Bổ sung thêm 2 ý sẽ đạt điểm tối đa: (1) Tra log theo **Correlation ID / Trace ID**, và (2) Kiểm tra **bản snapshot cấu hình khuyến mãi tại thời điểm đặt đơn** (vì lúc mình debug có thể cấu hình khuyến mãi trên DB đã bị sửa khác đi). |
| **Đoạn 5** (`17:08–19:25`) | Batch Job kéo 10,000 bản ghi bị tràn RAM / Timeout | 🟡 **Khá (Solid)** | Đưa ra đúng giải pháp **Chia nhỏ batch (Chunking 2,000–3,000 bản ghi)** và đo lường RAM. | **Tránh nói:** *"Em luôn set timeout lên 3–5 phút nên chưa gặp bao giờ"* (với Senior/Tech Lead, tăng timeout là cách chữa cháy tạm bợ). Hãy nhấn mạnh kỹ thuật **Cursor-based Pagination (`WHERE id > last_id LIMIT 2000`)**. |
| **Đoạn 6** (`19:25–25:14`) | Concurrency: 2 người (hoặc 10,000 người) cùng mua 1 món hàng cuối cùng | 🔴 **Lỗ hổng (Gap)** | Trả lời đúng **`SELECT ... FOR UPDATE`** cho trường hợp 2 requests. | **Sai lầm lớn khi scale lên 10,000 người:** Dùng **Rate Limit ở API Gateway chặn xuống 50 người** sẽ làm khách hàng hợp lệ bị báo lỗi `429 Too Many Requests` hàng loạt; còn nếu để 10,000 người chờ `FOR UPDATE` thì sập DB Connection Pool. Xem đáp án chuẩn bên dưới. |
| **Đoạn 7** (`25:14–27:45`) | Đọc/xử lý file dữ liệu lớn (1 triệu dòng / hàng trăm MB) | 🔴 **Lỗ hổng (Gap)** | Nêu được số liệu thực tế (Master Data ~10,000 dòng, file bán hàng ~1 triệu dòng). | Chưa nêu được kỹ thuật cốt lõi trong Node.js: dùng **`Readable Stream` (`fs.createReadStream`) + đọc từng dòng + `Bulk Insert` theo lô 1,000 dòng** để không bị tràn bộ nhớ V8 Heap. |
| **Đoạn 8** (`26:55–36:40`) | Node.js Backend, Tích hợp 3PL (GHN, Shopee, Grab, Lalamove) & AI | 🟡 **Khá (Solid)** | Kinh nghiệm thực tế đa dạng với các bên vận chuyển tại VN, có dùng DB Transaction và Message Queue. | Bị khựng mất ~2 phút (`27:45–30:58`) vì không hiểu từ **"tác vụ"** của anh Dũng (ý anh Dũng hỏi các *background jobs / business tasks* mà Node.js xử lý). Khi nói về gọi API bên thứ 3 (GHN/Shopee), cần nói thêm cơ chế **Retry Queue / Webhook** khi mạng đối tác lỗi. |
| **Đoạn 9** (`36:27–39:30`) | Đặt câu hỏi ngược cho Interviewer | ✅ **Tốt (Strong)** | 3 câu hỏi cực kỳ thực tế: Outsource hay Product, quy mô Dev Team, và xác nhận việc nắm `main branch` để review/merge PR của vendor. | Giữ nguyên điểm mạnh này ở các vòng sau. |

---

### 2. Ba Câu Trả Lời Mẫu Chuẩn Kỹ Thuật (Dùng Để Ôn Tập Ngay)

#### **Mẫu 1: Giải quyết bài toán 10,000 người cùng mua 1 sản phẩm tồn kho cuối cùng (Đóng lỗ hổng Đoạn 6)**
Thay vì dùng `SELECT ... FOR UPDATE` kết hợp Rate Limit cắt xuống 50 người ở Gateway, bạn trả lời theo 2 cấp độ sau:
1. **Cách 1 — Xử lý trực tiếp trên Database bằng Atomic Update (Không giữ Row Lock lâu):**
   Không dùng `SELECT` trước rồi mới `UPDATE`, mà gộp điều kiện kiểm tra tồn kho trực tiếp vào câu lệnh `UPDATE`:
   ```sql
   UPDATE inventory
   SET stock = stock - 1
   WHERE product_id = 123 AND stock >= 1;
   ```
   Database tự động thực thi nguyên tử (atomic) trên dòng đó: chỉ đúng 1 request nhận về `affectedRows = 1` (mua thành công), các request còn lại nhận `affectedRows = 0` (báo hết hàng ngay lập tức mà không giữ transaction lock lâu).
2. **Cách 2 — Khi tải cực lớn (Flash Sale 10,000 requests/giây): Dùng Redis Atomic + Message Queue:**
   - Đưa số lượng tồn kho của sản phẩm lên **Redis**.
   - Khi 10,000 requests gọi vào, dùng lệnh nguyên tử **`DECR`** (hoặc **Lua Script** trên Redis) để trừ tồn kho ngay trên RAM (tốc độ xử lý `< 1ms`, chịu được hàng chục ngàn req/s mà không chạm tới Database).
   - Chỉ request nào nhận kết quả từ Redis `>= 0` mới được đẩy vào **Message Queue (RabbitMQ / Kafka / BullMQ)** để Worker tạo đơn hàng xuống Database; các request nhận kết quả `< 0` được trả về *"Hết hàng"* ngay tại tầng Redis.

#### **Mẫu 2: Xử lý file 1 triệu dòng (~500MB – 1GB) trong Node.js không bị tràn RAM (Đóng lỗ hổng Đoạn 7)**
- **Tuyệt đối không dùng:** `fs.readFileSync` hoặc đọc cả file vào mảng JSON vì bộ nhớ Heap của Node.js sẽ bị tràn (`JavaScript heap out of memory`).
- **Quy trình chuẩn:**
  1. Dùng **`fs.createReadStream()`** kết hợp với `readline` hoặc `csv-parser` để đọc file theo luồng (**Stream**) từng dòng một.
  2. Gom mỗi **1,000 – 2,000 dòng** vào một mảng tạm (buffer), sau đó tạm dừng luồng đọc (`stream.pause()`), thực hiện **`Bulk Insert` / `Batch Upsert`** xuống Database trong 1 câu lệnh, xóa mảng tạm rồi mới đọc tiếp (`stream.resume()`).
  3. Nhờ cơ chế **Stream + Backpressure** này, dù file nặng 100MB hay 5GB thì RAM của Node.js luôn giữ ổn định ở mức **50MB – 80MB**.

#### **Mẫu 3: Hoàn thiện câu trả lời về `Idempotency Key` trong Thanh Toán (Nâng cấp Đoạn 3)**
- Khi Client gửi request thanh toán kèm header `Idempotency-Key: <uuid>`, Backend gọi lệnh nguyên tử vào **Redis**:
  ```text
  SET idempotency:<uuid> "PROCESSING" NX EX 300
  ```
  - **Nếu trả về `OK`:** Đây là request đầu tiên $\rightarrow$ Thực hiện trừ tiền trong **DB Transaction** (bảng giao dịch cũng đánh `UNIQUE INDEX` trên cột `idempotency_key` làm chốt chặn cuối cùng) $\rightarrow$ Lưu kết quả thành công vào Redis (`"SUCCESS"`) và trả về cho Client.
  - **Nếu trả về `nil` (đã tồn tại key):**
    - Nếu giá trị đang là `"PROCESSING"` (request đầu tiên đang chạy chưa xong do mạng chậm): trả về mã **`409 Conflict` / `202 Accepted`** báo *"Giao dịch đang được xử lý, vui lòng chờ"*.
    - Nếu giá trị đã là `"SUCCESS"`: trả về luôn kết quả giao dịch thành công đã lưu mà không trừ tiền lần 2.


---

## VI. Bảng Ánh Xạ Thuật Ngữ Phiên Âm Tự Động (ASR Phonetic Normalization Map)

Khi đưa log thô (Raw ASR ở Mục VII) cho AI hoặc công cụ khác phân tích, sử dụng bảng ánh xạ âm học dưới đây để tránh hiểu sai thuật ngữ chuyên ngành:

| Cụm từ trong Raw ASR (Whisper) | Thuật ngữ chuẩn (Normalized Term) | Ngữ cảnh trong buổi phỏng vấn |
|---|---|---|
| `iPod`, `iBot`, `A-Bot`, `FI4` | **iPOS** | Hệ thống POS bán hàng tại cửa hàng F&B |
| `xa bì`, `XIB` | **SAP** | Hệ thống ERP kế toán/tài chính nhận dữ liệu từ DB trung gian |
| `tbch`, `tbc trung gian`, `đi bì trung gian` | **Database trung gian (Staging DB)** | Tầng lưu trữ trung gian giữa iPOS và SAP |
| `tuôn`, `tuân`, `tuyên` | **Tool / Worker / Batch Job** | Công cụ đối soát và đồng bộ dữ liệu tự động |
| `nờ tấm nờ`, `Node.NET` | **n8n** | Công cụ workflow automation dùng hỗ trợ luồng đối soát |
| `cưng hàng lượng lý`, `cử hàng quận lý` | **Cửa hàng tự quản lý (Company-owned store)** | Cửa hàng thuộc sở hữu trực tiếp của công ty |
| `dùng quyền`, `nhiệm nguyền` | **Cửa hàng nhượng quyền (Franchise store)** | Cửa hàng đối tác nhượng quyền |
| `Kui Si`, `PC` | **QC (Quality Control)** | Nhân viên đi kiểm tra và chấm điểm trực tiếp tại cửa hàng |
| `Kui Am`, `queue AM` | **QM (Quality Manager)** | Quản lý chất lượng, người tạo bộ checklist và lịch chấm |
| `AMBXM`, `AMVXM` | **AM / BSM (Area Manager / Brand Store Manager)** | Quản lý khu vực và quản lý cửa hàng |
| `thay mèo`, `thêm eo` | **Timeout** | Lỗi hết thời gian chờ khi gọi API tính tiền/thanh toán |
| `EDM Potency ký`, `IDM Potency Ký` | **Idempotency Key** | Khóa chống thực thi lặp / chống trừ tiền 2 lần khi retry |
| `bay log`, `baylots` | **Request/Response Payload** | Dữ liệu đầu vào gửi lên server được ghi trong log |
| `sếch thamma`, `sếp thêm e` | **`setTimeout` / Request Timeout** | Cấu hình thời gian chờ tối đa (3–5 phút) |
| `rem` | **RAM (Memory)** | Bộ nhớ tiêu thụ khi chạy batch job kéo dữ liệu lớn |
| `for update`, `Phòa Dead`, `định phong up` | **`SELECT ... FOR UPDATE`** | Khóa dòng dữ liệu (Pessimistic Locking) trong SQL |
| `tầng gây drift`, `tầng gây deep` | **API Gateway** | Tầng cổng API chặn phía trước các service |
| `rây limit` | **Rate Limiting** | Giới hạn số lượng request đồng thời |
| `MAPTARATA`, `MbTDTA` | **Master Data** | Dữ liệu danh mục gốc (~10,000+ dòng) |
| `Nói SNA`, `Mói S.N`, `nót giấy` | **Node.js** | Nền tảng Backend chính ứng viên sử dụng |
| `trái cách xanh` | **Transaction (Database Transaction)** | Giao dịch đảm bảo tính toàn vẹn dữ liệu trong DB |
| `do hàng nghan`, `dâu hàng nhanh`, `vô hàng ngành` | **Giao Hàng Nhanh (GHN)** | Đối tác vận chuyển bên thứ ba (3PL) |
| `suất bi`, `suất B` | **Shopee / ShopeeFood** | Đối tác sàn/giao đồ ăn tích hợp qua API |
| `rát`, `lâu lắm` | **Grab, Lalamove** | Các đối tác giao hàng bên thứ ba (3PL) |
| `ưu sụp hay là bài đọc` | **Outsource hay là Product** | Câu hỏi của ứng viên về mô hình dự án |
| `độ ngủ phần đếch tìm` | **Đội ngũ phần Dev Team** | Câu hỏi của ứng viên về quy mô nhóm lập trình |
| `vận lý cái nhánh chính`, `xịt mợp những career path` | **Quản lý nhánh chính (`main branch`) & Merge các Pull Request (PR)** | Câu hỏi của ứng viên về quy trình kiểm soát code với vendor |

---

## VII. Phụ Lục Đầy Đủ 100% Log Phiên Âm Theo Mốc Giờ (`00:00 -> 39:30` — 198 Segments + Visual Turn Markers)

- **`[00:00 -> 00:04]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 4s | DN=3s, MC=0s — Desktop Audio 0 dB)*
- `[00:04 -> 00:06]` 👤 **ND (Raw ASR):** à dạ em nghe hông chứ
- `[00:06 -> 01:12]` 👤 **ND (Raw ASR):** dạ anh là ở công ty của em thì nó sẽ cấm cái luồn dữ liệu đi từ phía ipod
- `[01:12 -> 01:17]` 👤 **ND (Raw ASR):** rồi phía tbch, tbc trung gian nó sẽ chạy vào phía xa bì
- `[01:17 -> 01:28]` 👤 **ND (Raw ASR):** Cái tuôn này, các đồn tối xét lại của em là em làm một cái tuôn từ thầm lâu sót 2.000 để kiểm tra tửa lại giữ liệu của FI4 và dân BQ trung gian
- `[01:29 -> 01:37]` 👤 **ND (Raw ASR):** Siêu tửo lại cái giữ Liệu của ngày hôm trước, cái brand đó, cái cửa hàng đó, ngày hông đó, nó có bị chứ tiền hay không?
- `[01:37 -> 01:40]` 👤 **ND (Raw ASR):** Các view này đang bị tệ lạy hay không?
- `[01:40 -> 01:43]` 👤 **ND (Raw ASR):** Từ đó, từ đầu đi bình thường dây cũng có một tuấn đấu soft
- `[01:44 -> 01:47]` 👤 **ND (Raw ASR):** Nó rút view lại để mà tính tổng tiền
- `[01:48 -> 01:50]` 👤 **ND (Raw ASR):** Xuyên tưởng là nó có biệt lợi cái số tiền nào hay không
- `[01:51 -> 01:59]` 👤 **ND (Raw ASR):** Thì tuấn hỗ trí em thì đành được thế nở đó
- **`[01:59 -> 02:13]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 14s | DN=14s, MC=0s — Desktop Audio 0 dB)*
- `[02:13 -> 02:18]` 👤 **ND (Raw ASR):** Em dùng nờ tấm nờ nữa
- **`[02:18 -> 02:26]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 8s | DN=4s, MC=0s — Desktop Audio 0 dB)*
- `[02:26 -> 02:28]` 👤 **ND (Raw ASR):** Phần này ở bên phía, IBOT sẽ là người xử lý
- `[02:29 -> 02:32]` 👤 **ND (Raw ASR):** Em chỉ là người xem cửa là giới liệu nó chiếc ra độ y không
- `[02:32 -> 02:47]` 👤 **ND (Raw ASR):** Cũng bên phía đề tắc, bên phía hỗ trí cũng là nguồn.
- `[02:47 -> 02:51]` 👤 **ND (Raw ASR):** Em chỉ là người biển tra dữ liệu có đi đủ hay không thôi?
- `[02:51 -> 02:53]` 👤 **ND (Raw ASR):** Không phải là những phụ cách quân đầu đi...
- **`[02:53 -> 03:00]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 7s | DN=7s, MC=0s — Desktop Audio 0 dB)*
- `[03:00 -> 03:16]` 👤 **ND (Raw ASR):** Kiếm bao nhiêu lòng là em chưa hiểu ý anh kiếm này như...
- **`[03:16 -> 03:28]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 12s | DN=12s, MC=0s — Desktop Audio 0 dB)*
- `[03:28 -> 03:34]` 👤 **ND (Raw ASR):** Anh từ phía A-Bot và phía DB Trung Giang nó sẽ có 1 tuần là lúc khoảng từ 1 giờ
- `[03:35 -> 03:38]` 👤 **ND (Raw ASR):** thì nó kéo từng các rank về đó
- `[03:38 -> 03:49]` 👤 **ND (Raw ASR):** Sau khi mà nó kêu xong thì sẽ có 1, em sẽ bắt sự kiện của tàm khổng 2, em chảy tàp khổn là 2 đến 3 giờ sẽ xong
- `[03:50 -> 03:57]` 👤 **ND (Raw ASR):** Tạm 4h tuần game sẽ chạy, thì sẽ đối xót để xem giữ liệu ở phía iBot và vô biểu
- `[03:57 -> 04:00]` 👤 **ND (Raw ASR):** nếu có đồng, nó cần bị thiếu dòng tền ở không?
- `[04:00 -> 04:03]` 👤 **ND (Raw ASR):** Sau khi mà xong thì tầm 12h
- `[04:03 -> 04:07]` 👤 **ND (Raw ASR):** thì bên cái tuôn kí hữu vợ
- `[04:07 -> 04:09]` 👤 **ND (Raw ASR):** nó cũng sẽ kiếm thêm 1 lần nữa
- `[04:09 -> 04:13]` 👤 **ND (Raw ASR):** ví dụ như là các trường họp bị lo đó sẽ kéo 1 lâu nữa
- `[04:13 -> 04:16]` 👤 **ND (Raw ASR):** để tầng sau đã khoảng 3 tiếng
- `[04:16 -> 04:18]` 👤 **ND (Raw ASR):** 15 giờ thì em sẽ cầm
- `[04:18 -> 04:20]` 👤 **ND (Raw ASR):** bây giờ này sẽ trộn lại thêm một lần
- `[04:20 -> 04:22]` 👤 **ND (Raw ASR):** để chúng ta ra cái giống viên liệu bị lo
- `[04:22 -> 04:23]` 👤 **ND (Raw ASR):** và chưa đủ hay chuyện
- `[04:24 -> 04:35]` 👤 **ND (Raw ASR):** vì mình sẽ kêu 2 lần thôi
- `[04:35 -> 04:42]` 👤 **ND (Raw ASR):** Dạ đúng rồi, bộng khi mà còn lỗi thì vấn đề đó là mình sẽ tự sử lý tay
- `[04:42 -> 04:45]` 👤 **ND (Raw ASR):** Bởi vì cái tuyên á thì mình chỉ làm cho một ngày thôi
- `[04:45 -> 04:48]` 👤 **ND (Raw ASR):** Chứ mà mình làm cho nhiều ngày thì nó sẽ không mặc luy hết
- `[04:54 -> 04:58]` 👤 **ND (Raw ASR):** Những cây mà ít trễ ra thường xuyên thì mình sẽ nè sự lý tai
- **`[04:58 -> 05:25]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 27s | DN=23s, MC=0s — Desktop Audio 0 dB)*
- `[05:25 -> 05:39]` 👤 **ND (Raw ASR):** Anh hỏi lại em nghe hôm rõ nữa
- `[05:40 -> 05:41]` 👤 **ND (Raw ASR):** Vậy dù Lít Ho à?
- `[05:42 -> 05:43]` 👤 **ND (Raw ASR):** Đó là Lít Hồ đấy
- **`[05:43 -> 06:05]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 22s | DN=20s, MC=0s — Desktop Audio 0 dB)*
- `[06:05 -> 06:07]` 👤 **ND (Raw ASR):** Và lòng mộp là sẽ chạy hết toàn bộ
- `[06:07 -> 06:10]` 👤 **ND (Raw ASR):** Còn lần 2 thì em sẽ chảy những cái nào bị lỗi thôi
- `[06:10 -> 06:42]` 👤 **ND (Raw ASR):** 1 giờ sáng, 3 giờ chưa, bọn ngày sẽ chạy 2 lòng
- `[06:42 -> 06:49]` 👤 **ND (Raw ASR):** 4 giờ sáu, 1 giờ chiều
- `[06:49 -> 07:05]` 👤 **ND (Raw ASR):** Em chỉ lấy những giữ liệu của ngày hôm qua thôi
- `[07:05 -> 07:28]` 👤 **ND (Raw ASR):** Mà còn bị lỗi, một ngày hồi nay sẽ chảy giữ Liệu của Ngày Hôm trước
- **`[07:28 -> 07:32]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 4s | DN=4s, MC=0s — Desktop Audio 0 dB)*
- `[07:32 -> 07:34]` 👤 **ND (Raw ASR):** Giờ đúng không?
- **`[07:34 -> 07:45]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 11s | DN=11s, MC=0s — Desktop Audio 0 dB)*
- `[07:45 -> 07:47]` 👤 **ND (Raw ASR):** Tại vì lúc 12h
- `[07:47 -> 07:50]` 👤 **ND (Raw ASR):** Sẽ có tuân để xin lại những cái giữ Lựa bị lộ đó
- `[07:50 -> 07:57]` 👤 **ND (Raw ASR):** thì lúc em luôn làm là cộng thêm bê dở, lúc 12h tầm bê vô trường
- `[07:57 -> 08:00]` 👤 **ND (Raw ASR):** thì mình sẽ kiếp tra lại và giữ liệu đó nó thực sự lý hay lại chưa?
- `[08:00 -> 08:07]` 👤 **ND (Raw ASR):** Dạ đúng rồi. 1 cái là một giờ sáng
- `[08:07 -> 08:09]` 👤 **ND (Raw ASR):** về 4h sáng em sẽ chết
- `[08:09 -> 08:13]` 👤 **ND (Raw ASR):** sau đó 12h chưa thì nó sẽ sinh lên 1 lần nữa
- `[08:13 -> 08:15]` 👤 **ND (Raw ASR):** về 3h chịu em sẽ chec
- `[08:15 -> 08:32]` 👤 **ND (Raw ASR):** là xin đó nó chạy ok chưa?
- **`[08:32 -> 08:38]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 6s | DN=6s, MC=0s — Desktop Audio 0 dB)*
- `[08:38 -> 08:51]` 👤 **ND (Raw ASR):** Dạ, đúng không
- `[08:51 -> 09:03]` 👤 **ND (Raw ASR):** Em sẽ nấu sơ về một cái chỗ này là ở Công ty ngon vệ em làm thì nó sẽ có 2 cách tính điểm 1 là dành cho cư hàng luận lý, thứ hai là dần cho nhượng quyền
- `[09:04 -> 09:12]` 👤 **ND (Raw ASR):** Thì phòng công thức em sẽ không nói rõ nhưng mà nó sẽ của bộ công thích riêng cho từng cửa hàng
- `[09:12 -> 09:20]` 👤 **ND (Raw ASR):** thì sau khi mà anh hối là có hỏi cho em xíu được không?
- `[09:20 -> 09:22]` 👤 **ND (Raw ASR):** Vì em hình dụng là...
- `[09:22 -> 09:48]` 👤 **ND (Raw ASR):** Dạ, nó sẽ...
- `[09:48 -> 09:49]` 👤 **ND (Raw ASR):** à, ok.
- `[09:49 -> 09:51]` 👤 **ND (Raw ASR):** Thì nó sẽ có 2 loại trám điểm
- `[09:51 -> 09:53]` 👤 **ND (Raw ASR):** 1 là cử hàng quận lý
- `[09:53 -> 09:55]` 👤 **ND (Raw ASR):** tứ hai là cục hàng nguồn quyền
- `[09:55 -> 09:56]` 👤 **ND (Raw ASR):** Tuyệt, cử hang quận lí
- `[09:56 -> 09:58]` 👤 **ND (Raw ASR):** nó sẽ cơ bộ tiêu chí
- `[09:58 -> 10:00]` 👤 **ND (Raw ASR):** giành cho những tiêu chiến thân cơ bạn
- `[10:00 -> 10:02]` 👤 **ND (Raw ASR):** Nó là gọi là các tiêu triển
- `[10:02 -> 10:04]` 👤 **ND (Raw ASR):** CHIB
- `[10:04 -> 10:08]` 👤 **ND (Raw ASR):** và thứ hai là sẽ có thiêng nhóm tiêu chỉ
- `[10:08 -> 10:11]` 👤 **ND (Raw ASR):** là ví dụ như là khi một cái lỗi tiêu trí này
- `[10:11 -> 10:14]` 👤 **ND (Raw ASR):** thì nguyên cái nhóm tư chí sẽ là không điểm
- `[10:14 -> 10:20]` 👤 **ND (Raw ASR):** và thứ ba nó về lỗi risk
- `[10:20 -> 10:22]` 👤 **ND (Raw ASR):** và khi mình bị bỏ trong những lỗ risk này
- `[10:22 -> 10:24]` 👤 **ND (Raw ASR):** thì kể lại trăm nó sẽ là 0 điểm luôn
- `[10:29 -> 10:31]` 👤 **ND (Raw ASR):** và cưới hàng quạt, cuối hai nhiệm nguyền
- `[10:32 -> 10:34]` 👤 **ND (Raw ASR):** thì cũng có sự tương đồng sau vấn lý
- `[10:35 -> 10:37]` 👤 **ND (Raw ASR):** nhưng các ở một chỗ là
- `[10:38 -> 10:40]` 👤 **ND (Raw ASR):** cái lõ nhóm thay vì chỉ chơi không điển cho cái nhấm đó
- `[10:41 -> 10:44]` 👤 **ND (Raw ASR):** thì khi bị lõ này thì những quần chỉ sĩa bị chơi 90 điểm
- `[10:45 -> 10:47]` 👤 **ND (Raw ASR):** Sau với cái tổng định trám của cái bài đó
- `[10:47 -> 11:06]` 👤 **ND (Raw ASR):** Cái bài đó là các công phức mà bên truyết cưới hàng quý sĩ của tụi em làm như thế.
- `[11:06 -> 11:16]` 👤 **ND (Raw ASR):** Có 4 giấm tiêu chí, xác IV và trong đó có những tiêu chiến nhỏ riêng nữa
- `[11:16 -> 11:27]` 👤 **ND (Raw ASR):** Tầm khoảng 70-80 cái, còn không thể xuất lệnh đúng rồi
- `[11:27 -> 11:53]` 👤 **ND (Raw ASR):** và là 1 ai chấm, kui si là người đi chấм
- `[11:53 -> 12:04]` 👤 **ND (Raw ASR):** sẽ là người đuổi hàn để họ kiểm trai
- `[12:07 -> 12:10]` 👤 **ND (Raw ASR):** thì em có đội ngủ là Kui Si là người trăm
- `[12:11 -> 12:12]` 👤 **ND (Raw ASR):** Kui Am là người quản lý
- `[12:13 -> 12:14]` 👤 **ND (Raw ASR):** sẽ là nguồn lên hạch chất lít đồ
- `[12:16 -> 12:17]` 👤 **ND (Raw ASR):** Cá AMVXM để bản lĩ cử hàng
- `[12:18 -> 12:33]` 👤 **ND (Raw ASR):** Bản luy cú vật
- **`[12:33 -> 13:14]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 41s | DN=41s, MC=0s — Desktop Audio 0 dB)*
- `[13:14 -> 13:18]` 👤 **ND (Raw ASR):** Có một cái API về tính tiền
- `[13:18 -> 13:25]` 👤 **ND (Raw ASR):** Khi người dùng họ xác nhận thì sau bao lâu sẽ bị thêm eo
- `[13:26 -> 13:28]` 👤 **ND (Raw ASR):** Vì anh hỏi là mình có cho người dùm
- `[13:29 -> 13:55]` 👤 **ND (Raw ASR):** Xác nhật lại không đúng, đúng à
- `[13:57 -> 14:20]` 👤 **ND (Raw ASR):** Dạ vấn trò nhưng mà cái hệ thống của mình nó sẽ không được chư hai lần tiền
- `[14:14 -> 14:20]` 👤 **ND (Raw ASR):** Vậy là vẫn cho, nhưng mà cái hệ thống của mình sẽ không được chờ 2 lần tiền.
- **`[14:20 -> 14:30]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 10s | DN=5s, MC=0s — Desktop Audio 0 dB)*
- `[14:30 -> 14:41]` 👤 **ND (Raw ASR):** Mình sẽ trực chơi 1, để anh là mình sẽ tạo một kỳ là IDM Potency Ký
- `[14:41 -> 14:44]` 👤 **ND (Raw ASR):** Để mình lưu cái kỷ đó lại, khi mà người dùng họ...
- `[14:44 -> 14:49]` 👤 **ND (Raw ASR):** ...khi mà người vụng họ giữa IPI thì mình sẽ lưua cái biến
- `[14:49 -> 15:04]` 👤 **ND (Raw ASR):** Khi mà các trường hợp người phép lại họ và lạy tới thì mình sẽ kiểm tra cái biến. Mình sẽ kiếm cái kỳ này, ví dụ như đã có rồi thì mình thông báo người dùng là đại thành tón hay đại thể thành tôn thành công
- `[15:05 -> 15:10]` 👤 **ND (Raw ASR):** Chứ không xuống đại em nữa là mình sửa với vấn đề thành tốn làm hàng nữa
- **`[15:10 -> 15:54]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 44s | DN=41s, MC=0s — Desktop Audio 0 dB)*
- `[15:54 -> 15:58]` 👤 **ND (Raw ASR):** Dạ, là em xuyên nghĩ xuống hả?
- `[16:03 -> 16:12]` 👤 **ND (Raw ASR):** THVM thì em sẽ kiểm tra cái sư vực để em xử lý lại cái log
- `[16:12 -> 16:14]` 👤 **ND (Raw ASR):** cái rượt khách đó nó được gọi như thế nào.
- `[16:14 -> 16:18]` 👤 **ND (Raw ASR):** Em sẽ thiêng tựa cái baylots kìa vô này những cái nào
- `[16:18 -> 16:21]` 👤 **ND (Raw ASR):** Xong rồi em sẽ sử dụng với đó để mà em tiệm thích cây
- `[16:21 -> 16:29]` 👤 **ND (Raw ASR):** Thì em đang nghỉ tới sự lưới đấy
- `[16:39 -> 16:42]` 👤 **ND (Raw ASR):** Dạ đúng không? Em sẽ đọc cái Baylot trở về
- `[16:42 -> 16:44]` 👤 **ND (Raw ASR):** Đọc có Baylots mà người dùng họ
- `[16:44 -> 16:45]` 👤 **ND (Raw ASR):** Hãy ngửi lên server của mình
- `[16:45 -> 16:50]` 👤 **ND (Raw ASR):** Bây giờ xin thử là người dùm họ phát triển những tý gì vô, mua những sản phẩm gì
- `[16:50 -> 16:55]` 👤 **ND (Raw ASR):** Họ ép nhộn các suy mại hay những cơp pwn gì đó
- `[16:55 -> 17:00]` 👤 **ND (Raw ASR):** Với xin hợp thì người dụng họ sẽ giữ vũ viện
- `[17:00 -> 17:03]` 👤 **ND (Raw ASR):** Sau này mình sẽ tá thiền lại cho cái blog
- `[17:04 -> 17:08]` 👤 **ND (Raw ASR):** Cho máy của mình xinh thử nếu có xảy ra hay không
- **`[17:08 -> 17:58]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 50s | DN=47s, MC=0s — Desktop Audio 0 dB)*
- `[17:58 -> 18:02]` 👤 **ND (Raw ASR):** Cái cây này em chưa gặp bao giờ
- `[18:02 -> 18:13]` 👤 **ND (Raw ASR):** Tại vì im làm thì em sẽ luôn đặt cái sếp thêm e của nó lên tầm hộng 3 phút, 5 phút cho nên trình hợp bị con này nó bị...
- **`[18:13 -> 18:21]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 8s | DN=4s, MC=0s — Desktop Audio 0 dB)*
- `[18:21 -> 18:23]` 👤 **ND (Raw ASR):** Em chỉ làm vòng đó là không có xót.
- **`[18:23 -> 18:32]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 9s | DN=9s, MC=0s — Desktop Audio 0 dB)*
- `[18:32 -> 18:36]` 👤 **ND (Raw ASR):** Nhưng mà thế đó thì em đang nghĩ như thế này
- `[18:37 -> 18:39]` 👤 **ND (Raw ASR):** Thứt lạy vì mình chạy 1 lần là 10 ngàn cái
- `[18:39 -> 18:49]` 👤 **ND (Raw ASR):** Vì em sẽ tắt nó ra nhỏ ra 1 lần là tầm khoảng 3-5 ngàn vậy đó mình sẽ đo xử xem cái rem nó lên bao nhiêu
- `[18:49 -> 18:55]` 👤 **ND (Raw ASR):** Để mình không bị nghĩa, thì mình có thể đò được phần đó là mình sẽ tính cho nên chạy tu
- `[18:55 -> 18:58]` 👤 **ND (Raw ASR):** Lần tại của mình là tấm khổng lại bao nhiều rùi con
- `[18:58 -> 19:04]` 👤 **ND (Raw ASR):** Thứ bí dụ như là tiếp tầم 5 phút hay 10 phút vậy đó mà mình sẽ chạm một lần jump
- `[19:04 -> 19:10]` 👤 **ND (Raw ASR):** đã kéo tầm khoảng 2-3.000 cái, ngang 1 phút sau nó chạy thêm 2- 3.000
- `[19:10 -> 19:25]` 👤 **ND (Raw ASR):** cái tiếp thiếu thì mình nghĩ cách này sẽ đỡ bị bấn đề đó
- **`[19:25 -> 19:49]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 24s | DN=24s, MC=0s — Desktop Audio 0 dB)*
- `[19:49 -> 19:54]` 👤 **ND (Raw ASR):** à dạ
- **`[19:54 -> 20:02]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 8s | DN=8s, MC=0s — Desktop Audio 0 dB)*
- `[20:02 -> 20:11]` 👤 **ND (Raw ASR):** vâng
- **`[20:11 -> 20:20]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 9s | DN=8s, MC=1s — Desktop Audio 0 dB)*
- `[20:20 -> 20:23]` 👤 **ND (Raw ASR):** lúc trước chỗ em cũng có một cây đó nhưng mà
- `[20:23 -> 20:25]` 👤 **ND (Raw ASR):** em không có làm bấn hệ đó
- `[20:25 -> 20:37]` 👤 **ND (Raw ASR):** tôi cũng bị nồng phần đó
- `[20:37 -> 20:41]` 👤 **ND (Raw ASR):** Cái gì anh nhịp cụn bán hàng
- `[20:44 -> 20:46]` 👤 **ND (Raw ASR):** Bán hàng là bán nhà như thế nào?
- `[20:46 -> 20:49]` 👤 **ND (Raw ASR):** Em chưa hiểu
- **`[20:49 -> 21:11]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 22s | DN=20s, MC=2s — Desktop Audio 0 dB)*
- `[21:11 -> 21:23]` 👤 **ND (Raw ASR):** em hiểu ý anh là kiểu như 1 cái dòng, 1 cái vòng giữ liệu nhưng cái tới 2 IBI cùng lúc đúng không anh?
- **`[21:23 -> 21:50]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 27s | DN=23s, MC=4s — Desktop Audio 0 dB)*
- `[21:50 -> 22:11]` 👤 **ND (Raw ASR):** Về vấn đề, em chưa làm nhật bụi chỗ UTIM bên nào nhưng mà em có thể biết về
- `[22:11 -> 22:25]` 👤 **ND (Raw ASR):** Mình sẽ làm cho người đó, thì em sẽ khó dòng nó lại cho những API với sau đã sử lý
- `[22:25 -> 22:35]` 👤 **ND (Raw ASR):** Vì khi mà nó sửa bí xong thì API xong được thực thi, vì khi là cái API xâu sẽ thấy số lượng là không thì nó sẽ cháu, nó sẽ báo về để hết hàng
- **`[22:35 -> 23:03]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 28s | DN=15s, MC=13s — Desktop Audio 0 dB)*
- `[23:03 -> 23:11]` 👤 **ND (Raw ASR):** Vậy nó sẽ kiểm tra sau khi mà nó đẹp có lắm
- **`[23:11 -> 23:16]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 5s | DN=5s, MC=0s — Desktop Audio 0 dB)*
- `[23:16 -> 23:23]` 👤 **ND (Raw ASR):** Dạ nhưng tức là mình sẽ kiم tra lại một lần ở phía sau cái phòng mà mình được gọi
- `[23:23 -> 23:26]` 👤 **ND (Raw ASR):** Sau cái dòng mà định phong up, để ra mình sẽ đi kiểm trang 1 lần nữa
- **`[23:26 -> 23:39]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 13s | DN=10s, MC=3s — Desktop Audio 0 dB)*
- `[23:39 -> 23:45]` 👤 **ND (Raw ASR):** Và vẫn quả cho người ta làm tới bước là sẽ phải đợi cái dồng đó
- **`[23:45 -> 23:53]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 8s | DN=6s, MC=2s — Desktop Audio 0 dB)*
- `[23:53 -> 23:56]` 👤 **ND (Raw ASR):** Đúng rồi anh đang nói luôn giữa hình ạ
- **`[23:56 -> 24:12]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 16s | DN=16s, MC=0s — Desktop Audio 0 dB)*
- `[24:12 -> 24:19]` 👤 **ND (Raw ASR):** Nè đúng
- **`[24:19 -> 24:32]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 13s | DN=12s, MC=1s — Desktop Audio 0 dB)*
- `[24:32 -> 24:37]` 👤 **ND (Raw ASR):** Thì mình nghĩ ở đây sẽ có thêm 1 cuốc ở tầng gây deep
- `[24:37 -> 24:46]` 👤 **ND (Raw ASR):** Để mình rây ở tầng pha này của mình, mình sẽ rây limit nó lại bởi giới hạn là bao nhiêu câu
- `[24:46 -> 24:56]` 👤 **ND (Raw ASR):** trong cái giới hàng đó. Bí dụ như mà 10k hay 1k thì mình cũng sẽ giới
- **`[24:56 -> 25:03]` 🎙️ MC (Minh Tri Consulting)** *(Visual active: 7s | DN=1s, MC=6s — Desktop Audio 0 dB)*
- `[25:03 -> 25:14]` 👤 **ND (Raw ASR):** hạn thành khoảng 50k xuống thôi. Dạ, em hướng về...
- **`[25:14 -> 25:40]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 26s | DN=21s, MC=5s — Desktop Audio 0 dB)*
- `[25:40 -> 25:44]` 👤 **ND (Raw ASR):** Dạ có rồi à? Vì dù như cái hệ thóng rưỡi hợp đồng của em
- `[25:44 -> 25:51]` 👤 **ND (Raw ASR):** thì nó sẽ có những cái phai về MbTDTA, nó sẽ tầm khoảng mười mấy ngàn dòng
- `[25:51 -> 25:55]` 👤 **ND (Raw ASR):** mấy ngày nào tới mười máy ngàn giọng
- **`[25:55 -> 26:00]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 5s | DN=4s, MC=1s — Desktop Audio 0 dB)*
- `[26:00 -> 26:02]` 👤 **ND (Raw ASR):** Dạ có như những cái fai về
- `[26:02 -> 26:04]` 👤 **ND (Raw ASR):** những cái like bán hàng hay là
- `[26:04 -> 26:06]` 👤 **ND (Raw ASR):** cái file đó tới khi là tới chiều dòng
- **`[26:06 -> 26:12]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 6s | DN=3s, MC=3s — Desktop Audio 0 dB)*
- `[26:12 -> 26:15]` 👤 **ND (Raw ASR):** Cái này kiểu không lạnh
- **`[26:15 -> 26:42]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 27s | DN=23s, MC=4s — Desktop Audio 0 dB)*
- `[26:42 -> 26:44]` 👤 **ND (Raw ASR):** Nói chí xì mới ngồi là
- `[26:46 -> 26:51]` 👤 **ND (Raw ASR):** cái file đã nặng bao nhiêu mùa bên hơn
- `[26:51 -> 26:55]` 👤 **ND (Raw ASR):** cũng không có cập trung vô phần bao nhiên dòng rất lắm
- **`[26:55 -> 27:45]` 🎙️ MC (Minh Tri Consulting)** *(Visual active: 50s | DN=24s, MC=26s — Desktop Audio 0 dB)*
- `[27:45 -> 27:55]` 👤 **ND (Raw ASR):** Em không hiểu cái nót giấy là bắt an thì em viết phòng bắt en thôi, còn các vụ gì hết anh
- **`[27:55 -> 28:15]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 20s | DN=20s, MC=0s — Desktop Audio 0 dB)*
- `[28:15 -> 28:18]` 👤 **ND (Raw ASR):** Em đang hỗn hữu cái chữ cắt vụ của anh này
- **`[28:18 -> 28:34]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 16s | DN=12s, MC=4s — Desktop Audio 0 dB)*
- `[28:34 -> 28:39]` 👤 **ND (Raw ASR):** Thì em viếc vào thể hệ thống Omnicide và Bölhead
- `[28:39 -> 28:49]` 👤 **ND (Raw ASR):** Còn hiện tại thì mình sẽ dùng Messages để diễn bỏ liệu đồng với que ký sinh
- **`[28:49 -> 29:17]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 28s | DN=16s, MC=9s — Desktop Audio 0 dB)*
- `[29:17 -> 29:18]` 👤 **ND (Raw ASR):** Giờ đúng rồi
- **`[29:18 -> 30:14]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 56s | DN=53s, MC=0s — Desktop Audio 0 dB)*
- `[30:14 -> 30:21]` 👤 **ND (Raw ASR):** Đúng rồi, lên cho phần bắt An và phần thanh tón
- **`[30:21 -> 30:33]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 12s | DN=7s, MC=0s — Desktop Audio 0 dB)*
- `[30:33 -> 30:37]` 👤 **ND (Raw ASR):** em làm được sử đi vết với cái service của thằng Mói S.N này
- `[30:37 -> 30:50]` 👤 **ND (Raw ASR):** ví dụ như mà những phần về sử lý kiến mãi đồ, em xin gọi trong các trái cách xanh ở bên trong của cái DV đó
- `[30:50 -> 30:58]` 👤 **ND (Raw ASR):** tại vì eu không hiểu cái chữ tắc vụ của anh là nó đang như thế nào
- **`[30:58 -> 31:14]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 16s | DN=10s, MC=0s — Desktop Audio 0 dB)*
- `[31:14 -> 31:20]` 👤 **ND (Raw ASR):** em biết thể thống và tính năng là do hàng nhăn
- `[31:20 -> 31:24]` 👤 **ND (Raw ASR):** và những phần thân, chứ mãi đa toàn
- **`[31:24 -> 31:34]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 10s | DN=5s, MC=0s — Desktop Audio 0 dB)*
- `[31:34 -> 31:39]` 👤 **ND (Raw ASR):** thì em viết bắt đầu cho cái phần đó
- **`[31:39 -> 31:57]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 18s | DN=16s, MC=0s — Desktop Audio 0 dB)*
- `[31:57 -> 32:08]` 👤 **ND (Raw ASR):** rất là sẽ đi về cái bật tí ba
- `[32:08 -> 32:14]` 👤 **ND (Raw ASR):** rất là mình sẽ gọi một quý vị của bên tiên bay
- `[32:14 -> 32:17]` 👤 **ND (Raw ASR):** khi mà mình sử dụng cái tin năng trên hệ thóng này
- `[32:17 -> 32:18]` 👤 **ND (Raw ASR):** thì mình sẽ tàm 1 đơn hàng
- `[32:18 -> 32:19]` 👤 **ND (Raw ASR):** mình sẽ giữ đơn hèn rồi
- `[32:19 -> 32:22]` 👤 **ND (Raw ASR):** tuyếu như là mình gọi với suất bi
- `[32:22 -> 32:27]` 👤 **ND (Raw ASR):** chỉ như là suất Bi rồi
- `[32:27 -> 32:29]` 👤 **ND (Raw ASR):** để mình vượt qua đâu cho suất B
- **`[32:29 -> 32:43]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 14s | DN=14s, MC=0s — Desktop Audio 0 dB)*
- `[32:43 -> 32:49]` 👤 **ND (Raw ASR):** tớ bây xíu nằm dưới, tog rồi rát phía lại bên vô hàng ngành
- `[32:49 -> 32:54]` 👤 **ND (Raw ASR):** lâu lắm. Bây giờ có 3 bên đó
- **`[32:54 -> 33:03]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 9s | DN=6s, MC=0s — Desktop Audio 0 dB)*
- `[33:03 -> 33:08]` 👤 **ND (Raw ASR):** đúng không? Dạ đúng rồi. Cũng cắt em 1 API sau khi mệnh tại quý em
- `[33:08 -> 33:14]` 👤 **ND (Raw ASR):** yên sử lý trên phía của em sau mình chỉ gọi API để đó
- **`[33:14 -> 33:48]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 34s | DN=25s, MC=0s — Desktop Audio 0 dB)*
- `[33:48 -> 33:51]` 👤 **ND (Raw ASR):** thì không AI sẽ là một buồn khác để hợp thịt thi
- **`[33:51 -> 34:11]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 20s | DN=19s, MC=0s — Desktop Audio 0 dB)*
- `[34:11 -> 34:18]` 👤 **ND (Raw ASR):** và có đi anh. Và có ví dụ như mà mình web đây được cái mệng cắt hàng
- `[34:18 -> 34:22]` 👤 **ND (Raw ASR):** và phong mộ á. Mình sẽ web ra những cái dữ liệu liên quan tới người này
- **`[34:22 -> 34:34]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 12s | DN=5s, MC=0s — Desktop Audio 0 dB)*
- `[34:34 -> 34:44]` 👤 **ND (Raw ASR):** Mình có người dụng thân tin đơn hàng, xử đơn hàn, bên em là một công ty, anh nghe em nói, em chẳng lần xong rồi anh còn...
- **`[34:44 -> 36:06]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 82s | DN=32s, MC=0s — Desktop Audio 0 dB)*
- `[36:06 -> 36:22]` 👤 **ND (Raw ASR):** Khi đó em làm, là chỉ tới phần phía mình thôi chứ không tập vệ tạm hành to. Chỉ không về một cái VR về cái ngàn hàng của người đó thôi.
- `[36:23 -> 36:27]` 👤 **ND (Raw ASR):** Không đi qua những cái mức khác.
- **`[36:27 -> 36:48]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 21s | DN=15s, MC=0s — Desktop Audio 0 dB)*
- `[36:48 -> 37:02]` 👤 **ND (Raw ASR):** Mình cũng có vài câu là muốn hỏi dễ của mình, làm cho bên phía của mình luôn hay làm cho bên phía ở bên khác.
- `[37:02 -> 37:04]` 👤 **ND (Raw ASR):** Mình là làm ưu sụp hay là bài đọc.
- **`[37:04 -> 37:35]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 31s | DN=27s, MC=0s — Desktop Audio 0 dB)*
- `[37:35 -> 37:46]` 👤 **ND (Raw ASR):** Còn hai anh muốn hỏi là cái độ ngủ phần đếch tìm mình là bao nhiêu người?
- **`[37:46 -> 38:12]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 26s | DN=21s, MC=0s — Desktop Audio 0 dB)*
- `[38:12 -> 38:20]` 👤 **ND (Raw ASR):** Nếu vậy thì bên mình sẽ là người, kiểu như mình sẽ vận lý cái nhánh chính đúng không mà
- `[38:22 -> 38:24]` 👤 **ND (Raw ASR):** mình sẽ xịt mợp những career path của Bài Bài Đen đúng hông
- `[38:24 -> 38:29]` 👤 **ND (Raw ASR):** Dạ, dạ.
- `[38:29 -> 38:37]` 👤 **ND (Raw ASR):** Nếu anh muốn hỏi một câu là sao bộ phòng quán hôm nay thì mình sẽ còn bên nhau vọng hay là khi em xin nhận các tản hội
- **`[38:37 -> 38:58]` 🎙️ DN (Dung Tran Ngoc - Dylan)** *(Visual active: 21s | DN=15s, MC=0s — Desktop Audio 0 dB)*
- `[38:58 -> 39:00]` 👤 **ND (Raw ASR):** Tàm bao lâu em sẽ có nhận được tản hoài vậy?
