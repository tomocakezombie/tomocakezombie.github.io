import { defineConfig } from 'cf/config';

// Cloudflare Workers の設定（@astrojs/cloudflare v15 以降は wrangler.jsonc ではなくこのファイルを読む）
// 公開 URL: https://portfolio.tomocakezombie.workers.dev/
export default defineConfig({
  worker: {
    name: 'portfolio',
    // Workers の実行環境の動作を固定する日付。更新するときは変更点を確認してから上げる
    compatibilityDate: '2026-12-01',
    assets: {
      // 存在しないパスには dist/404.html を 404 で返す
      notFoundHandling: '404-page',
    },
  },
});
