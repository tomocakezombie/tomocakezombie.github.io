import Util from '/src/config/Util';

/**
 * ページごとの情報。app.makePage() で追加される。
 * @typedef {{ key: string, route: string, label: string, appRoute: string }} PageInfo
 */

/**
 * 各ページで共有する設定。項目は app の各処理であとから追加されるため、任意のキーを許す。
 * @type {Record<string, any>}
 */
export const args = {};

/** @type {Record<string, PageInfo>} */
export const pages = {};
export const app = {
  setPages() {
    app.makePage('top', '/', 'トップ');
    app.makePage('about', '/about', '自己紹介');
    app.makePage('projects', '/projects', '作品');
    app.makePage('achievements', '/achievements', '実績');
    app.makePage('blog', '/blog', 'ブログ');
    app.makePage('links', '/links', '外部リンク');
    app.makePage('settings', '/settings', '設定');
    app.makePage('record', '/record', 'きろく');
  },
  preInit() {
    args.siteName = 'tomocakezombie';
    args.titleSuffix = 'Portfolio';
    args.description = '山梨大学 工学部 コンピュータ理工学科の学生 tomocakezombie のポートフォリオサイトです。自己紹介や作品，実績，ブログをまとめています。';
    args.twitterIdWithAtMark = '@kan1175423'; // @YOUR_ID
    args.lang = 'ja';
    args.locale = 'ja_JP';
    args.og_image = 'img/global/og-large.png'; // 1200x630（X・Slack などのカード用）
    // 同じ内容をシンプルなデザインで見せる通常版（pro/、Cloudflare Workers）
    args.proSiteUrl = 'https://portfolio.tomocakezombie.workers.dev';
  },
  postInit(pageArgs) {
    app.args = pageArgs ?? {};

    const prevent = structuredClone(args.prevent);
    // Overwrite args parameters
    Object.entries(app.args).forEach(([key, value]) => {
      args[key] = value;
    });
    Object.entries(prevent).forEach(([key, value]) => {
      args.prevent[key] ??= value;
    });

    // <title>PAGE_TITLE - SITE_NAME | TITLE_SUFFIX</title>
    args.title = Util.concatStr(app.args.title, { suffix: ' - ' }) + args.siteName + Util.concatStr(args.titleSuffix, { prefix: ' | ' });

    // ブログ記事だけ article、それ以外（トップ・一覧・作品など）は website
    args.og_type = args.path.startsWith('/blog/post/') ? 'article' : 'website';
    // ビルドごとに URL が変わるとカードのキャッシュが効かないため、og:image には cacheBuster を付けない
    if (!getIsAbsUrl(args.og_image)) args.og_image = assetsUrl(args.og_image);
    args.og_image_alt = `${args.siteName} のロゴ`;
  },
  setConfig(Astro) {
    app.Astro = Astro;
    app.url = app.Astro.url;
    args.domain = app.url.hostname;
    args.path = app.url.pathname.replace(/\.html$/, '');
    args.url = app.url.origin + args.path;
    args.siteRootUrl = app.url.origin;
    args.siteRootUrlWithoutProtocol = app.url.host;
    args.urlWithoutProtocol = app.url.host + args.path;

    args.page = Object.values(pages).find((page) => page.route === args.path) ?? {};
    args.page.importVariables = Util.fs.getImportVariables(app.Astro.self.moduleId);

    args.prevent = {
      css: {},
      js: {},
    };
    args.assetList = Object.fromEntries(
      ['css', 'js'].map((ext) => {
        const value = [];
        const willAdd = (dir, file) => {
          const path = Util.sprintf('%s/%s.%s', dir, file, ext);
          const fileExist = Util.fs.exist(Util.sprintf('public/assets/%s/%s', ext, path));
          if (fileExist) value.push(path);
        };
        if (args.page.key) willAdd('pages', args.page.key);
        Object.entries(args.page.importVariables).forEach(([dirName, variableName]) => {
          willAdd(dirName, variableName);
        });
        return [ext, value];
      })
    );
  },
  makePage(key, argRoute, label) {
    const page = { key, route: route(argRoute), label };
    page.appRoute = Util.astro.removeBase(page.route);
    pages[key] = page;
  },
  init(Astro) {
    app.setPages();
    if (Astro) app.setConfig(Astro);
    app.preInit();
  },
  setPageConfig(pageArgs) {
    app.postInit(pageArgs);
  },
};

export const rootPath = (path, cacheBuster = false) => {
  const base = Util.rtrim(Util.astro.get('base')) + '/';
  path = base + Util.ltrim(path);
  if (cacheBuster) path += '?' + Date.now();
  return path;
};

export const assets = (path, cacheBuster = false) => {
  return rootPath('assets/' + Util.ltrim(path), cacheBuster);
};

export const assetsUrl = (path, cacheBuster = false) => {
  return Util.rtrim(app.Astro.url.origin) + assets(path, cacheBuster);
};

export const getIsAbsUrl = (url) => {
  return /^(?:\w+:)?\/\//.test(url);
};

export const img = (path) => {
  return assets('img/' + Util.ltrim(path));
};

export const route = (path) => {
  return Util.rtrim(rootPath(String(path))) + '/';
};
