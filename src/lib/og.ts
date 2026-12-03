// Ảnh chia sẻ link (og:image) tạo sẵn cho từng trang, nằm ở src/assets/og/<khoá>.png.
// Khoá lấy từ đường dẫn trang: / → home, /kien-thuc/git/ → kien-thuc-git.
// Tạo lại bằng `npm run og` (scripts/og-images.mjs), sau khi thêm bài hay đổi tiêu đề.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/og/*.png', { eager: true });
const byKey = new Map(
  Object.entries(files).map(([path, mod]) => [path.replace(/^.*\/|\.png$/g, ''), mod.default]),
);

export function ogKey(pathname: string) {
  const parts = pathname.split('/').filter(Boolean);
  return parts.length ? parts.join('-') : 'home';
}

// Ảnh tạo riêng cho đúng trang này (nếu có)
export function ogExact(pathname: string) {
  return byKey.get(ogKey(pathname));
}

// Ảnh của mục cha gần nhất (vd. bài Kiến thức mới chưa có ảnh riêng thì lấy ảnh của /kien-thuc/), cuối cùng là ảnh trang chủ
export function ogSection(pathname: string) {
  const parts = pathname.split('/').filter(Boolean);
  for (let n = parts.length - 1; n > 0; n--) {
    const img = byKey.get(parts.slice(0, n).join('-'));
    if (img) return img;
  }
  return byKey.get('home');
}
