// 通常版だけで使う作品の補足情報（一行の説明・形態・分類・サムネイルの代替テキスト）
// 作品の本体（タイトル・説明・技術・動画など）はゲーム版の src/pages/projects/_projects.mjs にある。
// 段階2でコンテンツを共通化するときに、ここの項目も共通のデータへ移す。
//
// ここに並べた順番が、作品一覧と「前の作品 / 次の作品」の順番になる。
// サムネイルは src/assets/projects/<slug>.jpg に置く。

export const CATEGORIES = [
  { id: 'security', label: 'セキュリティ' },
  { id: 'web', label: 'Web' },
  { id: 'game', label: 'ゲーム' },
  { id: 'ctf', label: 'CTF運営' },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]['id'];

export interface ProjectMeta {
  slug: string;
  /** カードと詳細ページの見出しの下に出す一行の説明 */
  summary: string;
  /** 個人開発・授業・サークル など、どういう立場で作ったか */
  context: string;
  categories: CategoryId[];
  /** サムネイルの代替テキスト */
  thumbnailAlt: string;
  /** 関連するブログ記事の slug */
  relatedPosts?: string[];
}

export const projectMeta: ProjectMeta[] = [
  {
    slug: 'bulletin-board',
    summary: '攻撃を受けるたびに防御を増やした学内向け掲示板。約150台の IP からの分散攻撃にも対応しています。',
    context: '個人開発',
    categories: ['security', 'web'],
    thumbnailAlt: '学内掲示板の投稿画面',
    relatedPosts: ['campus-bulletin-board'],
  },
  {
    slug: 'sasutena',
    summary: '余剰食品と消費者をつなぐ Web アプリ。コーディングリーダーとして、考えられる対策をすべて組み込みました。',
    context: '授業 · 4人チーム',
    categories: ['security', 'web'],
    thumbnailAlt: 'SASUTENA のトップページ',
  },
  {
    slug: 'assist-ctf-4th',
    summary: '端末保守のスキルを楽しく身につける CTF。サーバー構築から問題作成、運営までを担当しました。',
    context: 'サークル · 構築・作問・運営',
    categories: ['security', 'ctf'],
    thumbnailAlt: 'Assist CTF 4th の問題一覧画面',
  },
  {
    slug: 'assist-ctf-3rd',
    summary: 'サークル向け CTF の競技サーバー構築と問題作成を担当。初めての作問に2か月ほどかけました。',
    context: 'サークル · 構築・作問',
    categories: ['security', 'ctf'],
    thumbnailAlt: 'Assist CTF 3rd の問題画面',
  },
  {
    slug: 'seat-display',
    summary: '学内の端末のログイン状況を Web に表示し、利用時間のランキングも出すシステム。',
    context: '3人チーム',
    categories: ['web'],
    thumbnailAlt: '学内座席表示システムの画面',
  },
  {
    slug: 'shopping-list',
    summary: 'チームで役割分担して作った、Django によるソフトウェア開発の練習作品。',
    context: '授業 · チーム',
    categories: ['web'],
    thumbnailAlt: 'ショッピングリストアプリの画面',
  },
  {
    slug: 'socket-shooting',
    summary: '2台の端末で対戦するシューティング。命中判定をサーバー側だけで行い、同期ズレを防いでいます。',
    context: '授業',
    categories: ['game'],
    thumbnailAlt: 'ソケット通信シューティングゲームの対戦画面',
  },
  {
    slug: 'alpenski',
    summary: '障害物を避け、旗の間をくぐりながら氷山を下るゲーム。三回ミスでゲームオーバー。',
    context: '授業',
    categories: ['game'],
    thumbnailAlt: 'Alpenski のタイトル画面',
  },
  {
    slug: 'minesweeper',
    summary: 'DxLib で作ったマインスウィーパー。クリアするとハムスターが喜びます。',
    context: '個人開発',
    categories: ['game'],
    thumbnailAlt: 'マインスウィーパーのタイトル画面',
  },
];

/** トップページに出す作品（セキュリティに関わるものを優先） */
export const TOP_PICKS = ['bulletin-board', 'sasutena', 'assist-ctf-4th', 'seat-display'];
