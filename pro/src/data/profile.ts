// 通常版のトップに出すプロフィール（ゲーム版では src/pages/index.astro に直接書かれている）
// 段階2で共通のデータへ移す。

export const profile = {
  name: 'tomocakezombie',
  affiliation: '山梨大学 工学部 コンピュータ理工学科 4年',
  /**
   * トップの大見出し。外側の配列の要素ごとに改行し、内側の文節の区切りでだけ折り返す
   * （ブラウザの自動判定 word-break: auto-phrase は「つよつよ」を正しく区切れないため）
   */
  headline: [['つよつよ', 'セキュリティ', 'エンジニアを'], ['目指す', '学生']],
  intro:
    '情報処理安全確保支援士。学内掲示板の運営で受けた攻撃への防御や、サークルの CTF の構築・作問・運営に取り組んでいます。',
  description: '山梨大学 工学部 コンピュータ理工学科の学生 tomocakezombie のポートフォリオです。',
};

export interface ContactLink {
  label: string;
  /** 省略すると、リンクにせず文字だけを出す（準備中のもの） */
  href?: string;
}

export const contactLinks: ContactLink[] = [
  { label: 'GitHub', href: 'https://github.com/tomocakezombie' },
  { label: 'X', href: 'https://x.com/kan1175423' },
  // メールは一旦リンクにしない（2026-12-21 決定。アドレスも HTML に出さない）
  { label: 'メール' },
];
