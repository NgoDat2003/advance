---
company: VOIP24H
role: Lập trình viên ReactJS - NodeJS
round: onsite
date: 2026-11-04
interviewer_role: HR Lê Phương Loan & Tech Lead (Panel Mixed)
source: practice
---

## Q1
**Interviewer:** Chào Đạt, mời em ngồi nhé, đường Phạm Văn Đồng trưa nay đi qua đây có nắng lắm không em? Hôm nay có chị bên Nhân sự và anh Khoa — phụ trách kỹ thuật của team cùng trao đổi với em. Trước tiên em giới thiệu đôi nét về bản thân và quá trình làm việc của mình để chị với anh Khoa nắm tổng quan nhé!
<!-- competency: self-introduction, company-alignment -->
**Candidate:** dạ chào 2 anh chị ạ, em tên là đạt là 1 fullstack dev, stack của em là react,node và next js (tại cách đọc nest z nên đọc 1 phát thôi). kinh nghiệm làm việc của em là từ 3/2025 tới nay là 1 năm 8 tháng kinh nghiệm, ở tadalasb thì em làm về hệ thống erp/pos, em phụ trách phần hệ thống chat đa kênh omni chat, gom đa nền tảng như shoppe tiktok zalo về cùng 1 màn hình giúp nhân viên cskh tiện lợi hơn cho việc giao tiếp hỗ trợ khách hàng,ngoài ra em còn phụ trách về hệ thống pos bằng react/ts . hiện tại ở ttvh thì em đang làm về hệ thống quản lý hơn 100 hợp đồng giúp cho kế toán có thể qunar lý hồ sơ và dòng tiền mỗi tháng và có thể xuất SAP mà ko bị trùng . em có tìm hiểu về công ty mình thì em thấy cty mình làm về dự án busscall cũng là hỗ trợ nhắn tin khách hàng cho doanh nghiệp thì cũng tương đồng với những gì em làm ở omni chat. ngoài ra thì jd có ns về dùng AI khá cởi mở và em cũng khá thích điều đó nên đó là lý do em ứng tuyển tại cty mình ạ

## Q2
**Interviewer:** Cảm ơn Đạt. Chị nhìn trong CV của em thì thấy em làm ở TADALABS khoảng một năm, xong qua Thịnh Thế Vinh Hoa từ tháng 4 tới giờ mới được khoảng 7 tháng mà lại đang đi tìm việc mới — trong khi ở đầu CV em có ghi là "mong muốn gắn bó lâu dài". Em chia sẻ thật giúp chị vì sao đợt trước em nghỉ TADALABS, và sao mới qua chỗ hiện tại mấy tháng em lại tính chuyển tiếp vậy?
<!-- competency: career-transition, motivation -->
**Candidate:** khi đó em có cơ hội đc vào ttvh được tự mình xây dựng hệ thống từ đầu nên là em quyết định chuyển để tìm 1 cơ hội mới ạ

## Q2b
**Interviewer:** À chị hiểu chỗ chuyển từ TADALABS qua Thịnh Thế Vinh Hoa rồi. Thế còn ở Thịnh Thế Vinh Hoa hiện tại thì sao em — mới làm từ tháng 4 tới giờ được khoảng 7 tháng, sao đợt này em lại nghỉ bên đó? Và bên công ty cũ có nắm việc em đi tìm việc mới chưa?
<!-- competency: career-transition, transparency -->
**Candidate:** dạ vì hiện tại công ty đang cắt giảm nhân sự trên toàn bộ phòng ban nên là vị trí của em sẽ kết thúc bàn giao xong trong tuần này ạ

## Q3
**Interviewer:** Chào Đạt, giờ anh hỏi sâu vào phần kỹ thuật trong CV của em chút nhé. Anh thấy ở Thịnh Thế Vinh Hoa em ghi là "thiết kế và phát triển toàn bộ hệ thống quản lý vòng đời hơn 100 hợp đồng thuê mặt bằng... giúp kế toán xuất bút toán sang SAP B1 đúng kỳ và không trùng lặp". Hệ thống này một mình em làm hết từ đầu tới cuối hay team có mấy người? Và cụ thể dưới tầng Backend NestJS với PostgreSQL, em thiết kế và chặn bằng cơ chế gì để khi hợp đồng có phụ lục đổi giá hoặc kế toán lỡ bấm xuất 2 lần liên tiếp thì bút toán không bao giờ bị trùng hay lệch số tiền?
<!-- competency: database-concurrency, idempotency, ownership -->
**Candidate:** dạ thì hệ thống này 1 mình em làm từ đầu luôn ạ chỉ 1 mình em làm, ở backend em dùng khóa kép là mã hợp đồng và mã kỳ thành toán để làm khóa khi mà user xuất sap thì vào transaction để thực thi để vô transaction và dùng for update để khóa row ko cho ai thao tác đồng thời để chặn duplicate khi xuất thành công thì chuyển trạng thái sang đã xuất

## Q3b
**Interviewer:** Ừ, chỗ dùng cặp khóa (mã hợp đồng + mã kỳ thanh toán) kết hợp FOR UPDATE trong transaction rồi đổi trạng thái sang Đã xuất là đúng hướng rồi đấy. Nhưng anh hỏi sâu thêm 2 ý nhỏ ngay chỗ này nhé: 1. Lúc nãy anh có hỏi vế Phụ lục hợp đồng: giả sử kỳ tháng 10 kế toán đã chốt xuất sang SAP rồi, tự nhiên qua tháng 11 bên Pháp chế lại nhập một phụ lục sửa lùi giá thuê áp dụng từ tháng 10 — hệ thống của em chặn hay xử lý ca đó thế nào để số liệu tài chính không bị lệch? 2. Trong cái transaction có FOR UPDATE đó, em có thực hiện gọi đẩy dữ liệu sang SAP ngay bên trong transaction luôn không, hay tách ra kiểu gì?
<!-- competency: financial-immutability, transaction-design -->
**Candidate:** về ý 1 thì bên IT tụi em đã chốt nghiệp vụ với user là với các kì đã thanh toán hay là đã xuất sap thì mình sẽ ko đc phép chỉnh sửa dữ liệu để giữ tính đúng đắn của dữ liệu nên là khi 1 api đi xuống sửa dữ liệu của tháng 10 thì mình sẽ ko cho phép sửa và chỉ đc phép sửa từ tháng 11 ( mô tả tech xíu cho toi nhớ cái nha)
về ý 2 thì ko ạ phải để ở ngoài gọi ạ nếu để ở trong thì nó sẽ bị lâu treo tác vụ ạ, với 1 api đẩy sang sap thì nó tốn tầm 30-1p tùy vào số dữ liệu truyền đi thì việc treo tác vụ như thế là quá lâu và usert ko thao tác đc gì các dòng dữ liệu này mặc dù đã xử lý xong. nên là khi này mình nên để ở ngoài chạy ngầm khi nào xong mình bắn về 1 api đã thao tác xong sẽ chuẩn ạ

## Q4
**Interviewer:** Sản phẩm Buss Call bên anh khi có khách gọi điện vào tổng đài, màn hình Web của đúng bạn nhân viên trực máy nhánh đó phải bật ngay một cái popup hiện số điện thoại và thông tin khách theo thời gian thực; đồng thời bạn nhân viên có thể mở 3–4 tab ghi chú cuộc gọi của nhiều khách song song trên cùng màn hình mà không bị lẫn dữ liệu. Anh thấy ở TADALABS em đã làm cả OmniChat bằng Socket.IO lẫn mở nhiều hóa đơn cùng lúc trên POS bằng Zustand và TanStack Query — nếu giao em thiết kế luồng này (tính cả trường hợp mạng của nhân viên chập chờn bị rớt vài giây rồi có lại), em sẽ tổ chức Backend + Frontend như thế nào?
<!-- competency: realtime-systems, frontend-state-management, system-design -->
**Candidate:** dạ thì khi có 1 người nhắn tin vô thì luồng qua be sẽ đi vô db trước , vs mỗi nền tảng thì sẽ trả về res khác nhau thì mình sẽ build cấu hình format lại để lưu vô db thành 1 khối thống nhất, đối với em thì socket chỉ mang tính tinh nhắn mới nhất tại thời điểm đó thôi còn mọi thứ sẽ cần lưu vô db vì vậy khi gặp trường hợp sập mạng hay gì đó thì chỉ việc call tới api lấy lịch sử đôạn chat là ko bị sáo rỗng nội dung cùng lắm mất tin mới nhất thôi, về zustand thì lưu giữ liệu của client ví dụ như cart để giúp tránh bị re-render mà ko dùng useeffect, về tanstack query là giúp cache lại dữ liệu ở phía server như api list, view để hạn chế gọi xuống tầng BE trong trường hợp nhiều người dùng cùng lúc

## Q5
**Interviewer:** Đạt này, anh thấy trong CV em ghi dùng cả một dàn công cụ AI: Claude Code, Cursor, Gemini, rồi Oh My Pi (OMP). Bình thường em dùng mấy công cụ đó thì em kiểm soát kiểu gì để code AI sinh ra không làm hỏng dữ liệu công ty? Xong rồi tiện đây trên máy công ty đang mở trình soạn thảo trắng — anh tắt mạng Google và không cài AI nhé — trong 15 phút em viết chay luôn cho anh đoạn truy vấn và API thống kê số cuộc gọi nhỡ trong ngày của từng nhân viên tổng đài (kể cả nhân viên hôm đó có 0 cuộc gọi nhỡ) được không?
<!-- competency: ai-assisted-engineering, live-coding, sql-aggregation -->
**Candidate:** về AI thì em sử udnjg AI nhiều mà em tự xây dựng 1 workflow sử dụng AI một cách tối ưu và ko sinh ra rác . workflow của em là brainstorm-> plan -> cook -> test -> code review ->ship ( tôi hiểu từng cái tôi tự nói đc)/
import { useEffect, useState } from "react"

export default function index() {
  const [mess,setMess] = useState<[]>([])
  const [loading,setLoading] = useState<boolean>(false)
  const [errorr,setErrorr] = useState<string>('')
  useEffect(()=>{
    setLoading(true)
    const res = axios.getMessage()
    try {
      if(res && res.statusCode=200){
      setMess(res?.data || [])
    }
    } catch (error) {
      console.log(error);
      setErrorr(error)
    }finally(){
      setLoading(false)
    }
  },[])
  if(loading){
    return <>Đang tải</>
  }
  if(errorr){
    return <>Hệ thống lỗi</>
  }
  return (
    <div>
      {mess && mess.length ===0 && <>Đang ko có thông tin</>}
      {mess && mess.length !==0 && <>Đang có {mess.length} thông tin</>}
    </div>
  )
}

## Q6
**Interviewer:** 1. Trong JD bên chị có ghi vị trí này ngoài làm tính năng mới còn phải bảo trì hệ thống core và hỗ trợ kỹ thuật, giải đáp thắc mắc khi khách hàng doanh nghiệp dùng phần mềm gặp lỗi — em có ngại việc vừa code vừa hỗ trợ khách hàng như vậy không? 2. Hiện tại mức lương mong muốn của em cho vị trí này là bao nhiêu, và nếu phù hợp thì chính xác ngày nào em bắt đầu đi làm được?
<!-- competency: customer-support-mindset, salary-negotiation -->
**Candidate:** dạ về hỗ trợ thì em luôn sẵn sàng ạ vì em cũng làm việc lấy trực tiếp nghiệp vụ từ user cx như là vận hành hệ thống nội bộ nên là việc hỗ trợ em luôn sẵn sàng làm tuy nhiên em muốn hỏi là mình sẽ dành bn % cho việc hỗ trợ và bn % cho việc phát triển pm ạ
2. qua những gì mà em tổng quát đc ở buổi pv này thì em thấy đc sự matching công việc của em so với jd nên là em muốn mwucs luowgn mong muốn là 18tr ạ và em có thể bắt đầu đi làm từ tuần sau ạ
