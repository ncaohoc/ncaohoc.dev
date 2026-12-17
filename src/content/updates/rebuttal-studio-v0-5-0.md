---
project: rebuttal-studio
version: 0.5.0
title: Tự tóm tắt hội thoại dài
description: Đặt giới hạn context bằng thanh kéo, và xem Claude Code còn bao nhiêu % hạn mức.
date: 2026-12-17
---

Hội thoại dài giờ được tóm tắt tự động, và app cho biết gói Claude Code còn bao nhiêu hạn mức.

- **Giới hạn context:** khi hội thoại chạm giới hạn (mặc định 100k token), một agent trong phòng viết bản tóm tắt, rồi mọi agent nói tiếp từ đó. Tin nhắn cũ vẫn còn trong khung chat.
- **Thanh kéo trong More** để chỉnh giới hạn, tắt đi hoặc tóm tắt ngay. Mức tối đa tính theo agent đọc được ít nhất trong phòng.
- **Độ đầy của context** hiện ngay trên ô chat.
- **Hạn mức Claude Code:** hiện % còn lại của mức 5 giờ và mức tuần. Antigravity cũng đổi từ "đã dùng" sang "còn lại".

Kích thước context là số ước tính. App tóm tắt sau khi các agent trả lời xong, không cắt ngang cuộc tranh luận, và việc này tốn một ít hạn mức của agent viết tóm tắt.

#### Khi nâng cấp

- Từ 0.4.1 hoặc 0.4.2: đóng app rồi chạy trình cài đặt, hội thoại được giữ lại. Đang ở 0.4.1 thì đọc thêm phần nâng cấp của [bản 0.4.2](#v0-4-2).
- Từ 0.4.0 trở về trước: làm theo phần nâng cấp của [bản 0.4.1](#v0-4-1).
