---
project: rebuttal-studio
version: 0.4.0
title: Phòng chat có thành viên riêng
description: Mỗi cuộc chat là một phòng với các agent riêng, có agent trưởng nhóm chia việc. Agent biết hỏi lại bạn, và có thể commit, mở pull request khi bạn cho phép.
date: 2026-12-17
---

Từ bản này, mỗi cuộc chat là một **phòng** với các thành viên riêng. Bạn chọn ai vào phòng và ai làm trưởng nhóm.

#### Phòng và thành viên

- Một agent có thể vào phòng nhiều lần, ví dụ hai Opus và một Gemini. Mỗi thành viên có model, mức suy luận, vai trò và avatar riêng.
- Chọn thành viên mặc định khi mở dự án mới, rồi đổi theo từng phòng ở tab **Members**.
- Tin nhắn không gọi tên ai sẽ đến trưởng nhóm. Trưởng nhóm chia việc, mỗi thành viên chỉ nhận phần của mình nên đỡ tốn token.
- Gõ `@opus-1` để gọi một thành viên, `@all` để gọi cả phòng.

#### Agent hỏi lại bạn

- Cần bạn quyết định thì agent hiện một form ngay trong chat. Bạn chọn một phương án hoặc tự gõ câu trả lời, rồi agent làm tiếp.

#### Git và pull request

- Nút **Git** cho phép agent commit, hoặc push và mở pull request. Mặc định agent chỉ được xem. Nút này có tác dụng với Claude Code, và với Antigravity khi bật Auto-approve.
- Tab **Git** hiện trạng thái nhánh và các pull request mới nhất. Muốn xem pull request thì cần cài và đăng nhập GitHub CLI.

#### Sửa lỗi

- Antigravity không còn hay dừng giữa chừng mà không trả lời. Nếu vẫn dừng, app báo rõ lý do.
- Gemini CLI không còn từ chối chạy trong dự án mới mở.
- Mở thư mục không tồn tại thì app báo lỗi, không tạo dự án hỏng nữa.
- Bảng bên phải không còn che nút gửi khi cửa sổ hẹp.

#### Giới hạn hiện tại

- Phòng, form hỏi và tranh luận đã được thử với Claude Code và Antigravity thật. Codex, Qwen Code và một câu trả lời trọn vẹn của Gemini CLI thì chưa.
- Gemini CLI, Qwen Code và CLI bạn tự thêm chỉ được yêu cầu không sửa file, kể cả khi tranh luận. App chưa chặn được, chỉ cảnh báo nếu vẫn có file thay đổi.
- Gemini CLI giờ tin mọi thư mục bạn mở, nên nạp cả cấu hình `.gemini` trong đó. Chỉ gọi `@gemini` trong dự án bạn tin tưởng.
- Chưa đổi tên hay xoá được từng phòng.
- Dữ liệu chuyển sang `~/.rebuttal-studio`. App tự đổi tên thư mục `~/.hivemind-studio` cũ ở lần mở đầu tiên, hội thoại và cấu hình được giữ lại.
- File cài chưa được ký số nên Windows SmartScreen có thể hiện cảnh báo. Cách mở ở mục [Cài đặt](#cài-đặt) phía trên.
