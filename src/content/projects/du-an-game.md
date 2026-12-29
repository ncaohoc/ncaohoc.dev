---
title: Dự án game chưa công bố
description: Một tựa game indie mình đang tự phát triển bằng Unity. Thông tin chi tiết sẽ được công bố khi game sẵn sàng.
date: 2026-10-14
status: Đang làm
stack: [Unity, C#]
order: 2
---

Mình đang phát triển một tựa game indie ngoài giờ. Game vẫn ở giai đoạn đầu nên mình chưa chia sẻ chi tiết.

## Test skill agent: cắt ghép từ ảnh 2D ra animation nhân vật

<p>
  <video controls playsinline preload="none" poster="/videos/test-cat-ghep-animation.webp" width="1920" height="1080" aria-label="Clip test skill agent: cắt ảnh nhân vật 2D thành mảnh rồi ghép thành 6 animation đứng yên, đi, chạy, thở dốc, đi khom và nhảy">
    <source src="/videos/test-cat-ghep-animation.mp4" type="video/mp4" />
    <a href="/videos/test-cat-ghep-animation.mp4">Tải clip (mp4, 2,4 MB)</a>
  </video>
  <em>29 giây, không có tiếng.</em>
</p>

Đây là bản test một skill cho AI agent: từ ảnh nhân vật có sẵn, agent viết script Python để cắt, ghép và xuất animation. Không khung hình nào phải vẽ tay hay nhờ AI vẽ lại.

### Các bước từ ảnh gốc

1. **Chuẩn bị ảnh.** Cần một ảnh góc nghiêng: toàn thân, quay phải, nền trong suốt, tay buông, chân khép. Thêm một ảnh cùng dáng, cùng tỷ lệ nhưng giơ tay về trước. Cắt ảnh góc nghiêng sát viền nhân vật.
2. **Đặt khớp.** Mình kẻ vạch vai, khuỷu, hông, gối lên ảnh. Skill quy các vạch đó ra toạ độ khớp, không tự đoán tỷ lệ cơ thể.
3. **Tách mảnh.** Tay được tô loang từ trong ống tay áo ra tới viền đậm, nên đường cắt đi đúng theo nét vẽ. Phần trên gấu váy là thân, phần dưới là chân. Tay và chân phía xa là bản sao tô tối hơn.
4. **Lấp chỗ bị che.** Nhấc tay ra thì thân áo hở một mảng. Mảng đó lấy từ ảnh giơ tay, chỉnh màu cho khớp với áo.
5. **Uốn khớp.** Gối và khuỷu được uốn mềm để không hở khe. Khuỷu gập nhiều, như lúc chạy, thì chuyển sang kiểu bản lề để ống tay áo không bị bóp méo.
6. **Đặt dáng.** Mỗi khung hình là một bộ góc: đùi, gối, tay, khuỷu, độ nghiêng thân. Đi, chạy và đi khom chỉ cần đặt nửa chu kỳ, nửa còn lại đổi bên trái phải. Bàn chân luôn được đặt lại đúng mặt đất, trừ lúc nhấc khỏi đất.
7. **Xuất và soát.** Mỗi animation ra một sprite sheet kèm file JSON ghi số khung hình, tốc độ và điểm đặt chân, rồi gộp chung thành một atlas. Agent phóng to từng khớp để tìm lỗi, sửa góc rồi xuất lại đúng animation đó.

Cách này giữ nhân vật giống hệt ảnh gốc ở mọi khung hình. Đổi lại, tóc và vạt áo chưa bay theo chuyển động, và nhân vật chỉ có góc nghiêng.

Khi có thông tin chính thức, trang này sẽ cập nhật đầu tiên.
