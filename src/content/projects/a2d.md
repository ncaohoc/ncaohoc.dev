---
title: A2D
description: Công cụ làm animation 2D cho game bằng xương và lưới uốn, kiểu Spine. Editor chạy ngay trên máy bạn và mở bằng trình duyệt, AI agent làm cùng qua CLI hoặc MCP, xong thì xuất sang Unity.
date: 2026-12-27
status: Đang làm
stack: [TypeScript, WebGL2, Node.js, MCP, Unity, C#, Burst]
tags: [Animation 2D, Unity, AI, Công cụ]
order: 1
featured: true
icon: ../../assets/uploads/a2d-icon.png
---

Nhiều game 2D không vẽ lại nhân vật ở từng khung hình. Họ tách nhân vật thành các mảnh rời, gắn lên một bộ xương, rồi xoay xương để nhân vật cử động. Spine là công cụ quen thuộc cho cách làm này.

Mình muốn một công cụ như vậy, xuất thẳng sang Unity, và AI agent cũng phải dùng được: từ vẽ hình, cắt mảnh, dựng xương tới làm animation. A2D ra đời từ đó.

<p>
  <video controls playsinline preload="none" poster="/videos/a2d-demo.webp" width="1920" height="1080" aria-label="Clip demo A2D: tách mảnh, dựng xương, làm animation trong editor rồi chạy trong Unity">
    <source src="/videos/a2d-demo.mp4" type="video/mp4" />
    <a href="/videos/a2d-demo.mp4">Tải clip demo (mp4, 17 MB)</a>
  </video>
  <em>57 giây, không có tiếng. Editor và Unity trong clip là thật, chuột do script điều khiển. Clip quay từng khung hình nên không phản ánh tốc độ thật.</em>
</p>

> A2D chưa phát hành: chưa có bản tải về và mã nguồn chưa công khai.

## Từ một tấm ảnh ra 20 mảnh

Con rồng trong bài do AI vẽ: các bộ phận nằm rời nhau trên một nền màu phẳng. Một lệnh của A2D xoá nền, tìm từng mảnh rồi cắt riêng ra. Nếu đã vẽ sẵn từng bộ phận, bạn chỉ cần kéo các file PNG vào editor.

![20 bộ phận của con rồng: đầu, tóc, sừng, thân, tay, chân, đuôi, balo, cánh, mắt, miệng, lửa ở đuôi và lửa phản lực, mỗi mảnh nằm trong một khung màu cam](../../assets/uploads/a2d-tach-manh.webp)
*Đầu, tay, đuôi, balo, cả mí mắt và miệng đều thành mảnh riêng.*

## Người và agent sửa chung một file

Bạn dựng xương và gắn hình bằng chuột trong editor. Agent thì gửi lệnh qua CLI hoặc MCP: thêm xương, gắn hình, đặt key. Editor đang mở tự cập nhật theo, và bạn hoàn tác được cả thao tác của agent.

Agent còn render animation ra ảnh để tự xem lại. Sai ở đâu thì sửa ở đó, trước khi bạn phải nhìn tới.

![Editor A2D đang hiện con rồng được dựng dở, mắt chưa có con ngươi, bên trái là cây xương](../../assets/uploads/a2d-agent-dung.webp)
*Con rồng đang được dựng từng lệnh một. Ảnh này và đoạn tương ứng trong clip phát lại bộ lệnh đã lưu, không phải agent đang nghĩ trực tiếp.*

## Làm animation

Bạn đặt các mốc tư thế (key) tại vài thời điểm, A2D tự tính phần chuyển động ở giữa.

- **Bắt đầu từ mẫu.** Có 14 mẫu như đi, chạy, nhảy, bay, trúng đòn. Sinh ra xong vẫn là key bình thường, sửa thoải mái.
- **Kéo là có key.** Ở chế độ Diễn, bạn kéo tay nhân vật tới đâu thì key được đặt tới đó.
- **Chỉnh nhịp bằng đường cong**, có sẵn các kiểu êm hai đầu, chậm dần, vượt đà.
- **Lưới uốn và lò xo.** Đuôi, tóc được chia thành lưới tam giác nên uốn mềm được, và tự đung đưa theo chuyển động mà không cần đặt key.
- **Hiệu ứng.** Khói, tia lửa và quầng sáng nằm chung file, vẽ chung một lượt với nhân vật.

![Editor A2D với cánh tay con rồng đang được chọn, bên phải là đường cong vượt đà, bên dưới là dòng key của cánh tay](../../assets/uploads/a2d-duong-cong.webp)
*Đường cong "Vượt đà" làm cánh tay vung quá một chút rồi mới dừng.*

## Thay đồ không cần làm lại animation

Mũ, kính, mặt nạ là các bộ trang phục riêng. Mọi bộ đồ dùng chung một bộ xương và một bộ animation, đổi được ngay khi animation đang phát.

![Con rồng đang chạy, đội mũ phù thuỷ tím và đeo kính vàng, bên trái là danh sách trang phục đang được tích chọn](../../assets/uploads/a2d-trang-phuc.webp)
*Đổi mũ và kính ngay khi animation đang phát.*

## Đưa vào Unity

Bấm **Xuất** ra một file dữ liệu và một tấm ảnh gộp. Dự án Unity cài thêm thư viện của A2D là phát được, trong cảnh 2D hoặc trên Canvas của UI.

![Ba con rồng trong Unity: một con đang chạy, một con đội vương miện đang cười, một con đội mũ cướp biển và đeo kính vàng đang bay](../../assets/uploads/a2d-unity.webp)
*Cùng một nhân vật trong Unity, khác animation và trang phục.*

Mình đo 500 con rồng cùng chạy trên màn hình, so với cách dùng Animator và SpriteRenderer của Unity:

| Cách làm | Thời gian mỗi khung hình so với Animator |
|---|---|
| A2D, cùng số mảnh hình | ít hơn 21–25% |
| A2D, thêm phát sáng và hạt | ít hơn 12–24% |
| A2D gộp đám đông, cùng số mảnh hình | ít hơn 42–44% |
| A2D gộp đám đông, thêm phát sáng và hạt | ít hơn 37–43% |

Chế độ gộp đám đông vẽ mọi nhân vật cùng loại trong một lượt. Đổi lại, cả nhóm nằm chung một lớp trước sau. Khi cập nhật nhân vật, A2D không cấp phát thêm bộ nhớ ở mỗi khung hình.

> Số này lấy từ hai lần đo trong Unity Editor trên một máy (Ryzen Z1 Extreme, Built-in pipeline), đã trừ thời gian của cảnh trống. Bản build, điện thoại và URP chưa đo. Mình cũng chưa so với Spine hay gói 2D Animation của Unity. Game chỉ có vài nhân vật thì chênh lệch không đáng kể.

## Làm cùng AI

A2D được viết cùng Claude Code, còn Antigravity vẽ hình và review tài liệu, code. Để thử xem agent có dùng nổi công cụ không, Antigravity được giao dựng một chiếc rương báu với hai animation, trong tay chỉ có tài liệu lệnh và danh sách ảnh.

Lần đầu nó đoán sai tham số và bị từ chối cả hai lượt. Sau khi A2D có thêm lệnh xem toàn bộ tham số một lần, và báo mọi lỗi cùng lúc, cả 70 lệnh của nó được nhận ngay lượt đầu. Chỉ có đồng xu bay lên trời thay vì rơi xuống, vì tài liệu quên nói trọng lực dương là hướng nào.

## Chưa có gì

- Về game engine, mới có thư viện cho Unity, và mới thử trên Unity 6. Godot, Cocos và Unreal chưa có.
- Trong Unity, nhân vật chưa nhận ánh sáng 2D của URP và chưa dùng được với SpriteMask.
- Chưa che được hình theo vùng (clipping), chưa cho xương chạy theo đường vẽ sẵn (path), chưa nhập được file PSD.

Khi có bản dùng thử, mình sẽ đăng ở trang này.
