# 通常版ポートフォリオ（pro/）

ゲーム版（リポジトリ直下、GitHub Pages）と同じコンテンツを、シンプルなデザインで見せるサイトです。

- 公開 URL（予定）: https://portfolio.tomocakezombie.workers.dev/
- 配信: Cloudflare Workers（静的ファイル + 必要なページだけその場で描画）
- フレームワーク: Astro 7 + `@astrojs/cloudflare` v15

ゲーム版とは独立した npm プロジェクトです（`package.json` と `node_modules` は別）。ゲーム版のビルドには影響しません。

## コマンド

`pro/` の中で実行します。

```bash
npm install
npm run dev        # 開発サーバー（http://localhost:4321）
npm run build      # ビルド（出力先は .cloudflare/output/。dist/ ではない）
npm run preview    # ビルド結果を Workers と同じ実行環境（workerd）で確認
npm run check      # 型チェック
npx cf deploy      # Cloudflare にデプロイ（cf auth login でログインしてから）
```

## 設定ファイル

| ファイル | 役割 |
|---|---|
| `astro.config.mjs` | Astro の設定。既定はすべてのページをビルド時に生成（SSG） |
| `cloudflare.config.ts` | Worker 名・互換性の日付・静的ファイルの扱い。`@astrojs/cloudflare` v15 からは `wrangler.jsonc` ではなくこのファイルを使う |
| `public/_headers` | 静的ファイルのレスポンスヘッダー（noindex・セキュリティ・キャッシュ） |

## ページの描画方式

- 既定はビルド時に HTML を生成します（SSG）。
- リクエストのたびに描画したいページだけ、ページの先頭に `export const prerender = false;` を書きます。
- すべてのページが静的なうちは、リクエストが Worker のコードを通らないので、Workers の無料枠（1日あたりのリクエスト数）を消費しません。

## コンテンツ

段階1では、ゲーム版の作品データ（`../src/pages/projects/_projects.mjs`）を `src/lib/legacy-content.ts` 経由で**読み取り専用**で使っています。ゲーム版だけの項目（`quest` など）はここで捨てています。

段階2で、両サイト共通のコンテンツの置き場所に移す予定です。

## 開発中の注意

- 検索エンジンに載らないよう、`_headers` の `X-Robots-Tag: noindex` と `<meta name="robots" content="noindex">` を付けています。正式公開のときに外し、共通コンテンツのページの canonical をゲーム版に向けます。
- `favicon.svg` / `favicon.ico` はゲーム版の `public/` からコピーしたものです。
