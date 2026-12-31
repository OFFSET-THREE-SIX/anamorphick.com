import type { Lang } from './ui';

/** Static paths for a page served in both languages from src/pages/[...lang]/. */
export function langPaths() {
  return [{ params: { lang: undefined } }, { params: { lang: 'ja' } }];
}

/** Cross a list of items with both languages. */
export function langPathsFor<T>(items: T[], param: (item: T) => Record<string, string>, prop: (item: T) => Record<string, unknown>) {
  return items.flatMap((item) => [
    { params: { lang: undefined, ...param(item) }, props: prop(item) },
    { params: { lang: 'ja', ...param(item) }, props: prop(item) },
  ]);
}

export function getLang(params: Record<string, string | undefined>): Lang {
  return params.lang === 'ja' ? 'ja' : 'en';
}

export function fmtDate(lang: Lang, iso: string): string {
  const d = new Date(iso + 'T12:00:00');
  return lang === 'ja'
    ? `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
    : d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
