---
title: Bức Màn Sắt
description: Game xe tăng bắn nhau thời Chiến tranh Lạnh, góc nhìn 2.5D xoay được, chọn phe NATO hoặc Khối Warszawa.
date: 2026-11-27
play: /games/buc-man-sat/index.html
aspect: 16 / 9
controls: Bàn phím và chuột, hoặc cảm ứng
stack: [Unity 6, URP, WebGL]
tags: [Unity, Sprite stacking, Game]
cover: ../../assets/uploads/buc-man-sat.png
---

Bảo vệ sở chỉ huy và tiêu diệt 20 xe tăng địch mỗi màn, kiểu các game tank arcade 8-bit ngày trước. Game không đứng về phe nào: bạn chọn NATO hoặc Khối Warszawa, bot luôn là phe còn lại.

Đồ hoạ dùng kỹ thuật **sprite stacking**: mỗi mô hình voxel được cắt thành nhiều lát 2D, mỗi lát là một mặt phẳng đặt đúng độ cao của nó trong không gian 3D, nên camera xoay góc nào cũng đúng. Xe tăng được dựng bằng code theo kích thước thật lấy từ thông số và bản vẽ blueprint: số bánh xích, tấm giáp nghiêng, kiểu tháp pháo, ống hút khói trên nòng... Mọi hình ảnh và âm thanh đều sinh ra lúc chạy, không có file asset nào.

## Điều khiển

| Phím | Hành động |
| --- | --- |
| W / S | Tiến / lùi |
| A / D | Xoay thân xe |
| Chuột | Xoay tháp pháo |
| Chuột trái, Space | Bắn |
| 1 / 2 / 3 / 4 | Chọn đạn AP / APCR / HEAT / HE |
| X | Đổi sang loại đạn kế tiếp |
| Q / E, giữ chuột phải kéo | Xoay camera |
| Lăn chuột | Phóng to / thu nhỏ |
| Esc | Tạm dừng |

### Trên điện thoại

Xoay ngang máy, bấm **Toàn màn hình** cho dễ chơi.

| Thao tác | Hành động |
| --- | --- |
| Kéo ở nửa trái màn chơi | Lái xe: xe quay về hướng kéo rồi chạy tới |
| Kéo ở nửa phải màn chơi | Xoay tháp pháo; kéo ra ngoài vòng tròn trong để bắn |
| Chạm ô đạn ở cạnh trái | Đổi đạn |
| Nút II, ← →, + - ở cạnh phải | Tạm dừng, xoay camera, phóng to / thu nhỏ |

Ở menu, bấm vào phe và xe muốn chơi, bấm lại vào xe đã chọn (hoặc nút **Bắt đầu**) để vào trận.

Mới chơi lần đầu thì bấm nút **Hướng dẫn** (hoặc phím H) ở menu. Màn hướng dẫn dạy từng bước: lái xe, ngắm bắn, xoay camera, rồi lần lượt nhặt thử từng loại hộp tiếp tế để xem nó làm gì. Trong màn này xe bạn không bị phá hủy, phím N để bỏ qua một bước.

## Hai phe

| Vai trò | HP | Giáp trước / hông / sau | NATO | Khối Warszawa |
| --- | --- | --- | --- | --- |
| Nhanh, bắn nhanh, giáp mỏng | 150 | 60 / 40 / 25 mm | Leopard 1 | T-55 |
| Cân bằng, máu dày | 250 | 100 / 70 / 45 mm | M48 Patton | T-62 |
| Chậm, giáp trước dày, pháo phá được thép | 220 | 170 / 100 / 60 mm | Chieftain | T-10M |

Bot của phe đối địch có 4 loại: xe cơ bản, xe hạng nhẹ rất nhanh, xe pháo mạnh và xe hạng nặng. Giáp trước của xe hạng nặng chặn được đạn AP thường, nên hãy vòng ra hông hoặc phía sau, hoặc đổi sang đạn xuyên cao.

## Đạn và giáp

Giáp xe chia ba hướng: trước, hông và sau. Đạn có độ xuyên lớn hơn độ dày giáp thì gây đủ sát thương. Nếu không, đạn bật ra và chỉ gây một nửa (hiện chữ "BẬT").

| Đạn | Số viên mỗi màn | Đặc điểm |
| --- | --- | --- |
| AP (xuyên giáp) | Không giới hạn | Đạn chuẩn |
| APCR (lõi cứng) | 6 | Xuyên rất cao, bay rất nhanh, xuyên giảm dần theo tầm bắn, sát thương thấp hơn |
| HEAT (lõm nổ) | 4 | Xuyên cao ở mọi tầm, bay chậm, không phá được thép |
| HE (nổ mạnh) | 6 | Sát thương lớn, nổ lan sang xe gần đó, phá lỗ gạch rộng, yếu trước giáp dày |

Thanh phía dưới màn hình cho biết loại đạn đang dùng, số viên còn lại và thời gian nạp đạn. Vòng chấm quanh tâm ngắm cũng đầy dần khi pháo đang nạp.

## Luật chơi

- Sở chỉ huy chịu được 4 phát, thanh máu nằm ngay trên nó. Trúng phát thứ 4 là thua. Hộp gia cố cũng sửa sở chỉ huy về đầy máu.
- Gạch vỡ khi trúng đạn, thép chỉ vỡ khi trúng đạn xuyên, nước chặn xe nhưng đạn bay qua, rừng che khuất xe.
- Xe địch nhấp nháy đỏ rơi ra hộp tiếp tế khi bị bắn trúng: nâng cấp pháo, khiên, không kích, gia cố sở chỉ huy, đóng băng địch, thêm mạng.
- 4 màn thiết kế sẵn, sau đó là các màn sinh ngẫu nhiên khó dần.
