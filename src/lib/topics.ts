// Logo và nhóm môn cho các bài Kiến thức (cheatsheet).
// Logo lấy từ simple-icons (CC0), vẽ một màu bằng currentColor nên tự theo sáng/tối.
// Chủ đề chưa có logo thì dùng hình vẽ tay ở dưới, hoặc chữ cái đầu.
import { siBlender, siEthereum, siFirebase, siGit, siRust, siSqlite, siUnity } from 'simple-icons';

export interface Topic {
  path?: string; // path SVG trong khung 24×24
  group: string; // nhóm môn, dùng làm kệ sách
}

// Mạng máy tính: ba nút nối nhau, vẽ tay vì không có logo thương hiệu
const network =
  'M12 2a3 3 0 0 1 1 5.83V11h5a2 2 0 0 1 2 2v3.17A3 3 0 1 1 18 16.17V13h-5v3.17A3 3 0 1 1 11 16.17V13H6v3.17A3 3 0 1 1 4 16.17V13a2 2 0 0 1 2-2h5V7.83A3 3 0 0 1 12 2Z';

// AI: ngôi sao bốn cánh lớn và một ngôi sao nhỏ, vẽ tay vì không gắn với hãng nào
const sparkle =
  'M10 2c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7Zm8 12c.3 2.2 1.3 3.2 3.5 3.5-2.2.3-3.2 1.3-3.5 3.5-.3-2.2-1.3-3.2-3.5-3.5 2.2-.3 3.2-1.3 3.5-3.5Z';

// Thứ tự nhóm trên trang
export const GROUPS = ['Unity', 'Ngôn ngữ và công cụ', 'AI và LLM', 'Dữ liệu và backend', 'Mạng và hạ tầng', 'Đồ hoạ 3D'];

// Khoá là phần đầu tên file: unity-dots → unity
const TOPICS: Record<string, Topic> = {
  unity: { path: siUnity.path, group: 'Unity' },
  rust: { path: siRust.path, group: 'Ngôn ngữ và công cụ' },
  // simple-icons chưa có logo Bevy nên bài hiện chữ cái đầu
  bevy: { group: 'Ngôn ngữ và công cụ' },
  git: { path: siGit.path, group: 'Ngôn ngữ và công cụ' },
  ai: { path: sparkle, group: 'AI và LLM' },
  sql: { path: siSqlite.path, group: 'Dữ liệu và backend' },
  firebase: { path: siFirebase.path, group: 'Dữ liệu và backend' },
  web3: { path: siEthereum.path, group: 'Dữ liệu và backend' },
  mang: { path: network, group: 'Mạng và hạ tầng' },
  blender: { path: siBlender.path, group: 'Đồ hoạ 3D' },
};

export function topicOf(id: string): Topic {
  return TOPICS[id.split('-')[0]] ?? { group: 'Khác' };
}

// Đếm số mục (h2) và ước lượng phút đọc từ nội dung Markdown
export function sheetStats(body = '') {
  const prose = body.replace(/```[\s\S]*?```/g, ' '); // bỏ code block, kẻo đếm nhầm "## " trong code
  const sections = (prose.match(/^## /gm) ?? []).length;
  const words = prose.split(/\s+/).filter(Boolean).length;
  return { sections, minutes: Math.max(1, Math.round(words / 220)) };
}
