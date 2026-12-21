// 外部リンクページの内容
// ゲーム版では src/pages/links/index.astro に直接書かれているので、ここに写している（段階1の一時的な重複）。
// ゲーム版のリンク集を書き換えたら、ここも合わせて直す。段階2で共通のデータへ移す。

export interface LinkEntry {
  title: string;
  href: string;
  /** 開発・所属・学内 などの分類 */
  label: string;
  /** 確認した日（YYYY/MM/DD）。省略可 */
  date?: string;
}

export const linksLead = 'GitHub や所属サークル，学内サイトなど，わたしに関係するリンクをまとめています．';

export const linkGroups: { title: string; links: LinkEntry[] }[] = [
  {
    title: '開発・外部サービス',
    links: [
      { title: 'GitHub（ソースコード・リポジトリ）', href: 'https://github.com/tomocakezombie', label: '開発', date: '2026/06/10' },
    ],
  },
  {
    title: '大学・サークル',
    links: [
      {
        title: '学内計算機システム・保守運用サークル',
        href: 'https://www.kki.yamanashi.ac.jp/~assist/assist_activity/',
        label: '所属',
        date: '2026/06/10',
      },
      { title: '学内で作成した個人サイト（学内関係者専用）', href: 'https://lww.kki.yamanashi.ac.jp/~t23cs014/', label: '開発' },
      { title: '学内計算機システムトップページ', href: 'https://lww.kki.yamanashi.ac.jp/', label: '学内' },
      { title: '学内計算機システムについての情報サイト', href: 'https://www.kki.yamanashi.ac.jp/', label: '学内' },
    ],
  },
];
