# ncaohoc.dev

Blog cá nhân của Nguyễn Lê Cao Học, làm bằng [Astro](https://astro.build), deploy lên Cloudflare.

## Chạy trên máy

```bash
npm install
npm run dev      # mở http://localhost:4321
npm run build    # build ra thư mục dist/
```

Cần Node.js 20 trở lên.

## Viết bài mới

Tạo file Markdown trong đúng thư mục, tên file chính là đường dẫn:

| Loại | Thư mục | Đường dẫn |
| --- | --- | --- |
| Blog | `src/content/blog/` | `/blog/<tên-file>/` |
| Kiến thức | `src/content/cheatsheets/` | `/kien-thuc/<tên-file>/` |
| Dự án | `src/content/projects/` | `/projects/<tên-file>/` |
| Sở thích | `src/content/hobbies/` | `/hobbies/<tên-file>/` |
| Giải trí (game) | `src/content/games/` | `/giai-tri/<tên-file>/` |

Phần đầu file (frontmatter):

```yaml
---
title: Tiêu đề
description: Một câu mô tả ngắn
date: 2026-10-28
tags: [Unity, Shader]
draft: true        # bỏ dòng này khi muốn đăng
---
```

Dự án có thêm `status` (`Đang làm`, `Hoàn thành`, `Tạm dừng`), `stack`, `repo`, `link`, `download`, `order` (số nhỏ xếp trước), `featured` (card nổi bật ở đầu trang Dự án), `icon` (ảnh vuông trên card, bỏ trống thì dùng logo của công nghệ đầu tiên trong `stack`) và `ogImage` (ảnh khi chia sẻ link, giống blog, xem mục "Ảnh chia sẻ link").

### Bản cập nhật dự án

Mỗi phiên bản mới của một dự án là một file trong `src/content/updates/`, ví dụ `gpu-toggle-tools-v1-0-2.md`:

```yaml
---
project: gpu-toggle-tools   # tên file của dự án
version: 1.0.2             # không có chữ v
title: Tự động hoá eGPU    # tên ngắn cho bản này
description: Một câu tóm tắt, dùng cho RSS
date: 2026-11-19
---
```

- Các bản hiện nối dài dưới trang dự án, mới nhất trên cùng. 3 bản mới nhất hiện sẵn, bản cũ hơn gom vào nút "Xem thêm".
- Phiên bản mới nhất tự hiện trên nút "Tải về", ô "Phiên bản" và card dự án, nên không cần sửa `version` trong file dự án nữa.
- Mỗi bản có anchor riêng, ví dụ `/projects/gpu-toggle-tools/#v1-0-2`, và có trong RSS.
- Trong bài cập nhật, tiêu đề nhỏ dùng `####`.
- Trang dự án nên giữ vai trò giới thiệu tổng quan, những gì mới của từng bản viết vào bài cập nhật.

Cheatsheet có mục lục bên trái lấy từ các mục `##`, nên mỗi mục nên ngắn và độc lập.

## Thêm bài bằng form (Pages CMS)

Không muốn sửa file thì dùng [Pages CMS](https://app.pagescms.org): đăng nhập bằng GitHub, chọn repo `ncaohoc/ncaohoc.dev`, rồi thêm hoặc sửa bài bằng form. Cấu hình nằm trong `.pages.yml`.

- Mỗi lần bấm lưu, Pages CMS tạo một commit trên `main`, Cloudflare tự build lại site sau 1–2 phút.
- Ô "Tên file" khi tạo bài chính là đường dẫn. Nên sửa thành chữ không dấu, nối bằng gạch ngang, ví dụ `sai-gon-mua-mua`.
- Ảnh tải lên nằm trong `src/assets/uploads/`.
- Tick "Bản nháp" thì bài chưa hiện trên site.

## Sở thích và ảnh

Bài về sở thích nằm trong `src/content/hobbies/`, frontmatter có thêm:

```yaml
category: Nhiếp ảnh      # hoặc Mô hình... mỗi chủ đề tự thành một mục
gear: [OM-3, 12-45mm]    # máy, ống kính, kit...
cover: ../../assets/uploads/anh-bia.jpg   # tuỳ chọn
ogImage: ../../assets/uploads/og-bai.png  # tuỳ chọn, ảnh khi chia sẻ link (1200×630), bỏ trống thì dùng ảnh tạo sẵn rồi tới ảnh bìa
```

Ảnh dùng trong bài và ảnh bìa để trong `src/assets/uploads/`, ghi đường dẫn tương đối từ file bài: `../../assets/uploads/<tên-file>`.

### Album ảnh

Mỗi album là một file trong `src/content/albums/`. Tên file là đường dẫn của album: `sai-gon-mua-mua.md` -> `/hobbies/anh/sai-gon-mua-mua/`. Ảnh để trong `src/assets/uploads/` và liệt kê trong `photos`:

```yaml
title: Sài Gòn mùa mưa
description: Một câu mô tả
date: 2026-10-20
camera: Fujifilm X-T50   # ghi tự do; trang Ảnh tự tạo nút lọc theo các máy đã ghi
lens: XF 27mm f/2.8      # tuỳ chọn
location: Quận 1         # tuỳ chọn
photos:
  - ../../assets/uploads/01-cau-thu-thiem.jpg
  - ../../assets/uploads/02-ben-xe-buyt.jpg
  - ../../assets/uploads/DSCF4410.jpg
cover: ../../assets/uploads/02-ben-xe-buyt.jpg  # tuỳ chọn, mặc định ảnh đầu tiên
```

- Ảnh hiện theo đúng thứ tự trong `photos`.
- Tên file thành chú thích: `01-cau-thu-thiem.jpg` hiện là "cau thu thiem". Giữ tên gốc của máy (DSCF4410.jpg) thì không có chú thích.
- Một album trộn nhiều máy cũng được, ghi `camera: X-T50, OM-3`.
- Site tự nén và tạo nhiều cỡ ảnh khi build. Dù vậy nên xuất ảnh khoảng 2500–3000px cạnh dài trước khi tải lên, để repo không phình to và build nhanh hơn.

## Ảnh chia sẻ link (og:image)

Trang nào cũng có ảnh hiện khi chia sẻ lên Facebook, LinkedIn, Zalo... Ảnh tạo sẵn nằm trong `src/assets/og/`, mỗi trang một file theo đường dẫn: `/` là `home.png`, `/kien-thuc/git/` là `kien-thuc-git.png`.

Thêm bài mới hay đổi tiêu đề thì tạo lại ảnh rồi commit:

```bash
npm run og              # tạo lại tất cả
npm run og -- blog cv   # chỉ tạo vài ảnh
```

Lệnh này chạy `astro dev`, mở khuôn ảnh ở `/og/<tên>/` (`src/pages/og/[...key].astro`, chỉ có khi chạy dev) rồi chụp bằng Edge/Chrome. Nội dung từng thẻ nằm trong `src/lib/og-cards.ts`, chỉnh tay trang nào thì sửa trong `custom`. Xem trước khi chụp: `npm run dev` rồi mở http://localhost:4321/og/.

Bài chưa có ảnh riêng thì dùng ảnh của mục chứa nó (vd. `kien-thuc.png`), cuối cùng là ảnh trang chủ. Muốn dùng ảnh tự làm thì điền `ogImage` trong frontmatter, ảnh đó được ưu tiên.

Facebook và LinkedIn nhớ ảnh cũ một thời gian. Sau khi deploy, dán link vào [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) rồi bấm "Scrape Again", hoặc [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) để chúng lấy ảnh mới.

## Sửa CV

Toàn bộ nội dung CV nằm trong `src/data/cv.ts`. Tìm các dòng `TODO` để điền. Trên trang `/cv/` có nút **In / Lưu PDF**, bản in đã được căn cho khổ A4.

## Đổi màu, font

Màu và cỡ chữ nằm ở đầu `src/styles/global.css`. Tên, mô tả site và menu nằm trong `src/site.ts`.

## Deploy lên Cloudflare

1. Đẩy thư mục này lên một repo GitHub.
2. Vào Cloudflare dashboard, chọn **Workers & Pages**, tạo mới và kết nối với repo đó.
3. Thiết lập build: lệnh `npm run build`, thư mục output `dist`.
4. Sau khi deploy xong, vào **Custom domains** của project, thêm `ncaohoc.dev` (và `www.ncaohoc.dev` nếu muốn). Domain mua ở Cloudflare nên DNS và HTTPS được cấu hình tự động.

Từ đó, mỗi lần push lên nhánh chính là site tự build lại.

## Giấy phép

Mã nguồn theo giấy phép MIT, xem [LICENSE](LICENSE).
