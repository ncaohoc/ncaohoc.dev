---
project: rebuttal-studio
version: 0.4.2
title: Tranh luận bền hơn
description: Một lượt hỏng không còn làm dừng cả cuộc tranh luận, và Default Project có thư mục riêng.
date: 2026-12-17
---

Bản sửa lỗi cho tranh luận và dự án mặc định. Các giới hạn giữ nguyên như [bản 0.4.0](#v0-4-0).

- Agent hỏng một lượt sẽ được thử lại một lần trước khi rời cuộc tranh luận.
- Phòng chat ghi rõ agent nào rời tranh luận và vì sao.
- Đang bật Debate mà chưa gọi ai thì app nhắc và cho thêm `@all` bằng một nút bấm.
- App không còn tra hạn mức Antigravity khi agent đang chạy, việc có thể làm lượt của Antigravity hỏng.
- **Default Project** giờ nằm ở `Documents\RebuttalStudio`, không còn trỏ vào thư mục cài app.

#### Khi nâng cấp

- Từ 0.4.1: đóng app rồi chạy trình cài đặt, không cần gỡ bản cũ. Hội thoại được giữ lại.
- File agent đã tạo trong thư mục cài app (`%LOCALAPPDATA%\Programs\RebuttalStudio`) không được chuyển theo, hãy chép ra trước.
- Từ 0.4.0 trở về trước: làm theo phần nâng cấp của [bản 0.4.1](#v0-4-1).
