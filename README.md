# tomocakezombie.github.io

山梨大学 工学部 コンピュータ理工学科の学生、tomocakezombie の個人ポートフォリオサイトです。
自己紹介、作品、実績、ブログ、外部リンクをまとめています。

同じコンテンツを、2つのデザインで公開しています。

| | ゲーム版（正） | 通常版 |
|---|---|---|
| URL | https://tomocakezombie.github.io/ | https://portfolio.tomocakezombie.workers.dev/ |
| デザイン | RPG 風 | 白黒を基調にしたシンプルなデザイン |
| ソース | リポジトリ直下（`src/`、`public/`） | `pro/` |
| 配信 | GitHub Pages | Cloudflare Workers |
| 説明 | このファイル | [pro/README.md](pro/README.md) |

- ゲーム版が正のサイトです。通常版の各ページは `<link rel="canonical">` でゲーム版の同じページを指し、検索エンジンには載せていません（noindex）。
- 両サイトの URL のパスは同じです（`/projects/bulletin-board/` など）。
- 両サイトのヘッダーと外部リンクのページに、もう一方のサイトへのリンクがあります。ヘッダーのリンクは、もう一方の同じページへ移ります（ゲーム版だけにある設定・きろくのページからは、通常版のトップへ）。もう一方の URL は、ゲーム版では `src/config/view.mjs` の `args.proSiteUrl`、通常版では `pro/src/lib/legacy-content.ts` の `GAME_SITE` に書いています。
- コンテンツの本体（作品・記事・実績・画像・動画）はゲーム版の側にあり、通常版はそれを読み取って表示します。

AI エージェントで作業するときの約束は [AGENTS.md](AGENTS.md) にまとめています。

## リポジトリの構成

```
src/                ゲーム版のソース（コンテンツの本体もここ）
├── pages/          ページ（URL になる）
│   ├── index.astro         トップ（連絡先もここ）
│   ├── about/              自己紹介
│   ├── projects/           作品（_projects.mjs が作品データ）
│   ├── achievements/       実績（_achievements.mjs が実績データ）
│   ├── blog/               ブログ（_posts.mjs と _posts.generated.mjs が記事データ）
│   ├── links/              外部リンク
│   ├── record/             きろく（ゲーム版だけ）
│   └── settings/           設定（ゲーム版だけ）
├── layouts/        共通レイアウト
├── components/     コンポーネント（markdown.mjs は通常版も使う）
├── config/         サイト設定（view.mjs など）
└── data/           ビルドや集計で作る JSON（GitHub の実績・健康データの集計値）

public/assets/      画像・動画・フォント・スタイル（画像と動画は通常版も使う）
build/              ビルドの前後に動くスクリプト
drafts/             ブログ記事の Markdown 下書き（中身は git に載らない。drafts/README.md を参照）
pro/                通常版（独立した npm プロジェクト）
.github/workflows/  ゲーム版のデプロイ
```

## 動作環境

- Node.js 22.23.4 以上（ゲーム版）、22.12 以上（通常版）

## ゲーム版のコマンド

リポジトリ直下で実行します。通常版のコマンドは [pro/README.md](pro/README.md) を参照してください。

```bash
npm install
npm run dev        # 開発サーバー（http://localhost:4321）
npm run build      # ビルド（出力先は dist/）。GitHub の実績の取得・SCSS の変換・stylelint も行う
npm run preview    # ビルド結果の確認
npm run drafts     # drafts/ の Markdown を記事データ（_posts.generated.mjs）に変換する
npm run health     # ヘルスケアの書き出しデータを集計する（下の「データの更新」を参照）
npm run watch      # SCSS を保存のたびに CSS に変換する
npm run stylelint  # CSS のチェック
```

## デプロイ

| サイト | いつ公開されるか | 仕組み |
|---|---|---|
| ゲーム版 | `main` に push したとき。ほかに毎日1回（日本時間 3:00、GitHub の実績を更新するため）と手動 | `.github/workflows/deploy.yml`（GitHub Actions → GitHub Pages） |
| 通常版 | `main` に push したときのうち、下の「監視パス」のファイルが変わったとき | Cloudflare Workers Builds（Cloudflare のダッシュボードで設定） |

通常版の監視パス（このどれかが変わると通常版がビルドされます）:

```
pro/*
src/pages/projects/_projects.mjs
src/pages/blog/*
src/pages/achievements/_achievements.mjs
src/components/markdown.mjs
public/assets/video/*
public/assets/img/projects/*
```

監視パスに入っていないファイル（たとえば `src/pages/about/index.astro`）だけを変えたときは、通常版は更新されません。通常版を更新したいときは、Cloudflare のダッシュボードから手動でビルドしてください。

## コンテンツの更新

### Claude Code のスキルを使う（推奨）

記事と作品の追加は、Claude Code のスキルで最初から最後まで行えます。内容を大まかに伝えると、過去の記事や作品に倣った案を出し、確認を取ってからファイルを作ります。両サイトのビルドで確かめ、ブランチへのコミット、push、プルリクエストの作成まで行います。**マージは自分で行います。**

| スキル | 使うとき | 定義 |
|---|---|---|
| `/new-post` | ブログ記事を追加・修正する | [.claude/skills/new-post/SKILL.md](.claude/skills/new-post/SKILL.md) |
| `/new-project` | 作品を追加・修正する（通常版のサムネイルと補足情報も作る） | [.claude/skills/new-project/SKILL.md](.claude/skills/new-project/SKILL.md) |

### 手作業で行う

何を変えたら、どこを直すかの一覧です。「通常版での作業」が「不要」のものは、ゲーム版のデータを直せば両サイトに反映されます。

| 変更内容 | ゲーム版で編集するもの | 通常版での作業 |
|---|---|---|
| ブログ記事の追加・修正 | `drafts/` の Markdown を書いて `npm run drafts`（手書きの記事は `src/pages/blog/_posts.mjs`） | 不要 |
| 記事の画像 | `public/assets/img/blog/` | 不要（ただし画像だけを差し替えたときは、通常版を手動でビルドする） |
| 作品の追加 | `src/pages/projects/_projects.mjs`、動画は `public/assets/video/`、画像は `public/assets/img/projects/` | `pro/src/data/projects-meta.ts` に1件追加し、サムネイル `pro/src/assets/projects/<slug>.jpg` を置く |
| 作品の説明・技術の修正 | `src/pages/projects/_projects.mjs` | 不要（一行の説明・形態・分類を変えるときは `projects-meta.ts`） |
| 実績 | `src/pages/achievements/_achievements.mjs`（`highlight: true` を付けると通常版のトップの「ハイライト」に出る） | 不要 |
| 自己紹介 | `src/pages/about/index.astro` | `pro/src/data/about.ts` を同じ内容に直す（#63 で共通化するまで） |
| 外部リンク | `src/pages/links/index.astro` | `pro/src/data/links.ts` を同じ内容に直す（#63 で共通化するまで） |
| 連絡先 | `src/pages/index.astro` | `pro/src/data/profile.ts` の `contactLinks` |
| プロフィール画像 | `public/assets/img/about/profile.png` | 不要（ただし画像だけを差し替えたときは、通常版を手動でビルドする） |
| 通常版のトップの見出し・紹介文、トップに出す作品 | — | `pro/src/data/profile.ts`、`pro/src/data/projects-meta.ts` の `TOP_PICKS` |
| サイト名・ページの登録 | `src/config/view.mjs` | — （ゲーム版だけ） |

### ブログのタグ

タグは `src/pages/blog/_tags.mjs` の6つから選びます。表記ゆれを防ぐため、一覧にないタグを付けた記事があると、ビルドが止まります。技術名（PHP、Astro など）はタグにせず、記事のサイト情報（`site.tech`）に書きます。

| タグ | 使うとき |
|---|---|
| セキュリティ | 攻撃・防御・脆弱性・資格・セキュリティキャンプなど |
| CTF | CTF への参加・作問・運営 |
| Web | Web サイト・Web アプリの制作 |
| ゲーム | ゲームの制作・遊んだゲーム |
| チーム開発 | チームでの開発・アルバイトでの開発 |
| 雑記 | 上に当てはまらない日記・感想 |

### コミットメッセージ

日本語で書きます。コンテンツを足したときは、次の形にします。

```
/blog/post/<slug> を追加
/projects/<slug> を追加
```

直したときは「を修正」にします。それ以外の変更は、`feat:` / `fix:` / `docs:` などを付けて内容を書きます。

### URL について

- 作品と記事の URL は `slug` から作られます（`/projects/<slug>/`、`/blog/post/<slug>/`）。公開した後は `slug` を変えないでください。外部からのリンクや、ブログのコメント（giscus はパスで記事を区別しています）が切れます。
- 新しいページを作るときは、両サイトで同じパスにします。

### データの更新

| データ | 更新のしかた |
|---|---|
| GitHub の実績（`src/data/github-stats.json`） | `npm run build` のたびに自動で取得します（取得できなかったときは前回の JSON を使います） |
| 健康データの集計値（`src/data/health-stats.json`） | iPhone のヘルスケアから書き出した `書き出したデータ.zip` をリポジトリ直下に置き、`npm run health` を実行します。**zip には健康データがまるごと入っているので、絶対に git に載せないでください**（`.gitignore` で除外しています）。JSON には集計した数値だけが入ります |

## 年1回の更新

依存しているツールのバージョンを、年に1回まとめて上げます。専用のブランチ（`yearly-update-YYYY`）で作業し、プルリクエストで確かめてから `main` に入れます。

1. 今のバージョンを記録する：`.github/workflows/deploy.yml` の `node-version` と Actions のバージョン、両方の `package.json` の依存。
2. 今のまま、両サイトがビルドできることを確かめる（リポジトリ直下で `npm run build`、`pro/` で `npm run check` と `npm run build`）。
3. 依存を上げる：リポジトリ直下と `pro/` のそれぞれで `npm outdated` を見て、`npm install <パッケージ>@latest` などで上げる。Astro のメジャーバージョンを上げるときは、公式の移行ガイドを読む。
4. `.github/workflows/deploy.yml` の `node-version` と、Actions（`actions/checkout`、`withastro/action`、`actions/deploy-pages`）のバージョンを上げる。Actions の実行結果に出る非推奨の警告も確かめる。
5. 通常版の `pro/cloudflare.config.ts` の `compatibilityDate` を新しい日付にする。
6. 両サイトがビルドできること、ゲーム版のプルリクエストの Actions が通ることを確かめて、マージする。

Node.js のセキュリティリリースが出たときは、年1回を待たずに `deploy.yml` の `node-version` を上げます（https://nodejs.org/en/blog/vulnerability ）。

## スタイルの編集（ゲーム版）

スタイルは `public/assets/scss/` の SCSS を編集します。`public/assets/css/` の CSS は自動で作られるので、直接編集しないでください。書き方の決まり（stylelint のルール）は [MEMO.md](MEMO.md) にあります。

```bash
bash build/sass-compile.sh   # CSS を一度だけ生成
npm run watch                # 保存のたびに自動生成
```

通常版のスタイルは、各コンポーネントの中に書いています（[pro/README.md](pro/README.md) を参照）。

## ライセンス・クレジット

- フォント [PixelMplus](https://github.com/itouhiro/PixelMplus) は M+ FONT LICENSE に従って再配布しています。ライセンス文は `public/assets/fonts/` に含まれています。
- 上記以外の文章・画像・作品は tomocakezombie が制作したものです。
