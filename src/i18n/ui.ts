// Bilingual helpers. English is the default locale (no prefix); Japanese lives under /ja/.
// Japanese copy is a first draft and needs a native-speaker review before launch.

export type Lang = 'en' | 'ja';
export const LANGS: Lang[] = ['en', 'ja'];

/** A string in both languages. `ja` falls back to `en` when missing. */
export type L = { en: string; ja?: string };

export function t(lang: Lang, s: L | string | undefined): string {
  if (s == null) return '';
  if (typeof s === 'string') return s;
  return (lang === 'ja' && s.ja) || s.en;
}

/** Prefix an internal path for the given language: href('ja', '/films') → '/ja/films'. */
export function href(lang: Lang, path: string): string {
  if (lang === 'en' || /^(https?:|mailto:|#)/.test(path)) return path;
  return path === '/' ? '/ja/' : `/ja${path}`;
}

/** The same page in the other language, used by the language switch. */
export function altPath(lang: Lang, pathname: string): string {
  const clean = pathname.replace(/\/$/, '') || '/';
  if (lang === 'ja') return clean.replace(/^\/ja(?=\/|$)/, '') || '/';
  return clean === '/' ? '/ja/' : `/ja${clean}`;
}

export const ui = {
  tagline: { en: 'Medium format · Digital & film · Washington & Virginia', ja: '中判 · デジタル & フィルム · ワシントン & バージニア' },
  nav: {
    studio: { en: 'Studio', ja: 'スタジオ' },
    films: { en: 'Films', ja: '映画' },
    photography: { en: 'Photography', ja: '写真' },
    shop: { en: 'Shop', ja: 'ショップ' },
    bench: { en: 'The Bench', ja: 'ベンチ' },
    journal: { en: 'Journal', ja: 'ジャーナル' },
    channels: { en: 'Channels', ja: 'チャンネル' },
    about: { en: 'About', ja: 'について' },
  },
  commission: { en: 'Commission the studio', ja: 'スタジオに依頼する' },
  subscribe: { en: 'Subscribe', ja: '登録' },
  cart: { en: 'Cart', ja: 'カート' },
  dark: { en: 'Dark', ja: 'ダーク' },
  light: { en: 'Light', ja: 'ライト' },
  menu: { en: 'Menu', ja: 'メニュー' },
  close: { en: 'Close', ja: '閉じる' },
  search: { en: 'Search', ja: '検索' },
  searchLabel: { en: 'Search the studio', ja: 'スタジオ内を検索' },
  searchPh: { en: 'A film, a place, a frame…', ja: '映画、場所、フレーム…' },
  viewAll: { en: 'View all', ja: 'すべて見る' },
  more: { en: 'More', ja: 'もっと見る' },
  watchTrailer: { en: 'Watch the trailer', ja: '予告編を見る' },
  rent48: { en: 'Rent for 48 hours', ja: '48時間レンタル' },
  notifyMe: { en: 'Notify me at release', ja: '公開時に通知する' },
  addToCart: { en: 'Add to cart', ja: 'カートに入れる' },
  soldOut: { en: 'Sold out', ja: '完売' },
  shopSoon: { en: 'Checkout opens at launch', ja: '購入はローンチ時に開始' },
  status: {
    now: { en: 'Now showing', ja: '公開中' },
    coming: { en: 'Coming soon', ja: '近日公開' },
    festival: { en: 'Festival run', ja: '映画祭上映中' },
    archive: { en: 'Archive', ja: 'アーカイブ' },
  },
  newsletter: {
    eyebrow: { en: 'The Dispatch', ja: 'ディスパッチ' },
    title: { en: 'First word on every release', ja: '新作をいち早く' },
    body: {
      en: 'Film drops open to the list first, for 48 hours. New prints, LUTs and studio notes, about twice a month. No spam, leave any time.',
      ja: '映画の公開はまずメールリストに、48時間限定で。新しいプリント、LUT、スタジオ便りを月2回ほど。いつでも解除できます。',
    },
    placeholder: { en: 'Your email address', ja: 'メールアドレス' },
    button: { en: 'Join', ja: '登録する' },
    ok: { en: 'You’re on the list. Watch your inbox.', ja: '登録しました。メールをご確認ください。' },
    interests: { en: 'I’m here for', ja: '興味があるもの' },
  },
  interests: {
    films: { en: 'Films', ja: '映画' },
    prints: { en: 'Prints & LUTs', ja: 'プリント・LUT' },
    gear: { en: 'Gear', ja: '機材' },
    studio: { en: 'Studio work', ja: 'スタジオ案件' },
  },
  enquiry: {
    name: { en: 'Name', ja: 'お名前' },
    email: { en: 'Email', ja: 'メール' },
    company: { en: 'Company or brand', ja: '会社・ブランド' },
    type: { en: 'Project type', ja: '案件の種類' },
    budget: { en: 'Budget', ja: '予算' },
    date: { en: 'Target date', ja: '希望時期' },
    brief: { en: 'Tell us about it', ja: '内容を教えてください' },
    send: { en: 'Send enquiry', ja: '送信する' },
    ok: { en: 'Thank you. The studio replies within two working days.', ja: 'ありがとうございます。2営業日以内にご連絡します。' },
  },
  footer: {
    about: {
      en: 'A cinematic studio making films, photographs and commissioned work with anamorphic glass and a Technicolor eye. Washington & Virginia.',
      ja: 'アナモルフィックレンズとテクニカラーの眼で、映画・写真・依頼作品を制作するシネマティック・スタジオ。ワシントン & バージニア。',
    },
    legal: { en: '© 2026 ANAMORPHICK · An Offset LLC studio', ja: '© 2026 ANAMORPHICK · Offset LLC' },
    terms: { en: 'Terms', ja: '利用規約' },
    privacy: { en: 'Privacy', ja: 'プライバシー' },
  },
} as const;
