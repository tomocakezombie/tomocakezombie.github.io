// ゲーム版の作品データと、通常版だけの補足情報（data/projects-meta.ts）を合わせる
import type { ImageMetadata } from 'astro';
import { legacyProjectList, parseDescription, posts, type DescriptionBlock, type Post } from './legacy-content';
import { CATEGORIES, projectMeta, type CategoryId } from '../data/projects-meta';

// ビルド時に読み込むメディア。どれも Vite が名前にハッシュを付けて /_astro/ に出力するので、
// 長期キャッシュ（_headers の immutable）が効く。
const thumbnails = import.meta.glob<ImageMetadata>('../assets/projects/*.jpg', { eager: true, import: 'default' });
const screenshots = import.meta.glob<ImageMetadata>('../../../public/assets/img/projects/**/*.{webp,png,jpg}', {
  eager: true,
  import: 'default',
});
const videos = import.meta.glob<string>('../../../public/assets/video/*.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
});

export interface Screenshot {
  image: ImageMetadata;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  context: string;
  categories: CategoryId[];
  /** 表示用に「（バックエンド）」などの補足を外した技術名 */
  techShort: string[];
  tech: string[];
  description: DescriptionBlock[];
  thumbnail: ImageMetadata | undefined;
  thumbnailAlt: string;
  videoUrl: string | undefined;
  screenshots: Screenshot[];
  github: string;
  demo: string;
  relatedPosts: Post[];
}

const pick = <T>(record: Record<string, T>, path: string, label: string): T | undefined => {
  const value = record[path];
  if (value === undefined) console.warn(`警告: ${label} が見つかりません（${path}）`);
  return value;
};

const metaBySlug = new Map(projectMeta.map((meta) => [meta.slug, meta]));
for (const meta of projectMeta) {
  if (!legacyProjectList.some((project) => project.slug === meta.slug)) {
    console.warn(`警告: data/projects-meta.ts の ${meta.slug} はゲーム版の作品データにありません`);
  }
}

// 補足情報の順番に並べ、補足情報がまだない作品は最後に回す
const order = (slug: string) => {
  const index = projectMeta.findIndex((meta) => meta.slug === slug);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
};

export const projects: Project[] = [...legacyProjectList]
  .sort((a, b) => order(a.slug) - order(b.slug))
  .map((project) => {
    const meta = metaBySlug.get(project.slug);
    if (!meta) console.warn(`警告: 作品 ${project.slug} の補足情報が data/projects-meta.ts にありません`);
    const description = parseDescription(project.slug, project.description);
    const firstParagraph = description.find((block): block is string => typeof block === 'string') ?? '';
    return {
      slug: project.slug,
      title: project.title,
      summary: meta?.summary ?? firstParagraph,
      context: meta?.context ?? '',
      categories: meta?.categories ?? [],
      techShort: [...new Set(project.tech.map((tech) => tech.replace(/（[^）]*）$/, '').trim()))],
      tech: project.tech,
      description,
      thumbnail: pick(thumbnails, `../assets/projects/${project.slug}.jpg`, `${project.slug} のサムネイル`),
      thumbnailAlt: meta?.thumbnailAlt ?? `${project.title} の画面`,
      videoUrl: project.videoFile
        ? pick(videos, `../../../public/assets/video/${project.videoFile}`, `${project.slug} の動画`)
        : undefined,
      screenshots: project.images.flatMap((image) => {
        const file = pick(screenshots, `../../../public/assets/img/projects/${image.file}`, `${project.slug} の画像`);
        return file ? [{ image: file, alt: image.alt, caption: image.caption ?? '' }] : [];
      }),
      github: project.github,
      demo: project.demo,
      relatedPosts: (meta?.relatedPosts ?? []).flatMap((slug) => posts.filter((post) => post.slug === slug)),
    };
  });

export const categories = CATEGORIES.map((category) => ({
  ...category,
  count: projects.filter((project) => project.categories.includes(category.id)).length,
}));

export const categoryLabel = (id: CategoryId) => CATEGORIES.find((category) => category.id === id)?.label ?? id;

/** カードの上に出す「個人開発 · Python · PHP · JavaScript」のような一行 */
export const projectMetaLine = (project: Project, techCount = 3) =>
  [project.context, ...project.techShort.slice(0, techCount)].filter(Boolean).join(' · ');
