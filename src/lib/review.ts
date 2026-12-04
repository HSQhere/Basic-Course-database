import { getCollection, type CollectionEntry } from 'astro:content';
import { withBase } from './url';

export type Note = CollectionEntry<'notes'>;

export type Subject = {
  slug: string;
  title: string;
  short: string;
  tagline: string;
  why: string;
  priority: 'P0' | 'P1' | 'P2';
  status: 'ready' | 'planned';
  accent: 'mint' | 'peach' | 'lilac' | 'sun' | 'sky';
  route: { title: string; detail: string }[];
  sources: string[];
  scope?: string;
};

export const subjects: Subject[] = [
  {
    slug: 'complex',
    title: '复变函数与积分变换',
    short: '复变函数',
    tagline: '把复数、复积分和级数变成电路与信号里真正会用的工具。',
    why: '电路进入 s 域、信号的频域分析、后续考研 945 都绕不开它。重点是会算、会判断，不追求数学系的证明深度。',
    priority: 'P0',
    status: 'ready',
    accent: 'mint',
    route: [
      { title: '第 1 周 · 复数与解析函数', detail: '复数四种表示、开方、C-R 方程、初等函数解方程。先把「算得对」打牢。' },
      { title: '第 2 周 · 复积分', detail: '参数化换元是基本功；再用柯西-古萨、柯西公式、高阶导数公式把积分变简单。' },
      { title: '第 3 周 · 级数展开', detail: 'Taylor / Laurent 展开要按环域写；孤立奇点分类直接决定后面留数怎么算。' },
      { title: '第 4 周 · 留数与实积分', detail: '三种实积分模型各刷 2–3 题，重点是把「围道 + 奇点 + 留数」走成固定流程。' },
    ],
    sources: ['2026 复变函数课件 1.1–5.2', '第二–五章复习课件 + 总复习', '第一章、第二章课堂练习'],
    scope: '复变函数第 1–5 章已上线；积分变换（傅里叶、拉普拉斯）随后补。调和函数这类课程不要求的内容没有展开。',
  },
  {
    slug: 'ode',
    title: '微分方程',
    short: '微分方程',
    tagline: '只保留电路暂态、力学振动和后续课程真正会用到的部分。',
    why: '高数下册的一章 + 拉普拉斯解法。会解一阶线性、二阶常系数，能把电路/振动建模成方程就够了。',
    priority: 'P0',
    status: 'ready',
    accent: 'peach',
    route: [
      { title: '第 1 周 · 一阶方程', detail: '可分离、齐次、一阶线性；先把「识别类型 → 套方法」练熟。' },
      { title: '第 2 周 · 二阶常系数', detail: '特征根三种情况、待定系数、共振。振动与 RLC 的核心。' },
      { title: '第 3 周 · 拉普拉斯解法', detail: '把初值问题变成代数方程，部分分式后查表反变换。' },
      { title: '第 4 周 · 电路与振动', detail: 'RC/RL 一阶、RLC 与弹簧质量阻尼二阶，练建模和解释结果。' },
    ],
    sources: ['高等数学下册 · 微分方程', '电路（邱关源）一阶/二阶暂态', '理论力学 · 振动'],
    scope: '只保留一阶线性、二阶常系数、拉普拉斯解法和电路/振动应用；伯努利、全微分、欧拉方程等了解性内容不展开。',
  },
  {
    slug: 'circuits',
    title: '电路',
    short: '电路',
    tagline: '从等效化简到相量、暂态和 s 域，按「题型」而不是教材页码复习。',
    why: '专业核心课，和复变、微分方程直接联动。重点是网络定理、三要素法、相量功率三条主线。',
    priority: 'P0',
    status: 'planned',
    accent: 'sky',
    route: [],
    sources: [],
  },
  {
    slug: 'mechanics',
    title: '理论力学',
    short: '理论力学',
    tagline: '受力图 → 运动分析 → 动力学定理，先图后式。',
    why: '图形量大，靠「画对图」拿分。静力学、点的合成运动、平面运动、动能定理是四条主线。',
    priority: 'P1',
    status: 'planned',
    accent: 'lilac',
    route: [],
    sources: [],
  },
  {
    slug: 'physics',
    title: '大学物理（下）',
    short: '大物下',
    tagline: '电磁学与狭义相对论：先抓模型，再记公式。',
    why: '高斯面、安培环路、感应电动势、相对论运动学，都是「选对模型就成功一半」的题。',
    priority: 'P1',
    status: 'planned',
    accent: 'sun',
    route: [],
    sources: [],
  },
];

export const subjectBySlug = (slug: string) => subjects.find((s) => s.slug === slug);

export const IMPORTANCE_LABEL = {
  core: '核心',
  common: '常用',
  aware: '了解',
} as const;

export const STATUS_LABEL = {
  ready: '已上线',
  planned: '规划中',
} as const;

export async function getNotes(subject?: string): Promise<Note[]> {
  const all = await getCollection('notes', ({ data }) => !data.draft);
  return all
    .filter((n) => (subject ? n.data.subject === subject : true))
    .sort((a, b) => a.data.order - b.data.order);
}

/** 章节稳定 URL：/科目/章节/（withBase 会加上 GitHub Pages 前缀）。 */
export function notePath(note: Note): string {
  return withBase(`/${note.data.subject}/${note.data.slug}/`);
}

export function subjectPath(slug: string): string {
  return withBase(`/${slug}/`);
}

export function noteNeighbours(notes: Note[], current: Note): { prev?: Note; next?: Note } {
  const i = notes.findIndex((n) => n.id === current.id);
  if (i < 0) return {};
  return { prev: notes[i - 1], next: notes[i + 1] };
}
