---
company: HEMIDI
role: Junior NodeJS Developer
round: technical
date: 2026-11-25
interviewer_role: Mr. Xuân Đạt (Technical Interviewer / Backend Lead)
source: practice
---

## Q1
**Interviewer:** Chào Đạt, anh là Xuân Đạt bên HEMIDI. Em giới thiệu ngắn gọn về bản thân và cho anh biết em tìm hiểu gì về HEMIDI mà ứng tuyển vị trí Junior NodeJS này nhé?
<!-- competency: self-introduction, company-fit, communication -->
**Candidate:** dạ em chào anh ạ, em là đạt, tốt nghiệp kỹ thuật pm đhcntphcm , hiện em có khoảng 1 năm 8 tháng kinh nghiệm làm fullstack về node nestjs ạ, ở tadalabs thì em xây dựng phân hệ bán hàng pos và hệ thống chat đa kênh omni chat trên erpnext frappe. gần đây ở ttvh thì em đc tự mình làm chủ từ xây dựng hệ thống, thiết kế phần mềm, phân tích nghiệp vụ để xây dựng các phần mềm nội bộ như quản lý hợp đồng đồng thời xây dựng hệ thống đối soát dữ liệu hằng ngày từ ipos về dbtb .. thì em có tìm hiểu sơ về cty  mình thì em thấy mình phát triển selling sync bài toán đồng bộ đơn hàng tồn kho và chú trọng dùng AI có kỷ luật, thì bản thân em là 1 người cũng sử dụng AI thường xuyên nneen em thấy bên mình phù hợp với em nên em đã apply để có cơ hội gắn bó lâu dài ạ

## Q2
**Interviewer:** Ok Đạt, anh hỏi vào bài toán thực tế bên anh luôn nhé: hệ thống đồng bộ đơn hàng từ nhiều sàn (Amazon, Shopify...) về cùng một kho. Giả sử trong kho chỉ còn đúng 1 sản phẩm của một mã SKU, nhưng cùng một lúc có 2 đơn — hoặc lúc sale có hàng nghìn request — cùng mua mã đó. Em sẽ thiết kế database và backend Node.js xử lý thế nào để không bao giờ bị bán âm kho (overselling)?
<!-- competency: concurrency, inventory-management, redis, postgresql -->
**Candidate:** databse sẽ có table đơn hàng và product, về backend thì mình sẽ dựng 3 tầng 
1. tầng app thì sẽ rate limit để 1 user chỉ đc gửi vài request xuống api để hạn chế bot
2. tầng redis để khi có n request xuống mình sẽ cấu hình bullMQ để chúng thành 1 hàng đợi đồng thời sẽ có 1 cache lưu sẵn stock của sản phẩm ví dụ của flashsale 100 sp thì cấu hình sẵn 100 sản phẩm or lấy từ db ra số để lưu hash ở đây khi 1 req vô thì mình sẽ xử lý ở phía tầng redis nếu như stock <0 thì nó bắn hết hàng nhanh chóng còn khi stock > quatity thì nó sẽ đi xuống tầng db để thực thi tiếp ở đây mình sẽ tùy vào mức độ scale của tính năng nếu như đơn giản thì mình sẽ atomic để update where stock - quantity >0 còn nếu hệ thống phức tạp như thêm voucher hay promotion hay tính toán nặng thì cần đưa vô transaction để khóa lock for update dòng sản phẩm đó rồi thực thi

## Q3
**Interviewer:** Ok, ý dùng Transaction với `SELECT ... FOR UPDATE` khi đơn phức tạp khá hợp lý. Thế anh hỏi tiếp: một đơn hàng thực tế trên sàn thường mua 5 mã SKU khác nhau trong cùng 1 đơn. Khi em dùng `FOR UPDATE` để khóa và trừ tồn kho cả 5 món đó, có rủi ro gì xảy ra nếu 2 đơn hàng cùng mua trùng bộ SKU ở cùng thời điểm không? Em xử lý thế nào?
<!-- competency: database-deadlock, concurrency, transactions -->
**Candidate:** thì sẽ có thể xảy ra deadlock khi 2 req tự khóa chính lẫn nhau vì vây phải order sort theo sku id trước để chúng lock theo 1 thứ tự nhất quán

## Q4
**Interviewer:** Chốt gọn đấy! Giờ nối tiếp quy trình đơn hàng nhé: sau khi tạo đơn và giữ tồn kho xong, hệ thống phải gọi API sang hãng vận chuyển (3PL) để tạo vận đơn và đẩy tồn kho mới lên các sàn. Có bạn dev đề xuất gọi luôn API tạo vận đơn ngay bên trong DB Transaction tạo đơn cho tiện — nếu bên 3PL lỗi thì tự rollback đơn luôn. Em thấy cách đó ổn không, và em sẽ thiết kế luồng này thế nào để không bị mất đồng bộ nếu giữa chừng server hay Redis bị sập?
<!-- competency: database-transactions, distributed-systems, background-jobs -->
**Candidate:** ko ổn ạ, nếu là em thì sẽ để cái api gọi đó ở bên ngoài transaction , khi transaction tạo đơn đồ xong thì sẽ gọi riêng sang api của bên thứ 3, tạo 1 worker gọi để nó chạy ngầm theo dõi tình trạng gọi này khi nó thành công thì thôi còn nếu ko thì nó sẽ cập nhật lại tồn kho và bắn notify về cho user là ko thành công

## Q5
**Interviewer:** Ok, đi tiếp trên luồng tích hợp đối tác nhé. Worker của em gọi API sàn/3PL lúc thì dính 429 Rate Limit / 503 / timeout, lúc thì gặp 400 vì địa chỉ khách sai định dạng. Đồng thời hệ thống mình cũng mở endpoint Webhook cho đối tác bắn trạng thái đơn hàng về — lỡ họ bắn trùng 1 sự kiện 3 lần hoặc có người ngoài tự curl gửi JSON giả báo đơn đã giao thành công thì em xử lý sao?
<!-- competency: third-party-integration, error-handling, webhooks, idempotency, security -->
**Candidate:** mình sẽ dùng bullMQ để worker follow theo tiến trình khi gặp lỗi thì nó sẽ retry lại , đồng thời hệ thống sẽ redis ghi nhớ key của tiến trình này để ipodentency key để nó bị trùng lặp, khi họ bắn trùng 3 lần thì nó sẽ gửi 1 key đó 3 lần khi lần 2 đi vào redis sẽ check thấy key này đang tồn tại xử lý thì nó sẽ dừng ko thực thi req này nữa, ngoài ra mình sẽ tạo 1 bảng identotency để unique key này ở tầng db nếu tầng redis bị sự cố ko ngăn cản đc

## Q6
**Interviewer:** Ok em, anh chuyển sang phần Database một chút nhé. Trong CV anh thấy em làm PostgreSQL với Prisma, còn bên anh đang dùng PostgreSQL với TypeORM. Em chia sẻ thật là em đã dùng TypeORM chưa? Và khi làm việc với TypeORM trên hệ thống đơn hàng (có migration, transaction, và truy vấn bảng orders quan hệ 1–nhiều với order_items), theo em có những bẫy nào cần tránh để không làm chậm DB hay hỏng dữ liệu production?
<!-- competency: postgresql, orm-typeorm, database-migration, honesty -->
**Candidate:** dạ em chia sẻ vs anh là em chưa dùng typeorm trên prod, em dùng chính prisma với posgres để làm, tuy nhiên em nghĩ nó ko phải là trở ngại lớn đối với em cũng như là cách sử dụng AI hiện nay ạ

## Q7
**Interviewer:** Có người nói 'Node.js chạy đơn luồng nên sẽ không xảy ra Race Condition'. Theo em nhận định đó đúng hay sai? Em giải thích dựa trên cách Event Loop hoạt động trong Node.js luôn nhé.
<!-- competency: nodejs-internals, event-loop, concurrency -->
**Candidate:** về race condition thì node js vẫn có thể xảy ra mặc dù là đơn luồng nhưng là đơn main thread chứ các thao tác I/O thì luôn đc xử lý ở os/libuv nên là vẫn có khả năng xảy ra khi req1 chạy chậm req2 chạy nhanh thì nó xử lý trước thì tỉ lệ vẫn xảy ra

## Q8
**Interviewer:** Em giải thích nhanh cơ chế JWT (sign, verify, decode), cách xử lý khi user bấm 'Đăng xuất khỏi mọi thiết bị' hoặc bị lộ token, và làm sao chặn việc Seller A đổi số id trên URL của GET /orders/:id để xem trộm đơn hàng của Seller B?
<!-- competency: authentication, jwt, authorization, idor-security -->
**Candidate:** 1. jwt có 3 phần header, payload, signature payload chứa thông tin ko quan trọng như user id, role khi truyền token vào thì server sẽ dùng secretkey để ký và kiểm tra chữ ký xem token này còn hạn và nó ko bị thay đổi giữa đường truyền ko, và decode payload này để dùng chính dữ liệu payload này để verify phân quyền, ko dùng trình url truyền param trên url để từ user 1 sang 2 khi này sẽ bảo mật cao hơn

## Q9
**Interviewer:** Memory leak trong Node.js là gì, nguyên nhân và cách debug? Và xử lý file CSV 1 triệu dòng thế nào để không tràn RAM?
<!-- competency: memory-management, nodejs-streams, background-jobs -->
**Candidate:** memory leak là tình trạng ram tăng đều theo thời gian, garbage collection dọn xong vẫn ko giảm thủ phạm thường là ko giởi hạn ttl, or quễn gỡ event emiiter listerner khiến cho cache ko thể dọn
cách debug tôi ko hiểu chưa làm nên ko nhớ để nói đc
về file 1tr dòng thì em sẽ stream file sẽ chia nhỏ ra từng cụm để xử lý , dùng bullMQ để mà tạo worker chạy tự động để xem tiến độ % thực thi đc bao nhiêu dòng từ đó UI có thể hiển thị % thực thi
