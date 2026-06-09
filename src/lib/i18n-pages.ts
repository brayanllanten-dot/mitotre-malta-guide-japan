import type { Lang } from "./i18n";

export interface PageNav {
  home: string;
  tours: string;
  transfers: string;
  guides: string;
  practical: string;
  contact: string;
}

export interface ServiceCard {
  title: string;
  description: string;
  cta: string;
  href: string;
}

export interface CtaBanner {
  title: string;
  subtitle: string;
  whatsapp: string;
  contactBtn: string;
}

export interface BenefitCard {
  icon: string;
  title: string;
  description: string;
}

export interface TourCourse {
  title: string;
  duration: string;
  highlights: string[];
  note: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface TransportOption {
  title: string;
  description: string;
}

export interface GuideDestination {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  tip: string;
  image: string;
}

export interface PracticalSection {
  icon: string;
  title: string;
  content: string;
}

export interface ContactMethod {
  icon: string;
  title: string;
  description: string;
  buttonText: string;
  href: string;
  color: string;
}

export interface PageTranslations {
  lang: Lang;
  pageNav: PageNav;
  services: {
    title: string;
    subtitle: string;
    cards: ServiceCard[];
  };
  cta: CtaBanner;
  tours: {
    pageTitle: string;
    metaDescription: string;
    hero: { title: string; subtitle: string };
    whyTitle: string;
    benefits: BenefitCard[];
    coursesTitle: string;
    courses: TourCourse[];
    faqTitle: string;
    faqs: FaqItem[];
    ctaTitle: string;
    ctaSubtitle: string;
  };
  transfers: {
    pageTitle: string;
    metaDescription: string;
    hero: { title: string; subtitle: string };
    airportTitle: string;
    airportDesc: string;
    airportAdvantages: string[];
    islandTitle: string;
    islandOptions: TransportOption[];
    ferryTitle: string;
    ferryDesc: string;
    ferryTips: string[];
    ctaTitle: string;
    ctaSubtitle: string;
  };
  guides: {
    pageTitle: string;
    metaDescription: string;
    hero: { title: string; subtitle: string };
    destinations: GuideDestination[];
    ctaTitle: string;
    ctaSubtitle: string;
  };
  practicalFull: {
    pageTitle: string;
    metaDescription: string;
    hero: { title: string; subtitle: string };
    sections: PracticalSection[];
  };
  contact: {
    pageTitle: string;
    metaDescription: string;
    hero: { title: string; subtitle: string };
    methodsTitle: string;
    methods: ContactMethod[];
    formTitle: string;
    formSubtitle: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjectOptions: string[];
      message: string;
      messagePlaceholder: string;
      submit: string;
      successTitle: string;
      successMessage: string;
    };
  };
}

const ja: PageTranslations = {
  lang: "ja",
  pageNav: {
    home: "ホーム",
    tours: "ツアー",
    transfers: "送迎",
    guides: "ガイド",
    practical: "情報",
    contact: "お問い合わせ",
  },
  services: {
    title: "MITOTREのサービス",
    subtitle: "マルタ旅行を、もっと深く、もっと安心に。日本語でサポートいたします。",
    cards: [
      {
        title: "プライベートツアー",
        description: "日本語ガイドによる少人数制のプライベートツアー。ヴァレッタ、ゴゾ島、イムディーナなど、ご希望に合わせたルートをご用意します。",
        cta: "ツアーを見る",
        href: "/tours",
      },
      {
        title: "空港送迎・島内移動",
        description: "マルタ国際空港からホテルまで、快適・安全にお送りします。島内の観光移動もお気軽にご相談ください。",
        cta: "送迎を見る",
        href: "/transfers",
      },
      {
        title: "観光スポットガイド",
        description: "ヴァレッタ、イムディーナ、ゴゾ島、ブルーラグーンなど、各エリアの詳細な観光情報をご提供します。",
        cta: "ガイドを見る",
        href: "/guides",
      },
    ],
  },
  cta: {
    title: "マルタ旅行のご相談はお気軽に",
    subtitle: "ツアー、送迎、観光情報など、何でもお問い合わせください。日本語でサポートいたします。",
    whatsapp: "WhatsAppで相談する",
    contactBtn: "お問い合わせフォーム",
  },
  tours: {
    pageTitle: "マルタ プライベートツアー | MITOTRE",
    metaDescription: "マルタのプライベートツアー。日本語ガイド、少人数制、ヴァレッタ・ゴゾ島・イムディーナなどカスタムコースをご用意。",
    hero: {
      title: "プライベートツアー",
      subtitle: "日本語ガイドと一緒に、マルタの魅力を深く体験する。",
    },
    whyTitle: "プライベートツアーを選ぶ理由",
    benefits: [
      { icon: "🇯🇵", title: "日本語対応", description: "日本語でコミュニケーションが取れるため、細かなニュアンスや質問も安心してお伝えいただけます。" },
      { icon: "🕐", title: "柔軟なスケジュール", description: "出発時間や訪問順序はお客様のご都合に合わせます。ゆっくりご覧になりたいスポットに時間をかけられます。" },
      { icon: "👥", title: "少人数制", description: "グループツアーのような混雑なし。家族や友人と、プライベートな空間でマルタを満喫できます。" },
      { icon: "🛡️", title: "安心サポート", description: "現地情報、レストランの予約サポート、緊急時の対応など、旅行中の万全のサポートをご提供します。" },
    ],
    coursesTitle: "おすすめコース",
    courses: [
      {
        title: "ヴァレッタ半日観光",
        duration: "約4時間",
        highlights: ["ヴァレッタ旧市街", "聖ヨハネ大聖堂", "アッパーバラッカガーデン", "共和国広場"],
        note: "世界遺産の首都を効率よく巡るコース。午前出発がおすすめです。",
      },
      {
        title: "マルタ島1日ツアー",
        duration: "約8時間",
        highlights: ["ヴァレッタ", "イムディーナ", "ハジャーイム神殿（世界遺産）", "マルサシュロック漁港"],
        note: "マルタ島の主要スポットを一日で巡る充実のコース。",
      },
      {
        title: "ゴゾ島終日ツアー",
        duration: "約10時間（フェリー含む）",
        highlights: ["ゴゾ島フェリー", "ヴィクトリア（ラバト）", "ジュガンティーヤ神殿", "シャラ湾"],
        note: "マルタ本島とは異なる魅力を持つゴゾ島を一日かけて探索します。",
      },
      {
        title: "マルタ2日間コース",
        duration: "2日間",
        highlights: ["ヴァレッタ・聖ヨハネ大聖堂", "イムディーナ・ハジャーイム神殿", "ゴゾ島・ブルーラグーン", "マルサシュロック"],
        note: "マルタの歴史・自然・文化をじっくり楽しみたい方に最適なコース。",
      },
    ],
    faqTitle: "よくあるご質問",
    faqs: [
      { q: "ツアーの料金はどのくらいですか？", a: "コースや参加人数によって異なります。お問い合わせフォームまたはWhatsAppにてご要望をお知らせいただければ、お見積もりをお出しします。" },
      { q: "子連れ・高齢者でも参加できますか？", a: "はい、もちろんです。お子様連れや高齢のお客様のペースに合わせた柔軟なプランをご用意します。車椅子対応についてもご相談ください。" },
      { q: "何名から申し込めますか？", a: "お一人様からお申し込みいただけます。ご家族・グループでのご参加も歓迎いたします。" },
      { q: "コースのカスタマイズはできますか？", a: "はい、ご希望のスポットや訪問順序をお知らせいただければ、お客様だけのオリジナルコースをご提案します。" },
      { q: "雨天や悪天候の場合はどうなりますか？", a: "天候状況に応じて、屋内スポットを優先するなど柔軟に対応いたします。安全が最優先ですので、荒天時はスケジュールを変更させていただく場合があります。" },
      { q: "日本からの予約はできますか？", a: "はい、日本からオンラインでご予約・お問い合わせが可能です。お早めのご連絡をおすすめします。" },
    ],
    ctaTitle: "ご希望のコースをお気軽にご相談ください",
    ctaSubtitle: "カスタムコースのご要望、日程のご相談など、日本語でお応えいたします。",
  },
  transfers: {
    pageTitle: "マルタ 空港送迎・移動サービス | MITOTRE",
    metaDescription: "マルタ国際空港からホテルへの送迎サービス。安全・快適・日本語対応。島内移動やゴゾ島フェリーの案内も。",
    hero: {
      title: "空港送迎・島内移動",
      subtitle: "マルタ到着から帰国まで、安心の移動サポート。",
    },
    airportTitle: "空港送迎サービス",
    airportDesc: "マルタ国際空港（MLA）からご宿泊のホテルまで、プロのドライバーがお迎えします。フライトの遅延にも柔軟に対応。日本語でのコミュニケーションが可能です。",
    airportAdvantages: [
      "✈️ フライト追跡対応 — 遅延があっても待機します",
      "🏨 ホテル直行 — 荷物の多いご旅行も安心",
      "💬 日本語でコミュニケーション可能",
      "🚗 清潔・快適な車両使用",
      "📍 空港出口でお名前プレートを持ってお出迎え",
    ],
    islandTitle: "島内交通ガイド",
    islandOptions: [
      { title: "路線バス", description: "マルタ全島をカバーするPublic Transport（Tallinja）バスが運行。1回€2程度と安価。ただし本数や路線が限られるため、観光シーズンは混雑することも。観光には専用送迎の方が効率的です。" },
      { title: "タクシー・配車アプリ", description: "公式タクシーはメーター制。eCabsなどの配車アプリも利用可能で、料金が事前にわかり便利です。空港タクシーは正規業者を利用することをおすすめします。" },
      { title: "レンタカー", description: "マルタは左側通行（日本と同じ）のため、日本人旅行者にも比較的なじみやすいです。ただし旧市街は狭く駐車が難しいため、郊外の移動に向いています。" },
      { title: "MITOTREの専用送迎", description: "ご希望の時間・場所への移動はMITOTREにお任せください。観光地間の移動、日帰り旅行、夕食の送迎など柔軟に対応いたします。" },
    ],
    ferryTitle: "ゴゾ島フェリー",
    ferryDesc: "マルタ本島北部のチェルケム港からゴゾ島ムジャール港へ、フェリーで約25分。1日数十便が運行しており、徒歩でも車両でも乗船可能です。",
    ferryTips: [
      "⏰ チェルケム港までの移動には余裕を持って",
      "🚗 車両ごと乗船する場合は事前予約を推奨",
      "🎟️ 往復チケットは車両持ち込みなら€4.65〜（2024年時点）",
      "🌤️ 悪天候時は欠航になる場合があります",
      "📱 Gozo Channelアプリで時刻表・混雑状況を確認できます",
    ],
    ctaTitle: "移動のご相談はこちら",
    ctaSubtitle: "空港送迎のご予約、島内移動のアレンジなど、お気軽にお問い合わせください。",
  },
  guides: {
    pageTitle: "マルタ 観光ガイド — ヴァレッタ・イムディーナ・ゴゾ島 | MITOTRE",
    metaDescription: "マルタの主要観光地ガイド。ヴァレッタ、イムディーナ、ゴゾ島、ブルーラグーンの見どころ・アクセス・観光のコツを紹介。",
    hero: {
      title: "観光ガイド",
      subtitle: "マルタの主要エリアを、現地の目線でご案内します。",
    },
    destinations: [
      {
        id: "valletta",
        name: "ヴァレッタ",
        tagline: "世界最小の首都、世界最大の遺産",
        description: "ユネスコ世界文化遺産に登録されているマルタの首都ヴァレッタは、世界でも有数の小さな首都でありながら、その密度の高さは他に類を見ません。騎士団長によって16世紀に建設されたこの「計画都市」は、碁盤の目状の街路と蜂蜜色の石灰岩の建物が織りなす景観が印象的。ユネスコが「世界で最も芸術作品が集中した都市の一つ」とも評しています。",
        highlights: [
          "聖ヨハネ大聖堂 — カラヴァッジョ作品を所蔵するバロックの傑作",
          "アッパーバラッカガーデン — グランドハーバーを一望する絶景スポット",
          "共和国通り — メインショッピング＆カフェストリート",
          "マルタ国立博物館 — マルタの歴史を深く知るならここ",
          "ロウアーバラッカガーデン — 午前中の砲礼式（無料）が見どころ",
        ],
        tip: "💡 観光のコツ: 夏の午後は非常に暑いため、午前中の訪問がおすすめ。メインストリートから一本入った路地にも隠れた絶景や小さなカフェが点在しています。",
        image: "valletta.jpg",
      },
      {
        id: "mdina",
        name: "イムディーナ",
        tagline: "静寂の町 — 中世がそのまま残る城塞都市",
        description: "「静寂の町（The Silent City）」と呼ばれるイムディーナは、マルタのかつての首都。現在もわずか300人ほどの住民が暮らす、生きた中世の街です。高台に位置する城壁の上からはマルタ島の大パノラマが広がり、その姿はまるでファンタジー映画の世界。実際に映画やTVの撮影地としても知られています。",
        highlights: [
          "イムディーナ門 — 旧市街への入口となる壮麗な城門",
          "聖パウロ大聖堂 — バロック様式の精巧な内部装飾",
          "城壁の展望台 — マルタ全島を見渡す360度の絶景",
          "ドムス・ロマーナ博物館 — ローマ時代の遺跡を展示",
          "イムディーナのカフェ — 旧市街内のカフェは雰囲気抜群",
        ],
        tip: "💡 観光のコツ: 日中は観光客が多いですが、夕暮れ時は金色の光に染まる石畳が特に美しい。城壁からのサンセットビューは必見です。隣のラバト地区も合わせて訪れることをおすすめします。",
        image: "mdina.jpg",
      },
      {
        id: "gozo",
        name: "ゴゾ島",
        tagline: "マルタの弟分 — より緑豊かで、よりのんびり",
        description: "マルタ本島からフェリーで約25分のゴゾ島は、本島よりも緑豊かで農業が盛んな島。ゆったりとした時間が流れ、のどかな田園風景と劇的な海岸絶壁のコントラストが魅力です。マルタ最古の神殿遺跡の一つ、ジュガンティーヤ神殿（世界遺産）があるほか、独自の料理文化やクラフトも有名。日帰りでも十分楽しめますが、一泊するとより深くゴゾを体感できます。",
        highlights: [
          "ジュガンティーヤ神殿 — マルタ島より古いゴゾ固有の巨石神殿（世界遺産）",
          "ヴィクトリア（ラバト） — ゴゾの中心地、岩山の上の要塞都市",
          "シャラ湾（ラムラ湾） — ゴゾで最も美しいオレンジ色の砂浜",
          "タ・ピヌ聖堂 — ゴゾ島の象徴的な巡礼教会",
          "ゴゾチーズ・地元産品 — フレッシュチーズやワインのショッピング",
        ],
        tip: "💡 観光のコツ: 車両ごとフェリーに乗るか、ゴゾ側でレンタカー・タクシーを利用するのが便利。MITOTREのゴゾ島ツアーなら移動の心配なく効率よく観光できます。",
        image: "gallery/gozo-mgarr.jpg",
      },
      {
        id: "comino",
        name: "コミノ島・ブルーラグーン",
        tagline: "世界一美しいといわれる、エメラルドの海",
        description: "マルタとゴゾ島の間に浮かぶ小島コミノ。その最大の魅力がブルーラグーン（ブルー・ラグーン）です。まるでプールのような驚くほど透明な青緑の海は、世界でも屈指の美しさ。シュノーケリングに最適で、底まで見えるほどの透明度を誇ります。コミノ島自体には数軒のホテルしかなく、夏季（4月〜10月）はマルタ・ゴゾ島から日帰りのボートトリップが多数出発します。",
        highlights: [
          "ブルーラグーン — 透明度抜群のシュノーケルスポット",
          "クリスタルラグーン — ブルーラグーン隣の穴場スポット",
          "聖マリア塔 — コミノ島の歴史的ランドマーク",
          "野生のウサギとカモメ — 島に生息する野生動物",
        ],
        tip: "💡 観光のコツ: 夏の週末は非常に混雑します。4月・5月・9月・10月の訪問が混雑を避けるコツ。午前中の早い時間帯に到着するのがベストです。日焼け止めと飲料水を必ず持参してください。",
        image: "blue-lagoon.jpg",
      },
    ],
    ctaTitle: "詳しいルートやツアーはご相談ください",
    ctaSubtitle: "各エリアを組み合わせたオリジナルコースをご提案します。",
  },
  practicalFull: {
    pageTitle: "マルタ 旅行実用情報 | MITOTRE",
    metaDescription: "マルタ旅行に必要な全情報。アクセス・気候・通貨・ビザ・電気プラグ・SIM・緊急連絡先など、日本人向けに詳しく解説。",
    hero: {
      title: "実用情報",
      subtitle: "マルタ旅行を快適に楽しむための、すべての情報をここに。",
    },
    sections: [
      {
        icon: "✈️",
        title: "アクセス（日本から）",
        content: "日本からマルタへの直行便は現在運航していません。一般的なルートは①ドバイ経由（エミレーツ航空など）②イスタンブール経由（ターキッシュエアラインズ）③ロンドン・フランクフルト・パリなどヨーロッパ主要都市経由の3パターンです。総所要時間は乗り継ぎ待ち時間を含め14〜22時間程度。マルタ国際空港（MLA）はマルタ島南部のルカに位置し、市内中心部まで車で約15分です。",
      },
      {
        icon: "🌤️",
        title: "気候・ベストシーズン",
        content: "マルタは典型的な地中海性気候。年間の平均日照時間は約3,000時間で、「ヨーロッパ最多の日照時間」を誇る国のひとつです。\n\n• 春（3〜5月）: 15〜22℃。観光に最適。花が咲き誇る美しい季節。混雑が少なく穴場。\n• 夏（6〜9月）: 25〜35℃。海水浴シーズン。7・8月は非常に暑く、UV指数が最大値になることも。日焼け止め必須。\n• 秋（10〜11月）: 18〜28℃。混雑が落ち着き気候も穏やか。海も入れる温度。\n• 冬（12〜2月）: 10〜18℃。雨が増えるが観光自体は十分楽しめる。ヨーロッパ本土の厳冬期に比べると穏やか。",
      },
      {
        icon: "💶",
        title: "通貨・両替・チップ",
        content: "マルタの通貨はユーロ（EUR）です。2024年現在、1ユーロ≒165円前後（相場は変動します）。\n\n• ATM: 島内の主要エリアに多数設置。Visa/Mastercardが使えるATMが一般的。\n• クレジットカード: ほとんどのレストラン・ホテル・ショップで利用可能。\n• 両替: 空港の両替レートは割高なことが多い。市内のBankやポストオフィスの方がレートが良い場合も。\n• チップ: 義務ではないが、飲食店では料金の10%程度、タクシーは端数を切り上げる程度が一般的。请求書にservice chargeが含まれていれば不要。",
      },
      {
        icon: "🗣️",
        title: "言語",
        content: "マルタの公用語はマルタ語と英語の2言語。英語はほぼ全国民が流暢に話し、観光地での日常会話は英語のみで全く問題ありません。\n\nマルタ語はアラビア語をベースにイタリア語・英語などが混じった独自の言語で、ラテン文字で表記されます。観光客は知らなくても困りませんが、「Grazzi（グラッツィ）= ありがとう」を覚えると喜ばれます。イタリア語も多くの人が理解します。",
      },
      {
        icon: "🛂",
        title: "ビザ・入国条件",
        content: "日本国パスポート所持者: シェンゲン協定加盟国のため、90日以内の観光ならビザ不要。パスポートの残存有効期間は帰国日から3ヶ月以上必要。\n\n韓国籍旅行者: 同様にビザ不要（90日以内）。\n\n中国籍旅行者: 申根ビザ（シェンゲンビザ）の取得が必要です。出発前に日本または中国のマルタ大使館・領事館、またはイタリア大使館（マルタの代理）にて申請してください。\n\n2025年よりEU・ETIASの導入が予定されています（ビザ免除国の旅行者も事前登録が必要になる見込み）。最新情報を旅行前にご確認ください。",
      },
      {
        icon: "🔌",
        title: "電気・コンセント",
        content: "マルタのコンセント形状はイギリス式のタイプG（3ピン角形）、電圧は230V/50Hzです。日本の電化製品（100V）をそのまま使用するには変圧器が必要ですが、スマートフォンやPCの充電器などはほとんどの場合100〜240V対応のため変圧器は不要です（製品の仕様を確認してください）。プラグアダプターはマルタ到着後に空港や市内のショップで購入可能です。日本から持参すると安心。",
      },
      {
        icon: "📱",
        title: "インターネット・SIM",
        content: "マルタはEUのため、EU内でのローミング料金は国内料金と同一（ローミング規制あり）。EU圏のSIMカードをすでにお持ちの場合はそのままご利用いただけます。\n\n• 現地SIM: 空港・市内の通信会社（Melita、GO、Epic）のショップで購入可能。短期用プランで€10〜20程度から。\n• eSIM: AiraloなどのeSIMサービスで出発前に購入・設定が便利。\n• ホテルWi-Fi: ほとんどのホテルやカフェで無料Wi-Fiが利用可能。速度は場所によって異なります。",
      },
      {
        icon: "🏥",
        title: "緊急連絡先",
        content: "• 緊急（警察・救急・消防）: 112（EU共通番号）\n• 警察のみ: 2122 4001\n• マルタ国立病院（Mater Dei Hospital）: +356 2545 0000\n• 在マルタ日本国大使館（ローマ大使館が管轄）: +39 06 487991\n• 在マルタ韓国大使館（ブリュッセル大使館が管轄）: +32 2 675 5762\n\nEU内であるため、EHIC（ヨーロッパ健康保険カード）が使える場合は公立病院での基本的な医療が低コストで受けられます。海外旅行保険への加入を強くおすすめします。",
      },
      {
        icon: "💧",
        title: "飲料水・食事",
        content: "マルタの水道水は飲料可能ですが、石灰分が多く硬水のため、慣れていない方には市販のミネラルウォーター（ペットボトル）をおすすめします。スーパーマーケットで安価に購入できます。\n\n食文化: マルタ料理はイタリア・アラブ・イギリスの影響を受けた地中海料理が中心。新鮮なシーフード、ウサギ料理（伝統料理）、ペストリー系のお菓子が名物。マルタ産のワインやゴゾ産フレッシュチーズもお試しを。",
      },
      {
        icon: "💈",
        title: "チップのマナー",
        content: "マルタではチップの習慣があります。\n\n• レストラン: 10%程度。请求書にservice chargeが含まれている場合は不要。\n• タクシー: 端数を切り上げる程度（€0.5〜1程度）。\n• ホテルのポーター: €1〜2/荷物が目安。\n• 観光ガイド: ツアー終了後に€5〜10程度（義務ではありませんが喜ばれます）。\n\n強制ではありませんが、良いサービスを受けたと感じたら感謝の気持ちとして渡すのがマルタの習慣です。",
      },
    ],
  },
  contact: {
    pageTitle: "お問い合わせ | MITOTRE マルタ観光",
    metaDescription: "マルタのツアー・送迎・観光情報のお問い合わせはMITOTREへ。WhatsApp・メール・フォームで日本語対応。",
    hero: {
      title: "お問い合わせ",
      subtitle: "マルタ旅行のことなら、何でもお気軽にご相談ください。日本語でサポートいたします。",
    },
    methodsTitle: "お問い合わせ方法",
    methods: [
      {
        icon: "💬",
        title: "WhatsApp",
        description: "返信が早く、写真や詳細もやり取りできます。お気軽にメッセージをどうぞ。",
        buttonText: "WhatsAppで相談する",
        href: "https://wa.me/PLACEHOLDER",
        color: "green",
      },
      {
        icon: "✉️",
        title: "メール",
        description: "お問い合わせ内容を詳しくお書きいただける方はメールへ。通常24時間以内にご返信します。",
        buttonText: "メールで問い合わせる",
        href: "mailto:PLACEHOLDER@mitotre.com",
        color: "blue",
      },
      {
        icon: "📞",
        title: "電話",
        description: "お急ぎの方はお電話ください。現地マルタ時間でのご対応となります。",
        buttonText: "+356 XXXX XXXX",
        href: "tel:+356XXXXXXXX",
        color: "primary",
      },
    ],
    formTitle: "お問い合わせフォーム",
    formSubtitle: "以下のフォームにご記入いただければ、担当者よりご連絡いたします。",
    form: {
      name: "お名前",
      namePlaceholder: "山田 太郎",
      email: "メールアドレス",
      emailPlaceholder: "taro@example.com",
      subject: "お問い合わせ種別",
      subjectOptions: ["ツアーについて", "空港送迎について", "観光情報について", "その他"],
      message: "メッセージ",
      messagePlaceholder: "ご旅行の日程、ご人数、ご希望などをお気軽にお書きください。",
      submit: "送信する",
      successTitle: "送信完了",
      successMessage: "お問い合わせありがとうございます。担当者より48時間以内にご連絡いたします。",
    },
  },
};

const en: PageTranslations = {
  lang: "en",
  pageNav: {
    home: "Home",
    tours: "Tours",
    transfers: "Transfers",
    guides: "Guides",
    practical: "Info",
    contact: "Contact",
  },
  services: {
    title: "MITOTRE Services",
    subtitle: "Experience Malta deeper and safer — with full support in your language.",
    cards: [
      {
        title: "Private Tours",
        description: "Small-group private tours with Japanese-speaking guides. Valletta, Gozo, Mdina and more — customised to your schedule.",
        cta: "View Tours",
        href: "/tours",
      },
      {
        title: "Airport Transfers",
        description: "Professional airport-to-hotel transfers from Malta International Airport. Island transportation arranged on request.",
        cta: "View Transfers",
        href: "/transfers",
      },
      {
        title: "Destination Guides",
        description: "In-depth guides to Valletta, Mdina, Gozo Island, and the Blue Lagoon — everything you need to explore Malta confidently.",
        cta: "View Guides",
        href: "/guides",
      },
    ],
  },
  cta: {
    title: "Ready to Plan Your Malta Trip?",
    subtitle: "Tours, transfers, and travel advice — get in touch and we'll handle everything.",
    whatsapp: "Chat on WhatsApp",
    contactBtn: "Contact Form",
  },
  tours: {
    pageTitle: "Malta Private Tours | MITOTRE",
    metaDescription: "Private tours in Malta with Japanese-speaking guides. Half-day Valletta, full-day Malta, Gozo day trips and multi-day packages available.",
    hero: {
      title: "Private Tours",
      subtitle: "Explore Malta's highlights with a private guide — your pace, your itinerary.",
    },
    whyTitle: "Why Choose a Private Tour?",
    benefits: [
      { icon: "🌐", title: "Language Support", description: "Japanese-speaking support available throughout your tour — no language barriers, no miscommunication." },
      { icon: "🕐", title: "Flexible Schedule", description: "Start times and routes are tailored to your preferences. Spend more time where you want." },
      { icon: "👥", title: "Small Groups Only", description: "No crowded coach tours. Enjoy an exclusive experience with your family or travel companions." },
      { icon: "🛡️", title: "Full Support", description: "Local expertise, restaurant recommendations, emergency assistance — we handle the details so you can enjoy Malta." },
    ],
    coursesTitle: "Recommended Itineraries",
    courses: [
      {
        title: "Valletta Half-Day",
        duration: "~4 hours",
        highlights: ["Valletta Old City", "St. John's Co-Cathedral", "Upper Barrakka Gardens", "Republic Street"],
        note: "The most efficient way to explore the World Heritage capital. Morning departures recommended.",
      },
      {
        title: "Malta Full-Day Tour",
        duration: "~8 hours",
        highlights: ["Valletta", "Mdina Silent City", "Hagar Qim Temples (UNESCO)", "Marsaxlokk Fishing Village"],
        note: "Cover all of Malta's major highlights in a single rewarding day.",
      },
      {
        title: "Gozo Island Day Trip",
        duration: "~10 hours (incl. ferry)",
        highlights: ["Gozo Ferry crossing", "Victoria (Rabat)", "Ggantija Temples", "Xlendi Bay"],
        note: "Discover Gozo's quieter, greener side — a complete contrast to the main island.",
      },
      {
        title: "Malta 2-Day Package",
        duration: "2 days",
        highlights: ["Valletta & St. John's Cathedral", "Mdina & Hagar Qim Temples", "Gozo Island & Blue Lagoon", "Marsaxlokk"],
        note: "The perfect deep-dive for those who want history, nature, and culture without rushing.",
      },
    ],
    faqTitle: "Frequently Asked Questions",
    faqs: [
      { q: "How much do tours cost?", a: "Prices vary by itinerary and group size. Contact us via WhatsApp or the enquiry form for a personalised quote." },
      { q: "Can families with children or elderly travellers join?", a: "Absolutely. We tailor the pace and difficulty to all ages and mobility levels. Wheelchair-accessible options available on request." },
      { q: "What is the minimum group size?", a: "We accept solo travellers and groups of any size. Private means just you and your party." },
      { q: "Can we customise the itinerary?", a: "Yes — just let us know which sites interest you and we'll build a bespoke itinerary around your preferences and schedule." },
      { q: "What happens if it rains?", a: "We adapt the route to prioritise indoor attractions if weather is poor. Safety comes first, so we may reschedule in case of severe conditions." },
      { q: "Can I book from abroad?", a: "Yes, we accept enquiries and bookings from anywhere. We recommend contacting us well in advance, especially for peak season." },
    ],
    ctaTitle: "Let's Plan Your Perfect Malta Tour",
    ctaSubtitle: "Custom itineraries, group bookings, and special requests — contact us and we'll take care of everything.",
  },
  transfers: {
    pageTitle: "Malta Airport Transfers & Transport | MITOTRE",
    metaDescription: "Airport transfers from Malta International Airport to your hotel. Professional, punctual, and available with Japanese-language support.",
    hero: {
      title: "Airport Transfers & Transport",
      subtitle: "From your first step off the plane to your hotel door — seamless transfers in Malta.",
    },
    airportTitle: "Airport Transfer Service",
    airportDesc: "Our professional drivers meet you at Malta International Airport (MLA) and take you directly to your hotel. We track your flight and wait for you even if it's delayed.",
    airportAdvantages: [
      "✈️ Flight tracking — we wait even if you're delayed",
      "🏨 Door-to-door to your hotel",
      "💬 Japanese-language communication available",
      "🚗 Clean, comfortable, air-conditioned vehicles",
      "📍 Name-board greeting at arrivals",
    ],
    islandTitle: "Getting Around Malta",
    islandOptions: [
      { title: "Public Bus (Tallinja)", description: "Malta's public bus network covers most of the island and costs around €2 per journey. Useful for budget travel, but routes can be infrequent and services get crowded in summer." },
      { title: "Taxi & Ride-Hailing Apps", description: "Official taxis are metered. The eCabs and Bolt apps provide upfront pricing and are very convenient in urban areas. Always use official services at the airport." },
      { title: "Car Rental", description: "Malta drives on the left (same as Japan), making it relatively easy for Japanese drivers. Parking in Valletta's old city is difficult; rental is best for exploring rural areas." },
      { title: "MITOTRE Private Transfer", description: "Need a ride between attractions, to dinner, or for a day trip? MITOTRE arranges private transfers tailored to your schedule. Ask us anytime." },
    ],
    ferryTitle: "Gozo Ferry",
    ferryDesc: "Ferries run between Ċirkewwa (north Malta) and Mġarr (Gozo) approximately every 45 minutes. The crossing takes about 25 minutes and accommodates both foot passengers and vehicles.",
    ferryTips: [
      "⏰ Allow extra travel time to reach Ċirkewwa harbour",
      "🚗 Pre-book if taking a vehicle across during peak season",
      "🎟️ Round-trip fares from €4.65 for vehicles (2024 rates)",
      "🌤️ Sailings may be cancelled in rough weather",
      "📱 Check schedules on the Gozo Channel app or website",
    ],
    ctaTitle: "Book Your Transfer",
    ctaSubtitle: "Airport pick-up, island tours, custom drives — get in touch and we'll arrange everything.",
  },
  guides: {
    pageTitle: "Malta Destination Guides — Valletta, Mdina, Gozo | MITOTRE",
    metaDescription: "Complete visitor guides to Malta's top destinations: Valletta, Mdina, Gozo Island, and the Blue Lagoon. Tips, highlights, and practical advice.",
    hero: {
      title: "Destination Guides",
      subtitle: "Insider tips and essential information for Malta's top destinations.",
    },
    destinations: [
      {
        id: "valletta",
        name: "Valletta",
        tagline: "World's Smallest Capital, World's Greatest Density of Art",
        description: "Malta's UNESCO World Heritage capital was built by the Knights of St. John in the 16th century and is a masterpiece of Baroque urban planning. Its honey-coloured limestone streets, colourful wooden balconies, and jaw-dropping architecture have earned it the title of European Capital of Culture (2018). Tiny in area but enormous in cultural weight, Valletta packs more art, history, and character per square metre than almost anywhere on earth.",
        highlights: [
          "St. John's Co-Cathedral — Baroque masterpiece housing Caravaggio paintings",
          "Upper Barrakka Gardens — sweeping views over the Grand Harbour",
          "Republic Street — the main shopping and café promenade",
          "National Museum of Malta — trace the island's full history",
          "Lower Barrakka Gardens — free cannon salute ceremony at midday",
        ],
        tip: "💡 Tip: Visit in the morning — afternoons in summer are brutally hot. Explore the side streets off Republic Street for hidden courtyards and charming local cafés.",
        image: "valletta.jpg",
      },
      {
        id: "mdina",
        name: "Mdina",
        tagline: "The Silent City — A Living Medieval Fortress",
        description: "Known as the 'Silent City', Mdina was Malta's capital for centuries and is today home to just a few hundred residents. Perched on a hilltop, its medieval streetscape has changed little over the centuries — a fact recognised by productions like Game of Thrones, which filmed here. The views from its bastions stretch across the entire island.",
        highlights: [
          "Mdina Gate — the grand baroque entrance to the old city",
          "St. Paul's Cathedral — Baroque interior of remarkable craftsmanship",
          "Bastion views — panoramic vistas across Malta from the city walls",
          "Domus Romana Museum — Roman-era mosaics and artefacts",
          "Mdina's cafés — atmospheric coffee spots inside the walls",
        ],
        tip: "💡 Tip: Visit at dusk when the golden limestone glows in the setting sun. The neighbouring town of Rabat is worth combining with your Mdina visit for its underground catacombs.",
        image: "mdina.jpg",
      },
      {
        id: "gozo",
        name: "Gozo Island",
        tagline: "Malta's Quieter, Greener Sibling Island",
        description: "A 25-minute ferry from Malta, Gozo is slower, greener, and more rural than the main island. Its dramatic cliff-backed bays, rolling farmland, and unique megalithic temples (older than Stonehenge) make it a must-visit for any Malta itinerary. The Ggantija Temples are a UNESCO World Heritage Site in their own right.",
        highlights: [
          "Ggantija Temples — UNESCO World Heritage megalithic site unique to Gozo",
          "Victoria (Rabat) — Gozo's capital with its clifftop Citadel",
          "Ramla Bay — Gozo's finest beach with distinctive reddish sand",
          "Xlendi Bay — Gozo's most beautiful cliffside bay, ideal for swimming",
          "Local produce — Gozo sheep's cheese, wines, and crafts",
        ],
        tip: "💡 Tip: A MITOTRE guided day trip is the most efficient way to see Gozo's highlights without worrying about transport. Or hire a car on the island if you prefer independence.",
        image: "gallery/gozo-mgarr.jpg",
      },
      {
        id: "comino",
        name: "Comino & Blue Lagoon",
        tagline: "Crystal Waters — One of Europe's Most Beautiful Beaches",
        description: "Tiny Comino island sits between Malta and Gozo, and its Blue Lagoon is world-famous for extraordinary water clarity. The turquoise and emerald waters are so transparent that boats appear to float in mid-air. Snorkelling here is outstanding. In summer, day boats from Malta and Gozo make it easy to visit.",
        highlights: [
          "Blue Lagoon — world-class snorkelling in impossibly clear water",
          "Crystal Lagoon — a quieter cove just around the corner",
          "St. Mary's Tower — Comino's historic watchtower",
          "Wildlife — wild rabbits and seabirds inhabit the island",
        ],
        tip: "💡 Tip: July and August are extremely crowded. Visit in April, May, September, or October for a much more peaceful experience. Arrive early to claim your spot. Bring sunscreen and plenty of water.",
        image: "blue-lagoon.jpg",
      },
    ],
    ctaTitle: "Ready to Visit? Let Us Plan Your Route",
    ctaSubtitle: "Combine these destinations into a custom itinerary — contact us to get started.",
  },
  practicalFull: {
    pageTitle: "Malta Travel Essentials | MITOTRE",
    metaDescription: "Complete practical guide for visiting Malta: flights, climate, currency, visa, plug type, SIM cards, emergency numbers, and more.",
    hero: {
      title: "Travel Essentials",
      subtitle: "Everything you need to know before and during your Malta trip.",
    },
    sections: [
      {
        icon: "✈️",
        title: "Getting to Malta",
        content: "There are no direct flights from Japan or South Korea to Malta. Common routes: ① via Dubai (Emirates, etc.) ② via Istanbul (Turkish Airlines) ③ via London, Frankfurt, or other European hubs. Total journey time including connections is approximately 14–22 hours. Malta International Airport (MLA) is in Luqa, about 15 minutes from Valletta by car.",
      },
      {
        icon: "🌤️",
        title: "Climate & Best Time to Visit",
        content: "Malta has a classic Mediterranean climate with over 3,000 hours of sunshine per year.\n\n• Spring (Mar–May): 15–22°C. Ideal for sightseeing. Quiet and beautiful with wildflowers.\n• Summer (Jun–Sep): 25–35°C. Beach season — expect intense sun and UV. Sunscreen essential.\n• Autumn (Oct–Nov): 18–28°C. Comfortable temperatures, calm seas, fewer crowds.\n• Winter (Dec–Feb): 10–18°C. Some rain but very mild compared to northern Europe. Good for cultural sightseeing.",
      },
      {
        icon: "💶",
        title: "Currency & Tipping",
        content: "Malta uses the Euro (EUR). Cards are accepted almost everywhere, but carry some cash for small vendors and markets.\n\n• ATMs: Widely available across the island.\n• Tipping: Not mandatory, but customary. Around 10% in restaurants if service charge is not already included; round up taxi fares; €1–2 for hotel porters per bag.\n• Airport exchange rates are unfavourable — use ATMs in the city instead.",
      },
      {
        icon: "🗣️",
        title: "Language",
        content: "Official languages are Maltese and English. English is spoken fluently by the vast majority of the population, so communication is rarely an issue for English speakers. Italian is also widely understood.\n\nMaltese is a unique language derived from Arabic with heavy Italian and English influence — written in Latin script. Locals appreciate a 'Grazzi' (thank you) from visitors.",
      },
      {
        icon: "🛂",
        title: "Visa & Entry Requirements",
        content: "Malta is a Schengen Area member state.\n\n• Japan: Visa-free for tourist stays up to 90 days. Passport must be valid for 3 months beyond your stay.\n• South Korea: Visa-free for tourist stays up to 90 days.\n• China: Schengen visa required. Apply at the Italian Embassy (which handles Maltese visa applications in China) well in advance.\n\nNote: The EU's ETIAS electronic travel authorisation system is expected to launch in 2025 — visa-exempt travellers will need to register online before travelling. Check the latest requirements before your trip.",
      },
      {
        icon: "🔌",
        title: "Electricity & Plugs",
        content: "Malta uses British-style Type G (3-pin square) plugs at 230V/50Hz. Japanese appliances (100V) require a voltage converter, though most modern phone chargers and laptops are universal (100–240V — check your device specifications). A plug adaptor is all you need in most cases. Buy one before departure or at the airport on arrival.",
      },
      {
        icon: "📱",
        title: "Internet & SIM Cards",
        content: "Malta has good 4G/5G coverage across most of the island.\n\n• Local SIM: Available from Melita, GO, and Epic at the airport and city shops. Short-term tourist plans from around €10–20.\n• eSIM: Services like Airalo offer Malta/EU eSIM plans you can set up before leaving home.\n• Hotel & café Wi-Fi: Widely available and usually free.\n• EU roaming: If you have an EU SIM card, roaming charges do not apply within Malta.",
      },
      {
        icon: "🏥",
        title: "Emergency Numbers",
        content: "• Emergency (police/ambulance/fire): 112 (EU standard)\n• Police non-emergency: 2122 4001\n• Mater Dei Hospital (main public hospital): +356 2545 0000\n• Embassy of Japan in Rome (handles Malta): +39 06 487991\n• Embassy of South Korea in Brussels (handles Malta): +32 2 675 5762\n\nTravel insurance with medical coverage is strongly recommended.",
      },
      {
        icon: "💧",
        title: "Water & Food",
        content: "Tap water is safe to drink but hard (high mineral content) and may taste different from home. Bottled water is widely available and inexpensive.\n\nMaltese cuisine: Mediterranean with Italian, Arab, and British influences. Must-tries include fresh seafood, rabbit stew (fenek — the national dish), pastizzi (savoury pastry), and local wine. Sunday seafood market at Marsaxlokk is a highlight.",
      },
      {
        icon: "💈",
        title: "Tipping Etiquette",
        content: "• Restaurants: ~10% if service charge is not included.\n• Taxis: Round up the fare (50 cents to €1).\n• Hotel porters: €1–2 per bag.\n• Tour guides: €5–10 at end of tour (not mandatory but appreciated).\n\nTipping is not obligatory in Malta, but it is customary and appreciated for good service.",
      },
    ],
  },
  contact: {
    pageTitle: "Contact Us | MITOTRE Malta Tourism",
    metaDescription: "Contact MITOTRE for Malta private tours, airport transfers, and travel advice. WhatsApp, email, and online enquiry form available.",
    hero: {
      title: "Get in Touch",
      subtitle: "Questions about tours, transfers, or travel planning? We're here to help.",
    },
    methodsTitle: "How to Reach Us",
    methods: [
      {
        icon: "💬",
        title: "WhatsApp",
        description: "The fastest way to reach us. Send a message anytime and we'll get back to you quickly.",
        buttonText: "Chat on WhatsApp",
        href: "https://wa.me/PLACEHOLDER",
        color: "green",
      },
      {
        icon: "✉️",
        title: "Email",
        description: "Prefer to write in detail? Email us and we'll respond within 24 hours.",
        buttonText: "Send an Email",
        href: "mailto:PLACEHOLDER@mitotre.com",
        color: "blue",
      },
      {
        icon: "📞",
        title: "Phone",
        description: "For urgent enquiries, call us during Malta business hours (CET/CEST timezone).",
        buttonText: "+356 XXXX XXXX",
        href: "tel:+356XXXXXXXX",
        color: "primary",
      },
    ],
    formTitle: "Send an Enquiry",
    formSubtitle: "Fill in the form below and we'll get back to you as soon as possible.",
    form: {
      name: "Your Name",
      namePlaceholder: "John Smith",
      email: "Email Address",
      emailPlaceholder: "john@example.com",
      subject: "Enquiry Type",
      subjectOptions: ["Private Tour", "Airport Transfer", "Travel Information", "Other"],
      message: "Message",
      messagePlaceholder: "Tell us about your travel dates, group size, and what you'd like to experience...",
      submit: "Send Message",
      successTitle: "Message Sent",
      successMessage: "Thank you for getting in touch. We'll respond within 48 hours.",
    },
  },
};

const zh: PageTranslations = {
  lang: "zh",
  pageNav: {
    home: "首页",
    tours: "旅游",
    transfers: "接送",
    guides: "指南",
    practical: "信息",
    contact: "联系",
  },
  services: {
    title: "MITOTRE 服务项目",
    subtitle: "让马耳他之旅更深入、更安心。我们提供专业旅游服务支持。",
    cards: [
      {
        title: "私人定制旅游",
        description: "提供日语支持的小团私人游览。瓦莱塔、戈佐岛、姆迪纳等地，根据您的需求量身定制路线。",
        cta: "查看旅游",
        href: "/tours",
      },
      {
        title: "机场接送·岛内交通",
        description: "从马耳他国际机场到酒店，安全舒适地为您服务。岛内观光交通也可咨询安排。",
        cta: "查看接送",
        href: "/transfers",
      },
      {
        title: "目的地旅游指南",
        description: "瓦莱塔、姆迪纳、戈佐岛、蓝色泻湖等地的详细旅游信息，助您充分游览马耳他。",
        cta: "查看指南",
        href: "/guides",
      },
    ],
  },
  cta: {
    title: "随时欢迎咨询马耳他旅游",
    subtitle: "旅游、接送、旅游信息等，欢迎随时联系我们。",
    whatsapp: "WhatsApp咨询",
    contactBtn: "联系表单",
  },
  tours: {
    pageTitle: "马耳他私人定制旅游 | MITOTRE",
    metaDescription: "马耳他私人旅游，提供日语服务。半日瓦莱塔、全日马耳他游、戈佐岛一日游及多日套餐。",
    hero: {
      title: "私人定制旅游",
      subtitle: "与私人导游一起，深度体验马耳他的魅力。",
    },
    whyTitle: "选择私人旅游的理由",
    benefits: [
      { icon: "🌐", title: "语言支持", description: "提供日语及中文沟通服务，消除语言障碍，让您尽情享受旅途。" },
      { icon: "🕐", title: "灵活行程", description: "出发时间和路线完全按照您的意愿安排，想多停留的地方尽情驻足。" },
      { icon: "👥", title: "小团出行", description: "无需担心大巴团的拥挤。与家人或朋友享受专属的私人旅游体验。" },
      { icon: "🛡️", title: "全程支持", description: "当地资讯、餐厅预订、紧急情况处理等，旅途中我们全力支持您。" },
    ],
    coursesTitle: "推荐行程",
    courses: [
      {
        title: "瓦莱塔半日游",
        duration: "约4小时",
        highlights: ["瓦莱塔老城区", "圣约翰大教堂", "上巴拉卡花园", "共和国大街"],
        note: "高效游览世界遗产首都的精选路线，推荐上午出发。",
      },
      {
        title: "马耳他岛全日游",
        duration: "约8小时",
        highlights: ["瓦莱塔", "姆迪纳寂静之城", "哈加尔奇姆神庙（世界遗产）", "马尔萨什洛克渔村"],
        note: "一日内游览马耳他岛主要景点的充实行程。",
      },
      {
        title: "戈佐岛全日游",
        duration: "约10小时（含渡轮）",
        highlights: ["戈佐岛渡轮", "维多利亚（拉巴特）", "詹提亚神庙", "希伦迪湾"],
        note: "探索与马耳他本岛截然不同魅力的戈佐岛。",
      },
      {
        title: "马耳他两日游",
        duration: "2天",
        highlights: ["瓦莱塔·圣约翰大教堂", "姆迪纳·哈加尔奇姆神庙", "戈佐岛·蓝色泻湖", "马尔萨什洛克"],
        note: "想深度体验马耳他历史、自然与文化的旅行者的最佳选择。",
      },
    ],
    faqTitle: "常见问题",
    faqs: [
      { q: "旅游费用大概是多少？", a: "费用因行程和参团人数而异。请通过WhatsApp或咨询表单告知您的需求，我们将为您提供报价。" },
      { q: "携带儿童或老年人可以参加吗？", a: "当然可以。我们会根据不同年龄和体力情况灵活调整行程节奏。如需无障碍服务，也欢迎咨询。" },
      { q: "最少几人可以报名？", a: "单人即可报名。欢迎家庭或团体参团。" },
      { q: "行程可以定制吗？", a: "可以，请告知您希望参观的景点，我们将为您量身定制专属行程。" },
      { q: "遇到下雨或恶劣天气怎么办？", a: "我们会根据天气情况优先安排室内景点。安全第一，极端天气时可能调整行程。" },
      { q: "可以从国内预订吗？", a: "可以，我们接受来自任何地方的咨询和预订。旺季请提前联系。" },
    ],
    ctaTitle: "欢迎咨询您的专属行程",
    ctaSubtitle: "定制路线、团队出游、特殊需求——联系我们，一切由我们来安排。",
  },
  transfers: {
    pageTitle: "马耳他机场接送·岛内交通 | MITOTRE",
    metaDescription: "马耳他国际机场至酒店的专业接送服务。安全舒适，提供中文支持。",
    hero: {
      title: "机场接送·岛内交通",
      subtitle: "从踏上马耳他的第一步，到抵达酒店，全程无忧。",
    },
    airportTitle: "机场接送服务",
    airportDesc: "专业司机在马耳他国际机场（MLA）迎接您，直接送至您入住的酒店。实时跟踪航班，即使延误也耐心等候。",
    airportAdvantages: [
      "✈️ 实时航班追踪——延误也安心等候",
      "🏨 直达酒店——行李再多也无忧",
      "💬 提供中文沟通服务",
      "🚗 整洁舒适的空调车辆",
      "📍 到达出口举牌迎接",
    ],
    islandTitle: "岛内交通指南",
    islandOptions: [
      { title: "公共巴士（Tallinja）", description: "覆盖全岛的公共巴士，单程约2欧元，价格实惠。但班次有限，旺季较为拥挤，观光效率不高。" },
      { title: "出租车·打车软件", description: "官方出租车为计价器制。eCabs等打车软件价格透明，在市区使用非常方便。机场请务必使用正规出租车。" },
      { title: "租车自驾", description: "马耳他靠左行驶，与日本相同。旧城区道路狭窄、停车困难，自驾更适合郊区游览。" },
      { title: "MITOTRE专属接送", description: "需要景点间的移动、晚餐接送或一日游安排？MITOTRE随时为您提供灵活的专属接送服务。" },
    ],
    ferryTitle: "戈佐岛渡轮",
    ferryDesc: "从马耳他北部的切尔凯瓦港出发，约25分钟即可抵达戈佐岛的姆贾尔港。每天运行数十班，步行旅客和车辆均可乘坐。",
    ferryTips: [
      "⏰ 前往切尔凯瓦港请预留充裕时间",
      "🚗 携带车辆乘渡轮建议提前预约",
      "🎟️ 车辆往返票价约4.65欧元起（2024年）",
      "🌤️ 恶劣天气时可能停航",
      "📱 可通过Gozo Channel应用查看时刻表和拥挤情况",
    ],
    ctaTitle: "预约接送服务",
    ctaSubtitle: "机场接送预约、岛内交通安排等，欢迎随时联系我们。",
  },
  guides: {
    pageTitle: "马耳他旅游指南——瓦莱塔·姆迪纳·戈佐岛 | MITOTRE",
    metaDescription: "马耳他主要旅游目的地指南。瓦莱塔、姆迪纳、戈佐岛、蓝色泻湖的看点、交通及旅游贴士。",
    hero: {
      title: "旅游指南",
      subtitle: "以本地视角，为您详细介绍马耳他各大目的地。",
    },
    destinations: [
      {
        id: "valletta",
        name: "瓦莱塔",
        tagline: "世界最小首都，艺术宝库之城",
        description: "马耳他首都瓦莱塔是联合国教科文组织世界文化遗产。由圣约翰骑士团于16世纪建造，是举世罕见的「计划城市」。蜂蜜色的石灰岩建筑与色彩缤纷的木制阳台交相辉映，令人叹为观止。联合国教科文组织评价其为「世界上艺术品密度最高的城市之一」。",
        highlights: [
          "圣约翰大教堂——巴洛克杰作，收藏卡拉瓦乔名画",
          "上巴拉卡花园——俯瞰大港的绝佳观景点",
          "共和国大街——主要购物与咖啡街道",
          "马耳他国家博物馆——深入了解马耳他历史",
          "下巴拉卡花园——每日免费鸣炮仪式",
        ],
        tip: "💡 旅游贴士：夏季午后极为炎热，建议上午前往游览。偏离主街道的小巷中隐藏着许多美丽的庭院和特色咖啡馆。",
        image: "valletta.jpg",
      },
      {
        id: "mdina",
        name: "姆迪纳",
        tagline: "寂静之城——保存完好的中世纪要塞",
        description: "被称为「寂静之城」的姆迪纳是马耳他昔日的首都，如今仅有约300名居民在此生活。这座高踞山丘之上的中世纪城市，几百年来几乎未曾改变，被《权力的游戏》等影视作品选为拍摄地。从城墙上可远眺马耳他全岛的壮阔景色。",
        highlights: [
          "姆迪纳城门——旧城区的巍峨入口",
          "圣保罗大教堂——精美的巴洛克式内部装饰",
          "城墙观景台——360度俯瞰马耳他全岛",
          "罗马时代博物馆——展示罗马时期马赛克及文物",
          "姆迪纳咖啡馆——城墙内充满历史氛围的咖啡休憩地",
        ],
        tip: "💡 旅游贴士：黄昏时分金色石灰岩在落日余晖中格外美丽，从城墙眺望日落是必看美景。建议将附近的拉巴特镇纳入同日行程。",
        image: "mdina.jpg",
      },
      {
        id: "gozo",
        name: "戈佐岛",
        tagline: "马耳他的姐妹岛——更绿更悠闲",
        description: "从马耳他本岛乘渡轮约25分钟即达戈佐岛。这里比本岛更为翠绿、农业气息浓厚，节奏更加悠闲。壮观的海岸峭壁与田园风光交相辉映，别具魅力。岛上拥有马耳他最古老的神庙遗址之一——詹提亚神庙（世界遗产），还有独具特色的美食文化和手工艺品。",
        highlights: [
          "詹提亚神庙——戈佐岛特有的世界遗产巨石神庙",
          "维多利亚（拉巴特）——戈佐首府，山丘上的要塞城市",
          "拉姆拉湾——戈佐最美的红橙色沙滩",
          "兹伦迪湾——绝美天然海湾，适合游泳和欣赏悬崖风光",
          "戈佐特产——新鲜羊奶酪、本地葡萄酒及手工艺品",
        ],
        tip: "💡 旅游贴士：参加MITOTRE的戈佐岛一日游，无需担心交通问题，高效畅游岛上各大景点。",
        image: "gallery/gozo-mgarr.jpg",
      },
      {
        id: "comino",
        name: "科米诺岛·蓝色泻湖",
        tagline: "晶莹剔透——欧洲最美的海湾之一",
        description: "位于马耳他与戈佐岛之间的科米诺小岛，以其蓝色泻湖（蓝色泻湖）闻名世界。这里的海水清澈透明、蓝绿相间，如同巨大的天然游泳池，船只仿佛悬浮于水面之上。夏季（4月至10月），马耳他和戈佐岛每天都有船只前往。非常适合浮潜。",
        highlights: [
          "蓝色泻湖——顶级浮潜圣地，能见度极高",
          "水晶泻湖——蓝色泻湖旁的宁静海湾",
          "圣玛丽塔——科米诺岛的历史地标",
          "野生动物——岛上栖息着野兔和海鸟",
        ],
        tip: "💡 旅游贴士：7、8月极为拥挤，建议选择4月、5月、9月或10月前往，体验更宁静的蓝色泻湖。请早到抢占好位置，务必携带防晒霜和饮用水。",
        image: "blue-lagoon.jpg",
      },
    ],
    ctaTitle: "欢迎咨询路线规划",
    ctaSubtitle: "将各目的地组合成专属行程——立即联系我们。",
  },
  practicalFull: {
    pageTitle: "马耳他旅行实用信息 | MITOTRE",
    metaDescription: "马耳他旅行全攻略：航班、气候、货币、签证、电源插头、SIM卡、紧急联系方式等实用信息。",
    hero: {
      title: "实用信息",
      subtitle: "马耳他旅行前和旅途中所需的全部信息，一站式为您解答。",
    },
    sections: [
      {
        icon: "✈️",
        title: "如何抵达马耳他",
        content: "目前没有从中国直飞马耳他的航班。常见路线：①经迪拜中转（阿联酋航空等）②经伊斯坦布尔中转（土耳其航空）③经伦敦、法兰克福等欧洲主要城市中转。含转机总行程约14至22小时。马耳他国际机场（MLA）位于卢卡，距瓦莱塔市区约15分钟车程。",
      },
      {
        icon: "🌤️",
        title: "气候与最佳旅行时节",
        content: "马耳他属典型地中海气候，年日照时间约3000小时。\n\n• 春季（3〜5月）：15〜22℃，观光最佳，野花盛开，游客较少。\n• 夏季（6〜9月）：25〜35℃，沙滩旺季，紫外线极强，防晒必备。\n• 秋季（10〜11月）：18〜28℃，气候宜人，人流减少，海水仍可游泳。\n• 冬季（12〜2月）：10〜18℃，雨季稍多，但与欧洲北部相比依然温和，适合文化观光。",
      },
      {
        icon: "💶",
        title: "货币·兑换·小费",
        content: "马耳他使用欧元（EUR）。大多数餐厅、商店和酒店均可刷卡。\n\n• ATM：全岛广泛设置，支持Visa/Mastercard。\n• 小费：非强制，餐厅消费约10%（若账单含服务费则无需额外给），出租车四舍五入计费，酒店行李员每件约1〜2欧元。\n• 机场兑换汇率通常不划算，建议在市区ATM取款。",
      },
      {
        icon: "🗣️",
        title: "语言",
        content: "马耳他的官方语言为马耳他语和英语。英语在全国范围内流通，旅行中几乎不会遇到语言障碍。意大利语也被广泛理解。\n\n马耳他语是阿拉伯语为基础、融合意大利语和英语的独特语言，以拉丁字母书写。当地人很欢迎游客说一声「Grazzi（感谢）」。",
      },
      {
        icon: "🛂",
        title: "签证及入境条件",
        content: "马耳他是申根区成员国。\n\n• 中国护照：需提前申请申根签证。建议通过意大利驻华大使馆（负责处理马耳他签证申请）或专业旅行社提前办理，预留充足时间。\n• 日本/韩国护照：免签，90天以内旅游无需签证。\n\n注意：欧盟ETIAS电子旅行授权系统预计2025年启动，届时免签国旅客也需提前在线注册。出行前请确认最新规定。",
      },
      {
        icon: "🔌",
        title: "电源·插头",
        content: "马耳他使用英式三脚方插头（Type G），电压230V/50Hz。中国大陆的电器需使用转换插头（及可能的变压器）。智能手机充电器和笔记本电脑通常支持100〜240V，仅需转换插头即可。建议出发前购买好插头转换器，或抵达马耳他机场后购买。",
      },
      {
        icon: "📱",
        title: "网络·SIM卡",
        content: "马耳他4G/5G网络覆盖全岛。\n\n• 本地SIM：可在机场及市内各通信运营商（Melita、GO、Epic）门店购买，短期套餐约10〜20欧元。\n• eSIM：Airalo等平台提供马耳他/欧盟eSIM，可在国内提前购买激活，十分方便。\n• 酒店及咖啡馆Wi-Fi：普遍提供免费Wi-Fi。",
      },
      {
        icon: "🏥",
        title: "紧急联系方式",
        content: "• 紧急情况（警察/救护/消防）：112（欧盟统一紧急电话）\n• 非紧急警察：2122 4001\n• 马耳他国立医院（Mater Dei Hospital）：+356 2545 0000\n• 中国驻马耳他大使馆：+356 2133 6988\n\n强烈建议购买含医疗保障的海外旅行保险。",
      },
      {
        icon: "💧",
        title: "饮用水·饮食",
        content: "马耳他自来水符合饮用标准，但水质较硬，不习惯的旅行者建议购买瓶装矿泉水，超市价格便宜。\n\n马耳他美食融合地中海、意大利、阿拉伯及英国风情。必试：新鲜海鲜、兔肉料理（菲内克——国菜）、帕斯提奇（咸味酥皮点心）、本地葡萄酒及戈佐新鲜羊奶酪。马尔萨什洛克周日海鲜市场是一大亮点。",
      },
      {
        icon: "💈",
        title: "小费礼仪",
        content: "• 餐厅：约10%（若账单含服务费则无需额外给）。\n• 出租车：四舍五入计费（约0.5〜1欧元）。\n• 酒店行李员：每件行李1〜2欧元。\n• 导游：行程结束后5〜10欧元（非强制，但会令导游感到被赏识）。\n\n小费在马耳他并非强制，但对于优质服务表达感谢是当地的习惯。",
      },
    ],
  },
  contact: {
    pageTitle: "联系我们 | MITOTRE 马耳他旅游",
    metaDescription: "咨询马耳他私人旅游、机场接送及旅行信息，请联系MITOTRE。提供WhatsApp、邮件及在线表单服务。",
    hero: {
      title: "联系我们",
      subtitle: "关于马耳他旅行的任何问题，欢迎随时咨询。我们将尽快为您回复。",
    },
    methodsTitle: "联系方式",
    methods: [
      {
        icon: "💬",
        title: "WhatsApp",
        description: "回复最快速。随时发送消息，我们会尽快回复您。",
        buttonText: "WhatsApp咨询",
        href: "https://wa.me/PLACEHOLDER",
        color: "green",
      },
      {
        icon: "✉️",
        title: "电子邮件",
        description: "如需详细说明，欢迎发送邮件。通常24小时内回复。",
        buttonText: "发送邮件",
        href: "mailto:PLACEHOLDER@mitotre.com",
        color: "blue",
      },
      {
        icon: "📞",
        title: "电话",
        description: "紧急事项请拨打电话，请注意马耳他当地时间（欧洲中部时区）。",
        buttonText: "+356 XXXX XXXX",
        href: "tel:+356XXXXXXXX",
        color: "primary",
      },
    ],
    formTitle: "在线咨询表单",
    formSubtitle: "填写以下表单，我们将尽快与您联系。",
    form: {
      name: "您的姓名",
      namePlaceholder: "张三",
      email: "电子邮件地址",
      emailPlaceholder: "zhangsan@example.com",
      subject: "咨询类型",
      subjectOptions: ["关于旅游", "关于接送", "关于旅游信息", "其他"],
      message: "留言内容",
      messagePlaceholder: "请告知旅行日期、人数及您的需求...",
      submit: "发送",
      successTitle: "发送成功",
      successMessage: "感谢您的咨询。我们将在48小时内与您联系。",
    },
  },
};

const ko: PageTranslations = {
  lang: "ko",
  pageNav: {
    home: "홈",
    tours: "투어",
    transfers: "교통",
    guides: "가이드",
    practical: "정보",
    contact: "연락",
  },
  services: {
    title: "MITOTRE 서비스",
    subtitle: "몰타 여행을 더 깊고 안심있게 — 언어 지원과 함께합니다.",
    cards: [
      {
        title: "프라이빗 투어",
        description: "일본어 지원 소규모 프라이빗 투어. 발레타, 고조섬, 음디나 등 원하시는 코스로 맞춤 제공합니다.",
        cta: "투어 보기",
        href: "/tours",
      },
      {
        title: "공항 픽업·교통 서비스",
        description: "몰타 국제공항에서 호텔까지 안전하고 쾌적하게 모십니다. 섬 내 관광 교통도 문의 주세요.",
        cta: "교통 서비스 보기",
        href: "/transfers",
      },
      {
        title: "관광지 가이드",
        description: "발레타, 음디나, 고조섬, 블루 라군 등 각 지역의 상세한 관광 정보를 제공합니다.",
        cta: "가이드 보기",
        href: "/guides",
      },
    ],
  },
  cta: {
    title: "몰타 여행 문의는 언제든 환영합니다",
    subtitle: "투어, 픽업, 관광 정보 등 무엇이든 편하게 문의해 주세요.",
    whatsapp: "WhatsApp으로 상담",
    contactBtn: "문의 양식",
  },
  tours: {
    pageTitle: "몰타 프라이빗 투어 | MITOTRE",
    metaDescription: "몰타 프라이빗 투어. 일본어 지원 가이드. 반일 발레타, 종일 몰타 투어, 고조섬 당일치기 등 다양한 코스.",
    hero: {
      title: "프라이빗 투어",
      subtitle: "전용 가이드와 함께 몰타의 매력을 깊이 체험하세요.",
    },
    whyTitle: "프라이빗 투어를 선택하는 이유",
    benefits: [
      { icon: "🌐", title: "언어 지원", description: "일본어·영어로 소통 가능한 가이드가 동행하여 언어 걱정 없이 여행을 즐길 수 있습니다." },
      { icon: "🕐", title: "유연한 일정", description: "출발 시간과 방문 순서를 고객님의 편의에 맞게 조정합니다. 오래 머물고 싶은 곳에 충분히 시간을 쓸 수 있습니다." },
      { icon: "👥", title: "소규모 단독 진행", description: "단체 투어의 혼잡함 없이 가족이나 지인과 프라이빗한 공간에서 몰타를 즐길 수 있습니다." },
      { icon: "🛡️", title: "안심 지원", description: "현지 정보, 레스토랑 예약, 긴급 대응 등 여행 전반을 지원합니다." },
    ],
    coursesTitle: "추천 코스",
    courses: [
      {
        title: "발레타 반일 투어",
        duration: "약 4시간",
        highlights: ["발레타 구시가지", "성 요한 대성당", "어퍼 바라카 정원", "리퍼블릭 스트리트"],
        note: "세계유산 수도를 효율적으로 둘러보는 코스. 오전 출발 추천.",
      },
      {
        title: "몰타 섬 종일 투어",
        duration: "약 8시간",
        highlights: ["발레타", "음디나 사일런트 시티", "하가르 킴 신전(유네스코)", "마르사시로크 어촌"],
        note: "몰타 섬의 주요 명소를 하루에 돌아보는 알찬 코스.",
      },
      {
        title: "고조섬 당일치기 투어",
        duration: "약 10시간(페리 포함)",
        highlights: ["고조섬 페리", "빅토리아(라바트)", "잔티야 신전", "실렌디 만"],
        note: "몰타 본섬과는 다른 매력을 지닌 고조섬을 하루 종일 탐험합니다.",
      },
      {
        title: "몰타 2일 코스",
        duration: "2일",
        highlights: ["발레타·성 요한 대성당", "음디나·하가르 킴 신전", "고조섬·블루 라군", "마르사시로크"],
        note: "몰타의 역사·자연·문화를 여유롭게 즐기고 싶은 분께 최적의 코스.",
      },
    ],
    faqTitle: "자주 묻는 질문",
    faqs: [
      { q: "투어 비용은 얼마나 되나요?", a: "코스와 참가 인원에 따라 다릅니다. WhatsApp이나 문의 양식으로 요청 사항을 알려주시면 견적을 드리겠습니다." },
      { q: "아이나 어르신도 참가할 수 있나요?", a: "물론입니다. 연령과 체력에 맞게 유연하게 일정을 조정합니다. 휠체어 이용도 상담 가능합니다." },
      { q: "최소 인원이 있나요?", a: "1인부터 신청 가능합니다. 가족·단체 참가도 환영합니다." },
      { q: "코스를 맞춤 변경할 수 있나요?", a: "네, 원하시는 명소를 알려주시면 고객님만의 오리지널 코스를 제안해 드립니다." },
      { q: "비나 악천후 시에는 어떻게 되나요?", a: "날씨에 따라 실내 명소를 우선 배치하는 등 유연하게 대응합니다. 극한 기상 시에는 일정을 변경할 수 있습니다." },
      { q: "한국에서 예약할 수 있나요?", a: "네, 어디서든 온라인으로 문의·예약 가능합니다. 성수기에는 미리 연락주시길 권장합니다." },
    ],
    ctaTitle: "원하시는 코스를 편하게 상담해 주세요",
    ctaSubtitle: "맞춤 코스, 단체 예약, 특별 요청 — 연락 주시면 모두 처리해 드립니다.",
  },
  transfers: {
    pageTitle: "몰타 공항 픽업·교통 서비스 | MITOTRE",
    metaDescription: "몰타 국제공항에서 호텔까지 전문 픽업 서비스. 안전·쾌적·언어 지원 가능.",
    hero: {
      title: "공항 픽업·교통 서비스",
      subtitle: "몰타 도착부터 귀국까지, 이동 걱정 없이 여행하세요.",
    },
    airportTitle: "공항 픽업 서비스",
    airportDesc: "전문 드라이버가 몰타 국제공항(MLA)에서 마중 나와 호텔까지 직접 모십니다. 항공편을 실시간 추적하여 연착 시에도 대기합니다.",
    airportAdvantages: [
      "✈️ 실시간 항공편 추적 — 연착 시에도 안심",
      "🏨 호텔 직행 — 짐이 많아도 걱정 없음",
      "💬 일본어·영어 소통 가능",
      "🚗 청결하고 쾌적한 에어컨 차량",
      "📍 도착 출구에서 이름판으로 출영",
    ],
    islandTitle: "섬 내 교통 안내",
    islandOptions: [
      { title: "시내버스(Tallinja)", description: "전 섬을 커버하는 공공버스로 1회 약 €2. 저렴하지만 배차 간격이 길고 성수기에는 혼잡할 수 있어 관광 효율이 떨어질 수 있습니다." },
      { title: "택시·차량 호출 앱", description: "공식 택시는 미터제. eCabs 등 앱을 이용하면 요금을 미리 확인할 수 있어 편리합니다. 공항에서는 정규 택시 이용을 권장합니다." },
      { title: "렌터카", description: "몰타는 좌측통행(한국·일본과 동일)이어서 비교적 익숙합니다. 구시가지는 도로가 좁고 주차가 어려우므로 교외 이동에 적합합니다." },
      { title: "MITOTRE 전용 픽업", description: "명소 간 이동, 저녁 식사 픽업, 당일 여행 등 원하는 시간과 장소로 유연하게 전용 픽업을 제공합니다." },
    ],
    ferryTitle: "고조섬 페리",
    ferryDesc: "몰타 북부의 치르케와 항구에서 고조섬 음자르 항구까지 페리로 약 25분. 하루 수십 편이 운항하며 도보 승객과 차량 모두 이용 가능합니다.",
    ferryTips: [
      "⏰ 치르케와 항구까지 이동 시간을 여유롭게 확보하세요",
      "🚗 차량 동반 승선 시 성수기에는 사전 예약 권장",
      "🎟️ 차량 왕복 요금 €4.65~(2024년 기준)",
      "🌤️ 악천후 시 결항될 수 있습니다",
      "📱 Gozo Channel 앱으로 시간표 및 혼잡 상황 확인 가능",
    ],
    ctaTitle: "픽업·교통 서비스 문의",
    ctaSubtitle: "공항 픽업 예약, 섬 내 교통 안내 등 편하게 연락해 주세요.",
  },
  guides: {
    pageTitle: "몰타 관광 가이드 — 발레타·음디나·고조섬 | MITOTRE",
    metaDescription: "몰타 주요 관광지 가이드. 발레타, 음디나, 고조섬, 블루 라군의 볼거리·교통·여행 팁 소개.",
    hero: {
      title: "관광 가이드",
      subtitle: "현지의 시각으로 몰타 주요 명소를 안내합니다.",
    },
    destinations: [
      {
        id: "valletta",
        name: "발레타",
        tagline: "세계 최소 수도, 세계 최대 예술 밀도",
        description: "유네스코 세계문화유산으로 등재된 몰타의 수도 발레타는 16세기 성 요한 기사단이 건설한 계획도시로, 꿀색 석회암 건물과 화려한 목조 발코니가 늘어선 아름다운 거리가 특징입니다. 유네스코는 이곳을 '단위 면적당 예술 작품이 세계에서 가장 밀집된 도시 중 하나'로 평가했습니다.",
        highlights: [
          "성 요한 대성당 — 카라바조 작품을 소장한 바로크 걸작",
          "어퍼 바라카 정원 — 그랜드 하버를 한눈에 내려다보는 전망 명소",
          "리퍼블릭 스트리트 — 메인 쇼핑 및 카페 거리",
          "몰타 국립 박물관 — 몰타 역사를 깊이 이해할 수 있는 곳",
          "로어 바라카 정원 — 매일 무료 포격 의식 진행",
        ],
        tip: "💡 여행 팁: 여름 오후는 매우 더우므로 오전 방문 추천. 메인 거리에서 한 블록 들어간 골목에 숨겨진 절경과 아늑한 카페가 많습니다.",
        image: "valletta.jpg",
      },
      {
        id: "mdina",
        name: "음디나",
        tagline: "침묵의 도시 — 중세 그대로의 요새",
        description: "'침묵의 도시'로 불리는 음디나는 몰타의 옛 수도로, 현재 약 300명의 주민만이 살고 있습니다. 언덕 위에 위치한 이 중세 요새 도시는 수백 년간 거의 변하지 않아 '왕좌의 게임' 등 영화·드라마 촬영지로도 유명합니다. 성벽 위에서 몰타 전섬의 파노라마를 감상할 수 있습니다.",
        highlights: [
          "음디나 성문 — 구시가지의 장엄한 입구",
          "성 바울 대성당 — 정교한 바로크 양식 내부",
          "성벽 전망대 — 360도 몰타 전섬 조망",
          "도무스 로마나 박물관 — 로마 시대 모자이크 및 유물 전시",
          "음디나 카페 — 성벽 내 분위기 넘치는 커피 명소",
        ],
        tip: "💡 여행 팁: 황혼 무렵 황금빛 석회암이 석양에 물드는 장면이 특히 아름답습니다. 인근 라바트 지역의 지하 카타콤베와 함께 방문하는 것을 추천합니다.",
        image: "mdina.jpg",
      },
      {
        id: "gozo",
        name: "고조섬",
        tagline: "몰타의 형제 섬 — 더 초록초록하고 여유로운 곳",
        description: "몰타 본섬에서 페리로 약 25분 거리의 고조섬은 본섬보다 녹음이 풍성하고 농촌 풍경이 아름다운 섬입니다. 극적인 절벽 해안과 전원 풍경이 매력적이며, 몰타 최고(最古)의 신전 유적 중 하나인 잔티야 신전(세계유산)이 있습니다. 당일 방문도 충분하지만 1박하면 고조를 더 깊이 느낄 수 있습니다.",
        highlights: [
          "잔티야 신전 — 고조 특유의 세계유산 거석 신전",
          "빅토리아(라바트) — 고조의 중심지, 언덕 위의 요새 도시",
          "람라 만 — 특유의 붉은 모래가 있는 고조 최고의 해변",
          "슐렌디 만 — 수영과 절벽 경관 감상에 최적인 아름다운 만",
          "고조 특산품 — 신선한 양치즈, 와인, 수공예품 쇼핑",
        ],
        tip: "💡 여행 팁: MITOTRE 고조섬 당일 투어를 이용하면 교통 걱정 없이 주요 명소를 효율적으로 방문할 수 있습니다.",
        image: "gallery/gozo-mgarr.jpg",
      },
      {
        id: "comino",
        name: "코미노섬·블루 라군",
        tagline: "크리스탈 워터 — 유럽 최고의 해변 중 하나",
        description: "몰타와 고조섬 사이에 위치한 작은 섬 코미노의 블루 라군은 세계적으로 유명한 명소입니다. 수영장처럼 투명한 청록색 바다는 놀라울 정도의 시야를 자랑하며, 배가 허공에 떠 있는 것처럼 보일 정도입니다. 스노클링 최적지로, 여름(4월~10월)에는 몰타·고조섬에서 당일 보트 투어가 다수 출발합니다.",
        highlights: [
          "블루 라군 — 세계적인 스노클링 명소, 뛰어난 투명도",
          "크리스탈 라군 — 블루 라군 옆의 조용한 해변",
          "성 마리아 탑 — 코미노섬의 역사적 랜드마크",
          "야생 동물 — 섬에 서식하는 야생 토끼와 바닷새",
        ],
        tip: "💡 여행 팁: 7·8월은 매우 혼잡합니다. 4월, 5월, 9월, 10월 방문이 혼잡을 피하는 비결. 이른 오전에 도착하는 것이 좋습니다. 자외선 차단제와 음료수를 반드시 준비하세요.",
        image: "blue-lagoon.jpg",
      },
    ],
    ctaTitle: "코스나 투어에 대해 문의해 주세요",
    ctaSubtitle: "각 목적지를 조합한 맞춤 코스를 제안해 드립니다.",
  },
  practicalFull: {
    pageTitle: "몰타 여행 실용 정보 | MITOTRE",
    metaDescription: "몰타 여행에 필요한 모든 정보. 항공편, 기후, 환율, 비자, 전기 플러그, SIM카드, 긴급 연락처 등 한국어로 안내.",
    hero: {
      title: "실용 정보",
      subtitle: "몰타 여행 전과 여행 중에 필요한 모든 정보를 한 곳에서.",
    },
    sections: [
      {
        icon: "✈️",
        title: "몰타 가는 방법",
        content: "한국에서 몰타로 가는 직항편은 없습니다. 주요 경유 노선: ①두바이 경유(에미레이트 항공 등) ②이스탄불 경유(터키 항공) ③런던, 프랑크푸르트 등 유럽 주요 도시 경유. 경유 포함 총 소요 시간은 약 14~22시간. 몰타 국제공항(MLA)은 루카에 위치하며, 발레타 시내까지 차로 약 15분 거리입니다.",
      },
      {
        icon: "🌤️",
        title: "기후·베스트 시즌",
        content: "몰타는 전형적인 지중해성 기후로, 연간 일조 시간은 약 3,000시간에 달합니다.\n\n• 봄(3~5월): 15~22℃, 관광 최적기. 야생화가 피어나고 관광객이 적음.\n• 여름(6~9월): 25~35℃, 해변 시즌. 자외선이 매우 강하므로 자외선 차단제 필수.\n• 가을(10~11월): 18~28℃, 기후 쾌적, 혼잡 적음, 바다도 수영 가능.\n• 겨울(12~2월): 10~18℃, 비가 다소 많지만 북유럽에 비해 매우 온화. 문화 관광에 적합.",
      },
      {
        icon: "💶",
        title: "통화·환전·팁",
        content: "몰타의 통화는 유로(EUR)입니다. 대부분의 식당, 상점, 호텔에서 카드 결제 가능.\n\n• ATM: 섬 전역에 광범위하게 설치. Visa/Mastercard 사용 가능.\n• 팁: 의무는 아니지만 관습상 식당에서 약 10%(서비스료 포함 시 불필요), 택시는 소수점 올림, 호텔 포터에게 짐 1개당 1~2유로가 기준.\n• 공항 환전은 환율이 불리한 경우가 많으므로 시내 ATM 이용 권장.",
      },
      {
        icon: "🗣️",
        title: "언어",
        content: "몰타의 공용어는 몰타어와 영어입니다. 영어가 전국적으로 유창하게 통용되므로 여행 중 언어 장벽은 거의 없습니다. 이탈리아어도 널리 이해됩니다.\n\n몰타어는 아랍어를 기반으로 이탈리아어·영어가 혼합된 독특한 언어로, 라틴 문자로 표기됩니다. 현지인들은 여행객이 「Grazzi(감사합니다)」라고 말하면 매우 좋아합니다.",
      },
      {
        icon: "🛂",
        title: "비자·입국 조건",
        content: "몰타는 솅겐 협정 가입국입니다.\n\n• 한국 여권: 관광 목적 90일 이내 무비자 입국 가능. 귀국일로부터 여권 유효기간 3개월 이상 필요.\n• 일본 여권: 동일하게 무비자 90일.\n• 중국 여권: 솅겐 비자 취득 필요.\n\n참고: EU ETIAS 전자 여행 허가 시스템이 2025년 도입 예정으로, 무비자 국가 여행객도 사전 온라인 등록이 필요해질 수 있습니다. 출발 전 최신 정보를 확인해 주세요.",
      },
      {
        icon: "🔌",
        title: "전기·콘센트",
        content: "몰타는 영국식 Type G(3핀 사각형) 콘센트, 전압 230V/50Hz입니다. 한국 가전제품(220V)은 플러그 변환 어댑터만 있으면 대부분 사용 가능합니다. 스마트폰 충전기와 노트북은 대부분 100~240V 대응이므로 어댑터만으로 충분합니다(제품 사양 확인 필수). 출발 전 준비하거나 공항 도착 후 구매 가능.",
      },
      {
        icon: "📱",
        title: "인터넷·SIM카드",
        content: "몰타는 섬 전역에 4G/5G 네트워크가 잘 구축되어 있습니다.\n\n• 현지 SIM: 공항 및 시내 통신사(Melita, GO, Epic) 매장에서 구입 가능. 단기 플랜은 약 10~20유로.\n• eSIM: Airalo 등에서 몰타/EU eSIM을 출발 전 구입·설정 가능해 편리합니다.\n• 호텔·카페 Wi-Fi: 대부분 무료 Wi-Fi 제공.",
      },
      {
        icon: "🏥",
        title: "긴급 연락처",
        content: "• 긴급(경찰/구급/소방): 112(EU 공통 번호)\n• 비긴급 경찰: 2122 4001\n• 몰타 국립병원(Mater Dei Hospital): +356 2545 0000\n• 주이탈리아 한국 대사관(몰타 관할): +39 06 3227 1\n\n의료 보장이 포함된 해외 여행 보험 가입을 강력히 권장합니다.",
      },
      {
        icon: "💧",
        title: "음용수·음식",
        content: "몰타 수돗물은 마실 수 있지만 경수(미네랄 함량이 높음)이므로 익숙하지 않은 분께는 생수를 추천합니다. 슈퍼마켓에서 저렴하게 구입 가능.\n\n몰타 음식은 지중해·이탈리아·아랍·영국의 영향을 받은 퓨전 요리. 꼭 드셔볼 것: 신선한 해산물, 토끼 요리(fenek — 국민 요리), 파스티치(짭짤한 페이스트리), 현지 와인, 고조산 신선 치즈.",
      },
      {
        icon: "💈",
        title: "팁 예절",
        content: "• 식당: 약 10%(서비스료 포함 시 불필요).\n• 택시: 요금 올림(약 0.5~1유로).\n• 호텔 포터: 짐 1개당 1~2유로.\n• 투어 가이드: 투어 종료 후 5~10유로(의무 아님, 감사의 표시).\n\n팁은 몰타에서 의무가 아니지만 좋은 서비스에 감사를 표하는 것이 현지 관습입니다.",
      },
    ],
  },
  contact: {
    pageTitle: "문의하기 | MITOTRE 몰타 관광",
    metaDescription: "몰타 투어, 공항 픽업, 여행 정보 문의는 MITOTRE로. WhatsApp, 이메일, 온라인 문의 양식 제공.",
    hero: {
      title: "문의하기",
      subtitle: "몰타 여행에 대한 어떤 질문이든 편하게 문의해 주세요. 빠르게 답변드리겠습니다.",
    },
    methodsTitle: "연락 방법",
    methods: [
      {
        icon: "💬",
        title: "WhatsApp",
        description: "가장 빠른 연락 방법입니다. 언제든 메시지를 보내주시면 신속하게 답변드립니다.",
        buttonText: "WhatsApp으로 상담",
        href: "https://wa.me/PLACEHOLDER",
        color: "green",
      },
      {
        icon: "✉️",
        title: "이메일",
        description: "자세한 내용을 적어 보내주세요. 보통 24시간 이내에 답변드립니다.",
        buttonText: "이메일 보내기",
        href: "mailto:PLACEHOLDER@mitotre.com",
        color: "blue",
      },
      {
        icon: "📞",
        title: "전화",
        description: "급한 문의는 전화로 연락해 주세요. 몰타 현지 시간 기준으로 응대합니다.",
        buttonText: "+356 XXXX XXXX",
        href: "tel:+356XXXXXXXX",
        color: "primary",
      },
    ],
    formTitle: "온라인 문의 양식",
    formSubtitle: "아래 양식을 작성해 주시면 담당자가 빠르게 연락드리겠습니다.",
    form: {
      name: "성함",
      namePlaceholder: "홍길동",
      email: "이메일 주소",
      emailPlaceholder: "gildong@example.com",
      subject: "문의 유형",
      subjectOptions: ["투어 문의", "픽업 문의", "여행 정보 문의", "기타"],
      message: "메시지",
      messagePlaceholder: "여행 일정, 인원 수, 원하시는 사항을 편하게 작성해 주세요...",
      submit: "보내기",
      successTitle: "전송 완료",
      successMessage: "문의해 주셔서 감사합니다. 48시간 이내에 담당자가 연락드리겠습니다.",
    },
  },
};

export const pageTranslations: Record<Lang, PageTranslations> = { ja, en, zh, ko };
