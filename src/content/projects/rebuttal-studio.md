---
title: RebuttalStudio
description: App desktop cho nhiều AI agent làm chung một dự án. Claude Code, Antigravity, Codex... phản biện nhau trong một cuộc chat nhóm rồi viết kết luận, và không ghi đè file của nhau khi làm song song.
date: 2026-12-15
status: Đang làm
stack: [TypeScript, Electron, React, Fastify, SQLite]
repo: https://github.com/ncaohoc/RebuttalStudio
download: https://github.com/ncaohoc/RebuttalStudio/releases/latest/download/RebuttalStudio-Setup.exe
tags: [AI, Windows, Công cụ]
order: 1
featured: true
icon: ../../assets/uploads/rebuttal-studio-icon.png
---

Dùng nhiều AI agent cho một dự án thường gặp cảnh này: mỗi agent một cửa sổ, agent sau không biết agent trước vừa làm gì, còn bạn phải chép qua chép lại giữa chúng. Cho hai agent chạy cùng lúc thì chúng dễ ghi đè file của nhau.

RebuttalStudio gom chúng vào một cuộc chat nhóm. Gõ `@claude`, `@agy` hay `@codex` để gọi đúng agent, tất cả dùng chung một cuộc hội thoại. App chạy bằng chính các CLI bạn đã cài và đăng nhập, nội dung hội thoại được lưu ngay trên máy bạn.

> Bấm nút **Tải về** ở trên để lấy bản mới nhất. Những gì thay đổi qua từng bản nằm ở [Nhật ký cập nhật](#nhat-ky-cap-nhat) cuối trang.

## Để các agent phản biện nhau

Hỏi một agent thì bạn chỉ có một ý kiến. Gọi từ hai agent trở lên, ví dụ `@claude @codex nên dùng tabs hay spaces?`, thì chúng tranh luận:

1. **Nêu quan điểm.** Từng agent trả lời độc lập, chưa thấy câu trả lời của nhau.
2. **Phản biện.** Các agent lần lượt đáp lại lập luận của nhau, từ 1 đến 3 vòng tuỳ bạn chọn.
3. **Kết luận.** Trưởng nhóm hoặc agent được gọi đầu tiên viết kết luận cho bạn.

Khi tranh luận, các agent chỉ bàn chứ không sửa file. Không cần tranh luận thì tắt bằng nút **Debate**.

> Tranh luận tốn nhiều lượt gọi hơn trả lời song song: hai agent với một vòng phản biện là 5 lượt thay vì 2.

## Mỗi phòng một đội

Mỗi cuộc chat là một phòng với các thành viên riêng. Một agent có thể vào phòng nhiều lần, mỗi lần một model, vai trò và avatar khác nhau.

Nhắn mà không gọi tên ai thì tin nhắn đến trưởng nhóm. Trưởng nhóm chia việc, mỗi thành viên chỉ nhận phần của mình. Cần bạn quyết định thì agent hiện một form ngay trong chat để hỏi.

## Biết agent đang làm gì

Nhìn vào khung chat là biết từng agent đang làm gì, ví dụ đọc file nào hay chạy lệnh gì, và đã mất bao lâu.

![Phòng chat có ba thành viên Opus, Sonnet và Gemini: Opus đang đọc auth.ts, Gemini đang chạy npm test, mỗi agent có đồng hồ riêng](../../assets/uploads/rebuttal-studio-working.png)
*Giao việc cho hai agent trong một tin nhắn. Ảnh trong bài chụp trên dự án mẫu; câu trả lời của agent và số hạn mức được dựng sẵn để minh hoạ.*

## Làm song song mà không ghi đè nhau

- **Chia phạm vi.** Viết `@claude [src/api/**]` và `@codex [src/ui/**]` để mỗi agent lo một phần. File ngoài phạm vi bị sửa thì app cảnh báo ngay trong chat.
- **Mỗi agent một Git worktree.** Các agent có thể sửa file cùng lúc sẽ làm trong những bản sao riêng của dự án. Làm xong, bạn xem thay đổi rồi gộp lại ở tab **Git**.

![Opus và Gemini trả lời trong cùng phòng, có cảnh báo file ngoài phạm vi, form hỏi giữ đăng nhập bao lâu, thẻ file auth.ts và ảnh biểu đồ thu nhỏ](../../assets/uploads/rebuttal-studio-chat.png)
*Opus cần bạn quyết định nên hiện form hỏi. File và ảnh agent tạo ra nằm ngay bên dưới, bấm vào là xem được.*

## Hội thoại dài thì tự tóm tắt

Khi hội thoại chạm giới hạn context, một agent trong phòng viết bản tóm tắt, rồi mọi agent nói tiếp từ đó. Tin nhắn cũ vẫn còn trong khung chat. Bạn chỉnh giới hạn bằng thanh kéo trong **More**, tắt đi hoặc tóm tắt ngay.

![Phòng chat có bản tóm tắt hội thoại, menu More đang mở với thanh kéo giới hạn context ở mức 150k](../../assets/uploads/rebuttal-studio-context.png)
*Opus làm tiếp từ bản tóm tắt. Mức tối đa của thanh kéo tính theo agent đọc được ít nhất trong phòng.*

## Bạn quyết định agent được sửa gì

| Chế độ | Agent được làm gì |
|---|---|
| **Ask first** (mặc định) | Claude Code, Antigravity và Codex chỉ đọc và mô tả thay đổi, không sửa file. Agent gọi qua API phải chờ bạn duyệt mỗi lần ghi file hay chạy lệnh |
| **Auto-approve** | Agent được sửa file trong dự án |

Nút **Git** quyết định riêng việc agent được dùng Git tới đâu: chỉ xem (mặc định), commit, hay cả push và mở pull request.

> Không phải CLI nào cũng bị chặn sửa file ở chế độ Ask first. Xem [giới hạn của bản 0.4.0](#v0-4-0) trước khi dùng Codex, Gemini CLI, Qwen Code hay CLI tự thêm.

## Các tiện ích khác

- **Terminal trong app**, khỏi phải mở thêm cửa sổ để chạy lệnh.
- **Theo dõi token, chi phí và hạn mức còn lại.** Mức 5 giờ và hằng tuần hiện được với Claude Code và Antigravity.
- **Gemini Web** nhúng trong app: gửi ngữ cảnh sang và lấy câu trả lời về cuộc chat.
- **Skill và MCP** dùng chung cho các agent.

## Cài đặt

1. Tải [RebuttalStudio-Setup.exe bản mới nhất](https://github.com/ncaohoc/RebuttalStudio/releases/latest/download/RebuttalStudio-Setup.exe) rồi mở để cài. App chạy trên Windows 64-bit, không cần Node.js.
2. Cài và đăng nhập riêng các CLI bạn muốn dùng, như Claude Code hay Antigravity. App tự nhận ra những CLI đã có trên máy.
3. Bấm **Open** để mở thư mục dự án, rồi nhắn `@claude` hay `@agy` để bắt đầu.

> File cài chưa được ký số, nên Windows SmartScreen có thể hiện cảnh báo. Bấm **More info → Run anyway** để chạy.

Mã SHA-256 của file cài nằm trên trang [Releases](https://github.com/ncaohoc/RebuttalStudio/releases). Muốn tự build thì làm theo README trên [GitHub](https://github.com/ncaohoc/RebuttalStudio).

Gặp lỗi hoặc muốn góp ý, hãy mở [issue trên GitHub](https://github.com/ncaohoc/RebuttalStudio/issues).
