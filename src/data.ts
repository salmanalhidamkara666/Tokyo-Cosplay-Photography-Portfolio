import { PhotoItem, StudioPartner, PricingPlan, TestimonialItem, FaqItem, GearItem } from './types';

import cyber1 from './assets/images/portfolio_cyber_1_1782201057814.jpg';
import cyber2 from './assets/images/portfolio_cyber_2_1782201072691.jpg';
import cyber3 from './assets/images/portfolio_cyber_3_1782201086943.jpg';
import cyber4 from './assets/images/portfolio_cyber_4_1782201102667.jpg';
import cyber5 from './assets/images/portfolio_cyber_5_1782201116292.jpg';
import cyber6 from './assets/images/portfolio_cyber_6_1782201130659.jpg';
import cyber7 from './assets/images/portfolio_cyber_7_1782201152087.jpg';
import cyber8 from './assets/images/portfolio_cyber_8_1782201164537.jpg';
import studioNeon from './assets/images/studio_neon_1782201210353.jpg';
import studioWafu from './assets/images/studio_wafu_1782201225475.jpg';

export const PHOTOGRAPHER_INFO = {
  name: {
    en: "Kei 'GHOST' Ryuzaki",
    jp: "竜崎 景 (GHOST)"
  },
  title: {
    en: "Award-Winning Cosplay & Editorial Photographer",
    jp: "受賞歴多数 コスプレ・エディトリアルフォトグラファー"
  },
  bio: {
    en: "Based in Akihabara, Tokyo, GHOST has spent over 15 years capturing high-fidelity, high-concept cosplay and fashion photography. Combining raw cinematic lighting with extensive digital artistry, his work bridges the gap between digital animation aesthetics and real-world luxury editorial. Trusted by corporate anime sponsors, popular virtual idols, and tier-1 international cosplayers.",
    jp: "東京・秋葉原を拠点に活動する「GHOST」こと竜崎景。15年以上にわたり、ハイコンセプチュアルなコスプレおよびファッション写真を撮影。映画的なライティングと最先端のデジタル技術を融合させ、2次元のアニメーション美学と現実のラグジュアリー・エディトリアルの架け橋となる作品を創出。企業公式公式レイヤー、バーチャルアイドル、国内外のトップコスプレイヤーから絶大な信頼を寄せる。"
  },
  experience: "15+ Years",
  shootsCompleted: "2,400+",
  featurePublications: [
    { en: "COSPLAY MODE Japan", jp: "コスプレイモード 日本版" },
    { en: "VOGUE Tokyo Creative Feature", jp: "ヴォーグ東京 クリエイティブ特集" },
    { en: "Comic Market Official Archival", jp: "コミックマーケット公式アーカイブ" }
  ],
  awards: [
    { en: "Tokyo Indie Photo Arena - Grand Prix 2024", jp: "東京インディフォトアリーナ - グランプリ 2024" },
    { en: "Asia Cosplay Photography Award 2022", jp: "アジア・コスプレフォト・アワード 2022" }
  ],
  manifesto: {
    en: "コスプレは単なる衣裳の再現ではありません。キャラクターの魂を現実に召喚する、一瞬の奇跡です。私の使命は、その奇跡に最も美しい光を当て、永遠に留めることです。",
    jp: "コスプレは単なる衣裳の再現ではありません。キャラクターの魂を現実に召喚する、一瞬の奇跡です。私の使命は、その奇跡に最も美しい光を当て、永遠に留めることです。"
  }
};

// High-quality imagery from Unsplash fitting the modern neon Tokyo / Cosplay-adjacent aesthetics
export const PORTFOLIO_PHOTOS: PhotoItem[] = [
  {
    id: "photo_1",
    src: cyber1,
    title: { en: "Neon Vanguard", jp: "ネオン・アヴァンギャルド" },
    character: { en: "Motoko Kusanagi (Cybernetic)", jp: "草薙素子 (サイバー衣装)" },
    series: { en: "Ghost in the City", jp: "攻殻の街" },
    cosplayer: "@Reika_Chiba",
    cosplayerSns: "https://twitter.com",
    location: { en: "Shibuya Underpass", jp: "渋谷高架下地下通路" },
    event: { en: "Tokyo Game Show Night", jp: "東京ゲームショウ前夜祭" },
    date: "2026-04-12",
    category: "Cosplay",
    awards: { en: "Best Cinematic Shoot 2025", jp: "ベストシネマティック賞 2025" },
    metadata: {
      camera: "Sony Alpha 7R V",
      lens: "Sony FE 50mm f/1.2 GM",
      settings: "f/1.2, 1/160s, ISO 400",
      lighting: "2x Profoto B10X Dual Backlight + Pink Gel",
      postNotes: "Color graded with customized night-neon look; custom flare maps added in post."
    },
    aspectRatio: "aspect-[3/4]"
  },
  {
    id: "photo_2",
    src: cyber2,
    title: { en: "Asakusa Recreant", jp: "浅草反逆児" },
    character: { en: "Original Samurai Cyber-Punk", jp: "オリジナルサイバー侍" },
    series: { en: "Neo-Edo Chronicles", jp: "ネオ江戸異聞録" },
    cosplayer: "@Hiroto_Cos",
    cosplayerSns: "https://twitter.com",
    location: { en: "Asakusa Backstreets", jp: "浅草裏通り" },
    date: "2026-05-18",
    category: "Original",
    metadata: {
      camera: "Fujifilm GFX 100S",
      lens: "Fujinon GF 80mm f/1.7 R WR",
      settings: "f/1.7, 1/250s, ISO 200",
      lighting: "Savage Ringlight Solo key + Godox AD300 Pro sidelight",
      postNotes: "Enhanced micro-contrast on leather and high-tech plastic materials. Warm shadows."
    },
    aspectRatio: "aspect-[3/4]"
  },
  {
    id: "photo_3",
    src: cyber3,
    title: { en: "Mechanical Gothic", jp: "機械仕掛けのゴシック" },
    character: { en: "No. 2 Type B (Gothic dress)", jp: "2号B型 (ゴシック礼服)" },
    series: { en: "Automata Apocalypse", jp: "オートマタの黙示録" },
    cosplayer: "@Yuki_Miya",
    cosplayerSns: "https://twitter.com",
    location: { en: "Okutama Abandoned Factory", jp: "奥多摩廃墟工場" },
    event: { en: "Cosplay Ruin Expo", jp: "コスプレ廃墟ロケ" },
    date: "2026-03-05",
    category: "Anime",
    metadata: {
      camera: "Sony Alpha 7R V",
      lens: "Zeiss Batis 85mm f/1.8",
      settings: "f/2.2, 1/125s, ISO 320",
      lighting: "Natural skylight + Reflector Gold panel",
      postNotes: "Desaturated background, brought out high-fidelity lace details. Soft atmosphere."
    },
    aspectRatio: "aspect-[3/4]"
  },
  {
    id: "photo_4",
    src: cyber4,
    title: { en: "Akihabara Electric Idol", jp: "秋葉原エレクトリック・アイドル" },
    character: { en: "Kira Kira (Vocal Edition)", jp: "キラキラ (ボーカル衣装)" },
    series: { en: "Project Diva Stage", jp: "プロジェクト歌姫" },
    cosplayer: "@Saki_Miku",
    cosplayerSns: "https://twitter.com",
    location: { en: "Akihabara Chuo-dori", jp: "秋葉原中央通り歩行者天国" },
    date: "2026-06-01",
    category: "Idol",
    awards: { en: "Idol Stage Photo Grand Prix", jp: "アイドルステージ部門最優秀賞" },
    metadata: {
      camera: "Sony Alpha 7R V",
      lens: "Sony FE 24-70mm f/2.8 GM II",
      settings: "45mm, f/2.8, 1/500s, ISO 640",
      lighting: "On-camera Godox V860III with diffuser dome",
      postNotes: "High saturation color grade, high speed sync to freeze the jumping hair movement."
    },
    aspectRatio: "aspect-[4/3]"
  },
  {
    id: "photo_5",
    src: cyber5,
    title: { en: "Crimson Empress", jp: "紅の女帝" },
    character: { en: "Queen of Hearts (Saber)", jp: "赤の騎士・セイバー" },
    series: { en: "Holy Grail Legend", jp: "聖杯伝説" },
    cosplayer: "@Kaguya_Princess",
    cosplayerSns: "https://twitter.com",
    location: { en: "Studio Gekka (Traditional Room)", jp: "和風撮影スタジオ月華" },
    date: "2026-02-14",
    category: "Studio",
    metadata: {
      camera: "Canon EOS R5",
      lens: "Canon RF 50mm f/1.2 L USM",
      settings: "f/1.6, 1/200s, ISO 100",
      lighting: "Nanlite Forza 500 projection attachment for leaf shadow effect",
      postNotes: "Red hues selectively boosted. High dynamic range preservation of traditional sliding doors."
    },
    aspectRatio: "aspect-[3/4]"
  },
  {
    id: "photo_6",
    src: cyber6,
    title: { en: "Ethereal Mirage", jp: "幻想的蜃気楼" },
    character: { en: "Ice Mage Sybil", jp: "氷魔導士シビル" },
    series: { en: "Fantasy Verse III", jp: "ファンタジー・ヴァース" },
    cosplayer: "@Eru_Cos",
    cosplayerSns: "https://twitter.com",
    location: { en: "Mount Fuji Foothills Snow", jp: "富士山麓雪ロケ" },
    date: "2026-01-20",
    category: "Outdoor",
    metadata: {
      camera: "Fujifilm GFX 100S",
      lens: "GF 110mm f/2 R LM WR",
      settings: "f/2.2, 1/1000s, ISO 100",
      lighting: "Ambient snow bounce + Godox AD1200 Pro running high key fill",
      postNotes: "Cold blue color temperature; contrast balanced to preserve detail in snowy white backgrounds."
    },
    aspectRatio: "aspect-[3/4]"
  },
  {
    id: "photo_7",
    src: cyber7,
    title: { en: "Shinjuku Outlaw", jp: "新宿ならず者" },
    character: { en: "Nightrunner Kenji", jp: "ナイトランナーケンジ" },
    series: { en: "Neon Tokyo 2099", jp: "ネオン・トウキョウ・2099" },
    cosplayer: "@Takashi_K",
    cosplayerSns: "https://twitter.com",
    location: { en: "Shinjuku Kabukicho", jp: "新宿歌舞伎町裏通り" },
    date: "2026-05-10",
    category: "Fashion",
    metadata: {
      camera: "Sony Alpha 7R V",
      lens: "Sony FE 35mm f/1.4 GM",
      settings: "f/1.4, 1/125s, ISO 800",
      lighting: "Available street neon only + handheld gold reflector",
      postNotes: "Moody cinematic green/orange grade. Heavy film grain texture added to match analog retro vibe."
    },
    aspectRatio: "aspect-[16/9]"
  },
  {
    id: "photo_8",
    src: cyber8,
    title: { en: "Cherry Blossom Requiem", jp: "桜レクイエム" },
    character: { en: "Shrine Maiden Hakurei", jp: "楽園の巫女" },
    series: { en: "Eastern Spell Project", jp: "東方スペルプロジェクト" },
    cosplayer: "@Hina_Mori",
    cosplayerSns: "https://twitter.com",
    location: { en: "Meguro River Sakura Canopy", jp: "目黒川夜桜" },
    date: "2026-03-29",
    category: "Outdoor",
    metadata: {
      camera: "Canon EOS R5",
      lens: "Canon RF 85mm f/1.2 L USM DS",
      settings: "f/1.2, 1/200s, ISO 500",
      lighting: "Nanlite Pavotube II 15X (held overhead by assistant)",
      postNotes: "DS lens provides incredibly smooth bokeh rendering of the cherry blossoms. Tender, romantic mood."
    },
    aspectRatio: "aspect-[3/4]"
  }
];

export const PARTNER_STUDIOS: StudioPartner[] = [
  {
    id: "studio_neo",
    name: { en: "STUDIO NEXUS (Akihabara)", jp: "スタジオ・ネクサス (秋葉原店)" },
    tagline: { en: "Ultimate High-Tech LED & Cyberpunk Playground", jp: "最先端LEDディスプレイ＆マトリクス搭載ネオン空間" },
    location: { en: "3-chome, Sotokanda, Chiyoda-ku, Tokyo", jp: "東京都千代田区外神田3丁目 (秋葉原駅徒歩4分)" },
    facilities: [
      { en: "Interactive wall LED panel (4m x 2.5m)", jp: "巨大連動LEDウォール (4m x 2.5m)" },
      { en: "Smoke machine with wireless controller", jp: "DMX遠隔制御スモークマシン" },
      { en: "Water basin splash tank studio", jp: "完全防滴型・アクア水撮影エリア" }
    ],
    backdrops: [
      { en: "Cyberpunk Tokyo Alleyway preset", jp: "ネオンサイバー街灯プリセット" },
      { en: "Liquid Chrome Virtual Sandbox", jp: "流体クローム・バーチャル異世界" },
      { en: "Minimalist High-Contrast Grid", jp: "ディストピア調モノクログリッド" }
    ],
    equipment: [
      "8x DMX-linked RGB LED rails overhead",
      "Profoto Air Remote TTL transmitters (Sony, Canon, Nikon, Fuji)",
      "Chimera Octabox 150cm with heavy diffusers",
      "Specialty wind machines and stage fans"
    ],
    duration: { en: "3-6 Hour Bundles Available", jp: "3時間枠・6時間パックから選択" },
    priceBonus: { en: "25% discount when booking with GHOST package", jp: "GHOST摄影予約でスタジオ基本料 25% OFF" },
    imageUrl: studioNeon
  },
  {
    id: "studio_miyabi",
    name: { en: "STUDIO MIYABI (Asakusa Room)", jp: "和風撮影スタジオ 雅 - MIYABI" },
    tagline: { en: "Edo Heritage Custom Tatami & Bamboo Shoots", jp: "江戸情緒を完全復元した純和室・竹林庭園・障子格天井" },
    location: { en: "2-chome, Hanakawado, Taito-ku, Tokyo", jp: "東京都台東区花川戸2丁目 (浅草線浅草駅徒歩6分)" },
    facilities: [
      { en: "Real Japanese Tatami rush mats (16 tatami layout)", jp: "国産最高級い草畳 16畳広間" },
      { en: "Artificial autumn leaves & weeping cherry branch array", jp: "散らない桜・紅葉の通年ライティングブース" },
      { en: "Gold folding screen (Byobu) photography bay", jp: "特大金屏風（二曲八双）バックドロップ" }
    ],
    backdrops: [
      { en: "Kyoto Temple Corridor with moon-view window", jp: "京都風寺院廊下（円窓＆障子バック）" },
      { en: "Bamboo Grove Pathway with night gravel", jp: "竹林庭園（黒玉石敷き・行灯照明付き）" },
      { en: "Dramatically lit red-umbrella grid", jp: "赤番傘＆障子マトリックス" }
    ],
    equipment: [
      "4x Nanlite Forza 500 spot projection spotlights",
      "Continuous Godox SZ150R zoomable RGB lights",
      "Traditional Kasa (umbrellas), Katana props, and cherry blossom petals",
      "Professional steamers for heavyweight silk kimonos"
    ],
    duration: { en: "Slots can be extended up to full-day 8 hours", jp: "最大8時間の終日貸切完全予約制" },
    priceBonus: { en: "Complimentary access to premium sword & fan props", jp: "GHOST客限定で模造刀・高級和傘の無料貸出" },
    imageUrl: studioWafu
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "plan_express",
    name: { en: "SHUTTER EXPRESS", jp: "エクスプレス撮影プラン" },
    badge: { en: "Perfect for SNS Highlights", jp: "SNS特化のスピード撮影" },
    duration: { en: "1.5 Hours Location Shoot", jp: "1.5時間 ロケ現場撮影" },
    editedPhotos: 8,
    rawFiles: { en: "Selected RAWs included (via review link)", jp: "厳選RAWファイルのみ（セレクト用）" },
    retouching: { en: "High-end skin and costume retouching", jp: "最高峰レタッチ（美肌補正・衣装成形）" },
    studioIncluded: false,
    commercialRights: { en: "Non-profit / Personal portfolio use only", jp: "同人誌・個人のポートフォリオ用途限定" },
    priceEn: 38000,
    priceJp: 38000,
    features: [
      { en: "1 Costume concept only", jp: "衣装1着のみ" },
      { en: "Pre-shoot color consultation (Online)", jp: "事前カラー相談（オンライン）" },
      { en: "Secure cloud link delivery within 14 days", jp: "14日以内のセキュアなクラウド納品" },
      { en: "Social media release permission required", jp: "SNS紹介特典（タグ付け必須）" }
    ]
  },
  {
    id: "plan_lux",
    name: { en: "THE TOKYO EDITORIAL", jp: "東京クリエイティブ・エディトリアル" },
    badge: { en: "Most Popular - Heavy Retouching included", jp: "不動の人気No.1・圧倒的クオリティ" },
    duration: { en: "4 Hours Studio/Outdoor Combo", jp: "4時間 スタジオ＆屋外組み合わせ" },
    editedPhotos: 20,
    rawFiles: { en: "Full high-resolution RAW files via secure link", jp: "高解像度RAWデータ全提供（ダウンロード）" },
    retouching: { en: "Elite character-accurate post digital compositing", jp: "キャラクター完全準拠のデジタル合成・加工" },
    studioIncluded: true,
    commercialRights: { en: "Commercial rights for merch sales & photobooks", jp: "同人誌写真集制作・グッズ販売可能(商用権付)" },
    priceEn: 85000,
    priceJp: 85000,
    featured: true,
    features: [
      { en: "Up to 3 Costume changes allowed", jp: "最大3着までの衣装チェンジ・ウィッグ変更対応" },
      { en: "Professional lighting assistant on set", jp: "専属ライティングアシスタント1名帯同" },
      { en: "Fast-track delivery (Priority editing in 7 days)", jp: "特急納品：7日以内の優先現像" },
      { en: "Partner Studio reservation handling included", jp: "提携スタジオの面倒な予約手続代行" },
      { en: "Custom photo signature emblem", jp: "オリジナルネームシグネチャーの刻印可能" }
    ]
  },
  {
    id: "plan_campaign",
    name: { en: "STUDIO BLOCKBUSTER CAMPAIGN", jp: "スタジオ特撮・キャンペーン" },
    badge: { en: "For High-End Creators & Sponsors", jp: "プロサークル、ゲーム会社、究極に拘る方へ" },
    duration: { en: "Full-day 8 Hours Cinematic Frame", jp: "終日8時間 シネマ枠じっくり撮影" },
    editedPhotos: 45,
    rawFiles: { en: "Full RAW collection + Lightroom Presets utilized", jp: "全撮影RAWデータ＋使用カスタムLightroomプリセット" },
    retouching: { en: "Master-level 3D render-like post processing", jp: "3Dレンダリング級の特殊視覚効果・SFXレタッチ" },
    studioIncluded: true,
    commercialRights: { en: "Full corporate publicity and global rights", jp: "全プラットフォーム商用広告・国内外パブリシティ利用可能" },
    priceEn: 160000,
    priceJp: 160000,
    features: [
      { en: "Unlimited costumes and configurations", jp: "衣装点数制限なし・入念な構図テスト" },
      { en: "Dual assistants + smoke & wind effect directors", jp: "アシスタント2名体制（スモーク演出・風送り監督）" },
      { en: "Dedicated pre-shoot storyboard sketching", jp: "事前のストーリーボード（絵コンテ）作成・合意" },
      { en: "Ultra-high definition wallpaper print crop optimization", jp: "2K/4K壁紙表示用の高画質トリミング最適化" },
      { en: "Urgent 3-day express preview release", jp: "3日以内の超速プレビュー先行納品" }
    ]
  }
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: { en: "Inquiry & Booking Proposal", jp: "お問い合わせと企画提案" },
    desc: { en: "Submit details about your character, costume, styling mood board, and preferred date.", jp: "キャラクター情報、衣装タイプ、希望する仕上がりの雰囲気、希望日程を送信します。" },
    duration: { en: "1-2 days reply", jp: "1〜2日以内に回答" }
  },
  {
    step: "02",
    title: { en: "Color & Storyboard Advisory", jp: "ライティング・カラー・絵コンテ計画" },
    desc: { en: "We sketch a rough storyboard together and determine key neon accent colors matching your wig.", jp: "衣装やウィッグの色調に最もマッチングするネオン配色と絵コンテ案を策定。" },
    duration: { en: "1 week prior", jp: "撮影1週間前まで" }
  },
  {
    step: "03",
    title: { en: "Premium Shooting Session", jp: "極上のライティング撮影本番" },
    desc: { en: "Shoot with our high-tech flash rig. Assistants operate wind and smoke parameters in real time.", jp: "超高速ストロボ機材を駆使し、アシスタントが絶妙な風・スモーク演出を同期させます。" },
    duration: { en: "Reserved Day", jp: "撮影当日" }
  },
  {
    step: "04",
    title: { en: "Preview Selection Link", jp: "プレビュー選択とレタッチ指示", },
    desc: { en: "Access a security-locked thumbnail vault to vote for your favorite frames to be retouched.", jp: "パスワード保護されたウェブビューポートから、レタッチ候補を投票機能で選択。" },
    duration: { en: "2 days after", jp: "撮影後2日以内" }
  },
  {
    step: "05",
    title: { en: "Artistic Compositing Delivery", jp: "珠玉のアートレタッチ納品" },
    desc: { en: "Download raw outputs and ultra-edited digital art pieces from our global ultra-speed CDN.", jp: "3Dレンダリング級の精細デジタルアートに仕上がった作品を、高速クラウドから納品。" },
    duration: { en: "7-14 days standard", jp: "7〜14日以内に完了" }
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test_1",
    avatar: cyber1,
    name: "Kanon @kanon_cosplay",
    role: { en: "Professional Cosplayer & VTuber", jp: "プロコスプレイヤー＆バーチャル配信者" },
    rating: 5,
    text: {
      en: "GHOST's lighting is absolutely mind-blowing. The way he matched the neon magenta sidelight to my electric violet cosplay wig made it look like a 3D CG model right from the anime! The studio package was worth every single Yen.",
      jp: "GHOSTさんのライティングは次元が違います。ウィッグの紫ネオンに合わせたサイド光の再現度が凄くて、まるでアニメの3Dグラフィックからそのまま飛び出してきたようでした！提携スタジオ込みのプランは非常にお得です。"
    },
    character: "Kusanagi Motoko",
    featuredImg: PORTFOLIO_PHOTOS[0].src,
    verified: true
  },
  {
    id: "test_2",
    avatar: cyber2,
    name: "Hiroto_Neo_Edo",
    role: { en: "Sword Action Performer", jp: "アクション・殺陣パフォーマー" },
    rating: 5,
    text: {
      en: "For active samurai cosplays, speed is key. GHOST used extremely specialized high-speed synchronization flashes that frozen the motion of my katana swing with crystal sharp detail and gorgeous depth under the heavy dust studio atmosphere.",
      jp: "動きのある作品ではスピードが命。GHOSTさんはハイスピードシンクロを活用し、私の激しい刀の振りを一瞬で完全に止め、舞い散る火花や埃の中で完璧に捉えてくれました。信頼できる匠の一人です。"
    },
    character: "Cyber Samurai Ken",
    featuredImg: PORTFOLIO_PHOTOS[1].src,
    verified: true
  }
];

export const FAQS: FaqItem[] = [
  {
    id: "faq_1",
    category: { en: "Booking & Pricing", jp: "予約・料金" },
    question: { en: "Do you accept shoots from overseas cosplay artists visiting Japan?", jp: "日本に旅行中の海外のコスプレイヤーでも予約可能ですか？" },
    answer: { en: "Absolutely! Over 40% of GHOST's clients are international. English instructions, support emails, and PayPal/credit cards are fully accepted. Our team can manage full studio reservations and coordinate details in English before your arrival in Tokyo.", jp: "大歓迎です！GHOSTのお客様の4割は海外からの招待アーティストや愛好家です。事前の打ち合わせからスタジオ確保、当日のポージング指示、納品まで完全な英語サポートを行っております。" }
  },
  {
    id: "faq_2",
    category: { en: "Art Direction & Costumes", jp: "衣装・ウィッグと世界観" },
    question: { en: "Do I need to carry my own weapons and props? Are they allowed in Tokyo studios?", jp: "自分の長尺武器や小道具を持参可能ですか？スタジオに持ち込めますか？" },
    answer: { en: "Yes, you can bring any props. However, we also have deep partnerships with specialized studios that hold custom mock swords, light-up futuristic guns, and mechanical gear available for free and priority usage when booking GHOST. Please send details of your prop size so we can verify studio door clear heights.", jp: "基本的には持ち込み自由です。また、提携スタジオには本格的な模造刀、LED発光銃、メカニカルギアなど、様々な小道具が常備されており、GHOSTパッケージご利用者は無料で利用可能です。極端に大きい物は事前に搬入経路を確認いたします。" }
  },
  {
    id: "faq_3",
    category: { en: "Delivery & RAW Files", jp: "納品とRAWファイル" },
    question: { en: "How long does the high-end compositing take? Can I obtain the raw original photos?", jp: "特殊レタッチの納期とRAWファイル提供について教えてください。" },
    answer: { en: "Our normal delivery is 7-14 calendar days depending on editorial season. All plans (including Shutter Express) provide select high-resolution originals. The Tokyo Editorial and Blockbuster package include all uncropped RAW files directly, so you can color-grade or use them for non-profit photobooks at will.", jp: "レタッチ写真の通常納期はセレクト後7〜14日です。エクスプレスプランでも厳選高画質元データをお渡しします。エディトリアルプランおよびブロックバスタープランでは、撮影した全てのRAWデータをご提供しますので、ご自身での二次加工や同人誌制作も自由に行っていただけます。" }
  },
  {
    id: "faq_4",
    category: { en: "Rescheduling", jp: "変更・キャンセル" },
    question: { en: "What is your rescheduling policy if Tokyo weather turns bad or my wig delivery is delayed?", jp: "雨天やウィッグの遅延による日程変更は可能ですか？" },
    answer: { en: "Outdoor shoots can be rescheduled for free if weather forecast indicates heavy rain. For indoor partner studio sessions, rescheduling is bound to individual studio cancellation rules, but GHOST will waive our own booking rescheduling fee if done at least 72 hours in advance.", jp: "屋外ロケの場合、悪天候（大雨・台風など）による延期は無料で対応します。提携スタジオ予約済みの場合はスタジオ側のキャンセルポリシーが適用されますが、GHOSTのカメラマン撮影費調整料については72時間前までのご連絡であれば無料です。" }
  }
];

export const GEAR_INVENTORY: GearItem[] = [
  {
    category: { en: "Cameras", jp: "カメラボディ" },
    items: [
      "Sony Alpha 7R V (61.0 Megapixels with Real-time AI Tracking Autofocus)",
      "Fujifilm GFX 100S (102 Megapixels Medium Format Digital Cinema Studio Monster)",
      "Canon EOS R5 (Backup cinematic dynamic range body)"
    ]
  },
  {
    category: { en: "Lenses", jp: "主要レンズ群" },
    items: [
      "Sony FE 50mm f/1.2 G Master (Elite sharpness and organic three-dimensional separation)",
      "Sony FE 35mm f/1.4 G Master (Cinematic environment and street wide-angle capturing)",
      "Canon RF 85mm f/1.2 L USM DS (Defocus smoothing providing beautiful creamy background lights)",
      "Fujinon GF 110mm f/2 R LM WR (Medium format extreme bokeh and compression champion)"
    ]
  },
  {
    category: { en: "Lighting & FX", jp: "フラッシュ・特殊機材" },
    items: [
      "2x Profoto B10X High-Speed Sync 250W Battery Powered Studio Flash",
      "1x Godox AD1200 Pro (1200W high power for freeze-frame liquid splatter photography in bright outdoor fields)",
      "4x Nanlite Pavotube II 30C (Wireless RGB control tubes for custom colorful sword reflections)",
      "Wireless DMX Portable Fog Machine for fine atmospheric steam control"
    ]
  }
];
