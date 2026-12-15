---
title: HiveMindStudio
description: App desktop cho nhiều AI agent làm chung một dự án. Claude Code, Antigravity, Codex... trả lời trong cùng một cuộc chat nhóm, thấy chung ngữ cảnh và không ghi đè file của nhau.
date: 2026-12-15
status: Đang làm
stack: [TypeScript, Electron, React, Fastify, SQLite]
repo: https://github.com/ncaohoc/HiveMindStudio
download: https://github.com/ncaohoc/HiveMindStudio/releases/latest/download/HiveMindStudio-Setup.exe
version: 0.2.0
tags: [AI, Windows, Công cụ]
order: 1
---

Dùng nhiều AI agent cho một dự án thì hay gặp cảnh này: mỗi agent một cửa sổ, agent sau không biết agent trước vừa làm gì, và bạn là người chép qua chép lại. Cho hai agent chạy cùng lúc thì dễ ghi đè file của nhau.

HiveMindStudio gom chúng vào một cuộc chat nhóm. Gõ `@claude`, `@agy` hay `@codex` để gọi đúng agent, tất cả cùng đọc một dòng hội thoại. App dùng luôn các CLI đã cài và đăng nhập trên máy, dữ liệu hội thoại nằm trên máy bạn.

## Biết agent đang làm gì

Mỗi agent hiện rõ đang suy nghĩ, đang làm việc hay đang trả lời, kèm thời gian và việc đang làm, ví dụ đang đọc file nào hay chạy lệnh gì.

![Khung chat của HiveMindStudio: Claude Code đang đọc auth.ts, Antigravity đang chạy npm test, mỗi agent có đồng hồ riêng](../../assets/uploads/hivemind-studio-working.png)
*Giao việc cho hai agent trong một tin nhắn. Ảnh chụp trên dự án mẫu, câu trả lời của agent được dựng sẵn để minh hoạ.*

## Làm song song mà không ghi đè nhau

- **Chia phạm vi.** Viết `@claude [src/api/**]` và `@codex [src/ui/**]` để mỗi agent lo một phần. Có file nằm ngoài phạm vi bị sửa thì app cảnh báo ngay trong chat.
- **Tự tách Git worktree.** Khi từ hai agent trở lên có thể sửa file cùng lúc, mỗi agent làm trong một bản sao riêng của dự án. Làm xong, bạn xem khác biệt và gộp ở tab **Git**.
- **Có người điều phối.** Chọn một agent làm Manager để chia việc, hoặc tự đặt vai trò, model cho từng agent.

![Claude Code và Antigravity trả lời trong cùng cuộc chat, có cảnh báo file ngoài phạm vi, thẻ file auth.ts và ảnh biểu đồ thu nhỏ](../../assets/uploads/hivemind-studio-chat.png)
*File và ảnh agent tạo ra hiện ngay dưới tin nhắn, bấm vào là xem được.*

## Bạn quyết định agent được sửa gì

| Chế độ | Agent được làm gì |
|---|---|
| **Ask first** (mặc định) | Claude Code, Antigravity và Codex chỉ đọc và đề xuất, không sửa file. Agent gọi qua API phải chờ bạn duyệt từng thao tác ghi |
| **Auto-approve** | Agent được sửa file trong dự án |

> Gemini CLI và Qwen Code chưa có chốt chặn chắc chắn: app yêu cầu chúng chỉ đọc, và cảnh báo nếu vẫn có file bị sửa. Phần Codex chưa được thử với Codex CLI thật.

## Những thứ khác có sẵn

- **Terminal trong app**, mở sẵn ở thư mục dự án.
- **Theo dõi token và hạn mức** 5 giờ, hằng tuần của từng agent.
- **Gemini Web** nhúng trong app, gửi ngữ cảnh sang và lấy câu trả lời về.
- **Skill và MCP** dùng chung cho các agent.

## Cài đặt

1. Tải [HiveMindStudio-Setup.exe bản mới nhất](https://github.com/ncaohoc/HiveMindStudio/releases/latest/download/HiveMindStudio-Setup.exe) rồi mở để cài. App chạy trên Windows 64-bit, không cần Node.js.
2. Cài và đăng nhập riêng các CLI bạn muốn dùng, như Claude Code hay Antigravity. App tự nhận ra CLI nào đã có trên máy.
3. Bấm **Open** để mở thư mục dự án, rồi nhắn `@claude` hay `@agy` để bắt đầu.

> File cài chưa được ký số, nên Windows SmartScreen có thể hiện cảnh báo. Bấm **More info → Run anyway** để chạy.

Mã SHA-256 của file cài nằm trên trang [Releases](https://github.com/ncaohoc/HiveMindStudio/releases). Muốn tự build thì làm theo README trên [GitHub](https://github.com/ncaohoc/HiveMindStudio).

Gặp lỗi hoặc muốn góp ý, hãy mở [issue trên GitHub](https://github.com/ncaohoc/HiveMindStudio/issues).
