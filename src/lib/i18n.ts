export type Lang = "ja" | "en" | "zh" | "ko";

export interface SiteItem {
  name: string;
  description: string;
  tag: string;
}

export interface HistoryEvent {
  period: string;
  title: string;
  description: string;
}

export interface InfoItem {
  title: string;
  description: string;
}

export interface PhotoCaption {
  caption: string;
}

export interface Translations {
  lang: Lang;
  fontFamily: string;
  nav: {
    about: string;
    history: string;
    sites: string;
    gallery: string;
    map: string;
    info: string;
  };
  hero: {
    title: string;
    subtitle: string;
    scroll: string;
  };
  about: {
    title: string;
    p1: string;
    p2: string;
    p3: string;
  };
  history: {
    title: string;
    subtitle: string;
    events: HistoryEvent[];
  };
  sites: {
    title: string;
    subtitle: string;
    items: SiteItem[];
  };
  gallery: {
    title: string;
    subtitle: string;
    copyright: string;
    photos: PhotoCaption[];
  };
  map: {
    title: string;
    subtitle: string;
    placeholder: string;
  };
  info: {
    title: string;
    subtitle: string;
    items: InfoItem[];
  };
  tourCta: {
    text: string;
    button: string;
  };
  footer: {
    tagline: string;
    about: string;
    history: string;
    sites: string;
    info: string;
    copyright: string;
    concept: string;
  };
}

const ja: Translations = {
  lang: "ja",
  fontFamily: "'Noto Sans JP', sans-serif",
  nav: {
    about: "マルタについて",
    history: "歴史",
    sites: "観光スポット",
    gallery: "ギャラリー",
    map: "地図",
    info: "実用情報",
  },
  hero: {
    title: "マルタへようこそ",
    subtitle: "数千年の歴史が眠る地中海の宝石で、あなただけの旅を発見する。",
    scroll: "SCROLL",
  },
  about: {
    title: "地中海の隠れた宝石",
    p1: "マルタ共和国は、イタリアのシチリア島の南に位置する、地中海に浮かぶ小さな島国です。マルタ島、ゴゾ島、コミノ島の3つの主要な島から成り、その面積は東京23区の半分ほどしかありません。",
    p2: "しかし、その小さな国土には、ユネスコ世界遺産に登録された城塞都市、巨石神殿群、そして透明度抜群のターコイズブルーの海が広がっています。",
    p3: "年間300日以上が晴天という温暖な気候、ヨーロッパ中から訪れる人々を温かく迎える親切な地元の人々、そして安全な治安環境。マルタは、初めてのヨーロッパ旅行にも、ゆったりとしたリゾート滞在にも最適な目的地です。",
  },
  history: {
    title: "文明の交差点",
    subtitle: "地中海の中心という戦略的な位置から、マルタは数千年以上にわたり様々な文明が行き交う舞台となりました。",
    events: [
      { period: "紀元前3600年〜", title: "巨石神殿の時代", description: "マルタ最初の入植者は紀元前5000年頃に上陸しましたが、ユネスコ世界遺産の巨石神殿群（ハジャーイム、ジュガンティーヤなど）が建造されたのは紀元前3600〜2500年頃。エジプトのピラミッドよりも古い、世界最古の自立型石造建築物とされています。" },
      { period: "紀元前800年〜", title: "フェニキア・ローマ時代", description: "地中海交易の拠点として、フェニキア人、カルタゴ、そしてローマ帝国の支配下に入り、繁栄しました。聖パウロが難破してキリスト教を伝えたのもこの頃です。" },
      { period: "870年〜", title: "アラブの支配", description: "アラブ人の支配下に入り、マルタ語の基礎となる言語や、柑橘類の栽培、灌漑技術などがもたらされました。現在の地名の多くもアラブ語に由来しています。" },
      { period: "1530年〜", title: "聖ヨハネ騎士団（マルタ騎士団）", description: "ヨーロッパの貴族で構成された騎士団がマルタを本拠地とし、首都ヴァレッタを建設。オスマン帝国の包囲戦を退け、現在の華麗なバロック建築の街並みを築きました。" },
      { period: "1800年〜", title: "イギリス統治時代", description: "ナポレオンによる短い支配の後、イギリスの保護領となりました。英語が公用語として定着し、赤い郵便ポストや左側通行など、現在もイギリス文化の色濃い影響が残っています。" },
      { period: "1964年〜現在", title: "独立とEU加盟", description: "イギリスから独立を果たし、2004年にはEUに加盟。豊かな歴史と文化遺産を活かした観光立国として、世界中から多くの旅行者を魅了しています。" },
    ],
  },
  sites: {
    title: "観光スポット",
    subtitle: "小さな島々に凝縮された、息を呑むような絶景と歴史的建造物の数々。",
    items: [
      { name: "ヴァレッタ", description: "ユネスコ世界遺産に登録されているマルタの首都。「蜂蜜色」とも称されるマルタストーンの建物と、カラフルな出窓が連なる美しい街並みは圧巻です。", tag: "世界遺産" },
      { name: "聖ヨハネ大聖堂", description: "外観のシンプルな佇まいからは想像できない、豪華絢爛なバロック様式の内部装飾。カラヴァッジョの傑作「洗礼者聖ヨハネの斬首」も展示されています。", tag: "建築" },
      { name: "ブルー・グロット", description: "マルタ南岸の断崖に広がる神秘的な海食洞窟群。太陽光が洞窟内を反射し、水面がエメラルドグリーンや青紫色に輝く絶景で、ボートツアーで内部を間近に見学できます。", tag: "自然" },
      { name: "ハジャーイム神殿", description: "マルタ南部の岬に立つ世界最古級の巨石神殿。紀元前3600〜3200年頃に建造されたとされ、ユネスコ世界遺産に登録されています。海と空を望む丘の上に悠然とそびえる石造りの構造物は圧巻です。", tag: "古代遺跡" },
      { name: "ポパイ村", description: "1980年の映画『ポパイ』の撮影セットがそのまま残されたテーマパーク。アンカーベイの美しい入り江と可愛らしい木造の家々が絵本のような世界を作り出しています。", tag: "体験" },
      { name: "マルサシュロック", description: "色鮮やかな伝統的な漁船「ルッツ」が湾内に停泊する、のどかな漁村。毎週日曜日に開かれる海鮮市場が有名で、新鮮な地中海の海の幸を堪能できます。", tag: "漁村" },
      { name: "イムディーナ", description: "マルタのかつての首都。「静寂の町」と呼ばれるこの城塞都市は、中世の面影を色濃く残し、狭い路地を歩けばタイムスリップしたような感覚を味わえます。", tag: "歴史" },
      { name: "ゴゾ島", description: "マルタ本島からフェリーで約25分。本島よりも緑豊かで、よりのんびりとした時間が流れています。断崖絶壁の海岸線や、独自の古代神殿など見所が満載です。", tag: "離島" },
    ],
  },
  gallery: {
    title: "フォトギャラリー",
    subtitle: "マルタの息をのむような絶景をご覧ください。写真をクリックして拡大表示できます。",
    copyright: "© viewingmalta.com — All rights reserved",
    photos: [
      { caption: "グランド・ハーバー全景" }, { caption: "ブルー・グロット（夕暮れ）" }, { caption: "ヴァレッタの色鮮やかな出窓" },
      { caption: "聖ヨハネ大聖堂の内部" }, { caption: "ディングリ断崖（空撮）" }, { caption: "イムディーナ空撮" },
      { caption: "マルサシュロック漁港" }, { caption: "イムディーナの石畳の路地" }, { caption: "ハル・サフリエニ地下墳墓" },
      { caption: "モスタのドーム（外観）" }, { caption: "ブルー・グロット（全景）" }, { caption: "ハジャーイム神殿の入口" },
      { caption: "ハジャル・イム神殿" }, { caption: "モスタのドーム（内部天井）" }, { caption: "聖ドミニコ修道院（ラバト）" },
      { caption: "グランド・ハーバーの要塞" }, { caption: "ディングリ断崖" }, { caption: "マルタの教会" },
    ],
  },
  map: {
    title: "インタラクティブ地図",
    subtitle: "地図上のピンをクリックして、各観光スポットの詳細をご覧ください。",
    placeholder: "地図のピンまたは左のリストをクリックして、スポットの詳細を表示します。",
  },
  info: {
    title: "旅行の実用情報",
    subtitle: "マルタ旅行を快適で安全に楽しむための基本情報をご案内します。",
    items: [
      { title: "アクセス", description: "日本からの直行便はなく、ドバイ、イスタンブール、またはヨーロッパの主要都市（フランクフルト、ロンドンなど）を経由してマルタ国際空港へ向かいます。所要時間は乗り継ぎを含め約15〜20時間程度です。" },
      { title: "ベストシーズン", description: "観光には暑すぎず寒すぎない春（4月〜6月）と秋（9月〜10月）が最適です。海水浴やリゾートを満喫するなら7月〜8月ですが、日差しが非常に強いため紫外線対策が必須です。" },
      { title: "通貨・チップ", description: "通貨はユーロ（EUR）です。ほとんどのレストランやショップでクレジットカードが利用可能です。チップの習慣はありますが、料金にサービス料が含まれている場合は不要です。含まれていない場合は10%程度が目安です。" },
      { title: "言語", description: "公用語はマルタ語と英語です。イギリス統治時代の名残から英語が広く通じるため、旅行中に言葉の壁を感じることは比較的少ないでしょう。イタリア語を話す人も多くいます。" },
      { title: "ビザ", description: "日本のパスポートを所持している場合、観光目的での90日以内の滞在であればビザ（査証）は不要です。ただし、パスポートの有効残存期間が滞在日数に加えて3ヶ月以上必要です。" },
    ],
  },
  tourCta: {
    text: "その他のツアーや空き状況、ご予約はこちらからご確認いただけます。",
    button: "すべてのツアーを見る・予約する",
  },
  footer: {
    tagline: "あなたの地中海への旅をサポートします。",
    about: "マルタについて", history: "歴史", sites: "観光", info: "実用情報",
    copyright: `© ${new Date().getFullYear()} Malta Tourism — MITOTRE. All rights reserved.`,
    concept: "日本人旅行者のために作られた観光情報サイトです。",
  },
};

const en: Translations = {
  lang: "en",
  fontFamily: "'Inter', sans-serif",
  nav: {
    about: "About Malta",
    history: "History",
    sites: "Attractions",
    gallery: "Gallery",
    map: "Map",
    info: "Travel Info",
  },
  hero: {
    title: "Welcome to Malta",
    subtitle: "Discover thousands of years of history, ancient temples and crystal-clear seas in the heart of the Mediterranean.",
    scroll: "SCROLL",
  },
  about: {
    title: "The Hidden Gem of the Mediterranean",
    p1: "The Republic of Malta is a small island nation in the Mediterranean Sea, located south of Sicily, Italy. It consists of three main islands — Malta, Gozo, and Comino — with a total area roughly half the size of Tokyo's 23 wards.",
    p2: "Yet within this small territory lie UNESCO World Heritage-listed fortified cities, megalithic temple complexes, and turquoise seas of breathtaking clarity.",
    p3: "With over 300 sunny days a year, welcoming locals, and a safe environment, Malta is the perfect destination for a first trip to Europe or a relaxing Mediterranean escape.",
  },
  history: {
    title: "Crossroads of Civilizations",
    subtitle: "Thanks to its strategic position at the heart of the Mediterranean, Malta has been a crossroads of civilizations for thousands of years.",
    events: [
      { period: "3600 BC~", title: "Age of Megalithic Temples", description: "Malta's first settlers arrived around 5000 BC, but the UNESCO-listed megalithic temples — Ħaġar Qim, Ġgantija, Mnajdra and others — were built between 3600 and 2500 BC, making them among the world's oldest free-standing stone structures, predating Egypt's pyramids." },
      { period: "800 BC~", title: "Phoenician & Roman Era", description: "As a hub of Mediterranean trade, Malta flourished under Phoenician, Carthaginian, and Roman rule. It was during this period that St. Paul was shipwrecked here and introduced Christianity." },
      { period: "870 AD~", title: "Arab Rule", description: "Under Arab rule, the foundations of the Maltese language were laid, along with the introduction of citrus cultivation and irrigation. Many of today's place names derive from Arabic." },
      { period: "1530~", title: "Knights of St. John", description: "The Knights Hospitaller made Malta their base and built the capital Valletta. They repelled the Great Siege of the Ottoman Empire and created the magnificent Baroque cityscape still seen today." },
      { period: "1800~", title: "British Colonial Era", description: "After a brief Napoleonic interlude, Malta became a British protectorate. English became an official language, and British cultural imprints — red pillar boxes, left-hand traffic — remain to this day." },
      { period: "1964~Present", title: "Independence & EU Membership", description: "Malta gained independence from Britain and joined the EU in 2004. Leveraging its rich history and heritage, it now attracts millions of travellers from around the world." },
    ],
  },
  sites: {
    title: "Top Attractions",
    subtitle: "A world of breathtaking scenery and historic landmarks packed into a small archipelago.",
    items: [
      { name: "Valletta", description: "Malta's UNESCO World Heritage capital, famous for its honey-coloured limestone buildings and colourful balconies that line every street.", tag: "UNESCO" },
      { name: "St. John's Co-Cathedral", description: "Deceptively plain on the outside, the interior is a dazzling Baroque masterpiece. It also houses Caravaggio's painting 'The Beheading of Saint John the Baptist'.", tag: "Architecture" },
      { name: "Blue Grotto", description: "A series of sea caves along Malta's southern cliffs, where sunlight refracts through the water to create vivid shades of blue and emerald. Best explored by boat from Wied iż-Żurrieq.", tag: "Nature" },
      { name: "Hagar Qim Temples", description: "Among the world's oldest free-standing structures, these megalithic temples on Malta's southern headland date to around 3600–3200 BC and are a UNESCO World Heritage Site.", tag: "Ancient" },
      { name: "Popeye Village", description: "The original film set from the 1980 movie 'Popeye', kept intact as a charming theme park. The colourful wooden houses along Anchor Bay create a storybook setting.", tag: "Family" },
      { name: "Marsaxlokk", description: "A peaceful fishing village where traditional painted luzzu boats dot the harbour. The Sunday seafood market is famous island-wide for its fresh Mediterranean catch.", tag: "Village" },
      { name: "Mdina", description: "Malta's ancient fortified capital, known as the 'Silent City'. Its medieval streets and noble palaces feel frozen in time, perfect for an atmospheric stroll.", tag: "History" },
      { name: "Gozo Island", description: "A 25-minute ferry from Malta, Gozo is greener and more laid-back than the main island. Dramatic clifftop coastlines and unique megalithic temples make it a must-visit.", tag: "Island" },
    ],
  },
  gallery: {
    title: "Photo Gallery",
    subtitle: "A visual journey through Malta's most breathtaking scenery. Click any photo to enlarge.",
    copyright: "© viewingmalta.com — All rights reserved",
    photos: [
      { caption: "Grand Harbour panorama" }, { caption: "Blue Grotto at sunset" }, { caption: "Valletta's colourful balconies" },
      { caption: "St. John's Co-Cathedral interior" }, { caption: "Dingli Cliffs from the air" }, { caption: "Mdina aerial view" },
      { caption: "Marsaxlokk fishing harbour" }, { caption: "Mdina's cobblestone alley" }, { caption: "Hal Saflieni Hypogeum" },
      { caption: "Mosta Dome exterior" }, { caption: "Blue Grotto wide view" }, { caption: "Hagar Qim Temples entrance" },
      { caption: "Hagar Qim Temples" }, { caption: "Mosta Dome ceiling interior" }, { caption: "St. Dominic Priory, Rabat" },
      { caption: "Grand Harbour fortress" }, { caption: "Dingli Cliffs" }, { caption: "A Maltese church" },
    ],
  },
  map: {
    title: "Interactive Map",
    subtitle: "Click a pin on the map or a location in the list to explore each attraction.",
    placeholder: "Click a pin on the map or a location on the left to see details.",
  },
  info: {
    title: "Travel Essentials",
    subtitle: "Everything you need to know for a comfortable and safe trip to Malta.",
    items: [
      { title: "Getting There", description: "There are no direct flights from East Asia to Malta. Transit via Dubai, Istanbul, or major European hubs (Frankfurt, London) is typical. Total travel time including connections is approximately 15–20 hours." },
      { title: "Best Time to Visit", description: "Spring (April–June) and autumn (September–October) offer the most pleasant temperatures for sightseeing. July–August is ideal for beach lovers but expect intense sun and crowds." },
      { title: "Currency & Tipping", description: "Malta uses the Euro (EUR). Credit cards are widely accepted in restaurants and shops. Tipping is customary — around 10% when service charge is not already included in the bill." },
      { title: "Language", description: "The official languages are Maltese and English. English is spoken fluently island-wide, so language barriers are rarely an issue. Italian is also widely understood." },
      { title: "Visa", description: "Citizens of Japan, South Korea, and many other countries do not require a visa for tourist stays of up to 90 days. Ensure your passport is valid for at least 3 months beyond your stay." },
    ],
  },
  tourCta: {
    text: "View all available tours, check availability, and make reservations here.",
    button: "View All Tours & Book Now",
  },
  footer: {
    tagline: "Your gateway to the Mediterranean.",
    about: "About Malta", history: "History", sites: "Attractions", info: "Travel Info",
    copyright: `© ${new Date().getFullYear()} Malta Tourism — MITOTRE. All rights reserved.`,
    concept: "A tourism information site curated for Asian travellers.",
  },
};

const zh: Translations = {
  lang: "zh",
  fontFamily: "'Noto Sans SC', sans-serif",
  nav: {
    about: "关于马耳他",
    history: "历史",
    sites: "旅游景点",
    gallery: "图库",
    map: "地图",
    info: "实用信息",
  },
  hero: {
    title: "欢迎来到马耳他",
    subtitle: "探索沉睡数千年的历史、古老神庙与地中海璀璨碧海，开启专属于你的旅程。",
    scroll: "向下滚动",
  },
  about: {
    title: "地中海隐藏的珍宝",
    p1: "马耳他共和国是位于地中海的小岛国，坐落于意大利西西里岛以南。由马耳他岛、戈佐岛和科米诺岛三个主要岛屿组成，总面积约为东京23区的一半。",
    p2: "然而，在这片小小的国土上，拥有联合国教科文组织世界遗产名录中的要塞城市、巨石神庙群，以及透明度极高的碧蓝海水。",
    p3: "全年超过300天的晴朗天气、热情好客的当地居民、安全的社会环境——马耳他是初次欧洲之旅或悠闲度假的理想目的地。",
  },
  history: {
    title: "文明的十字路口",
    subtitle: "凭借其地中海中心的战略位置，马耳他数千年来一直是各大文明交汇的舞台。",
    events: [
      { period: "公元前3600年~", title: "巨石神庙时代", description: "马耳他最早的定居者约于公元前5000年到达，但哈加尔奇姆、詹提亚等列入世界遗产的巨石神庙群建造于公元前3600〜2500年。比埃及金字塔更为古老，被认为是人类迄今已知最古老的独立石造建筑。" },
      { period: "公元前800年~", title: "腓尼基与罗马时代", description: "作为地中海贸易枢纽，马耳他先后处于腓尼基人、迦太基人和罗马帝国的统治之下。据说圣保罗在此遭遇海难后，将基督教传入了这片土地。" },
      { period: "870年~", title: "阿拉伯统治时期", description: "阿拉伯统治期间，马耳他语的语言基础得以奠定，同时引入了柑橘种植和灌溉技术。如今许多地名仍源自阿拉伯语。" },
      { period: "1530年~", title: "圣约翰骑士团（马耳他骑士团）", description: "由欧洲贵族组成的骑士团以马耳他为根据地，建造了首都瓦莱塔。他们击退了奥斯曼帝国的围攻，并建造了如今壮丽的巴洛克建筑街景。" },
      { period: "1800年~", title: "英国统治时期", description: "在拿破仑短暂统治后，马耳他成为英国保护地。英语成为官方语言，红色邮筒和靠左行驶等英国文化影响至今依然可见。" },
      { period: "1964年~至今", title: "独立与加入欧盟", description: "马耳他从英国独立，并于2004年加入欧盟。凭借丰富的历史文化遗产，吸引着来自世界各地的旅行者。" },
    ],
  },
  sites: {
    title: "旅游景点",
    subtitle: "小小的岛屿群中，浓缩了令人叹为观止的壮丽风景与历史建筑。",
    items: [
      { name: "瓦莱塔", description: "马耳他首都，联合国教科文组织世界遗产。以蜂蜜色石灰岩建筑和色彩斑斓的阳台而闻名，街道景色令人叹为观止。", tag: "世界遗产" },
      { name: "圣约翰大教堂", description: "外观朴素低调，内部却是金碧辉煌的巴洛克式装饰。馆内还收藏着卡拉瓦乔的杰作《施洗者圣约翰被斩首》。", tag: "建筑" },
      { name: "蓝色洞窟", description: "马耳他南部海岸的神秘海蚀洞群，阳光折射于洞穴水面，呈现出翠绿与湛蓝交织的绚丽色彩。乘坐小船穿梭其间，近距离欣赏大自然的鬼斧神工。", tag: "自然" },
      { name: "哈加尔奇姆神庙", description: "位于马耳他南部海岬的世界最古老独立石造建筑之一，建于公元前3600〜3200年，已列入联合国教科文组织世界遗产名录。俯瞰大海的丘顶上，巍然耸立的巨石令人震撼。", tag: "古遗址" },
      { name: "大力水手村", description: "1980年电影《大力水手》的原始拍摄场地，作为主题公园完整保留至今。锚湾沿岸色彩斑斓的木屋营造出如童话般的世界。", tag: "体验" },
      { name: "马尔萨什洛克", description: "传统彩绘渔船卢祖停泊在港湾中的宁静渔村。每周日举办的海鲜市场以新鲜的地中海海产而闻名全岛。", tag: "渔村" },
      { name: "姆迪纳", description: "马耳他昔日的首都，被称为「寂静之城」的要塞城市中世纪风貌浓厚，漫步于狭窄的小巷中，仿佛穿越时光隧道。", tag: "历史" },
      { name: "戈佐岛", description: "从马耳他本岛乘渡轮约25分钟可达。比本岛更为翠绿，生活节奏更为悠闲，壮观的海岸线和古代神庙等景点应有尽有。", tag: "离岛" },
    ],
  },
  gallery: {
    title: "图片画廊",
    subtitle: "欣赏马耳他令人叹为观止的绝美风景。点击任意照片可放大查看。",
    copyright: "© viewingmalta.com — 版权所有",
    photos: [
      { caption: "大港全景" }, { caption: "日落时的蓝色洞窟" }, { caption: "瓦莱塔色彩斑斓的阳台" },
      { caption: "圣约翰大教堂内部" }, { caption: "丁利悬崖鸟瞰" }, { caption: "姆迪纳鸟瞰" },
      { caption: "马尔萨什洛克渔港" }, { caption: "姆迪纳的石板小巷" }, { caption: "哈尔萨弗列尼地下宫殿" },
      { caption: "莫斯塔穹顶外观" }, { caption: "蓝色洞窟全景" }, { caption: "哈加尔奇姆神庙入口" },
      { caption: "哈加尔·奇姆神庙" }, { caption: "莫斯塔穹顶内部天花板" }, { caption: "拉巴特圣多明尼克修道院" },
      { caption: "大港要塞" }, { caption: "丁利悬崖" }, { caption: "马耳他教堂" },
    ],
  },
  map: {
    title: "互动地图",
    subtitle: "点击地图上的图钉或左侧列表，探索每个旅游景点的详细信息。",
    placeholder: "点击地图图钉或左侧列表，查看景点详情。",
  },
  info: {
    title: "旅行实用信息",
    subtitle: "为您提供赴马耳他旅行所需的基本信息，确保旅途舒适安全。",
    items: [
      { title: "交通方式", description: "目前没有从中国直飞马耳他的航班，通常需要经由迪拜、伊斯坦布尔或欧洲主要城市（法兰克福、伦敦等）转机前往马耳他国际机场。含转机的总行程约需15至20小时。" },
      { title: "最佳旅行季节", description: "春季（4月至6月）和秋季（9月至10月）气候宜人，最适合观光旅游。7月至8月虽然适合海滩度假，但阳光强烈，需做好防晒措施。" },
      { title: "货币与小费", description: "马耳他使用欧元（EUR）。大多数餐厅和商店接受信用卡付款。当地有给小费的习惯，若账单中未含服务费，通常给消费金额的10%左右。" },
      { title: "语言", description: "官方语言为马耳他语和英语。由于英国统治时期的历史渊源，英语在全岛广泛通用，旅行中几乎不会遇到语言障碍。此外，许多当地人也会说意大利语。" },
      { title: "签证", description: "持中国护照的游客如需赴马耳他旅游，须提前申请申根签证。请确保护照有效期在入境后至少还剩3个月以上，并提前办理好签证手续。" },
    ],
  },
  tourCta: {
    text: "在此查看所有旅游行程、空位情况并进行预订。",
    button: "查看所有行程并预订",
  },
  footer: {
    tagline: "您前往地中海旅途的贴心伙伴。",
    about: "关于马耳他", history: "历史", sites: "景点", info: "实用信息",
    copyright: `© ${new Date().getFullYear()} Malta Tourism — MITOTRE. 版权所有。`,
    concept: "专为亚洲旅行者打造的马耳他旅游信息网站。",
  },
};

const ko: Translations = {
  lang: "ko",
  fontFamily: "'Noto Sans KR', sans-serif",
  nav: {
    about: "몰타 소개",
    history: "역사",
    sites: "관광 명소",
    gallery: "갤러리",
    map: "지도",
    info: "여행 정보",
  },
  hero: {
    title: "몰타에 오신 것을 환영합니다",
    subtitle: "수천 년의 역사와 고대 신전, 지중해의 맑은 바다에서 나만의 특별한 여행을 발견하세요.",
    scroll: "스크롤",
  },
  about: {
    title: "지중해의 숨겨진 보석",
    p1: "몰타 공화국은 이탈리아 시칠리아섬 남쪽에 위치한 지중해의 작은 섬나라입니다. 몰타섬, 고조섬, 코미노섬 세 개의 주요 섬으로 이루어져 있으며, 총 면적은 도쿄 23구의 절반 정도입니다.",
    p2: "그러나 이 작은 국토에는 유네스코 세계유산에 등재된 요새 도시, 거석 신전군, 그리고 투명도 높은 청록색 바다가 펼쳐져 있습니다.",
    p3: "연간 300일 이상의 맑은 날씨, 방문객을 따뜻하게 맞이하는 친절한 현지인들, 안전한 환경 — 몰타는 첫 유럽 여행이나 여유로운 리조트 체류에 완벽한 목적지입니다.",
  },
  history: {
    title: "문명의 교차로",
    subtitle: "지중해의 중심이라는 전략적 위치 덕분에 몰타는 수천 년에 걸쳐 다양한 문명이 교차하는 무대가 되었습니다.",
    events: [
      { period: "기원전 3600년~", title: "거석 신전 시대", description: "몰타 최초의 정착민은 기원전 5000년경에 도착했지만, 하가르 킴·잔티야 등 유네스코 세계유산으로 등재된 거석 신전군이 건설된 것은 기원전 3600〜2500년경입니다. 이집트 피라미드보다 오래된, 현재까지 알려진 세계 최고(最古)의 독립형 석조 건축물로 여겨집니다." },
      { period: "기원전 800년~", title: "페니키아·로마 시대", description: "지중해 무역의 거점으로서 페니키아인, 카르타고, 로마 제국의 지배하에 번성했습니다. 성 바울로가 난파 후 기독교를 전파한 것도 이 시기입니다." },
      { period: "870년~", title: "아랍 통치 시대", description: "아랍 지배하에 몰타어의 언어적 기초가 다져지고 감귤류 재배와 관개 기술이 전해졌습니다. 현재의 지명 중 많은 것이 아랍어에서 유래합니다." },
      { period: "1530년~", title: "성 요한 기사단 (몰타 기사단)", description: "유럽 귀족으로 구성된 기사단이 몰타를 본거지로 삼아 수도 발레타를 건설했습니다. 오스만 제국의 포위를 물리치고 오늘날의 화려한 바로크 건축 도시를 완성했습니다." },
      { period: "1800년~", title: "영국 통치 시대", description: "나폴레옹의 짧은 통치 이후 영국 보호령이 되었습니다. 영어가 공용어로 정착되었으며, 빨간 우편함과 좌측통행 등 영국 문화의 흔적이 지금도 남아 있습니다." },
      { period: "1964년~현재", title: "독립과 EU 가입", description: "영국으로부터 독립을 이루고 2004년 EU에 가입했습니다. 풍부한 역사와 문화유산을 바탕으로 관광 대국으로서 전 세계 여행자들을 매료시키고 있습니다." },
    ],
  },
  sites: {
    title: "관광 명소",
    subtitle: "작은 섬들에 응축된 숨 막히는 절경과 역사적 건축물들.",
    items: [
      { name: "발레타", description: "유네스코 세계유산으로 등재된 몰타의 수도. '꿀색'이라 불리는 몰타 석회암 건물과 화려한 색상의 발코니가 이어지는 아름다운 거리가 인상적입니다.", tag: "세계유산" },
      { name: "성 요한 대성당", description: "소박한 외관과 달리 내부는 화려한 바로크 양식으로 장식되어 있습니다. 카라바조의 걸작 '세례자 요한의 참수'도 전시되어 있습니다.", tag: "건축" },
      { name: "블루 그로토", description: "몰타 남부 해안 절벽을 따라 펼쳐진 신비로운 해식 동굴군. 햇빛이 동굴 수면에 굴절되어 에메랄드와 코발트블루의 환상적인 빛을 만들어냅니다. 보트 투어로 가까이서 감상할 수 있습니다.", tag: "자연" },
      { name: "하가르 킴 신전", description: "몰타 남부 곶에 서 있는 세계 최고(最古)의 독립형 석조 건축물 중 하나로, 기원전 3600〜3200년경에 건설되어 유네스코 세계유산에 등재되어 있습니다. 바다를 내려다보는 언덕 위에 우뚝 선 거석 구조물은 압도적입니다.", tag: "고대 유적" },
      { name: "뽀빠이 마을", description: "1980년 영화 '뽀빠이'의 촬영 세트가 그대로 남아 테마파크로 운영되고 있습니다. 앵커베이의 아름다운 만과 알록달록한 목조 가옥들이 동화 같은 세계를 연출합니다.", tag: "체험" },
      { name: "마르사슈로크", description: "전통 색동 어선 '루주'가 항구에 정박해 있는 평화로운 어촌 마을. 매주 일요일 열리는 해산물 시장이 유명하며 신선한 지중해 해산물을 즐길 수 있습니다.", tag: "어촌" },
      { name: "음디나", description: "몰타의 옛 수도이자 '침묵의 도시'로 불리는 성채 도시입니다. 중세의 면모를 그대로 간직한 좁은 골목을 걷다 보면 시간 여행을 하는 듯한 느낌이 듭니다.", tag: "역사" },
      { name: "고조섬", description: "몰타 본섬에서 페리로 약 25분. 본섬보다 더 푸르고 여유로운 분위기의 섬으로, 절벽 해안선과 독자적인 고대 신전 등 볼거리가 풍부합니다.", tag: "섬" },
    ],
  },
  gallery: {
    title: "포토 갤러리",
    subtitle: "몰타의 숨막히는 절경을 감상해보세요. 사진을 클릭하면 확대해서 볼 수 있습니다.",
    copyright: "© viewingmalta.com — 무단 전재 금지",
    photos: [
      { caption: "그랜드 하버 전경" }, { caption: "석양의 블루 그로토" }, { caption: "발레타의 화려한 발코니" },
      { caption: "성 요한 대성당 내부" }, { caption: "딩리 절벽 항공 촬영" }, { caption: "음디나 항공 촬영" },
      { caption: "마르사슈로크 어항" }, { caption: "음디나의 돌길 골목" }, { caption: "할 사플리에니 지하 묘지" },
      { caption: "모스타 돔 외관" }, { caption: "블루 그로토 전경" }, { caption: "하가르 킴 신전 입구" },
      { caption: "하가르 킴 신전" }, { caption: "모스타 돔 내부 천장" }, { caption: "라바트 성 도미니크 수도원" },
      { caption: "그랜드 하버 요새" }, { caption: "딩리 절벽" }, { caption: "몰타의 교회" },
    ],
  },
  map: {
    title: "인터랙티브 지도",
    subtitle: "지도의 핀이나 목록을 클릭하여 각 관광 명소의 상세 정보를 확인하세요.",
    placeholder: "지도의 핀 또는 왼쪽 목록을 클릭하면 명소 상세 정보가 표시됩니다.",
  },
  info: {
    title: "여행 실용 정보",
    subtitle: "편안하고 안전한 몰타 여행을 위한 기본 정보를 안내해 드립니다.",
    items: [
      { title: "교통편", description: "한국에서 몰타로 가는 직항편은 없으며, 두바이·이스탄불 또는 유럽 주요 도시(프랑크푸르트·런던 등)를 경유하여 몰타 국제공항으로 이동합니다. 환승 포함 총 소요 시간은 약 15~20시간입니다." },
      { title: "최적의 여행 시기", description: "관광에는 봄(4~6월)과 가을(9~10월)이 가장 쾌적합니다. 해수욕과 리조트를 즐기려면 7~8월이 좋지만, 햇볕이 매우 강하므로 자외선 차단제는 필수입니다." },
      { title: "화폐 및 팁", description: "몰타의 화폐는 유로(EUR)입니다. 대부분의 레스토랑과 상점에서 신용카드를 사용할 수 있습니다. 팁 문화가 있으며, 서비스 요금이 포함되지 않은 경우 약 10%가 적당합니다." },
      { title: "언어", description: "공용어는 몰타어와 영어입니다. 영국 통치 시대의 영향으로 영어가 널리 통용되어 여행 중 언어 장벽을 느끼는 경우는 적습니다. 이탈리아어를 구사하는 사람도 많습니다." },
      { title: "비자", description: "한국 여권 소지자는 관광 목적의 90일 이내 체류 시 비자가 필요하지 않습니다. 단, 여권 유효 기간이 체류 기간 만료일로부터 3개월 이상 남아 있어야 합니다." },
    ],
  },
  tourCta: {
    text: "모든 투어 상품, 예약 가능 여부 및 예약 정보를 여기에서 확인하실 수 있습니다.",
    button: "모든 투어 보기 및 예약하기",
  },
  footer: {
    tagline: "지중해로 향하는 여행을 함께합니다.",
    about: "몰타 소개", history: "역사", sites: "관광지", info: "여행 정보",
    copyright: `© ${new Date().getFullYear()} Malta Tourism — MITOTRE. All rights reserved.`,
    concept: "아시아 여행자를 위해 만들어진 몰타 관광 정보 사이트입니다.",
  },
};

export const allTranslations: Record<Lang, Translations> = { ja, en, zh, ko };
