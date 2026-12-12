// 【自動生成・手編集禁止】このファイルは generate-s03-data.py が
// 正本 services-data.json と表示側データ s03-display-data.json から生成する。
// コード・URL・特典・名称を直す時は正本側を直して再生成すること。
// 掲示板対象21サービスのマスタデータ（＋投稿フォームの「その他」カテゴリ）。
// 変更する前に必ず prepost_referral_check の手順で照合すること。
// operatorUrl が null のサービスは紹介URLが存在しない（勝手に作らない）。
// codeIsUrl が true のサービス（楽天モバイル）は、紹介コードの代わりに
// 紹介リンクそのものをコード欄に入れる「リンク型」。コード欄のURLはこの型に限り許可される。

export interface CodeCard {
  label: string;
  code: string;
  benefit: string;
  how: string;
}

export interface Service {
  slug: string;
  name: string;
  blogSlug: string;
  benefit: string;
  deadline: string | null; // 正本 services-data.json の期限（なければ null）
  verified: string | null; // 正本の特典・条件の確認日
  operatorCode: string;
  operatorUrl: string | null;
  codeIsUrl?: boolean;
  blurb: string;
  codeLabel?: string;
  codeCardsLead?: string;
  codeCards?: CodeCard[];
  intro: string[];
  howTo: string[];
  notes: string[];
}

export const SERVICES: Service[] = [
  {
    slug: 'freecash',
    name: 'Freecash',
    blogSlug: 'freecash',
    benefit: '1,430円分（＋α 毎日のルーレット）',
    deadline: null,
    verified: '2026-11-24',
    operatorCode: '3BQLXB',
    operatorUrl: 'https://freecash.com/r/3BQLXB',
    blurb: 'ゲームを遊ぶだけで報酬が貯まる、海外発の人気ポイ活サービス。',
    intro: [
      'Freecashは、紹介リンクから登録して対象のゲームをプレイするだけで報酬がもらえる、海外発の人気ポイ活サービスです。スマホで簡単に始められ、ゲームを楽しみながらポイントを貯められます。',
      'このページでは、Freecashの紹介コードを投稿・検索できます。＋αとして毎日のルーレットもあります。',
    ],
    howTo: [
      '紹介リンクからFreecashに新規登録する',
      '対象のゲームを選んでプレイする',
      '条件を達成して報酬を受け取る',
    ],
    notes: [
      '＋αとして毎日のルーレットもあります。',
    ],
  },
  {
    slug: 'warau',
    name: 'ワラウ',
    blogSlug: 'warau',
    benefit: '2,500円分',
    deadline: 'キャンペーンは2027-01-31まで（個別条件は登録から60日以内に達成）',
    verified: '2026-12-03',
    operatorCode: 'bEs7',
    operatorUrl: 'https://www.warau.jp/friend/reg/bEs5',
    blurb: '老舗ポイントサイト。1pt＝1円、最低300ptから交換できます。',
    intro: [
      'ワラウは、1pt＝1円で分かりやすい老舗ポイントサイトです。300ptから交換でき、交換先はVポイント・dポイント・ギフトカード・現金など約40種類。ゲーム・アプリ・買い物・アンケートで毎日貯まります。',
      '紹介経由の登録なら初回ボーナスが300円分→500円分にアップし、2,500円分のチャンスがあります。このページではワラウの紹介コードを投稿・検索できます。',
    ],
    howTo: [
      '紹介リンクからワラウに新規登録する（自動で紹介が適用されます）',
      '登録後に届く案内に沿って初回ボーナスを受け取る',
    ],
    notes: [
      '紹介コードは bEs7、紹介URLの末尾は bEs5 です。コードとURL末尾が違うのが正しい表記です。',
      'ワラウコインは別物で、10コイン＝1ptです。ポイントのレートと混同しないようご注意ください。',
    ],
  },
  {
    slug: 'hapitas',
    name: 'ハピタス',
    blogSlug: 'hapitas',
    benefit: '2,400円分',
    deadline: '12月紹介キャンペーンは2026-12-31まで（有効判定期限は2027-01-31まで）',
    verified: '2026-12-03',
    operatorCode: 'INXAHV',
    operatorUrl: 'https://hapitas.jp/appinvite?i=26164523',
    blurb: 'お買い物やサービス利用で貯まるポイントサイト。1P＝1円。',
    intro: [
      'ハピタスは、1P＝1円・登録無料のポイントサイトです。お買い物以外にもゲームやアプリでもポイントが貯まり、貯めたポイントは現金や電子マネー、ギフト券に交換できます。',
      '紹介経由の登録＋条件達成で2,400円分。このページではハピタスの紹介コードを投稿・検索できます。',
    ],
    howTo: [
      '紹介URLからハピタスに新規登録する（コード入力は不要です）',
      'メール認証と3日連続ログインで200円分',
      '広告利用5,000円分以上などで、さらにボーナスが加算されます',
    ],
    notes: [
      '特典は条件達成分を合計した額です。内訳はブログの紹介記事で確認できます。',
    ],
  },
  {
    slug: 'moppy',
    name: 'モッピー',
    blogSlug: 'moppy',
    benefit: '7,000円分（＋α 12月抽選ドリンクギフト）',
    deadline: '12月友達紹介キャンペーンは2026-12-31まで（常時特典の達成期限は入会月の翌々月末まで）',
    verified: '2026-12-03',
    operatorCode: '7xaGA123',
    operatorUrl: 'https://pc.moppy.jp/entry/invite.php?invite=7xaGA123',
    blurb: '累計利用者1,400万人突破の人気ポイントサイト。',
    intro: [
      'モッピーは、累計利用者1,400万人突破、20年以上の運営実績がある人気ポイントサイトです。登録料・年会費は一切無料で、貯めたポイントは現金・PayPay・電子マネー・マイルに交換できます。',
      '新規登録＆広告利用で7,000円分のチャンス。このページではモッピーの紹介コードを投稿・検索できます。',
    ],
    howTo: [
      '紹介URLからモッピーに新規登録する',
      '広告利用で5,000円分以上を達成すると、特典の対象になります',
    ],
    notes: [
      '5,000円分達成には、クレジットカード発行や口座開設などの高額案件を活用する方法もあります。',
    ],
  },
  {
    slug: 'ecnavi',
    name: 'ECナビ',
    blogSlug: 'ecnavi',
    benefit: '1,150円相当（本人認証150円相当＋Amazonギフトカード1,000円分）',
    deadline: '登録は2026-12-31まで（本人認証は90日以内、ポイント交換は登録月の翌月末まで）',
    verified: '2026-11-29',
    operatorCode: '4o3cz',
    operatorUrl: 'https://ecnavi.jp/invite/?id=4o3cz',
    blurb: '老舗ポイントサイト。買い物やアンケートなどでポイントが貯まります。',
    intro: [
      'ECナビは、買い物やサービス利用、アンケートなどでポイントが貯まる老舗のポイントサイトです。紹介経由で登録し、90日以内に本人認証を完了すると1,500pt＝150円相当がもらえ、2026-12-31までの登録で翌月末までにポイント交換するとAmazonギフトカード1,000円分ももらえます。合計1,150円相当です。',
      'このページではECナビの紹介コードを投稿・検索できます。',
    ],
    howTo: [
      '紹介リンクからECナビに新規登録する',
      '登録から90日以内に本人認証を完了する',
      '合計1,150円相当（本人認証150円相当＋Amazonギフトカード1,000円分）を受け取る',
    ],
    notes: [
      'レートは10pt＝1円です。貯めたポイントはPeXへ3,000ptから手数料無料で交換できます。',
    ],
  },
  {
    slug: 'pointtown',
    name: 'ポイントタウン',
    blogSlug: 'pointtown',
    benefit: '2,000円分',
    deadline: null,
    verified: '2026-11-29',
    operatorCode: 'jYVXibYALfx2P',
    operatorUrl: 'https://www.pointtown.com/registration?intrid=jYVXib8GpEBSJ',
    blurb: 'GMOメディア運営・会員900万人以上の老舗ポイントサイト。1pt＝1円。',
    intro: [
      'ポイントタウンは、GMOメディアが運営する会員900万人以上の老舗ポイントサイトです。1pt＝1円で分かりやすく、多くの交換先で100ptから交換できます。',
      '紹介経由で登録し、入会月の翌々月末までに承認済みの対象案件で5,000円分以上を獲得すると、ミッション特典で2,000円分がもらえます。このページではポイントタウンの紹介コードを投稿・検索できます。',
    ],
    howTo: [
      '紹介リンクからポイントタウンに新規登録する',
      '入会月の翌々月末までに、承認済みの対象案件で5,000円分以上を獲得する',
      'ミッション特典で2,000円分を受け取る',
    ],
    notes: [
      'アプリから始める場合は、アプリ用紹介コードをインストール後72時間以内に入力してください。',
      'レートは1pt＝1円です。',
    ],
  },
  {
    slug: 'gendama',
    name: 'げん玉',
    blogSlug: 'gendama',
    benefit: '600円分（内訳：入会100円分＋ミッション500円分、6,000pt）',
    deadline: null,
    verified: '2026-11-29',
    operatorCode: '4djvrxd2',
    operatorUrl: 'https://www.gendama.jp/invite/?frid=7578477&ref=90000-url',
    blurb: 'ゲームやサービス利用などでポイントが貯まるポイントサイト。',
    intro: [
      'げん玉は、ゲームやサービス利用などでポイントが貯まるポイントサイトです。紹介経由で登録すると、入会で1,000pt＝100円分が即時もらえて、登録後30日以内のミッションクリアでさらに5,000pt＝500円分、合計6,000pt＝600円分がもらえます。',
      'このページではげん玉の紹介コードを投稿・検索できます。',
    ],
    howTo: [
      '紹介リンクからげん玉に新規登録する（メールアドレスで登録してください）',
      '入会で1,000pt＝100円分を受け取る',
      '登録後30日以内のミッションをクリアして5,000pt＝500円分を受け取る',
    ],
    notes: [
      'SNSアカウントで登録した場合は紹介コードを入力できないため、特典を受けるにはメールアドレスでの登録が必要です。',
    ],
  },
  {
    slug: 'tiktok',
    name: 'TikTok',
    blogSlug: 'tiktok',
    benefit: '6,000円分',
    deadline: null,
    verified: '2026-11-24',
    operatorCode: '284097117',
    operatorUrl: 'https://www.tiktok.com/d/2/ZS95eXT2BVYrj-ifnut/',
    blurb: '世界中で人気のショート動画アプリ。新規登録で報酬獲得チャンス。',
    intro: [
      'TikTokは世界中で人気のショート動画アプリです。新規登録＋条件達成で6,000円分の報酬獲得チャンスがあります。',
      'このページではTikTokの招待コードを投稿・検索できます。登録時のコツを守ると、招待が反映されやすくなります。',
    ],
    howTo: [
      'Wi-FiをOFFにして、モバイル通信で招待URLを直接開く',
      '「ダウンロードを開く」ではなく、招待URLからそのまま進む',
      '新規登録して、イベント条件を達成する',
    ],
    notes: [
      '特典額はキャンペーン内容により変わることがあります。アプリ内の最新案内をご確認ください。',
    ],
  },
  {
    slug: 'tiktok-lite',
    name: 'TikTok Lite',
    blogSlug: 'tiktok-lite',
    benefit: '1,400円分（登録のみ）／2,750円分（14日連続チェックイン、併用不可）',
    deadline: null,
    verified: '2026-11-24',
    operatorCode: '890270647',
    operatorUrl: 'https://lite.tiktok.com/t/ZS95eCoMwcGnP-vqbvO/',
    blurb: 'TikTokの軽量版。動画視聴などでコツコツポイントが貯まります。',
    intro: [
      'TikTok LiteはTikTokの軽量版アプリです。動画視聴などでコツコツポイントが貯まる、ポイ活向きのアプリで、本家TikTokと両方登録するのもOKです。',
      '新規登録で1,400円分の報酬獲得チャンス。このページではTikTok Liteの招待コードを投稿・検索できます。',
    ],
    howTo: [
      'Wi-FiをOFFにして、モバイル通信で招待URLを直接開く',
      '「ダウンロードを開く」経由ではなく、招待URLからそのまま進む',
      '新規登録して、アクティビティに参加する',
    ],
    notes: [
      '「ダウンロードを開く」経由だと招待が反映されないことがあります。',
    ],
  },
  {
    slug: 'orikuji',
    name: 'オリくじ',
    blogSlug: 'orikuji',
    benefit: '500円分（＋α 初回購入で100限定コイン）',
    deadline: null,
    verified: '2026-11-24',
    operatorCode: 'AZ3pOY',
    operatorUrl: 'https://bit.ly/4fEUA8S',
    blurb: '0円でも楽しめるオンラインオリパ。コード入力は新規登録後24時間以内に。',
    intro: [
      'オリくじは、0円でも楽しめるオンラインオリパ（オリジナルパック）サービスです。招待コードを入力すると500円分がプレゼントされます。',
      'このページではオリくじの招待コードを投稿・検索できます。コードの入力期限が短いので、登録したらすぐに手続きするのがおすすめです。',
    ],
    howTo: [
      'オリくじに新規登録する',
      '登録後24時間以内に、招待コードを入力する',
      '500円分を受け取る',
    ],
    notes: [
      '招待コードの入力は新規登録後24時間以内が条件です。期限を過ぎると特典の対象外になります。',
    ],
  },
  {
    slug: 'pokekatsu',
    name: 'ポケカツ',
    blogSlug: 'pokekatsu',
    benefit: '初回チャージ90%OFF＋初回課金で500コイン＋LINE友だち追加で300コイン',
    deadline: null,
    verified: '2026-11-23',
    operatorCode: '2BGZ325P',
    operatorUrl: null,
    blurb: 'スロットガチャが目玉のオンラインオリパ。',
    intro: [
      'ポケカツは、スロットガチャが目玉のオンラインオリパサービスです。登録は無料で、初回チャージは90%OFF。初回課金で500コイン、LINE友だち追加で300コインプレゼント。7日間ガチャも実施中です。',
      'ポケカツは招待コードのみの紹介です。このページではポケカツの招待コードを投稿・検索できます。',
    ],
    howTo: [
      'ポケカツに新規登録する',
      'アプリ・サイト内で招待コードを入力する',
    ],
    notes: [
      'ポケカツには紹介URLがありません。コードを文字で入力してください。',
    ],
  },
  {
    slug: 'sampo',
    name: 'サンポ',
    blogSlug: 'sampo',
    benefit: '4,000pt',
    deadline: null,
    verified: '2026-11-24',
    operatorCode: 'GTKZ6E',
    operatorUrl: 'https://www.sampo.cash/r/GTKZ6E',
    blurb: '歩くだけでポイントが貯まる無料アプリ。1,000歩ごとに宝箱が届きます。',
    intro: [
      'サンポは、歩くだけでポイントが貯まる無料アプリです。毎日の通勤・通学・お散歩がそのままポイ活になり、1,000歩ごとに宝箱が届きます。',
      '招待コードの入力で4,000ptがもらえます。このページではサンポの招待コードを投稿・検索できます。',
    ],
    howTo: [
      '紹介リンクからサンポのアプリを入れて新規登録する',
      'アプリ内で招待コードを入力する',
      '4,000ptを受け取る',
    ],
    notes: [
      'レートは110pt≒1円です。交換は33,000pt（300円分）から、PayPay・楽天ポイント・Amazonギフト券などに交換できます。',
      'コードを入力できるのは新規登録のときだけです。登録が終わってからは入力できません。',
    ],
  },
  {
    slug: 'butamaru',
    name: 'ぶたまる',
    blogSlug: 'butamaru',
    benefit: '500pt',
    deadline: null,
    verified: '2026-11-24',
    operatorCode: 'JUTN9FH',
    operatorUrl: 'https://app.moneypig.gy/friend_code?friend_code=JUTN9FH',
    blurb: 'ぶたの風船をタップして短いCMを見るだけでポイントが貯まるアプリ。',
    intro: [
      'ぶたまる（マネーピッグ）は、ぶたの風船をタップして短いCMを見るだけでポイントが貯まるアプリです。歩かなくてもOKなので、スキマ時間に気軽にポイ活できます。',
      '招待コードの入力などで500ptがもらえます。このページではぶたまるの招待コードを投稿・検索できます。',
    ],
    howTo: [
      '紹介リンクからぶたまるに登録する',
      '初回起動時に招待コードを入力する',
      'ブタップ10回＋アカウント作成で条件達成',
    ],
    notes: [
      '交換は300円分から、Amazonギフトカード・PayPayマネーライトなど13種類から選べます。レートは10pt＝1円です。',
    ],
  },
  {
    slug: 'dips',
    name: 'dipsファーム',
    blogSlug: 'dips',
    benefit: '水1,000g＋高級肥料15個＋コイン10枚（MEAPOI＋友達コード両方入力）',
    deadline: 'コイン10枚は2026-12-31まで（MEAPOIは登録から24時間以内）',
    verified: '2026-11-29',
    operatorCode: 'MEAPOI',
    operatorUrl: 'https://dips.underduck.io/farm/invite',
    blurb: '作物を育てて本物のギフトカードに挑戦できる無料ゲーム。コード入力は登録から24時間以内に。',
    codeLabel: '公式インフルエンサーコード',
    codeCardsLead: 'dipsファームのコードは2種類あります。どちらもメインのコードとして載せています。入力欄は種類ごとに別で、両方入力すると特典が両方もらえます。',
    codeCards: [
      {
        label: '友達招待コード',
        code: '9RNR7N',
        benefit: '高級肥料5個＋コイン10枚（コインは2026-12-31まで）',
        how: 'まずはこのコードで登録。友達招待コードの入力欄に入力すると、高級肥料5個＋コイン10枚（コインは2026-12-31まで）がもらえます。',
      },
      {
        label: '公式インフルエンサーコード',
        code: 'MEAPOI',
        benefit: '水1,000g＋高級肥料10個',
        how: '友達招待コードの次に、公式インフルエンサーコードの入力欄へ入力してください。登録から24時間以内が条件です。入力欄は友達招待コードと別で、両方入力すると特典が両方もらえます。',
      },
    ],
    intro: [
      'dipsファームは、作物を育てて楽しむ育成系のポイ活ゲームです。育てた作物で本物のギフトカードなどに挑戦できます。',
      'dipsファームのコードは2種類あります。まずは友達招待コード「9RNR7N」を入力すると、高級肥料5個＋コイン10枚がもらえます。両方入力で合計水1,000g＋高級肥料15個＋コイン10枚です。このページではdipsファームのコードを投稿・検索できます。',
      'その後に、公式インフルエンサーコード「MEAPOI」を登録から24時間以内に入力すると、水1,000g＋高級肥料10個がもらえて、スタートダッシュに使えます。友達招待コードと公式インフルエンサーコードは入力欄が別で、両方入力できるので、両方入れるのがお得です。',
    ],
    howTo: [
      'dipsアプリを入れて新規登録する',
      '友達招待コード「9RNR7N」を入力して、高級肥料5個＋コイン10枚を受け取る',
      '続けて、登録から24時間以内に公式インフルエンサーコード「MEAPOI」を入力する',
      '水1,000g＋高級肥料10個を受け取る（友達招待コードの特典と両方もらえます）',
    ],
    notes: [
      '公式インフルエンサーコード「MEAPOI」の入力は登録から24時間以内が条件です。',
    ],
  },
  {
    slug: 'rakuten-mobile',
    name: '楽天モバイル',
    blogSlug: 'rakuten-mobile',
    benefit: '13,000円分（乗り換え）／12,000円分（乗り換え以外）',
    deadline: null,
    verified: '2026-11-28',
    operatorCode: 'https://r10.to/hgZk3d',
    operatorUrl: 'https://r10.to/hgZk3d',
    codeIsUrl: true,
    blurb: '紹介リンク型のキャンペーン。初めての申込で楽天ポイントがもらえます。',
    intro: [
      '楽天モバイルは、紹介リンクから初めて申し込むと楽天ポイントがもらえるキャンペーンを実施中です。他社から電話番号そのまま乗り換え（MNP）なら13,000円分、乗り換え以外のお申し込みでも12,000円分がもらえます。',
      '楽天モバイルは招待コードではなく紹介リンク型のサービスです。このページでは、みんなの紹介リンクを投稿・検索できます（この掲示板では、楽天モバイルに限りコード欄に紹介リンクを貼れます）。',
    ],
    howTo: [
      '紹介リンクから楽天IDでログインする（持っていない方は新規登録でもOK）',
      'ログイン後、翌々月末日までに楽天モバイルのプランを申し込む',
      'プランの利用を開始する',
      'Rakuten Linkアプリから発信通話をする',
    ],
    notes: [
      'ポイントがもらえるのは、初めてお申し込みされる方限定のキャンペーンです。',
      '紹介を受けた方の契約情報が紹介者に伝わることはありません。',
    ],
  },
  {
    slug: 'mercari',
    name: 'メルカリ',
    blogSlug: 'mercari',
    benefit: '500円分',
    deadline: null,
    verified: '2026-11-28',
    operatorCode: 'HKRDNM',
    operatorUrl: 'https://link.jp.mercari.com/70tO/lpthbfqe',
    blurb: 'フリマアプリの定番。新規登録で500円分お得にお買い物できます。',
    intro: [
      'メルカリは、不用品を売ったりお得に買ったりできるフリマアプリです。招待コードを使って新規登録すると、500円分お得にお買い物できます。',
      'このページではメルカリの招待コードを投稿・検索できます。',
    ],
    howTo: [
      'メルカリのアプリをインストールする',
      '新規登録のときに招待コードを入力する',
      '500円分お得にお買い物できる特典を受け取る',
    ],
    notes: [
      '招待コードは新規登録のときに入力してください。',
    ],
  },
  {
    slug: 'paypay',
    name: 'PayPay',
    blogSlug: 'paypay',
    benefit: '300円分',
    deadline: null,
    verified: '2026-11-28',
    operatorCode: '02-49XLFP8',
    operatorUrl: 'https://s.paypay.ne.jp/5HWsZW',
    blurb: 'スマホ決済の定番。紹介コード入力＋1,000円以上の決済で300円分。',
    intro: [
      'PayPayは、スマホでかんたんに支払える決済アプリです。紹介コードを入力して条件を達成すると、300円分がもらえます。',
      'このページではPayPayの紹介コードを投稿・検索できます。',
    ],
    howTo: [
      'PayPayアプリをダウンロードして新規登録する',
      '新規登録画面または友だち紹介特典画面で紹介コードを入力する',
      '対象の支払い方法で1,000円以上の支払いをする',
      '後日、300円分が付与されます',
    ],
    notes: [
      'コード入力と1,000円以上の決済は、どちらも新規登録から60日以内が条件です（期限は登録日時の59日23時間59分後まで）。期限を過ぎると特典はもらえません。',
    ],
  },
  {
    slug: 'airwallet',
    name: 'エアウォレット',
    blogSlug: 'airwallet',
    benefit: '2,300円分（招待300円分＋初回登録2,000Ponta）＋α UFJ口座あり5,300円分',
    deadline: '新ラウンドは2026-12-21まで',
    verified: '2026-11-24',
    operatorCode: '6nzih9k',
    operatorUrl: 'https://coinplus.go.link/jH372',
    blurb: '銀行口座間の送金が手数料無料でできるアプリ。新規登録で2,300円分（招待300円分＋初回登録2,000Ponta）。',
    intro: [
      'エアウォレットは、銀行口座間の送金が手数料無料でできる便利なアプリです。招待コードを入力して新規登録し、リクルートID連携と本人確認を完了すると、2,300円分（招待300円分＋初回登録2,000Ponta）がもらえます。＋αとして三菱UFJ銀行口座からの初回チャージで5,300円分（2,000Pontaとは二者択一、2026-12-21まで）もあります。',
      '紹介は招待コードの入力が基本です。このページではエアウォレットの招待コードを投稿・検索できます。',
    ],
    howTo: [
      'エアウォレットに新規登録して招待コードを入力する',
      '2,300円分（招待300円分＋初回登録2,000Ponta）を受け取る',
    ],
    notes: [
      '登録は無料で始められます。難しい操作は必要ありません。',
    ],
  },
  {
    slug: 'usapo',
    name: 'うさポ',
    blogSlug: 'usapo',
    benefit: '2,050円相当',
    deadline: null,
    verified: '2026-12-11',
    operatorCode: 'KJQLYYWF',
    operatorUrl: 'https://usapo.go.link?adj_t=1x12x5nh_1xwcb02d',
    blurb: '歩数・ゲーム・案件でコインが貯まるポイ活アプリ。',
    intro: [
      'うさポは、歩数やゲーム、案件利用でコインが貯まるポイ活アプリです。招待コードを入力して会員登録すると50円相当、条件を達成すると2,000円相当、合計2,050円相当がもらえます。',
      'このページでは、うさポの招待コードを投稿・検索できます。コードは初回起動時に入力してください。後からは入力できません。',
    ],
    howTo: [
      'アプリをインストールして初回起動する',
      '招待コードを入力して会員登録する',
      '条件を達成して特典を受け取る',
    ],
    notes: [
      'Web版の紹介リンクとは併用できません。',
      '条件達成分は「お得」案件で累計5,000円相当の獲得が条件です。',
    ],
  },
  {
    slug: 'trima',
    name: 'トリマ',
    blogSlug: 'trima',
    benefit: '5,000マイル',
    deadline: null,
    verified: '2026-12-11',
    operatorCode: 'vqSvgsY5T',
    operatorUrl: 'https://trima.go.link/get',
    blurb: '移動・歩数でマイルが貯まるポイ活アプリ。',
    intro: [
      'トリマは、移動や歩数でマイルが貯まるポイ活アプリです。招待コードを入力して会員登録・電話番号認証を完了すると、5,000マイルがもらえます。',
      'このページでは、トリマの招待コードを投稿・検索できます。コードは初回起動時に入力してください。',
    ],
    howTo: [
      'アプリをインストールして初回起動する',
      '招待コードを入力して会員登録する',
      '電話番号認証を完了して5,000マイルを受け取る',
    ],
    notes: [
      '電話番号認証が必須です。',
    ],
  },
  {
    slug: 'npopo',
    name: 'ンポポ',
    blogSlug: 'npopo',
    benefit: '2,000pt',
    deadline: null,
    verified: '2026-12-11',
    operatorCode: '418940',
    operatorUrl: 'https://app.adjust.com/24i1qk6k',
    blurb: '歩数・移動でポイントが貯まるポイ活アプリ。',
    intro: [
      'ンポポは、歩数や移動でポイントが貯まるポイ活アプリです。会員登録から3日以内に招待コードを入力すると、2,000ptがもらえます。',
      'このページでは、ンポポの招待コードを投稿・検索できます。入力期限は登録から3日以内なので、登録したら早めに入力してください。',
    ],
    howTo: [
      'アプリをインストールして会員登録する',
      '登録から3日以内に招待コードを入力する',
      '2,000ptを受け取る',
    ],
    notes: [
      'コード入力は会員登録から3日以内です。',
      '100pt＝1円です。',
    ],
  },
];

export const SERVICE_MAP: Record<string, Service> = Object.fromEntries(
  SERVICES.map((s) => [s.slug, s]),
);

export const SERVICE_SLUGS = SERVICES.map((s) => s.slug);

// 正本 services-data.json の更新日（meta.updated）。最終更新日の導出に使う。
export const CANON_UPDATED: string | null = '2026-12-11';

// POINAVIA（S01）トップ内アンカー（#svc-<blogSlug>）が存在しないサービス。
// 現在は対象なし。
export const NO_HUB_ANCHOR_SLUGS: readonly string[] = [];

// 「その他」カテゴリ：21サービス以外の招待コードを、サービス名の自由記入つきで投稿できる。
// 専用ページや運営者コードは持たないため SERVICES には含めず、スラッグだけを別に定義する。
export const OTHER_SLUG = 'other';
export const OTHER_NAME = 'その他';

// リンク型サービス（コード欄にURLを貼る）のスラッグ一覧。
export const LINK_CODE_SLUGS = SERVICES.filter((s) => s.codeIsUrl).map((s) => s.slug);
