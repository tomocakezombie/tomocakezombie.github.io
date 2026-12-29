# 通常版ポートフォリオ（pro/）

ゲーム版（リポジトリ直下、GitHub Pages）と同じコンテンツを、白黒を基調にしたシンプルなデザインで見せるサイトです。

- URL: https://portfolio.tomocakezombie.workers.dev/
- 配信: Cloudflare Workers（今はすべてのページが静的ファイル）
- フレームワーク: Astro 7 + `@astrojs/cloudflare` v15
- リポジトリ全体の説明と、コンテンツを変えるときの一覧は [../README.md](../README.md) にあります。

ゲーム版とは独立した npm プロジェクトです（`package.json` と `node_modules` は別）。ゲーム版のビルドには影響しません。

## コマンド

`pro/` の中で実行します。

```bash
npm install
npm run dev        # 開発サーバー（http://localhost:4321）
npm run check      # 型チェック
npm run build      # ビルド（出力先は .cloudflare/output/。dist/ ではない）
npm run preview    # ビルド結果を Workers と同じ実行環境（workerd）で確認
npm run deploy     # 手元から Cloudflare にデプロイ（普段は使わない。下の「デプロイ」を参照）
```

## デプロイ

`main` に push すると、Cloudflare の Workers Builds が自動でビルドしてデプロイします。設定は Cloudflare のダッシュボード（portfolio → 設定 → ビルド）にあります。

| 項目 | 値 |
|---|---|
| ルートディレクトリ | `pro` |
| ビルドコマンド | `npx cf build` |
| デプロイコマンド | `npx cf deploy --prebuilt` |
| 本番ブランチ | `main` |
| 監視パス | [../README.md](../README.md) の「デプロイ」を参照 |

監視パスに入っていないファイルだけを変えたときは、ビルドが始まりません。ダッシュボードから手動でビルドしてください。

通常版が新しくゲーム版のファイルを読むようにしたときは、そのファイルを監視パスに追加します（追加はダッシュボードで行います）。

## ページ

| URL | ファイル | 内容 |
|---|---|---|
| `/` | `src/pages/index.astro` | 見出し・紹介文・ハイライト（実績）・作品4件・最新の記事3件 |
| `/projects/` | `src/pages/projects/index.astro` | 作品一覧と分類の絞り込み |
| `/projects/category/<id>/` | `src/pages/projects/category/[category].astro` | 分類ごとの作品一覧（絞り込みの JS がないときの行き先） |
| `/projects/<slug>/` | `src/pages/projects/[slug].astro` | 作品詳細 |
| `/about/` | `src/pages/about/index.astro` | 自己紹介 |
| `/achievements/` | `src/pages/achievements/index.astro` | 実績 |
| `/blog/` | `src/pages/blog/index.astro` | 記事一覧とタグの絞り込み |
| `/blog/tags/<タグ>/` | `src/pages/blog/tags/[tag].astro` | タグごとの記事一覧 |
| `/blog/post/<slug>/` | `src/pages/blog/post/[slug].astro` | 記事 |
| `/links/` | `src/pages/links/index.astro` | 外部リンク |

ヘッダー・フッター・共通の CSS は `src/layouts/BaseLayout.astro` にあります。

## ページの描画方式

- すべてのページをビルド時に HTML にしています（SSG）。リクエストのたびに描画したいページができたら、ページの先頭に `export const prerender = false;` を書きます。
- JS が必要な機能は Progressive Enhancement で作ります。HTML だけで使える形を先に作り、JS はそれを便利にするだけにします。
  - 作品の絞り込み（`src/components/ProjectBrowser.astro`）：分類ごとのページをビルド時に作り、ボタンはそこへのリンクにする。JS が動けば、再読み込みせずにその場で切り替える。
  - ブログのタグの絞り込み（`src/components/BlogBrowser.astro`）：作品と同じ仕組み。絞り込みの動きは `src/scripts/link-filter.ts` で共用している。ゲーム版の形の URL（`/blog/?tag=タグ`）で来た場合も、JS が動けばタグのページの URL に置き換える。
  - デモ動画（`src/components/DemoVideo.astro`）：作品のページを開くと、音なし・繰り返しで自動再生する（`autoplay muted loop playsinline`）。代わりに転送量は増える（重い作品で 800KB 程度）。読み込むまでは WebP のポスター画像を出すので、レイアウトはずれない。「視差効果を減らす」の設定では止めておき、本人が再生ボタンで動かせる。
  - カルーセル（`src/components/Carousel.astro`）：トップの注目の作品（6秒ごとに切り替え）と、作品のページのスクリーンショット（自動では切り替えない）。中身は横にスクロールできる `<ul>` なので、JS がなくてもスワイプやスクロールで全部見られる。JS が動けば、前へ・次へ・何枚目かのボタンと、自動の切り替えの停止ボタンを出す。自動の切り替えは、マウスを重ねている間・フォーカスがある間・画面の外にある間・タブが裏にある間は止まる。「視差効果を減らす」の設定では、最初は止めておく。
  - コードのコピーボタン（`src/components/CodeBlock.astro`）：JS が動いたときだけ表示する。コードの色付けはビルド時に行う。
  - ページの先頭に戻るボタン（`src/components/BackToTop.astro`）：中身は `<a href="#top">` のリンクなので、JS がなくても動く（そのときは常に表示）。JS が動けば、1画面ぶんスクロールするまで隠し、押すとなめらかにスクロールしてフォーカスも先頭に移す。「視差効果を減らす」の設定では一瞬で移動する。
  - コメント欄（`src/components/Comments.astro`、giscus）：画面に近づいてから外部のスクリプトを読み込む。ゲーム版と同じ設定（`data-mapping="pathname"`）なので、同じ記事には両サイトで同じコメントが出る。JS がなければ GitHub Discussions へのリンクを出す。
- 画像は `astro:assets` でビルド時に WebP に変換し、画面幅に合わせた複数のサイズを出力します。画像・動画は `/_astro/` にハッシュ付きの名前で出力されるので、1年のキャッシュ（immutable）が効きます。
- すべてのページが静的なうちは、リクエストが Worker のコードを通らないので、Workers の無料枠（1日あたりのリクエスト数）を消費しません。

## コンテンツ

ゲーム版のコンテンツを、`src/lib/legacy-content.ts` 経由で**読み取り専用**で使っています。ゲーム版だけの項目（`quest` など）はここで捨てています。ゲーム版のデータの形を変えたときは、このファイルも直します。

| 内容 | 元のデータ（ゲーム版） |
|---|---|
| 作品（タイトル・説明・技術・動画・スクリーンショット） | `../src/pages/projects/_projects.mjs`、`../public/assets/video/`、`../public/assets/img/projects/` |
| ブログ記事（本文・目次・画像） | `../src/pages/blog/_posts.mjs`（`_posts.generated.mjs` を含む）、`../public/assets/img/blog/` |
| 実績（トップのハイライトは `highlight: true` の項目） | `../src/pages/achievements/_achievements.mjs` |
| プロフィール画像 | `../public/assets/img/about/profile.png` |
| 作品の説明の Markdown 変換 | `../src/components/markdown.mjs` |

通常版だけで使う情報は `src/data/` にあります。

| ファイル | 内容 |
|---|---|
| `src/data/projects-meta.ts` | 作品の一行の説明・形態・分類・サムネイルの代替テキスト・関連記事。並べた順番が作品一覧と「前の作品 / 次の作品」の順番になる。`TOP_PICKS` はトップに出す4件 |
| `src/assets/projects/<slug>.jpg` | 作品のサムネイル（デモ動画から切り出したもの。幅 960px 程度） |
| `src/data/profile.ts` | トップの見出し・紹介文と連絡先。見出しは文節ごとに区切って書く（その位置でだけ折り返す）。連絡先は `href` を省くと「準備中」として文字だけを出す |
| `src/data/about.ts` | 自己紹介ページの内容（ゲーム版の `src/pages/about/index.astro` から写したもの） |
| `src/data/links.ts` | 外部リンクページの内容（ゲーム版の `src/pages/links/index.astro` から写したもの） |

- ゲーム版に作品を追加したときは、`projects-meta.ts` とサムネイルも追加します。ないと、ビルド時に警告が出て、作品は一覧の最後に並びます。
- 自己紹介と外部リンクは、ゲーム版ではページに直接書かれているので、通常版に**写しています**（一時的な重複）。ゲーム版を書き換えたら、`about.ts` / `links.ts` も同じ内容に直してください。両サイトで共通のデータにする作業は #63 で進めます。

## デザインの方針

- 白黒と灰色だけを使い、余白・文字の大きさ・太さで情報をまとめます。ダークモードにも対応しています（`prefers-color-scheme`）。
- 色・書体・余白の変数と、共通のクラスは `src/layouts/BaseLayout.astro` にあります。
  - `.meta`：日付・分類・補足などのメタ情報（13px・灰色・数字の幅をそろえる）
  - `.tag-list`：技術や分類のタグ
  - `.muted`：補足の文字色
- ページの幅は2種類です。一覧のページ（トップ・作品・ブログ・実績・外部リンク）はヘッダーと同じ広い幅、読むページ（ブログ記事・作品の詳細・自己紹介）は `<BaseLayout width="narrow">` で 720px の列を画面の中央に置きます。文字は左揃えのままにします。
- 次の表現は使いません（見直しの結果、外したもの）。
  - 等幅フォントで字間を広げた小見出し（等幅フォントはコードだけに使う）
  - 01 / 02 のような飾りの番号
  - 情報を枠や縦線で囲むこと（余白で区切る）
  - 13px より小さい文字
- 先頭に戻るボタンのアイコンは `src/components/BackToTopIcon.astro` にあります。自作のアイコンに差し替えるときは、このファイルの `<svg>` だけを入れ替えます（正方形の viewBox、色は `currentColor`）。
- 幅 390px（スマホ）で横にはみ出さないことと、JS を無効にしても読めることを確認します。

## 開発中の注意

- 検索エンジンに載らないよう、`public/_headers` の `X-Robots-Tag: noindex` と `<meta name="robots" content="noindex">` を付けています。同じ内容のページは `<link rel="canonical">` でゲーム版を正としています（`BaseLayout.astro`）。
- `public/_headers` には、セキュリティ関係のヘッダーと、`/_astro/` の長期キャッシュの設定もあります。
- `favicon.svg` / `favicon.ico` は、ゲーム版の `public/` からコピーしたものです。
- 開発サーバーがゲーム版のファイルを読めるように、`astro.config.mjs` の `vite.server.fs.allow` で必要なフォルダだけを許可しています。リポジトリ全体は許可しません（リポジトリ直下には git に載せない個人のデータが置かれることがあるため）。
