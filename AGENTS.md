# AGENTS.md

このリポジトリで作業する AI エージェント向けの約束です。リポジトリの構成とコマンドは [README.md](README.md)、通常版の詳細は [pro/README.md](pro/README.md) を読んでください。

## 前提

- 同じコンテンツを2つのサイトで公開しています。ゲーム版（リポジトリ直下、GitHub Pages）が正で、通常版（`pro/`、Cloudflare Workers）はゲーム版のデータを読み取って表示します。
- ゲーム版は公開中のサイトです。`main` に入った変更は、そのまま公開されます。
- 回答・コミットメッセージ・コード内のコメントは日本語で書きます。

## 必ず守ること

1. **ゲーム版を壊さない。** `src/` と `public/` を変えたら、リポジトリ直下で `npm run build` が通ることを確かめる。通常版のための変更でゲーム版のファイルを書き換えるときは、見た目と動きが変わらないようにする。
2. **公開済みの URL を変えない。** 作品と記事の `slug` は変えない。ページを消したり移したりしない。新しいページは両サイトで同じパスにする。
3. **自動で作られるファイルを直接編集しない。**

   | ファイル | 元になるもの |
   |---|---|
   | `public/assets/css/` | `public/assets/scss/`（`bash build/sass-compile.sh` で変換） |
   | `src/pages/blog/_posts.generated.mjs` | `drafts/*.md`（`npm run drafts` で変換） |
   | `src/data/github-stats.json` | `npm run build` が GitHub から取得 |
   | `src/data/health-stats.json` | `npm run health` が集計 |

   `drafts/` の Markdown は git に載っていません。手元に元の Markdown がない記事を直す必要があるときは、作業を始める前にユーザーに確認する。
4. **個人の情報を載せない。**
   - `書き出したデータ.zip`、`export.zip`、`apple_health_export/` は絶対にコミットしない（健康データがまるごと入っている）。コミットする前に `git status` で確認する。
   - 学籍番号、学内のホスト名、学内関係者だけが使う URL を、新しく書き加えない（#37）。
   - 連絡先のメールは `tomocakezombie@gmail.com`。大学のアドレスは使わない。
5. **通常版とゲーム版の両方に関わる変更では、両方を確かめる。** ゲーム版のデータの形（`_projects.mjs`、`_posts.mjs`、`_achievements.mjs`、`markdown.mjs`）を変えたら、`pro/src/lib/legacy-content.ts` も合わせて直し、両方のビルドを通す。
6. **作業はブランチで行う。** `main` に直接コミット・push しない。コミット、push、プルリクエストの作成は、ユーザーに頼まれたとき（下のスキルを使うときを含む）だけ行う。**マージはユーザーが行う。**
7. **ブログのタグは決めた一覧から選ぶ。** 一覧は `src/pages/blog/_tags.mjs`。新しいタグは、ユーザーに確認してから足す。

## コンテンツを変えるときの手順

記事と作品の追加・修正には、スキルを使う。スキルには、確認の取り方からプルリクエストの作成までの手順が書いてある。

| スキル | 使うとき |
|---|---|
| `.claude/skills/new-post/SKILL.md`（`/new-post`） | ブログ記事を追加・修正する |
| `.claude/skills/new-project/SKILL.md`（`/new-project`） | 作品を追加・修正する |

どちらのスキルでも、次のことを守る。

- ファイルを作る前に、案（メタ情報と本文の全体）を見せてユーザーの確認を取る。
- ユーザーが書いていない事実（経験・数字・成果）を作らない。
- コミットメッセージは `/blog/post/<slug> を追加`、`/projects/<slug> を追加` の形（直したときは「を修正」）。

どのファイルを直すかの一覧は、README の「コンテンツの更新」にあります。種類ごとの手順と注意点は次のとおりです。

### ブログ記事

1. `drafts/` に Markdown を書き、`npm run drafts` で `_posts.generated.mjs` を更新する（書き方は `drafts/README.md`）。手書きの記事は `src/pages/blog/_posts.mjs` に追加する。
2. 画像は `public/assets/img/blog/` に置く。
3. 通常版での作業は不要（記事データは監視パスに入っているので、`main` に入れば通常版もビルドされる）。
4. 確認：ゲーム版の `/blog/` と記事のページ、通常版の `/blog/` と記事のページ。

### 作品の追加

1. `src/pages/projects/_projects.mjs` に作品を追加する（書き方はファイル内のコメント）。動画は `public/assets/video/`、スクリーンショットは `public/assets/img/projects/` に置く。
2. `pro/src/data/projects-meta.ts` に1件追加する（`slug`・`summary`・`context`・`categories`・`thumbnailAlt`、あれば `relatedPosts`）。並べる位置が一覧での順番になる。
3. サムネイルを `pro/src/assets/projects/<slug>.jpg` に置く。デモ動画から切り出すときの例：

   ```bash
   ffmpeg -ss 12 -i public/assets/video/<動画>.mp4 -frames:v 1 -vf "scale=960:-2" -q:v 3 pro/src/assets/projects/<slug>.jpg
   ```

4. 確認：通常版のビルドで「補足情報が data/projects-meta.ts にありません」などの警告が出ていないこと。

### 作品の説明・実績の修正

- ゲーム版のデータ（`_projects.mjs` / `_achievements.mjs`）を直せば、両サイトに反映される。
- 通常版のトップの「ハイライト」に出すかどうかは、実績の `highlight: true` で決まる。
- 作品の一行の説明・形態・分類は、通常版の `projects-meta.ts` にある。

### 自己紹介・外部リンク・連絡先

- これらはまだ両サイトで別々に持っている（#63 で共通化するまで）。片方だけを直さない。

  | 内容 | ゲーム版 | 通常版 |
  |---|---|---|
  | 自己紹介 | `src/pages/about/index.astro` | `pro/src/data/about.ts` |
  | 外部リンク | `src/pages/links/index.astro` | `pro/src/data/links.ts` |
  | 連絡先 | `src/pages/index.astro` | `pro/src/data/profile.ts` |

  ただし、外部リンクの「このポートフォリオ」だけは、両サイトでお互いを指す（ゲーム版には通常版を、通常版にはゲーム版を載せる）。

- `src/pages/about/` と `src/pages/links/` は通常版の監視パスに入っていない。ゲーム版だけを変えた場合は、通常版は自動でビルドされない。通常版の `pro/src/data/` も直せば、そちらの変更でビルドされる。

### 通常版が新しくゲーム版のファイルを読むようにしたとき

- Cloudflare の監視パスに、そのファイルを追加する必要がある。追加はダッシュボードで行うので、ユーザーに伝える。
- README の「デプロイ」にある監視パスの一覧も更新する。

## 確認のコマンド

| 対象 | コマンド |
|---|---|
| ゲーム版 | リポジトリ直下で `npm run build` |
| 通常版 | `pro/` で `npm run check` と `npm run build` |

見た目を変えたときは、通常版の [pro/README.md](pro/README.md) の「デザインの方針」に従い、次も確かめる。

- 幅 390px で横にはみ出さない
- JS を無効にしても内容を読める
- Lighthouse のアクセシビリティが下がっていない

## ドキュメントの更新

構成・コマンド・コンテンツの置き場所を変えたら、README.md、pro/README.md、drafts/README.md、このファイル、スキル（`.claude/skills/`）のうち関係するものを同じブランチで更新する。タグの一覧を変えたときは、`_tags.mjs`、README、drafts/README.md、`new-post` スキルの一覧をそろえる。
