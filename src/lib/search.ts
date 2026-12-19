import { films, work, surveys, products, posts } from '../data/content';
import { t, href, type Lang } from '../i18n/ui';

export function searchIndex(lang: Lang) {
  const L = (en: string, ja: string) => (lang === 'ja' ? ja : en);
  return [
    ...films.map((f) => ({ k: L('Film', '映画'), title: t(lang, f.title), text: `${t(lang, f.logline)} ${f.kit}`, url: href(lang, `/films/${f.slug}`) })),
    ...work.map((w) => ({ k: L('Studio', 'スタジオ'), title: t(lang, w.title), text: `${w.client} ${t(lang, w.summary)}`, url: href(lang, `/studio/work/${w.slug}`) })),
    ...surveys.map((s) => ({ k: L('Photography', '写真'), title: `No. ${s.no} ${t(lang, s.title)}`, text: `${t(lang, s.place)} ${t(lang, s.deck)} ${s.frames.map((f) => f.title).join(' ')}`, url: href(lang, `/photography/${s.slug}`) })),
    ...products.map((p) => ({ k: L('Shop', 'ショップ'), title: t(lang, p.title), text: `${p.type} ${t(lang, p.sub)} ${t(lang, p.body)}`, url: href(lang, `/shop/${p.handle}`) })),
    ...posts.map((p) => ({ k: L('Journal', 'ジャーナル'), title: t(lang, p.title), text: t(lang, p.deck), url: href(lang, `/journal/${p.slug}`) })),
    { k: L('Studio', 'スタジオ'), title: L('Commission the studio', 'スタジオに依頼する'), text: 'commission brand film hire enquiry 依頼 見積もり', url: href(lang, '/studio#enquire') },
    { k: L('Bench', 'ベンチ'), title: L('Camera rentals and the studio room', 'カメラレンタルとスタジオ'), text: 'rent rental leica mamiya hasselblad darkroom studio レンタル 現像', url: href(lang, '/bench') },
  ];
}
