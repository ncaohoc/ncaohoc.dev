// Danh sách thẻ ảnh chia sẻ (og:image) cho từng trang, dùng ở src/pages/og/[...key].astro.
// Khoá trùng với ogKey() trong src/lib/og.ts: /kien-thuc/git/ → kien-thuc-git.
import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../site';
import { topicOf, sheetStats } from './topics';
import { albumSlug, albumCover } from './albums';
import { cv } from '../data/cv';
import gpusShot from '../assets/uploads/gpu-toggle-gpus.png';
import a2dShot from '../assets/uploads/a2d-trang-phuc.webp';
import rebuttalIcon from '../assets/uploads/rebuttal-studio-icon.png';
import egpuPhoto from '../assets/uploads/egpu-box-tren-ke.jpg';
import egpuV2Photo from '../assets/uploads/egpu-v2-hoan-thien.jpg';
import ouroborosArt from '../assets/uploads/ly-thuyet-ouroboros-og.svg';

export type Visual =
  | { kind: 'image'; src: ImageMetadata; note?: [string, string]; pos?: string } // pos: object-position của ảnh
  | { kind: 'icon'; src: ImageMetadata; note: [string, string] } // icon app, không cắt
  | { kind: 'logo'; path?: string; letter: string; stats: string }
  | { kind: 'logos'; paths: string[] }
  | { kind: 'list'; label: string; items: string[] }
  | { kind: 'stats'; items: { value: string; label: string }[] }
  | { kind: 'cycle'; nodes: [string, string, string, string]; center: [string, string] }
  | { kind: 'life' }
  | { kind: 'seal'; note?: string };

export interface Card {
  key: string;
  kicker: string;
  title: string;
  accent?: string; // cụm chữ trong tiêu đề được tô màu nhấn
  desc: string;
  visual: Visual;
  dark?: boolean;
}

export async function buildCards(): Promise<Card[]> {
  const live = <T extends { data: { draft: boolean; date: Date } }>(items: T[]) =>
    items.filter((i) => !i.data.draft).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const blog = live(await getCollection('blog'));
  // Thẻ của từng bài lấy cả bài nháp, để ảnh og có sẵn trước khi đăng (trang /og/ chỉ chạy ở dev)
  const blogAll = (await getCollection('blog')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const sheets = live(await getCollection('cheatsheets'));
  const projects = live(await getCollection('projects'));
  const games = live(await getCollection('games'));
  const hobbies = live(await getCollection('hobbies'));
  // Như blog: thẻ của từng bài lấy cả bài nháp
  const hobbiesAll = (await getCollection('hobbies')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const albums = live(await getCollection('albums'));

  // Logo các chủ đề Kiến thức, không lặp
  const topicPaths = [...new Set(sheets.map((s) => topicOf(s.id).path).filter((p): p is string => !!p))];

  // Chỉnh tay cho vài trang có hình riêng
  const custom: Record<string, Partial<Card>> = {
    'blog-chia-se-tri-thuc-va-so-phan-nghe-lap-trinh': {
      accent: 'số phận',
      desc: 'Nghề lập trình lớn lên nhờ chia sẻ. Giờ AI học từ chính kho tri thức ấy.',
      visual: { kind: 'cycle', nodes: ['Chia sẻ', 'Kho tri thức', 'AI học', 'Tự động hoá'], center: ['vòng xoáy', 'nghề càng mở, AI càng giỏi'] },
    },
    'projects-gpu-toggle-tools': {
      kicker: 'Dự án · Công cụ miễn phí',
      title: 'GPU Toggle cho người dùng eGPU',
      accent: 'eGPU',
      desc: 'Bật/tắt GPU một cú bấm, đo băng thông PCIe, OSD trong game và sửa lỗi Code 43.',
      visual: { kind: 'image', src: gpusShot, pos: 'left top', note: ['Safe shut down', 'Tự Disable eGPU trước khi tắt máy'] },
    },
    'projects-a2d': {
      kicker: 'Dự án · Công cụ làm game',
      title: 'A2D, làm animation 2D cùng AI agent',
      accent: 'AI agent',
      desc: 'Dựng xương, đặt key, xuất sang Unity. Người và agent sửa chung một file.',
      visual: { kind: 'image', src: a2dShot, pos: '48% top', note: ['Editor trên trình duyệt', 'Đổi trang phục khi đang diễn'] },
    },
    'projects-rebuttal-studio': {
      kicker: 'Dự án · Công cụ AI',
      title: 'Để AI agent phản biện nhau, rồi mới chốt',
      accent: 'phản biện nhau',
      desc: 'Claude Code, Antigravity, Codex tranh luận trong một cuộc chat nhóm.',
      visual: { kind: 'icon', src: rebuttalIcon, note: ['RebuttalStudio', 'App desktop cho Windows'] },
    },
    'hobbies-hop-egpu-chong-bui': {
      kicker: 'Sở thích · Tự làm',
      title: 'Hộp chống bụi cho eGPU',
      accent: 'eGPU',
      desc: 'Hộp mica kín bụi, quạt 12cm tự chỉnh tốc độ theo nhiệt độ.',
      visual: { kind: 'image', src: egpuPhoto, pos: 'center 88%', note: ['Mạch PWM + cảm biến nhiệt', 'Máy nghỉ thì êm, chơi game thì mát'] },
    },
    'hobbies-egpu-ban-2-mini-pc': {
      kicker: 'Sở thích · Tự làm',
      title: 'eGPU bản 2, gom cả mini PC vào một chỗ',
      accent: 'mini PC',
      desc: 'OCuLink thay USB4, mini PC gắn thẳng lên thùng để dùng chung gió và giấu cáp.',
      visual: { kind: 'image', src: egpuV2Photo, pos: 'center 40%', note: ['ADT-Link F9G + Flex 850W', 'Chơi game nặng chỉ 36–37°C'] },
    },
    'blog-ly-thuyet-tro-choi-va-ai': {
      accent: 'lý thuyết trò chơi',
      desc: 'Không cần âm mưu, chỉ cần động cơ trùng nhau.',
      visual: { kind: 'image', src: ouroborosArt },
    },
    'giai-tri-game-of-life': { accent: 'Life', visual: { kind: 'life' } },
  };

  const firstSentence = (s: string) => (s.match(/^.+?[.!?](\s|$)/)?.[0] ?? s).trim();

  return [
    {
      key: 'home',
      dark: true,
      kicker: 'Unity game developer · Sài Gòn',
      title: SITE.fullName,
      accent: 'Cao Học',
      desc: 'Game làm bằng Unity, công cụ cho eGPU và ghi chú kỹ thuật tra nhanh.',
      visual: { kind: 'seal' },
    },
    {
      key: 'blog',
      kicker: 'Blog',
      title: 'Ghi chép, devlog và suy nghĩ',
      accent: 'devlog',
      desc: 'Những điều mình học được khi làm game và viết code.',
      visual: { kind: 'list', label: 'Bài mới', items: blog.slice(0, 3).map((p) => p.data.title) },
    },
    {
      key: 'kien-thuc',
      kicker: 'Kiến thức · Bảng tra nhanh',
      title: 'Những thứ mình hay quên',
      accent: 'hay quên',
      desc: `${sheets.length} bảng tra về Unity, shader, Rust, Git, SQL, mạng máy tính và hơn nữa.`,
      visual: { kind: 'logos', paths: topicPaths },
    },
    {
      key: 'projects',
      kicker: 'Dự án',
      title: 'Những thứ mình đang làm',
      accent: 'đang làm',
      desc: 'Dự án cá nhân, từ game Unity tới công cụ cho người dùng eGPU.',
      visual: { kind: 'list', label: 'Dự án', items: projects.slice(0, 3).map((p) => p.data.title) },
    },
    {
      key: 'giai-tri',
      kicker: 'Giải trí',
      title: 'Game nhỏ, chơi ngay trên trình duyệt',
      accent: 'chơi ngay',
      desc: 'Những game mình tự làm. Bấm vào là chơi, không cần cài.',
      visual: { kind: 'list', label: 'Game', items: games.slice(0, 3).map((g) => g.data.title) },
    },
    {
      key: 'hobbies',
      kicker: 'Sở thích',
      title: 'Ngoài giờ code',
      accent: 'ngoài giờ',
      desc: 'Nhiếp ảnh, mô hình và những thứ mình tự tay làm.',
      visual: hobbies[0]?.data.cover ? { kind: 'image', src: hobbies[0].data.cover } : { kind: 'seal' },
    },
    {
      key: 'hobbies-anh',
      kicker: 'Sở thích · Ảnh',
      title: 'Album ảnh',
      accent: 'ảnh',
      desc: 'Các album ảnh mình chụp, chia theo chủ đề.',
      visual: (() => {
        const c = albums[0] && albumCover(albums[0]);
        return (c ? { kind: 'image', src: c.img } : { kind: 'seal' }) as Visual;
      })(),
    },
    {
      key: 'cv',
      kicker: 'Curriculum vitae',
      title: `${cv.name}, ${cv.role}`,
      accent: cv.role,
      desc: 'Gameplay, architecture, optimization and custom tools with Unity and C#.',
      visual: { kind: 'stats', items: cv.highlights },
    },
    ...blogAll.map((p): Card => ({
      key: `blog-${p.id}`,
      kicker: 'Blog',
      title: p.data.title,
      desc: firstSentence(p.data.description),
      visual: { kind: 'seal', note: `~${sheetStats(p.body).minutes} phút đọc` },
    })),
    ...sheets.map((s): Card => {
      const { sections, minutes } = sheetStats(s.body);
      return {
        key: `kien-thuc-${s.id}`,
        kicker: `Kiến thức · ${topicOf(s.id).group}`,
        title: s.data.title,
        desc: s.data.description,
        visual: { kind: 'logo', path: topicOf(s.id).path, letter: s.data.title[0], stats: `${sections} mục · ~${minutes} phút đọc` },
      };
    }),
    ...projects.map((p): Card => ({
      key: `projects-${p.id}`,
      kicker: `Dự án · ${p.data.status}`,
      title: p.data.title,
      desc: firstSentence(p.data.description),
      visual: { kind: 'seal', note: p.data.stack.slice(0, 3).join(' · ') || p.data.status },
    })),
    ...games.map((g): Card => ({
      key: `giai-tri-${g.id}`,
      kicker: 'Giải trí · Chơi trên trình duyệt',
      title: g.data.title,
      desc: firstSentence(g.data.description),
      visual: g.data.cover ? { kind: 'image', src: g.data.cover, note: ['Chơi ngay', g.data.controls] } : { kind: 'seal' },
    })),
    ...hobbiesAll.map((h): Card => ({
      key: `hobbies-${h.id}`,
      kicker: `Sở thích · ${h.data.category}`,
      title: h.data.title,
      desc: firstSentence(h.data.description),
      visual: h.data.cover ? { kind: 'image', src: h.data.cover } : { kind: 'seal' },
    })),
    ...albums.map((a: CollectionEntry<'albums'>): Card => {
      const c = albumCover(a);
      return {
        key: `hobbies-anh-${albumSlug(a)}`,
        kicker: 'Album ảnh',
        title: a.data.title,
        desc: a.data.description || [a.data.location, a.data.camera].filter(Boolean).join(' · '),
        visual: c ? { kind: 'image', src: c.img } : { kind: 'seal' },
      };
    }),
  ].map((c) => ({ ...c, ...custom[c.key] }) as Card);
}
