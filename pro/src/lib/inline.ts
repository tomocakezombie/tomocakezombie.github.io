// 文中の `コード`・[ラベル](URL)・**太字** を部品に分ける（規則はゲーム版の src/components/inline.mjs と同じ）
// HTML として埋め込まず、Inline.astro で要素として描画するので、本文に < などが含まれていても安全。
import { gameUrl } from './legacy-content';

export type InlineToken =
  | { type: 'text'; text: string }
  | { type: 'strong'; text: string }
  | { type: 'code'; text: string }
  | { type: 'link'; text: string; href: string; external: boolean };

const PATTERN = /`([^`\n]+)`|\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*([^*\n]+)\*\*/g;

// 通常版にもあるページ。これ以外のサイト内のパス（/record/ など）はゲーム版にだけある
const PRO_PATHS = ['/projects/', '/blog/', '/about/', '/achievements/', '/links/'];

// リンク先は http(s)・mailto・サイト内のパス・ページ内リンクだけを許す（javascript: などは文字として出す）
const resolveHref = (href: string): { href: string; external: boolean } | undefined => {
  if (/^https?:\/\//.test(href)) return { href, external: true };
  if (href.startsWith('mailto:') || href.startsWith('#')) return { href, external: false };
  if (href.startsWith('/')) {
    return href === '/' || PRO_PATHS.some((path) => href.startsWith(path))
      ? { href, external: false }
      : { href: gameUrl(href), external: true };
  }
  return undefined;
};

export const tokenizeInline = (source: string): InlineToken[] => {
  const tokens: InlineToken[] = [];
  let last = 0;
  for (const match of source.matchAll(PATTERN)) {
    if (match.index > last) tokens.push({ type: 'text', text: source.slice(last, match.index) });
    const [whole, code, label, href, strong] = match;
    if (code !== undefined) tokens.push({ type: 'code', text: code });
    else if (strong !== undefined) tokens.push({ type: 'strong', text: strong });
    else {
      const resolved = resolveHref(href!);
      tokens.push(resolved ? { type: 'link', text: label!, ...resolved } : { type: 'text', text: whole });
    }
    last = match.index + whole.length;
  }
  if (last < source.length) tokens.push({ type: 'text', text: source.slice(last) });
  return tokens;
};

/** 書式の記号を外した文字列（見出しや meta description 用） */
export const plainText = (source: string) =>
  tokenizeInline(source)
    .map((token) => token.text)
    .join('');
