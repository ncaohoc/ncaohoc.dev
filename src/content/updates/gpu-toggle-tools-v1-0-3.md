---
project: gpu-toggle-tools
version: 1.0.3
title: Sửa lỗi mở OSD làm treo máy
description: OSD hỏi driver GPU ít hơn hẳn và không còn gọi vào eGPU đã mất, hết cảnh mở OSD là treo hoặc sập máy.
date: 2026-12-02
---

Bản trước, mở OSD đôi khi làm **cả máy đứng hình hoặc màn hình xanh** (VIDEO_TDR_FAILURE, VIDEO_DXGKRNL_FATAL_ERROR trên eGPU NVIDIA). Lỗi không nằm ở chính app mà ở driver GPU: OSD hỏi driver quá dày, và đôi khi hỏi cả một eGPU vừa bị Disable. Bản này sửa tận gốc chuyện đó.

#### Cảm biến NVIDIA (NVML)

- Mọi lần đọc cảm biến đi qua một hàng đợi chung, không còn OSD, PCIe monitor và bài đo băng thông cùng lúc chen nhau vào driver.
- Trước khi Disable hay khởi động lại GPU, và mỗi khi danh sách GPU thay đổi, app đóng NVML lại. Nhờ vậy không còn lần nào gọi vào driver bằng một card đã mất.
- Driver báo mất GPU thì app nghỉ 10 giây rồi mới hỏi lại, không hỏi dồn dập.
- Lưu lượng PCIe đọc 2 lần mỗi giây thay vì 10. Mỗi lần đọc driver phải đứng chờ khoảng 20 ms, nên đây là thay đổi lớn nhất cho eGPU qua Thunderbolt / USB4.

#### Đếm FPS (ETW)

- Windows giờ chỉ ghi đúng các sự kiện "khung hình đã xong", không ghi toàn bộ hoạt động của bộ lập lịch GPU như trước.
- Tắt FPS thì các nguồn ghi được tắt gọn gàng. Chuyển qua lại giữa các trang không còn khởi động lại phiên ghi mỗi lần.

#### Mở OSD nhẹ nhàng hơn

Trước đây vừa mở OSD là mọi cảm biến cùng hỏi driver trong một khoảnh khắc. Giờ chúng được rải đều trong giây đầu tiên.

#### Công tắc "Measure with"

Trang **OSD** có thêm dòng **Measure with** với hai ô:

- **FPS (Windows ETW present events)**
- **NVIDIA sensors (NVML: PCIe traffic, temp, power)**

Nếu máy bạn vẫn treo khi mở OSD, bỏ tick từng ô để biết driver không hợp với nguồn nào. Tắt NVML thì tải GPU và VRAM vẫn có, lấy từ bộ đếm của Windows.
