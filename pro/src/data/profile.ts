// 通常版のトップに出すプロフィール（ゲーム版では src/pages/index.astro に直接書かれている）
// 段階2で共通のデータへ移す。

export const profile = {
  name: 'tomocakezombie',
  affiliation: '山梨大学 工学部 コンピュータ理工学科 4年',
  /** トップの大見出し。配列の要素ごとに改行する */
  headline: ['セキュリティを軸に、', 'Web とゲームをつくっています。'],
  intro:
    '情報処理安全確保支援士。学内掲示板の運営で受けた攻撃への防御や、サークルの CTF の構築・作問・運営に取り組んでいます。',
  description: '山梨大学 工学部 コンピュータ理工学科の学生 tomocakezombie のポートフォリオです。',
};

export const contactLinks = [
  { label: 'GitHub', href: 'https://github.com/tomocakezombie' },
  { label: 'X', href: 'https://x.com/kan1175423' },
  { label: 'メール', href: 'mailto:t23cs014@yamanashi.ac.jp' },
];
