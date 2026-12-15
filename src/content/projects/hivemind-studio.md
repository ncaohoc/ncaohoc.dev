---
title: HiveMindStudio
description: App desktop cho nhiều AI agent làm chung một dự án. Claude Code, Antigravity, Codex... trả lời trong cùng một cuộc chat nhóm, thấy chung ngữ cảnh và không ghi đè file của nhau.
date: 2026-12-15
status: Đang làm
stack: [TypeScript, Electron, React, Fastify, SQLite]
repo: https://github.com/ncaohoc/HiveMindStudio
download: https://github.com/ncaohoc/HiveMindStudio/releases/latest/download/HiveMindStudio-Setup.exe
tags: [AI, Windows, Công cụ]
order: 1
---

Dùng nhiều AI agent cho một dự án thường gặp cảnh này: mỗi agent một cửa sổ, agent sau không biết agent trước vừa làm gì, còn bạn phải chép qua chép lại giữa chúng. Cho hai agent chạy cùng lúc thì chúng dễ ghi đè file của nhau.

HiveMindStudio gom chúng vào một cuộc chat nhóm. Gõ `@claude`, `@agy` hay `@codex` để gọi đúng agent, tất cả dùng chung một cuộc hội thoại. App chạy bằng chính các CLI bạn đã cài và đăng nhập, nội dung hội thoại được lưu ngay trên máy bạn.

> Bấm nút **Tải về** ở trên để lấy bản mới nhất. Những gì thay đổi qua từng bản nằm ở [Nhật ký cập nhật](#nhat-ky-cap-nhat) cuối trang.

## Biết agent đang làm gì

Nhìn vào khung chat là biết từng agent đang làm gì, ví dụ đọc file nào hay chạy lệnh gì, và đã mất bao lâu.

![Khung chat của HiveMindStudio: Claude Code đang đọc auth.ts, Antigravity đang chạy npm test, mỗi agent có đồng hồ riêng](../../assets/uploads/hivemind-studio-working.png)
*Giao việc cho hai agent trong một tin nhắn. Ảnh trong bài chụp trên dự án mẫu, câu trả lời của agent được dựng sẵn để minh hoạ.*

## Làm song song mà không ghi đè nhau

- **Chia phạm vi.** Viết `@claude [src/api/**]` và `@codex [src/ui/**]` để mỗi agent lo một phần. File ngoài phạm vi bị sửa thì app cảnh báo ngay trong chat.
- **Mỗi agent một Git worktree.** Các agent có thể sửa file cùng lúc sẽ làm trong những bản sao riêng của dự án. Làm xong, bạn xem thay đổi rồi gộp lại ở tab **Git**.
- **Có người điều phối.** Chọn một agent làm Manager để chia việc, hoặc tự đặt vai trò và model cho từng agent.

![Claude Code và Antigravity trả lời trong cùng cuộc chat, có cảnh báo file ngoài phạm vi, thẻ file auth.ts và ảnh biểu đồ thu nhỏ](../../assets/uploads/hivemind-studio-chat.png)
*File và ảnh agent tạo ra hiện ngay dưới tin nhắn, bấm vào là xem được.*

## Bạn quyết định agent được sửa gì

| Chế độ | Agent được làm gì |
|---|---|
| **Ask first** (mặc định) | Claude Code, Antigravity và Codex chỉ đọc và mô tả thay đổi, không sửa file. Agent gọi qua API phải chờ bạn duyệt mỗi lần ghi file hay chạy lệnh |
| **Auto-approve** | Agent được sửa file trong dự án |

> Không phải CLI nào cũng bị chặn sửa file ở chế độ Ask first. Xem [giới hạn của bản 0.2.0](#v0-2-0) trước khi dùng Codex, Gemini CLI, Qwen Code hay CLI tự thêm.

## Các tiện ích khác

- **Terminal trong app**, khỏi phải mở thêm cửa sổ để chạy lệnh.
- **Theo dõi token, chi phí và hạn mức** 5 giờ, hằng tuần của từng agent.
- **Gemini Web** nhúng trong app: gửi ngữ cảnh sang và lấy câu trả lời về cuộc chat.
- **Skill và MCP** dùng chung cho các agent.

## Cài đặt

1. Tải [HiveMindStudio-Setup.exe bản mới nhất](https://github.com/ncaohoc/HiveMindStudio/releases/latest/download/HiveMindStudio-Setup.exe) rồi mở để cài. App chạy trên Windows 64-bit, không cần Node.js.
2. Cài và đăng nhập riêng các CLI bạn muốn dùng, như Claude Code hay Antigravity. App tự nhận ra những CLI đã có trên máy.
3. Bấm **Open** để mở thư mục dự án, rồi nhắn `@claude` hay `@agy` để bắt đầu.

> File cài chưa được ký số, nên Windows SmartScreen có thể hiện cảnh báo. Bấm **More info → Run anyway** để chạy.

Mã SHA-256 của file cài nằm trên trang [Releases](https://github.com/ncaohoc/HiveMindStudio/releases). Muốn tự build thì làm theo README trên [GitHub](https://github.com/ncaohoc/HiveMindStudio).

Gặp lỗi hoặc muốn góp ý, hãy mở [issue trên GitHub](https://github.com/ncaohoc/HiveMindStudio/issues).
