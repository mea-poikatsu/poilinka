// サイト共通の設定。値はすべて公開情報のみ（秘密情報は入れない）。
import { SERVICES } from './services';
export const SITE = {
  name: 'POILINKA（ポイリンカ）',
  brand: 'POINAVIA（ポイナビア）',
  operator: 'メア',
  siteUrl: 'https://mea-poikatsu.github.io/poilinka',
  description:
    `ポイ活の紹介コード・招待コードをみんなで投稿し合える掲示板。Freecash・ワラウ・ハピタス・モッピー・TikTok・サンポなど全${SERVICES.length}サービス＋その他に対応。使いたいコードを探したり、自分のコードを載せたりできます。`,
  dateModified: '2026-12-06',
  gaMeasurementId: 'G-8BB8V3DRW8',
  xAccount: 'https://x.com/Boukansaizin000',
  hubUrl: 'https://mea-poikatsu.github.io/poinavia/?utm_source=poilinka&utm_medium=internal&utm_campaign=cross-site&utm_content=footer',
  gameUrl: 'https://mea-poikatsu.github.io/poigamequest/?utm_source=poilinka&utm_medium=internal&utm_campaign=cross-site&utm_content=footer',
} as const;

// 忍者AdMaxの同期タグ（POILINKA専用枠）。配置位置ごとに枠を分ける。
// first＝トップのヒーロー直後／last＝全ページ共通のフッター前。各位置にSP用・PC用のペアを持つ。
// Worker側（src/config.ts）も同じタグ・同じ構造で揃える。
export const ADMAX = {
  first: {
    spScript: 'https://adm.shinobi.jp/s/bf6b3318babba72bb09de6da139f5523',
    pcScript: 'https://adm.shinobi.jp/s/360a17b34f7a16b0e34d65f593fb2bf4',
  },
  last: {
    spScript: 'https://adm.shinobi.jp/s/db82e4067393b2a0eae0598cf66b586d',
    pcScript: 'https://adm.shinobi.jp/s/a72885654820a11a29fe243fd48b4742',
  },
} as const;
