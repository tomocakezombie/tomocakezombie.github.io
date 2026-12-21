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
npm run deploy     # Cloudflare にデプロイ（npx cf auth login でログインしてから）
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
- JS が必要な機能は Progressive Enhancement で作ります。HTML だけで使える形を先に作り、JS はそれを便利にするだけにします。
  - 作品の絞り込み（`src/components/ProjectBrowser.astro`）：分類ごとのページ `/projects/category/<id>/` をビルド時に生成し、ボタンはそこへのリンク。JS が動けば再読み込みせずにその場で切り替える。
  - デモ動画（`src/components/DemoVideo.astro`）：再生ボタンを押すまで動画を読み込まない。JS がなければボタンは動画ファイルへのリンクになる。
  - ブログのタグの絞り込み（`src/components/BlogBrowser.astro`）：作品と同じ仕組み（タグごとのページ `/blog/tags/<タグ>/`）。絞り込みの動きは `src/scripts/link-filter.ts` で共用している。ゲーム版の形の URL（`/blog/?tag=タグ`）で来た場合も、JS が動けばタグのページの URL に書き換える。
  - コードのコピーボタン（`src/components/CodeBlock.astro`）：JS がないと動かないので、JS が動いたときだけ表示する。コードの色付けはビルド時に行う。
  - コメント欄（`src/components/Comments.astro`、giscus）：画面に近づいてから外部のスクリプトを読み込む。ゲーム版と同じ設定（`data-mapping="pathname"`）なので、同じ記事には両サイトで同じコメントが出る。JS がなければ GitHub Discussions へのリンクを出す。
- 画像は `astro:assets` でビルド時に WebP に変換し、画面幅に合わせた複数サイズを出力します。画像・動画は `/_astro/` にハッシュ付きの名前で出力されるので、1年キャッシュ（immutable）が効きます。
- すべてのページが静的なうちは、リクエストが Worker のコードを通らないので、Workers の無料枠（1日あたりのリクエスト数）を消費しません。

## コンテンツ

段階1では、ゲーム版のコンテンツを `src/lib/legacy-content.ts` 経由で**読み取り専用**で使っています。ゲーム版だけの項目（`quest` など）はここで捨てています。

| 内容 | 元のデータ |
|---|---|
| 作品（タイトル・説明・技術・動画・スクリーンショット） | `../src/pages/projects/_projects.mjs`、`../public/assets/` |
| ブログ記事（本文・目次・画像） | `../src/pages/blog/_posts.mjs`、`../public/assets/img/blog/` |
| 実績（トップのハイライトは `highlight: true` の項目） | `../src/pages/achievements/_achievements.mjs` |
| プロフィール画像 | `../public/assets/img/about/profile.png` |
| 作品の説明の Markdown 変換 | `../src/components/markdown.mjs` |

通常版だけで使う情報は `src/data/` にあります。

| ファイル | 内容 |
|---|---|
| `src/data/projects-meta.ts` | 作品の一行の説明・形態・分類・表示順・トップに出す作品 |
| `src/data/profile.ts` | トップのプロフィールと連絡先 |
| `src/data/about.ts` | 自己紹介ページの内容（ゲーム版の `src/pages/about/index.astro` から写したもの） |
| `src/data/links.ts` | 外部リンクページの内容（ゲーム版の `src/pages/links/index.astro` から写したもの） |
| `src/assets/projects/<slug>.jpg` | 作品のサムネイル（デモ動画から切り出したもの） |

ゲーム版に作品を追加したときは、`projects-meta.ts` とサムネイルも追加します（ないとビルド時に警告が出て、作品は一覧の最後に並びます）。

自己紹介と外部リンクは、ゲーム版ではページに直接書かれているので、通常版に**写しています**（段階1の一時的な重複）。ゲーム版の自己紹介やリンク集を書き換えたら、`about.ts` / `links.ts` も合わせて直してください。段階2で共通のデータへ移します。

段階2で、両サイト共通のコンテンツの置き場所に移す予定です。

## 開発中の注意

- 検索エンジンに載らないよう、`_headers` の `X-Robots-Tag: noindex` と `<meta name="robots" content="noindex">` を付けています。正式公開のときに外します。同じ内容のページは `<link rel="canonical">` でゲーム版を正としています（`BaseLayout.astro`）。
- `favicon.svg` / `favicon.ico` はゲーム版の `public/` からコピーしたものです。
- 開発サーバーがゲーム版のファイルを読めるように、`astro.config.mjs` の `vite.server.fs.allow` で必要なフォルダだけを許可しています（リポジトリ全体は許可しない）。
