// All site content lives here until a browser editor is added.
// Fields marked `placeholder: true` (or commented TODO) need Noah's real copy, prices or assets.
import type { L } from '../i18n/ui';

export type FilmStatus = 'now' | 'coming' | 'festival' | 'archive';

export interface Film {
  slug: string;
  title: L;
  year: number;
  runtime: L;
  status: FilmStatus;
  logline: L;
  synopsis: L;
  poster: string;
  still: string;
  frames: string[];
  trailer?: string; // local mp4 or YouTube id (yt:ID)
  rentalPrice?: string;
  rentalUrl?: string; // rushes embed / checkout link once live
  releaseDate?: string; // ISO; drop opens
  credits: { role: L; name: string }[];
  kit: string;
  placeholder?: boolean;
}

export const films: Film[] = [
  {
    slug: 'garden-railway',
    title: { en: 'The Garden Railway', ja: 'ガーデン・レイルウェイ' },
    year: 2026,
    runtime: { en: '2 min', ja: '2分' },
    status: 'archive',
    logline: {
      en: 'Model trains wind through bark-built landmarks in a winter conservatory.',
      ja: '冬の温室、樹皮でつくられた名所のあいだを模型列車が走る。',
    },
    synopsis: {
      en: 'A miniature world of bark, moss and brass track, filmed handheld on the Canon R5 C. Free to watch.',
      ja: '樹皮と苔と真鍮のレールでできた小さな世界を、Canon R5 C の手持ちで撮影。無料公開。',
    },
    poster: '/assets/frames/train-house.jpg',
    still: '/assets/frames/train-2.jpg',
    frames: ['/assets/frames/train-1.jpg', '/assets/frames/train-garden.jpg', '/assets/frames/train-house.jpg'],
    credits: [{ role: { en: 'Director, camera, edit', ja: '監督・撮影・編集' }, name: 'Noah' }],
    kit: 'Canon R5 C · RF 24-105 f/4 · Canon 709',
    placeholder: true,
  },
];

export interface Work {
  slug: string;
  client: string;
  title: L;
  kind: L;
  summary: L;
  body: L;
  cover: string;
  frames: string[];
  deliverables: L[];
  year: number;
}

// Selected work. These are the studio's own series; swap in client case studies as permissions come in.
export const work: Work[] = [
  {
    slug: 'washington-weekend',
    client: 'The Local National',
    title: { en: 'Washington Weekend: Georgetown', ja: 'ワシントン・ウィークエンド：ジョージタウン' },
    kind: { en: 'Editorial series · YouTube', ja: '連載映像 · YouTube' },
    summary: {
      en: 'A two-minute city guide with titles, facts and a cinematic grade, cut for a local news brand.',
      ja: 'タイトルと豆知識、シネマティックなグレーディングで仕上げた2分の街ガイド。ローカルメディア向け。',
    },
    body: {
      en: 'The brief: make a neighborhood weekend feel like a film, not a listicle. We shot Georgetown in one day on anamorphic glass, built a branded title system for the series, and delivered widescreen, vertical and thumbnail cuts from the same edit.',
      ja: '街の週末を、まとめ記事ではなく映画のように見せる。ジョージタウンを一日でアナモルフィック撮影し、シリーズ用のタイトルデザインを制作。横長・縦型・サムネイルを同じ編集から納品。',
    },
    cover: '/assets/frames/georgetown-corner.jpg',
    frames: ['/assets/frames/m-street.jpg', '/assets/frames/wreath-sky.jpg', '/assets/frames/bar-red.jpg'],
    deliverables: [
      { en: '2:00 hero film, 16:9', ja: '2分の本編（16:9）' },
      { en: 'Vertical cut for Shorts and Reels', ja: 'ショート／リール用の縦型版' },
      { en: 'Title system and thumbnails', ja: 'タイトルデザインとサムネイル' },
    ],
    year: 2026,
  },
  {
    slug: 'offset-ma',
    client: 'offset · 間',
    title: { en: 'offset · 間: a cinematic diary', ja: 'offset · 間：シネマティック・ダイアリー' },
    kind: { en: 'Brand series · Japan + US', ja: 'ブランドシリーズ · 日本・米国' },
    summary: {
      en: 'A weekly 45-second film diary built for a Japanese and English audience. Five shots, one instrument, no words.',
      ja: '日本語と英語の視聴者に向けた、毎週45秒の映像日記。5カット、楽器ひとつ、言葉なし。',
    },
    body: {
      en: 'A repeatable format designed from audience data: slow dissolves, a single acoustic instrument near 60 BPM, and a fade to black. Ad viewers watched 98% of the pilot. Every episode points back to the studio.',
      ja: '視聴データから設計した再現可能なフォーマット。ゆっくりしたディゾルブ、60BPM前後の生楽器ひとつ、黒へのフェード。パイロット版は広告視聴者が平均98%視聴。',
    },
    cover: '/assets/frames/hero-narrow-alley.jpg',
    frames: ['/assets/frames/ivy-alley.jpg', '/assets/frames/brick-sky.jpg', '/assets/frames/toy-case.jpg'],
    deliverables: [
      { en: 'Series format and grade', ja: 'シリーズのフォーマットとグレード' },
      { en: 'Weekly vertical episodes', ja: '毎週の縦型エピソード' },
      { en: 'Bilingual titles', ja: '日英タイトル' },
    ],
    year: 2026,
  },
  {
    slug: 'holiday-windows',
    client: 'ANAMORPHICK',
    title: { en: 'Holiday Windows', ja: 'ホリデー・ウィンドウ' },
    kind: { en: 'Retail and hospitality spot', ja: '店舗・ホスピタリティ向けスポット' },
    summary: {
      en: 'What the studio does for a shop, a bar or a hotel: their space, lit by the season, in a frame that looks like cinema.',
      ja: 'ショップやバー、ホテルのために：季節の光に包まれた空間を、映画のようなフレームで。',
    },
    body: {
      en: 'Shot inside toy shops and holiday bars on a single afternoon. Anamorphic flares, practical light only, and a grade that keeps reds rich without clipping. A sample of the hospitality package.',
      ja: 'おもちゃ屋とクリスマスのバーで、午後のうちに撮影。アナモルフィックのフレア、実光のみ、赤を飽和させず豊かに残すグレーディング。ホスピタリティ向けパッケージのサンプル。',
    },
    cover: '/assets/frames/bar-christmas.jpg',
    frames: ['/assets/frames/toy-shelf.jpg', '/assets/frames/frames-wall.jpg', '/assets/frames/gfx-waiter.jpg'],
    deliverables: [
      { en: '30 s and 15 s spots', ja: '30秒・15秒スポット' },
      { en: '12 graded stills', ja: 'グレーディング済みスチル12点' },
      { en: 'Vertical cut', ja: '縦型版' },
    ],
    year: 2026,
  },
];

// The studio offer, in Noah's terms (2026-12-15). One flat fee, one sprint.
export const offer = {
  price: 10000,
  priceLabel: '$10,000',
  name: { en: 'The Sprint', ja: 'スプリント' } as L,
  summary: {
    en: 'One flat fee for a shoot from start to finish. Fifteen days from shoot to post to delivery.',
    ja: '撮影から納品まで、一律料金。撮影・ポスト・納品まで15日間。',
  } as L,
  deliverables: [
    { n: '3', en: 'Shorts', ja: 'ショート', len: { en: '90 sec each', ja: '各90秒' } },
    { n: '1', en: 'Medium', ja: 'ミディアム', len: { en: '4:30', ja: '4分30秒' } },
    { n: '1', en: 'Long', ja: 'ロング', len: { en: '15 min', ja: '15分' } },
  ],
  includes: [
    { en: 'Original music. We write, choose and mix our own', ja: 'オリジナル音楽。自社で作曲・選曲・ミックス' },
    { en: 'Colour graded by instinct, the image, and the style we agree on', ja: '直感と映像、合意したスタイルに基づくカラーグレーディング' },
    { en: 'Full cinema kit owned by the studio. No rental line items', ja: '機材はすべてスタジオ所有。レンタル費の計上なし' },
  ] as L[],
  gearNote: {
    en: 'Rented, this kit would cost you about $10,000 a day. We own it, so it is in the fee.',
    ja: '同等の機材をレンタルすると1日約1万ドル。すべて自社所有のため、料金に含まれています。',
  } as L,
};

export interface Survey {
  slug: string;
  no: string;
  tone: 'color' | 'day' | 'bw';
  place: L;
  title: L;
  deck: L;
  cover: string;
  frames: { src: string; title: string }[];
}

export const surveys: Survey[] = [
  {
    slug: 'georgetown-december',
    no: '03',
    tone: 'color',
    place: { en: 'Georgetown · 2026', ja: 'ジョージタウン · 2026' },
    title: { en: 'Georgetown, December', ja: 'ジョージタウン、12月' },
    deck: {
      en: 'Frames pulled from a single day of anamorphic filming: the alley, the bar, the toy shop window, the sky behind a wreath.',
      ja: '一日のアナモルフィック撮影から抜き出したフレーム：路地、バー、おもちゃ屋の窓、リースの向こうの空。',
    },
    cover: '/assets/frames/ivy-alley.jpg',
    frames: [
      { src: '/assets/frames/ivy-alley.jpg', title: 'Narrow Alley' },
      { src: '/assets/frames/toy-case.jpg', title: 'The Case' },
      { src: '/assets/frames/bar-red.jpg', title: 'Red Room' },
      { src: '/assets/frames/wreath-sky.jpg', title: 'Wreath, Sky' },
      { src: '/assets/frames/brick-light.jpg', title: 'Brick, Overexposed' },
      { src: '/assets/frames/monument.jpg', title: 'The Monument' },
      { src: '/assets/frames/georgetown-corner.jpg', title: 'The Corner' },
    ],
  },
  {
    slug: 'capitol-hill',
    no: '02',
    tone: 'bw',
    place: { en: 'Capitol Hill · 2025', ja: 'キャピトル・ヒル · 2025' },
    title: { en: 'Vernacular Capitol Hill', ja: 'ヴァナキュラー・キャピトル・ヒル' },
    deck: {
      en: 'Nine frames of one morning on foot: a neighborhood that raises children, read in monochrome.',
      ja: '徒歩で過ごしたある朝の9枚。子どもを育てる街を、モノクロームで読む。',
    },
    cover: '/assets/no2/05-church-on-the-hill.jpg',
    frames: [
      { src: '/assets/no2/01-first-light.jpg', title: 'First Light' },
      { src: '/assets/no2/02-the-block.jpg', title: 'The Block' },
      { src: '/assets/no2/03-the-walk-begins.jpg', title: 'The Walk Begins' },
      { src: '/assets/no2/04-under-the-canopy.jpg', title: 'Under the Canopy' },
      { src: '/assets/no2/05-church-on-the-hill.jpg', title: 'Church on the Hill' },
      { src: '/assets/no2/06-two-schools-one-flag.jpg', title: 'Two Schools, One Flag' },
      { src: '/assets/no2/07-the-past-in-brick.jpg', title: 'The Past in Brick' },
      { src: '/assets/no2/08-the-present-in-glass.jpg', title: 'The Present in Glass' },
      { src: '/assets/no2/09-class-of-2026.jpg', title: 'Class of 2026' },
    ],
  },
  {
    slug: 'nw-dc',
    no: '01',
    tone: 'day',
    place: { en: 'Northwest DC · 2025', ja: 'ノースウェストDC · 2025' },
    title: { en: 'Vernacular NW DC', ja: 'ヴァナキュラーNW DC' },
    deck: {
      en: 'The survey that started it all: colour frames of a quarter that wears its history in brick and awning.',
      ja: 'すべての始まりとなったサーベイ。煉瓦と日除けに歴史をまとう街区のカラー写真。',
    },
    cover: '/assets/img/03.jpg',
    frames: [
      { src: '/assets/img/01.jpg', title: 'Frame 01' },
      { src: '/assets/img/02.jpg', title: 'Frame 02' },
      { src: '/assets/img/03.jpg', title: 'Frame 03' },
      { src: '/assets/img/04.jpg', title: 'Frame 04' },
      { src: '/assets/img/05.jpg', title: 'Frame 05' },
      { src: '/assets/img/06.jpg', title: 'Frame 06' },
    ],
  },
];

export type ProductType = 'print' | 'lut' | 'bundle' | 'camera' | 'lens';

export interface Product {
  handle: string; // matches the Shopify product handle
  type: ProductType;
  title: L;
  sub: L;
  price: string;
  image: string;
  bw?: boolean;
  details: L[];
  body: L;
  variantId?: string; // Shopify ProductVariant GID, filled from the Storefront API at build
  available: boolean;
  placeholder?: boolean;
}

// Fallback catalogue. When SHOPIFY_STORE_DOMAIN + SHOPIFY_STOREFRONT_TOKEN are set,
// prices, availability and variant ids come from Shopify instead (see lib/shopify.ts).
export const products: Product[] = [
  {
    handle: 'first-light-print',
    type: 'print',
    title: { en: 'First Light', ja: 'ファースト・ライト' },
    sub: { en: 'Vernacular Capitol Hill · No. 02', ja: 'ヴァナキュラー・キャピトル・ヒル · No. 02' },
    price: '$180',
    image: '/assets/no2/01-first-light.jpg',
    bw: true,
    details: [
      { en: 'Edition of 25 · 16 × 24 in', ja: '限定25部 · 16 × 24インチ' },
      { en: 'Archival pigment on cotton rag', ja: 'コットンラグ紙にアーカイバル顔料プリント' },
      { en: 'Signed and numbered', ja: '署名・エディション番号入り' },
    ],
    body: { en: 'The first frame of the second survey, printed to order in Washington & Virginia.', ja: '第2サーベイ最初の一枚。ワシントン & バージニアで受注生産。' },
    available: true,
  },
  {
    handle: 'narrow-alley-print',
    type: 'print',
    title: { en: 'Narrow Alley', ja: 'ナロー・アレー' },
    sub: { en: 'Georgetown, December · No. 03', ja: 'ジョージタウン、12月 · No. 03' },
    price: '$240',
    image: '/assets/frames/hero-narrow-alley.jpg',
    details: [
      { en: 'Edition of 15 · 12 × 32 in panoramic', ja: '限定15部 · 12 × 32インチ パノラマ' },
      { en: 'Archival pigment on cotton rag', ja: 'コットンラグ紙にアーカイバル顔料プリント' },
      { en: 'Signed and numbered', ja: '署名・エディション番号入り' },
    ],
    body: { en: 'Ivy, a yellow sign and a slice of December sky, in the 2.67:1 frame it was shot in.', ja: '蔦と黄色い標識と12月の空。撮影したままの2.67:1で。' },
    available: true,
    placeholder: true,
  },
  {
    handle: 'the-block-print',
    type: 'print',
    title: { en: 'The Block', ja: 'ザ・ブロック' },
    sub: { en: 'Vernacular Capitol Hill · No. 02', ja: 'ヴァナキュラー・キャピトル・ヒル · No. 02' },
    price: '$180',
    image: '/assets/no2/02-the-block.jpg',
    bw: true,
    details: [
      { en: 'Edition of 25 · 16 × 24 in', ja: '限定25部 · 16 × 24インチ' },
      { en: 'Archival pigment on cotton rag', ja: 'コットンラグ紙にアーカイバル顔料プリント' },
    ],
    body: { en: 'A rowhouse block at eye level, in monochrome.', ja: '目の高さで見たロウハウスの街並み、モノクロームで。' },
    available: true,
  },
  {
    handle: 'vertigo-technicolor-lut',
    type: 'lut',
    title: { en: 'Vertigo / Technicolor LUT', ja: 'ヴァーティゴ／テクニカラー LUT' },
    sub: { en: 'The studio look · .cube', ja: 'スタジオのルック · .cube' },
    price: '$29',
    image: '/assets/frames/brick-sky.jpg',
    details: [
      { en: 'For Fujifilm F-Log2; works as a starting point on other log footage', ja: 'Fujifilm F-Log2用。他のLogにも出発点として' },
      { en: '33-point .cube for Resolve, Premiere, Final Cut', ja: 'Resolve／Premiere／Final Cut対応 33ポイント .cube' },
      { en: 'Instant download · personal and commercial licence', ja: '即時ダウンロード · 個人・商用ライセンス' },
    ],
    body: {
      en: 'The dreamlike, saturated grade on every ANAMORPHICK film: deep reds, cyan skies, soft highlights.',
      ja: 'ANAMORPHICKのすべての作品に使う、夢のように鮮やかなグレード。深い赤、シアンの空、柔らかなハイライト。',
    },
    available: true,
    placeholder: true,
  },
];

export interface Gear {
  name: string;
  fmt: L;
  kind: string;
  day: string;
  week: string;
  dep: string;
}

// Noah's own kit. Rates set from market comparisons (Dec 2026):
// GFX100 II — KEH $314/3 days, $408/week. Blazar Remus 4-lens set — Lensrentals $179/3 days,
// $256/week; LensProToGo $209/4 days. Canon R5 C — LensProToGo $175/4 days.
// Local pick-up day rates sit a little above mail-order per-day; weekly ~3x day. Noah to confirm.
export const gear: Gear[] = [
  { name: 'Fujifilm GFX100 II', fmt: { en: 'Medium-format 8K · F-Log2', ja: '中判8K · F-Log2' }, kind: 'GFX', day: '$150', week: '$450', dep: '$1,500' },
  { name: 'Blazar Remus 1.5x set', fmt: { en: 'Anamorphic · 33 / 50 / 85 / 125mm', ja: 'アナモルフィック · 33／50／85／125mm' }, kind: '1.5x', day: '$95', week: '$300', dep: '$1,000' },
  { name: 'Canon EOS R5 C', fmt: { en: '8K cinema body · Canon 709 / Log', ja: '8Kシネマボディ · Canon 709／Log' }, kind: 'RF', day: '$75', week: '$225', dep: '$1,000' },
];

export const benchServices: { name: L; body: L; price: L; cta: L; book: string }[] = [
  {
    name: { en: 'Film & negative dev', ja: 'フィルム現像' },
    body: { en: 'C-41, black & white and E-6, developed and scanned in-house. Mail-in or drop-off.', ja: 'C-41、モノクロ、E-6を自社で現像・スキャン。郵送または持ち込み。' },
    price: { en: 'From $14 / roll', ja: '1本 $14〜' },
    cta: { en: 'Book a drop-off', ja: '持ち込みを予約' },
    book: 'https://cal.com/anamorphick/darkroom',
  },
  {
    name: { en: 'The studio, by the hour', ja: 'スタジオ時間貸し' },
    body: { en: 'A quiet room with north light for interviews, portraits and small shoots. Lighting and a backdrop included.', ja: '北向きの光が入る静かな部屋。インタビュー、ポートレート、小規模撮影に。照明・背景込み。' },
    price: { en: 'From $60 / hour', ja: '1時間 $60〜' },
    cta: { en: 'Request the room', ja: 'スタジオを予約' },
    book: 'https://cal.com/anamorphick/studio',
  },
  {
    name: { en: 'Sit-down interviews', ja: '対談・インタビュー収録' },
    body: { en: 'Two chairs, a soft key and a recordist’s corner, booked in two-hour blocks.', ja: '椅子2脚、柔らかなキーライト、録音コーナー。2時間単位で予約。' },
    price: { en: 'From $110 / block', ja: '1枠 $110〜' },
    cta: { en: 'Enquire', ja: '問い合わせ' },
    book: 'https://cal.com/anamorphick/interview',
  },
];

export interface Post {
  slug: string;
  cat: L;
  title: L;
  deck: L;
  date: string;
  image: string;
  body: L; // HTML
  draft?: boolean;
}

export const posts: Post[] = [
  {
    slug: 'why-films-drop-for-48-hours',
    cat: { en: 'Releases', ja: '公開' },
    title: { en: 'Why our films drop for 48 hours', ja: 'なぜ映画を48時間だけ公開するのか' },
    deck: {
      en: 'A film you can watch any time is a film you never get round to. A window turns a release into an evening.',
      ja: 'いつでも観られる映画は、結局観ない映画になる。期間を区切ることで、公開はひとつの夜になる。',
    },
    date: '2026-12-15',
    image: '/assets/frames/bar-red.jpg',
    body: {
      en: '<p>Each new ANAMORPHICK film opens for a 48-hour rental window, announced to the mailing list first, with a fixed start time in Japan and the US.</p><p>After the window, the film moves on: a purchase with the LUT and stills, then licensing, and only at the very end, free on YouTube. The strongest films go to festivals first and stay off the internet until their run ends.</p><p>If you want to be in the room when the next one opens, join the Dispatch.</p>',
      ja: '<p>ANAMORPHICKの新作は、48時間のレンタル期間で公開します。まずメールリストに告知し、日本と米国で開始時刻をそろえます。</p><p>期間のあとは、LUTとスチル付きの購入版、ライセンス、そして最後にYouTubeで無料公開。最も強い作品はまず映画祭へ送り、上映期間が終わるまでネットには出しません。</p><p>次の公開に立ち会いたい方は、ディスパッチに登録してください。</p>',
    },
  },
  {
    slug: 'the-blazar-remus',
    cat: { en: 'Kit', ja: '機材' },
    title: { en: 'Seeing through the Blazar Remus 1.5x', ja: 'Blazar Remus 1.5x を通して見る' },
    deck: {
      en: 'Why a medium-format sensor and a 1.5x anamorphic squeeze make the studio’s frame.',
      ja: '中判センサーと1.5倍アナモルフィックの組み合わせが、スタジオのフレームをつくる理由。',
    },
    date: '2026-12-08',
    image: '/assets/frames/brick-sky.jpg',
    body: {
      en: '<p>Most of what you see on this site was shot on a Fujifilm GFX100 II with a Blazar Remus 1.5x anamorphic lens, recorded in F-Log2 and desqueezed by 1.5 in Resolve.</p><p>The squeeze stretches the frame wide, bends highlights into horizontal flares and gives out-of-focus lights their oval shape. On a large sensor it keeps the depth shallow even on a city street.</p><p>Second camera is a Canon R5 C with the RF 24-105 f/4, shot in Canon 709 when speed matters more than glass.</p>',
      ja: '<p>このサイトの映像の多くは、Fujifilm GFX100 II と Blazar Remus 1.5x アナモルフィックで撮影し、F-Log2で記録、Resolveで1.5倍のデスクイーズをしています。</p><p>スクイーズはフレームを横に広げ、ハイライトを水平のフレアに変え、ボケを楕円にします。大きなセンサーなら街中でも被写界深度は浅いまま。</p><p>サブカメラは Canon R5 C と RF 24-105 f/4。スピードが必要なときはCanon 709で撮ります。</p>',
    },
  },
  {
    slug: 'the-studio-look',
    cat: { en: 'Colour', ja: 'カラー' },
    title: { en: 'Building the Vertigo / Technicolor look', ja: 'ヴァーティゴ／テクニカラー・ルックをつくる' },
    deck: {
      en: 'Dreamlike, but clear: how the studio grade keeps colour rich without haze.',
      ja: '夢のように、でもクリアに。もやをかけずに色を豊かに保つスタジオのグレード。',
    },
    date: '2026-12-06',
    image: '/assets/frames/gfx-waiter.jpg',
    body: {
      en: '<p>The studio look started as a question: what would a 1950s Technicolor print do to a December street? The answer is a custom LUT for F-Log2 that pushes reds and cyans apart, softens the top of the highlights, and leaves skin alone.</p><p>The rule that came with it: clear, not hazy. Every shot gets dehazed where it needs it before the look goes on.</p><p>The same LUT is in the shop.</p>',
      ja: '<p>スタジオのルックは、ひとつの問いから始まりました。1950年代のテクニカラー・プリントは、12月の街をどう写すだろう？答えは、赤とシアンを引き離し、ハイライトの頂点を柔らかくし、肌はそのまま残す、F-Log2用のカスタムLUTです。</p><p>そこから生まれたルール：もやではなく、クリアに。ルックをかける前に、必要なカットはデヘイズします。</p><p>同じLUTをショップで販売しています。</p>',
    },
  },
];

export const channels = [
  {
    name: 'offset · 間',
    handle: '@channeloffset',
    url: 'https://www.youtube.com/@channeloffset',
    blurb: {
      en: 'A quiet cinematic diary, every Saturday 9 PM JST. Five shots, one instrument, no words.',
      ja: '静かなシネマティック・ダイアリー。毎週土曜21時（日本時間）。5カット、楽器ひとつ、言葉なし。',
    },
    videos: ['2vFjoBi_Xkk'],
  },
  {
    name: 'The Local National',
    handle: '@thelocalnational',
    url: 'https://www.youtube.com/@thelocalnational',
    blurb: {
      en: 'Washington, one neighborhood at a time: weekend guides and local stories, shot like films.',
      ja: 'ワシントンを一地区ずつ。映画のように撮る週末ガイドと地元の物語。',
    },
    videos: [] as string[],
  },
];

export const site = {
  email: 'studio@anamorphick.com',
  benchEmail: 'bench@anamorphick.com',
  instagram: 'https://www.instagram.com/',
};

// The four businesses, in the order a visitor should meet them (Noah, 2026-12-24:
// "rental house. production business. the media work. magazine").
export const businesses: { key: string; kicker: L; title: L; body: L; priceFrom?: string; priceUnit?: L; cta: L; href: string }[] = [
  {
    key: 'production',
    kicker: { en: 'Production', ja: '制作' },
    title: { en: 'Films made to order', ja: '受注制作の映像' },
    body: { en: 'Shot on medium format. One flat fee, fifteen days from shoot to delivery: three shorts, one medium, one long, with our own score.', ja: '一律料金。撮影から納品まで15日間。ショート3本、ミディアム1本、ロング1本、オリジナル音楽付き。' },
    priceFrom: '$10,000',
    priceUnit: { en: 'flat', ja: '一律' },
    cta: { en: 'Book a call', ja: '相談を予約' },
    href: '/studio#enquire',
  },
  {
    key: 'rentals',
    kicker: { en: 'Rental house', ja: 'レンタル' },
    title: { en: 'The Bench', ja: 'ベンチ' },
    body: { en: 'Medium-format digital (GFX100 II) and anamorphic glass for artisan work, plus film developed in the studio darkroom.', ja: 'スタジオが使うカメラとアナモルフィックレンズを職人仕事向けに。暗室でのフィルム現像も。' },
    priceFrom: '$75',
    priceUnit: { en: '/ day', ja: '／日' },
    cta: { en: 'See rates', ja: '料金を見る' },
    href: '/bench',
  },
  {
    key: 'media',
    kicker: { en: 'Media', ja: 'メディア' },
    title: { en: 'Our own films & photographs', ja: '自主制作の映画と写真' },
    body: { en: 'Short films released in 48-hour windows, The Vernaculars photo surveys, and two YouTube channels.', ja: '48時間限定で公開する短編、写真シリーズ「ヴァナキュラー」、2つのYouTubeチャンネル。' },
    cta: { en: 'Watch', ja: '観る' },
    href: '/films',
  },
  {
    key: 'magazine',
    kicker: { en: 'Magazine', ja: 'マガジン' },
    title: { en: 'The Journal', ja: 'ジャーナル' },
    body: { en: 'Notes from set, the kit and the grade. Free by email, the day each issue, film or print comes out.', ja: '撮影現場、機材、グレーディングのノート。新しい号・映画・プリントの公開日にメールで無料配信。' },
    priceFrom: 'Free',
    cta: { en: 'Read', ja: '読む' },
    href: '/journal',
  },
];

export const faqs: { q: L; a: L; group: 'production' | 'rentals' | 'general' }[] = [
  {
    group: 'production',
    q: { en: 'What does the $10,000 cover?', ja: '1万ドルには何が含まれますか？' },
    a: { en: 'The whole job: shoot, edit, colour, original music and delivery of three 90-second shorts, one 4:30 medium and one 15-minute long film. The studio owns its kit, so there are no equipment line items.', ja: '撮影、編集、カラー、オリジナル音楽、そして90秒のショート3本、4分30秒のミディアム1本、15分のロング1本の納品まで。機材はスタジオ所有のため、機材費の計上はありません。' },
  },
  {
    group: 'production',
    q: { en: 'How long does it take?', ja: '期間はどのくらいですか？' },
    a: { en: 'Fifteen days from the first shoot day to final delivery. We book one sprint at a time.', ja: '最初の撮影日から最終納品まで15日間。スプリントは一度に一件だけお受けします。' },
  },
  {
    group: 'production',
    q: { en: 'We want more than one sprint. Can we work together long term?', ja: '継続して依頼できますか？' },
    a: { en: 'Yes. Most clients start with one sprint and come back each season. A first call is free.', ja: 'はい。多くのお客様は1回のスプリントから始め、季節ごとに続けています。最初のご相談は無料です。' },
  },
  {
    group: 'rentals',
    q: { en: 'What do I need to rent?', ja: 'レンタルに必要なものは？' },
    a: { en: 'Photo ID, a card for the deposit (released on return), and either a certificate of insurance or our damage waiver. Pick-up and return are at the studio on Glebe Road, Arlington.', ja: '身分証、返却時に解除されるデポジット用のカード、そして保険証明書または当方の損害免責。受け渡しはアーリントン、グリーブ・ロードのスタジオです。' },
  },
  {
    group: 'rentals',
    q: { en: 'Who do you rent to?', ja: 'どんな人に貸し出していますか？' },
    a: { en: 'People doing artisan work: makers, small crews and personal films that will be treated with care. Tell us about the project when you reserve.', ja: '作り手、少人数のクルー、大切に扱われる個人作品など、職人的な仕事をする方へ。予約時に企画をお聞かせください。' },
  },
  {
    group: 'general',
    q: { en: 'Where are you?', ja: 'どこにありますか？' },
    a: { en: 'Washington and Virginia. The studio, darkroom and rental counter are on Glebe Road in Arlington, VA.', ja: 'ワシントンとバージニア。スタジオ、暗室、レンタル窓口はバージニア州アーリントンのグリーブ・ロードにあります。' },
  },
];
