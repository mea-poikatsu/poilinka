// 【自動生成・手編集禁止】このファイルは generate-s03-data.py が
// 正本 services-data.json と表示側データ s03-display-data.json から生成する。
// コード・URL・特典を直す時は正本側を直して再生成すること。
// 紹介カード（運営者＝メアのコード）の表示データ。
// ブログ記事 URL は `${SITE.blogBaseUrl}/articles/<blogSlug>/`。

export interface ServiceCard {
  slug: string; // 掲示板の services.slug と一致
  blogSlug: string; // ポイ活ブログの記事スラッグ
  benefit: string; // 特典の短い表記
  operatorCode: string | null; // メアの紹介コード（楽天モバイル等リンクのみの場合は null）
  operatorUrl: string | null; // メアの紹介URL（ないサービスは null。勝手に作らない）
  blurb: string; // 1行紹介
}

export const SERVICE_CARDS: Record<string, ServiceCard> = {
  freecash: {
    slug: "freecash",
    blogSlug: "freecash",
    benefit: "1,430円分＋ルーレット",
    operatorCode: "3BQLXB",
    operatorUrl: "https://freecash.com/r/3BQLXB",
    blurb: "ゲームを遊ぶだけで報酬が貯まる、海外発の人気ポイ活サービス。",
  },
  warau: {
    slug: "warau",
    blogSlug: "warau",
    benefit: "2,500円分",
    operatorCode: "bEs7",
    operatorUrl: "https://www.warau.jp/friend/reg/bEs5",
    blurb: "老舗ポイントサイト。1pt＝1円、最低300ptから交換できます。",
  },
  hapitas: {
    slug: "hapitas",
    blogSlug: "hapitas",
    benefit: "2,400円分",
    operatorCode: "INXAHV",
    operatorUrl: "https://hapitas.jp/appinvite?i=26164523",
    blurb: "お買い物やサービス利用で貯まるポイントサイト。1P＝1円。",
  },
  moppy: {
    slug: "moppy",
    blogSlug: "moppy",
    benefit: "7,000円分（＋α 12月抽選ドリンクギフト）",
    operatorCode: "7xaGA123",
    operatorUrl: "https://pc.moppy.jp/entry/invite.php?invite=7xaGA123",
    blurb: "累計利用者1,400万人突破の人気ポイントサイト。",
  },
  tiktok: {
    slug: "tiktok",
    blogSlug: "tiktok",
    benefit: "6,000円分",
    operatorCode: "284097117",
    operatorUrl: "https://www.tiktok.com/d/2/ZS95eXT2BVYrj-ifnut/",
    blurb: "世界中で人気のショート動画アプリ。新規登録で報酬獲得チャンス。",
  },
  "tiktok-lite": {
    slug: "tiktok-lite",
    blogSlug: "tiktok-lite",
    benefit: "1,400円分（登録のみ）／2,750円分（14日連続チェックイン・併用不可）",
    operatorCode: "890270647",
    operatorUrl: "https://lite.tiktok.com/t/ZS95eCoMwcGnP-vqbvO/",
    blurb: "TikTokの軽量版。動画視聴などでコツコツポイントが貯まります。",
  },
  orikuji: {
    slug: "orikuji",
    blogSlug: "orikuji",
    benefit: "500円分（＋α 初回購入で100限定コイン）",
    operatorCode: "AZ3pOY",
    operatorUrl: "https://bit.ly/4fEUA8S",
    blurb: "0円でも楽しめるオンラインオリパ。コード入力は新規登録後24時間以内に。",
  },
  pokekatsu: {
    slug: "pokekatsu",
    blogSlug: "pokekatsu",
    benefit: "初回チャージ90%OFF＋初回課金で500コイン＋LINE友だち追加で300コイン（＋α 招待経由・累計1,000円利用で300コイン）",
    operatorCode: "2BGZ325P",
    operatorUrl: null,
    blurb: "スロットガチャが目玉のオンラインオリパ。",
  },
  sampo: {
    slug: "sampo",
    blogSlug: "sampo",
    benefit: "4,000pt",
    operatorCode: "GTKZ6E",
    operatorUrl: null,
    blurb: "歩くだけでポイントが貯まる無料アプリ。1,000歩ごとに宝箱が届きます。",
  },
  butamaru: {
    slug: "butamaru",
    blogSlug: "butamaru",
    benefit: "500pt",
    operatorCode: "JUTN9FH",
    operatorUrl: "https://app.moneypig.gy/friend_code?friend_code=JUTN9FH",
    blurb: "ぶたの風船をタップして短いCMを見るだけでポイントが貯まるアプリ。",
  },
  dips: {
    slug: "dips",
    blogSlug: "dips",
    benefit: "水1,000g＋高級肥料15個＋コイン10枚",
    operatorCode: "MEAPOI",
    operatorUrl: "https://dips.underduck.io/farm/invite",
    blurb: "作物を育てて本物のギフトカードに挑戦できる無料ゲーム。コード入力は登録から24時間以内に。",
  },
};
