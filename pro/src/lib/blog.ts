import { posts } from './legacy-content';

/** タグごとの記事数（多い順、同数は名前順。ゲーム版と同じ並び） */
export const tags = (() => {
  const counts = new Map<string, number>();
  for (const post of posts) for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag, count]) => ({ tag, count }));
})();

/** タグのページの URL（日本語のタグはエンコードする） */
export const tagHref = (tag: string) => `/blog/tags/${encodeURIComponent(tag)}/`;
