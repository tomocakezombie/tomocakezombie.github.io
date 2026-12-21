// 絞り込みリンクの Progressive Enhancement（作品の分類・ブログのタグで共用）
//
// HTML の約束:
//   - 絞り込みのボタンは、絞り込んだ結果のページへの普通のリンク <a data-filter="値" data-title="ページ名">
//     （JS がなければ、そのページへ移動して絞り込む）
//   - 絞り込む対象には data-filter-values='["値", ...]'（JSON の配列）。今の絞り込みに合わないものは hidden
//   - 件数の表示に data-filter-status（aria-live で読み上げる）
// JS が動けば、リンクの移動を止めてその場で hidden を付け外しし、URL とタイトルだけ書き換える。

/** すべてを表す値 */
export const ALL = 'all';

export function enhanceLinkFilter(root: HTMLElement) {
  const links = [...root.querySelectorAll<HTMLAnchorElement>('a[data-filter]')];
  const items = [...root.querySelectorAll<HTMLElement>('[data-filter-values]')];
  const status = root.querySelector<HTMLElement>('[data-filter-status]');
  const siteName = document.title.split(' - ').pop();

  const apply = (value: string) => {
    let count = 0;
    for (const item of items) {
      const values: string[] = JSON.parse(item.dataset.filterValues ?? '[]');
      const visible = value === ALL || values.includes(value);
      item.hidden = !visible;
      if (visible) count += 1;
    }
    for (const link of links) {
      if (link.dataset.filter === value) {
        link.setAttribute('aria-current', 'page');
        document.title = `${link.dataset.title} - ${siteName}`;
      } else {
        link.removeAttribute('aria-current');
      }
    }
    if (status) status.textContent = `${count} 件`;
  };

  /** 値を選ぶ。history が push なら履歴を1つ増やし、replace なら今の履歴を書き換える */
  const select = (value: string, history: 'push' | 'replace' = 'push') => {
    const link = links.find((item) => item.dataset.filter === value);
    if (!link) return;
    if (history === 'push') window.history.pushState(null, '', link.href);
    else window.history.replaceState(null, '', link.href);
    apply(value);
  };

  root.addEventListener('click', (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[data-filter]');
    // 新しいタブで開く操作（Ctrl / ⌘ クリックなど）は、普通のリンクとして扱う
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.getAttribute('aria-current') !== 'page') select(link.dataset.filter ?? ALL);
  });

  // ブラウザの「戻る」「進む」。日本語のタグは URL エンコードされるので、デコードして比べる
  const decodedPath = (url: string) => decodeURIComponent(new URL(url, location.href).pathname);
  addEventListener('popstate', () => {
    const link = links.find((item) => decodedPath(item.href) === decodedPath(location.href));
    apply(link?.dataset.filter ?? ALL);
  });

  return { select };
}
