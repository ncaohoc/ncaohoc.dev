---
project: rebuttal-studio
version: 0.3.0
title: Agent tranh luận, tên và logo mới
description: HiveMindStudio đổi tên thành RebuttalStudio, và các agent có thể phản biện nhau rồi viết kết luận chung.
date: 2026-12-15
---

Từ bản này, HiveMindStudio có tên mới là **RebuttalStudio**, kèm logo mới. Nâng cấp từ HiveMindStudio vẫn giữ hội thoại và cấu hình cũ, dữ liệu vẫn nằm ở `~/.hivemind-studio`.

#### Tranh luận

- Gọi từ hai agent trở lên, ví dụ `@claude @codex nên dùng tabs hay spaces?`. Từng agent nêu quan điểm độc lập rồi lần lượt phản biện nhau. Cuối cùng, Manager hoặc agent được gọi đầu tiên viết kết luận.
- Tranh luận tự bật. Muốn tắt thì bấm nút **Debate**, muốn đổi số vòng phản biện (1–3) thì vào **More**.
- Các agent không sửa file khi tranh luận.
- Chia phạm vi file, nhắn **Private** hoặc bật **Worktrees on** thì không có tranh luận, các agent trả lời song song như trước.

#### Sửa lỗi

- Đường dẫn mà app không có quyền đọc không còn làm hỏng lượt chạy.

#### Giới hạn hiện tại

- Tranh luận tốn nhiều lượt gọi hơn: hai agent với một vòng phản biện là 5 lượt thay vì 2.
- Tranh luận mới được thử với agent giả lập, chưa thử với CLI thật.
- Chế độ chỉ đọc của Codex chưa được thử với Codex CLI thật.
- Gemini CLI, Qwen Code và CLI bạn tự thêm chỉ được yêu cầu không sửa file, kể cả khi tranh luận. App chưa chặn được, chỉ cảnh báo nếu vẫn có file thay đổi.
- File cài chưa được ký số nên Windows SmartScreen có thể hiện cảnh báo. Cách mở ở mục [Cài đặt](#cài-đặt) phía trên.
