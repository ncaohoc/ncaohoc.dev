---
project: rebuttal-studio
version: 0.2.0
title: Bản cài đầu tiên cho Windows
description: Có file cài cho Windows, chat nhóm hiện trạng thái từng agent, terminal trong app và chế độ chỉ đọc cho Claude Code, Antigravity, Codex.
date: 2026-12-15
---

Bản đầu tiên có file cài `HiveMindStudio-Setup.exe` cho Windows 64-bit. App không cần Node.js, còn các CLI như Claude Code vẫn phải cài và đăng nhập riêng.

#### Chat nhóm

- Mỗi agent hiện trạng thái riêng: đang suy nghĩ, đang làm việc hay đang trả lời.
- File và ảnh agent tạo ra xem được ngay trong chat.
- **Terminal** nằm trong app, mở ở thư mục dự án.

#### Kiểm soát việc sửa file

- **Ask first**: Claude Code, Antigravity và Codex chỉ đọc.
- **Auto-approve**: agent được sửa file.
- Khi từ hai agent trở lên có thể sửa file cùng lúc, app tự tách cho mỗi agent một Git worktree.
- Có file ngoài phạm vi của agent bị sửa thì app cảnh báo.

#### Giới hạn cần biết

- Chế độ chỉ đọc của Codex chưa được thử với Codex CLI thật.
- Gemini CLI, Qwen Code và CLI bạn tự thêm chưa bị chặn sửa file. App chỉ yêu cầu chúng không sửa, và cảnh báo nếu vẫn có file thay đổi.
- File cài chưa được ký số nên Windows SmartScreen có thể hiện cảnh báo. Cách mở ở mục [Cài đặt](#cài-đặt) phía trên.
