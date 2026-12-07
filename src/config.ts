// サイト共通の設定。値はすべて公開情報のみ（秘密情報は入れない）。
// GA4 測定 ID はユーザー提供待ち。空の間は GA スクリプトを出力しない（ブログ側と同じ方式）。

export interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  GA_MEASUREMENT_ID?: string;
  IP_HASH_SALT?: string;
}

export const SITE = {
  name: "みんなの紹介コード掲示板",
  brand: "POINAVIA（ポイナビア）",
  operator: "メア",
  description:
    "ポイ活の紹介コード・招待コードをみんなで投稿し合える掲示板。Freecash・ワラウ・ハピタス・モッピー・TikTokなど14サービス対応。使いたいコードを探したり、自分のコードを載せたりできます。",
  // ブログ（ポイ活ブログ）の公開 URL。紹介カードの「くわしい紹介」リンク先。
  blogBaseUrl: "https://poishirabe.pages.dev",
  // ハブ「POINAVIA（ポイナビア）」（GitHub Pages の現行 URL。静的側 site.ts と一致）
  hubUrl: "https://mea-poikatsu.github.io/poinavia/",
  xAccount: "https://x.com/Boukansaizin000",
  dateModified: "2026-11-21",
} as const;

export const PAGE_SIZE = 20;

// 忍者AdMaxの同期タグ（POILINKA専用枠）。配置位置ごとに枠を分ける。
// first＝トップのヒーロー直後／last＝ページ末尾寄り。各位置にSP用・PC用のペアを持つ。
// 静的側（src/data/site.ts）も同じタグ・同じ構造で揃える。
export const ADMAX = {
  first: {
    spScript: "https://adm.shinobi.jp/s/bf6b3318babba72bb09de6da139f5523",
    pcScript: "https://adm.shinobi.jp/s/360a17b34f7a16b0e34d65f593fb2bf4",
  },
  last: {
    spScript: "https://adm.shinobi.jp/s/db82e4067393b2a0eae0598cf66b586d",
    pcScript: "https://adm.shinobi.jp/s/a72885654820a11a29fe243fd48b4742",
  },
} as const;

// 投稿まわりの制限値（設計書 §5.2 / §5.5）
export const LIMITS = {
  codeMaxLength: 64,
  displayNameMaxLength: 30,
  commentMaxLength: 200,
  reportDetailMaxLength: 500,
  bodyMaxBytes: 10 * 1024,
  duplicateCodeWindowSec: 600, // 同一コードの再投稿ブロック（10分）
  minPostIntervalSec: 60, // 同一IPの連続投稿ブロック（1分）
  postsPerHourPerIp: 5, // 同一IPは1時間に5件まで
  reportsPerHourPerIp: 10, // 同一IPの通報は1時間に10件まで
} as const;

export const REPORT_REASONS = [
  { value: "spam", label: "スパム・宣伝" },
  { value: "false_info", label: "うその情報・使えないコード" },
  { value: "personal_info", label: "個人情報が含まれている" },
  { value: "abuse", label: "誹謗中傷・不快な内容" },
  { value: "other", label: "その他" },
] as const;
