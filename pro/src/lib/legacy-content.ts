// ゲーム版のコンテンツを読み取り専用で使う（段階1の一時的な仕組み）
// 段階2で共通のコンテンツパッケージへ移したら、このファイルは消す。
// ゲーム版だけの項目（quest・featured など）はここで捨て、通常版で使う項目だけを返す。
import { projects as legacyProjects } from '../../../src/pages/projects/_projects.mjs';
import { posts as legacyPosts } from '../../../src/pages/blog/_posts.mjs';
import {
  certifications as legacyCertifications,
  languages as legacyLanguages,
  programs as legacyPrograms,
  ctfs as legacyCtfs,
  hackathons as legacyHackathons,
} from '../../../src/pages/achievements/_achievements.mjs';
import { parseMarkdown } from '../../../src/components/markdown.mjs';

/** ゲーム版の URL。通常版と同じパスに対応するページがある */
export const GAME_SITE = 'https://tomocakezombie.github.io';

/** ゲーム版の同じパスの URL */
export const gameUrl = (path: string) => new URL(path, GAME_SITE).href;

// ---- 作品 ----

export interface LegacyImage {
  /** public/assets/img/projects/ からのパス */
  file: string;
  alt: string;
  caption?: string;
}

export interface LegacyProject {
  slug: string;
  title: string;
  /** Markdown（段落・入れ子の箇条書き・**太字** など） */
  description: string;
  /** public/assets/video/ のファイル名。なければ空文字 */
  videoFile: string;
  images: LegacyImage[];
  tech: string[];
  github: string;
  demo: string;
}

type RawProject = Partial<LegacyProject> & { slug: string; title: string };

export const legacyProjectList: LegacyProject[] = (legacyProjects as RawProject[]).map((project) => ({
  slug: project.slug,
  title: project.title,
  description: project.description ?? '',
  videoFile: project.videoFile ?? '',
  images: project.images ?? [],
  tech: project.tech ?? [],
  github: project.github ?? '',
  demo: project.demo ?? '',
}));

// ---- 説明文の Markdown ----

/** 箇条書きの項目。文字列（末端）か、子の箇条書きを持つ項目 */
export type ListItem = string | { text: string; list: ListBlock };
export interface ListBlock {
  type?: 'list';
  ordered?: boolean;
  items: ListItem[];
}
/** 段落（文字列）か箇条書き。ほかの種類（見出し・表など）は作品の説明では使っていない */
export type DescriptionBlock = string | (ListBlock & { type: 'list' });

export const parseDescription = (slug: string, markdown: string): DescriptionBlock[] =>
  parseMarkdown(markdown, (message: string) => console.warn(`警告 projects/${slug}: ${message}`)) as DescriptionBlock[];

// ---- ブログ ----

/** 記事の本文のブロック（ゲーム版の src/components/PostBlocks.astro と同じ形） */
export type BlogBlock =
  | string
  | { type: 'heading'; text: string; level?: number; id?: string }
  | (ListBlock & { type: 'list' })
  | { type: 'problem'; blocks: BlogBlock[] }
  | { type: 'code'; code: string; lang?: string }
  | { type: 'table'; header: string[]; rows: string[][] }
  | { type: 'image'; src: string; alt?: string; caption?: string }
  | { type: 'link'; label: string; url: string };

export interface PostSite {
  name: string;
  url?: string;
  role?: string;
  period?: string;
  tech?: string[];
}

export interface Post {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  tags: string[];
  description: string;
  url: string;
  /** 制作・執筆に携わったサイトの情報 */
  site?: PostSite;
  /** 「このページについて」の枠 */
  intro: BlogBlock[];
  /** 目次（大見出しへのリンク） */
  toc: { id: string; text: string }[];
  body: BlogBlock[];
}

// 記事の分類には使っているが、読む人に見せる意味のないタグ
const HIDDEN_TAGS = new Set(['md']);

type RawPost = Partial<Post> & { slug: string; title: string; date: string };

/** 新しい順 */
export const posts: Post[] = (legacyPosts as RawPost[])
  .map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    tags: (post.tags ?? []).filter((tag) => !HIDDEN_TAGS.has(tag)),
    description: post.description ?? '',
    url: `/blog/post/${post.slug}/`,
    site: post.site,
    intro: post.intro ?? [],
    toc: post.toc ?? [],
    body: post.body ?? [],
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

// ---- 実績 ----

export interface Certification {
  name: string;
  year: string;
  /** done: 取得済み / plan: 受験予定 */
  status: 'done' | 'plan';
  note?: string;
  highlight?: boolean;
}
export interface Language {
  name: string;
  year: string;
  score: string;
}
export interface Program {
  name: string;
  year: string;
  label: string;
  highlight?: boolean;
}
/** CTF とハッカソン（同じ形） */
export interface EventRecord {
  name: string;
  year: string;
  rank: string;
  team?: string;
  scale?: string;
  work?: string;
  role?: string;
  details: string[];
  links: { label: string; url: string }[];
  highlight?: boolean;
}

type RawEvent = Partial<EventRecord> & { name: string; year: string; rank: string };
const toEvent = (item: RawEvent): EventRecord => ({ ...item, details: item.details ?? [], links: item.links ?? [] });

export const certifications = legacyCertifications as Certification[];
export const languages = legacyLanguages as Language[];
export const programs = legacyPrograms as Program[];
export const ctfs = (legacyCtfs as RawEvent[]).map(toEvent);
export const hackathons = (legacyHackathons as RawEvent[]).map(toEvent);

// ---- トップのハイライト ----

export interface Highlight {
  /** 2025年度 など */
  year: string;
  /** 合格・修了・1位 など、大きく出す結果 */
  result: string;
  name: string;
}

/** ゲーム版で highlight: true を付けた実績（資格 → 研修 → CTF の順） */
export const highlights: Highlight[] = [
  ...certifications
    .filter((item) => item.highlight && item.status === 'done')
    // 「（SC）」のような略称は外す
    .map((item) => ({ year: item.year, result: '合格', name: item.name.replace(/（[A-Z]+）$/, '') })),
  ...programs.filter((item) => item.highlight).map((item) => ({ year: item.year, result: item.label, name: item.name })),
  ...ctfs
    .filter((item) => item.highlight)
    // 「1位 / 2人チーム」の順位だけを出す
    .map((item) => ({ year: item.year, result: item.rank.split('/')[0]!.trim(), name: item.name })),
];
