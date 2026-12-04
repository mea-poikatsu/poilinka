// サイト共通の設定。値はすべて公開情報のみ（秘密情報は入れない）。
export const SITE = {
  name: 'POILINKA（ポイリンカ）',
  brand: 'POINAVIA（ポイナビア）',
  operator: 'メア',
  siteUrl: 'https://mea-poikatsu.github.io/poilinka',
  description:
    'ポイ活の紹介コード・招待コードをみんなで投稿し合える掲示板。Freecash・ワラウ・ハピタス・モッピー・TikTok・サンポなど全19サービス＋その他に対応。使いたいコードを探したり、自分のコードを載せたりできます。',
  dateModified: '2026-11-25',
  gaMeasurementId: 'G-8BB8V3DRW8',
  xAccount: 'https://x.com/pppppuririn',
  hubUrl: 'https://mea-poikatsu.github.io/poinavia/',
  gameUrl: 'https://mea-poikatsu.github.io/poigamequest',
} as const;

// 忍者AdMaxの同期タグ（SP用 ID 1239768・PC用 ID 1239769）。ブログ側・Worker側（src/config.ts）と同じ2タグ。
// 同一タグの複数箇所流用は公式未確認（表示されない場合は箇所ごとに枠を作り直す）。
export const ADMAX = {
  spScript: 'https://adm.shinobi.jp/s/2bf66d3fa0f7b313d221ccbe4ad2aaad',
  pcScript: 'https://adm.shinobi.jp/s/36245df0112ed5538fc93ea44079ca30',
} as const;
