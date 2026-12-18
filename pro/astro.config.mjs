// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// 通常版ポートフォリオ（Cloudflare Workers で配信）
// 既定ではすべてのページをビルド時に生成する（SSG）。
// その場で描画したいページだけ `export const prerender = false;` を書く。
export default defineConfig({
  site: 'https://portfolio.tomocakezombie.workers.dev',
  // ゲーム版と URL の形をそろえる（/about/ のように末尾にスラッシュを付ける）
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  // セッションは使わない（使うと Cloudflare KV が自動で作られるため）
  session: false,
  adapter: cloudflare({
    // 画像はビルド時に変換する（実行時に Cloudflare Images の設定を必要としない）
    imageService: 'compile',
  }),
});
