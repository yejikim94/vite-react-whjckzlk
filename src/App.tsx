import { useState, useEffect, useRef, useCallback } from 'react';

// ═══════════════════════════════════════════
// DESIGN TOKENS
// ═══════════════════════════════════════════
const C = {
  bg: '#0A0A0F',
  subBg: '#14141F',
  card: '#1E1E2E',
  accent: '#B84DFF',
  pink: '#FF6BCC',
  text: '#FFFFFF',
  subText: '#8B8BA3',
  grad: 'linear-gradient(135deg, #B84DFF, #FF6BCC)',
};

// ═══════════════════════════════════════════
// i18n
// ═══════════════════════════════════════════
const T = {
  kexBadge: {
    en: '✦ KEX — K-POP STAR EXPERIENCE ✦',
    kr: '✦ KEX — K-Pop Star 체험 ✦',
  },
  heroTitle1: { en: 'What K-Pop Idol', kr: '내가 아이돌로' },
  heroTitle2: { en: 'Were You Born To Be?', kr: '태어난다면?' },
  heroSub: {
    en: 'Discover your stage name, concept, and debut style in just 1 minute.',
    kr: '1분만에 나만의 아이돌 컨셉을 발견하세요.',
  },
  min1: { en: '⚡ 1 MIN', kr: '⚡ 1분' },
  free: { en: '🎁 FREE', kr: '🎁 무료' },
  findOut: { en: 'FIND OUT NOW', kr: '지금 알아보기' },
  heroBtn1: { en: 'Learn More', kr: '바로 알아보기' },
  heroBtn2: {
    en: '🎤 Find My Concept in 1 Min',
    kr: '🎤 1분 테스트로 내 컨셉 찾기',
  },
  // Nav
  nav1: { en: 'Packages', kr: '패키지' },
  nav2: { en: 'Videos', kr: '영상' },
  nav3: { en: 'Reviews', kr: '후기' },
  nav4: { en: 'FAQ', kr: 'FAQ' },
  // Experience intro
  expTitle: {
    en: 'Live Your K-Pop Star Day',
    kr: 'K-Pop Star의 하루를 경험하세요',
  },
  expSub: {
    en: 'Experience what real K-pop idols get — professional skincare, celebrity styling, and your own cover video shoot.',
    kr: '실제 아이돌의 하루 그대로 — 프로 피부관리, 셀럽 스타일링, 나만의 커버영상 촬영까지.',
  },
  expTimeline: { en: '── YOUR K-POP STAR DAY ──', kr: '── K-Pop Star 데이 ──' },
  glamup: { en: 'Glam-up', kr: '글램업' },
  makeupHair: { en: 'Makeup + Hair', kr: '메이크업 + 헤어' },
  fitting: { en: 'Fitting', kr: '피팅' },
  outfitStyle: { en: 'Outfit Styling', kr: '의상 스타일링' },
  coverVideo: { en: 'Cover Video', kr: '커버 영상' },
  // Packages
  choosePackage: { en: 'Choose Your Package', kr: '패키지 선택' },
  pkgSub: {
    en: 'From a quick glow-up to a full album release — pick the level that matches your dream.',
    kr: '간단한 글로우업부터 앨범 발매까지 — 꿈에 맞는 레벨을 선택하세요.',
  },
  mostPopular: { en: '★ MOST POPULAR', kr: '★ 가장 인기' },
  select: { en: 'View Details', kr: '상세보기' },
  selected: { en: '✓ SELECTED', kr: '✓ 선택됨' },
  pkgDetailTitle: { en: 'Package Details', kr: '패키지 상세' },
  pkgIncludes: { en: "What's Included", kr: '포함 내역' },
  pkgDuration: { en: 'Estimated Duration', kr: '예상 소요 시간' },
  pkgLocation: { en: 'Location', kr: '장소' },
  pkgBookNow: { en: 'PURCHASE NOW', kr: '결제하기' },
  pkgBuy: { en: 'Buy Now', kr: '구매하기' },
  pkgBack: { en: '← Back to Packages', kr: '← 패키지 목록으로' },
  pkgBuy: { en: 'BUY NOW', kr: '구매하기' },
  // Cover video showcase
  whatCover: {
    en: 'What Your Cover Video\nCould Look Like',
    kr: '이런 커버 영상을\n촬영할 수 있어요',
  },
  filmedAt: {
    en: 'Filmed at HEMASTUDIO, Gangnam, Seoul',
    kr: '촬영: HEMASTUDIO, 강남, 서울',
  },
  coverConceptTitle: {
    en: 'Pick Your\nIdol Concept',
    kr: '나의 아이돌\n컨셉 고르기',
  },
  coverConceptSub: {
    en: 'What vibe fits you? Each concept comes with its own styling direction.',
    kr: '어떤 분위기가 나에게 맞을까? 컨셉별로 스타일링 방향이 달라져요.',
  },
  // Inline test CTA
  testCtaTitle: {
    en: 'Not sure which concept\nis right for you?',
    kr: '어떤 아이돌 컨셉이\n나에게 맞을까?',
  },
  testCtaSub: {
    en: 'Take a 1-min quiz and discover your K-pop star persona — stage name, style, and all.',
    kr: '1분 테스트로 나만의 K-Pop Star 페르소나를 발견하세요 — 예명, 스타일 전부.',
  },
  startQuiz: { en: '🎤 Take the Quiz', kr: '🎤 테스트 시작' },
  testCtaLink: {
    en: 'Or take a 1-min quiz to find your concept →',
    kr: '또는 1분 테스트로 내 컨셉 찾기 →',
  },
  // Reviews
  reviewTitle: {
    en: "They Lived the K-Pop Star Life.\nNow It's Your Turn.",
    kr: '그들은 K-Pop Star를 경험했습니다.\n이제 당신의 차례예요.',
  },
  // FAQ
  gotQ: { en: 'Got Questions?', kr: '궁금한 점이 있나요?' },
  // Footer
  debutWaiting: {
    en: 'Your Debut Is Waiting. 🎤',
    kr: '데뷔가 기다리고 있어요. 🎤',
  },
  startDebut: { en: 'START MY K-DEBUT', kr: 'K-데뷔 시작하기' },
  bookDay: { en: 'Book Your K-Pop Star Day →', kr: 'K-Pop Star 데이 예약 →' },
  location: { en: 'Gangnam, Seoul', kr: '강남, 서울' },
  // Test modal
  back: { en: '← Back', kr: '← 뒤로' },
  close: { en: '✕ Close', kr: '✕ 닫기' },
  nameTitle: { en: "First, what's your name?", kr: '먼저, 이름을 알려주세요!' },
  nameSub: {
    en: "We'll create a unique K-pop stage name just for you.",
    kr: '입력한 이름으로 나만의 K-pop 예명을 만들어 드릴게요.',
  },
  namePlaceholder: { en: 'Enter your name', kr: '이름을 입력하세요' },
  genderLabel: { en: 'Gender', kr: '성별' },
  genderM: { en: 'Male', kr: '남성' },
  genderF: { en: 'Female', kr: '여성' },
  nameStart: { en: 'START →', kr: '시작하기 →' },
  almost: { en: 'Almost there! 🎉', kr: '거의 다 왔어요! 🎉' },
  selfieSub: {
    en: 'Want to see yourself\non your debut card?',
    kr: '데뷔 카드에 내 얼굴을\n넣어볼까요?',
  },
  uploadSelfie: { en: 'Upload Selfie', kr: '셀카 업로드' },
  photoReady: { en: '✓ Photo ready!', kr: '✓ 사진 준비 완료!' },
  selfieNote: {
    en: "Your photo will appear on your K-Debut card.\nWe don't store your photo.",
    kr: '사진은 K-데뷔 카드에만 사용됩니다.\n사진을 저장하지 않습니다.',
  },
  seeResults: { en: 'SEE MY RESULTS', kr: '결과 보기' },
  cont: { en: 'CONTINUE', kr: '계속하기' },
  skip: { en: 'SKIP → See results', kr: '건너뛰기 → 결과 보기' },
  analyzing: {
    en: 'Analyzing your\nidol potential...',
    kr: '아이돌 잠재력\n분석 중...',
  },
  loadStep1: { en: 'Checking your vibe', kr: '바이브 체크 중' },
  loadStep2: { en: 'Matching your concept', kr: '컨셉 매칭 중' },
  loadStep3: { en: 'Creating stage name', kr: '예명 생성 중' },
  officialProfile: { en: 'OFFICIAL PROFILE', kr: '공식 프로필' },
  stageName: { en: 'STAGE NAME', kr: '예명' },
  agencyStyle: { en: 'Agency Style', kr: '소속사 스타일' },
  position: { en: 'Position', kr: '포지션' },
  concept: { en: 'Concept', kr: '컨셉' },
  styleGuide: { en: '── STYLE GUIDE ──', kr: '── 스타일 가이드 ──' },
  shareCard: { en: '📱 Share My Card', kr: '📱 카드 공유하기' },
  yourPick: { en: 'YOUR PICK', kr: '추천' },
  yourConcept: { en: 'Your Concept', kr: '나의 컨셉' },
  resultBookTitle: {
    en: 'Ready to live your\nK-Pop Star day for real? 🔥',
    kr: '진짜 K-Pop Star의 하루를\n경험할 준비 됐나요? 🔥',
  },
  resultBookBtn: {
    en: 'BOOK MY K-POP STAR DAY',
    kr: 'K-Pop Star 데이 예약하기',
  },
};

// ═══════════════════════════════════════════
// DATA: QUESTIONS
// ═══════════════════════════════════════════
const QUESTIONS = [
  {
    q: {
      en: 'You just got cast.\nPick your debut concept.',
      kr: '캐스팅에 합격했어요.\n데뷔 컨셉을 골라보세요.',
    },
    options: [
      {
        emoji: '🖤',
        text: { en: 'Dark & mysterious', kr: '다크 & 미스터리' },
        type: 'A',
      },
      {
        emoji: '🌸',
        text: { en: 'Fresh & innocent', kr: '청순 & 프레시' },
        type: 'B',
      },
      {
        emoji: '🔥',
        text: { en: 'Fierce & powerful', kr: '파워풀 & 카리스마' },
        type: 'C',
      },
      {
        emoji: '✨',
        text: { en: 'Elegant & ethereal', kr: '우아 & 몽환' },
        type: 'D',
      },
    ],
  },
  {
    q: {
      en: 'Your first fan meeting.\nHow do you greet them?',
      kr: '첫 팬미팅이에요.\n어떻게 인사하시겠어요?',
    },
    options: [
      {
        emoji: '🤫',
        text: {
          en: 'Mysterious smirk, slow wave',
          kr: '묘한 미소, 느린 손인사',
        },
        type: 'A',
      },
      {
        emoji: '🤗',
        text: {
          en: 'Bright smile, double peace sign',
          kr: '환한 미소, 양손 브이',
        },
        type: 'B',
      },
      {
        emoji: '💪',
        text: { en: 'Power pose, sharp wink', kr: '파워 포즈, 강렬한 윙크' },
        type: 'C',
      },
      {
        emoji: '🫶',
        text: {
          en: 'Gentle bow, soft eye contact',
          kr: '부드러운 인사, 눈 맞춤',
        },
        type: 'D',
      },
    ],
  },
  {
    q: {
      en: 'Your debut MV\nis about to drop.\nPick the scene.',
      kr: '데뷔 뮤비가\n곧 공개돼요.\n장면을 골라보세요.',
    },
    options: [
      {
        emoji: '🌙',
        text: {
          en: 'Alone on a dark rooftop at midnight',
          kr: '한밤중 어두운 옥상에 홀로',
        },
        type: 'A',
      },
      {
        emoji: '🌸',
        text: {
          en: 'Running through cherry blossoms',
          kr: '벚꽃 사이를 달리며',
        },
        type: 'B',
      },
      {
        emoji: '🎭',
        text: {
          en: 'Cinematic close-up, one tear drops',
          kr: '시네마틱 클로즈업, 한 방울의 눈물',
        },
        type: 'C',
      },
      {
        emoji: '🔥',
        text: {
          en: 'Center stage, full choreography',
          kr: '센터 무대, 풀 안무',
        },
        type: 'D',
      },
    ],
  },
  {
    q: {
      en: "Wardrobe fitting day.\nWhat's your go-to look?",
      kr: '의상 피팅날.\n어떤 스타일을 입을까요?',
    },
    options: [
      {
        emoji: '🖤',
        text: { en: 'All-black leather and chains', kr: '올블랙 레더 + 체인' },
        type: 'A',
      },
      {
        emoji: '🧸',
        text: {
          en: 'Pastel hoodie and sneakers',
          kr: '파스텔 후디 + 스니커즈',
        },
        type: 'B',
      },
      {
        emoji: '👑',
        text: {
          en: 'Sharp suit, bold accessories',
          kr: '샤프한 수트, 볼드 액세서리',
        },
        type: 'C',
      },
      {
        emoji: '🦋',
        text: {
          en: 'Flowy fabrics, soft layers',
          kr: '플로우한 원단, 소프트 레이어드',
        },
        type: 'D',
      },
    ],
  },
  {
    q: {
      en: "You're writing your\nfirst solo track.\nWhat's the vibe?",
      kr: '첫 솔로 곡을\n쓰고 있어요.\n어떤 분위기인가요?',
    },
    options: [
      {
        emoji: '🌑',
        text: {
          en: 'Haunting beats, whispered vocals',
          kr: '몽환적 비트, 속삭이는 보컬',
        },
        type: 'A',
      },
      {
        emoji: '💗',
        text: {
          en: 'Catchy pop, sing-along chorus',
          kr: '중독성 있는 팝, 따라 부르는 후렴',
        },
        type: 'B',
      },
      {
        emoji: '🎤',
        text: {
          en: 'Hard-hitting rap with attitude',
          kr: '강렬한 랩, 태도로 승부',
        },
        type: 'C',
      },
      {
        emoji: '🎹',
        text: {
          en: 'Orchestral ballad, emotional climax',
          kr: '오케스트라 발라드, 감정 폭발',
        },
        type: 'D',
      },
    ],
  },
  {
    q: {
      en: 'Reality show cameras\nare on you 24/7.\nYour on-screen persona?',
      kr: '리얼리티 카메라가\n24시간 따라다녀요.\n방송에서 당신은?',
    },
    options: [
      {
        emoji: '😶',
        text: {
          en: 'Silent charisma, iconic one-liners',
          kr: '과묵한 카리스마, 명대사 장인',
        },
        type: 'A',
      },
      {
        emoji: '😂',
        text: {
          en: 'Mood-maker, always cracking jokes',
          kr: '분위기 메이커, 개그 담당',
        },
        type: 'B',
      },
      {
        emoji: '🏆',
        text: {
          en: 'Competitive beast, never loses',
          kr: '승부욕 폭발, 절대 안 짐',
        },
        type: 'C',
      },
      {
        emoji: '🥰',
        text: {
          en: "Caring leader, everyone's comfort",
          kr: '다정한 리더, 모두의 안식처',
        },
        type: 'D',
      },
    ],
  },
  {
    q: {
      en: 'Final stage.\nYour encore performance.\nHow do you end it?',
      kr: '마지막 무대.\n앵콜 공연이에요.\n어떻게 마무리할까요?',
    },
    options: [
      {
        emoji: '🖤',
        text: {
          en: 'Disappear into darkness mid-song',
          kr: '노래 중 어둠 속으로 사라짐',
        },
        type: 'A',
      },
      {
        emoji: '🎉',
        text: {
          en: 'Group hug with fans in tears',
          kr: '팬들과 눈물의 단체 포옹',
        },
        type: 'B',
      },
      {
        emoji: '💥',
        text: {
          en: 'Explosive fireworks, mic drop',
          kr: '폭죽 터뜨리며 마이크 드롭',
        },
        type: 'C',
      },
      {
        emoji: '🌟',
        text: {
          en: 'Standing alone in a single spotlight',
          kr: '단 하나의 스포트라이트 아래 홀로 서기',
        },
        type: 'D',
      },
    ],
  },
];

// ═══════════════════════════════════════════
// DATA: RESULTS, PACKAGES, REVIEWS, FAQ
// ═══════════════════════════════════════════
const RESULTS = {
  A: {
    concept: 'SHADOW',
    agency: 'YG',
    conceptId: 'savage',
    position: { en: 'Main Rapper / Center', kr: '메인 래퍼 / 센터' },
    style: {
      makeup: { en: 'Smoky + Sharp Contouring', kr: '스모키 + 샤프 컨투어링' },
      hair: { en: 'Slicked-back Dark tone', kr: '슬릭백 다크 톤' },
      outfit: { en: 'All-black Leather', kr: '올블랙 레더' },
      mv: {
        en: 'Silhouette / Media Façade MV',
        kr: '실루엣 / 미디어 파사드 MV',
      },
    },
    mvTypes: ['Silhouette', 'Media Façade'],
  },
  B: {
    concept: 'BLOOM',
    agency: 'HYBE',
    conceptId: 'cute',
    position: { en: 'Lead Vocal / Visual', kr: '리드 보컬 / 비주얼' },
    style: {
      makeup: {
        en: 'Dewy Glow + Soft Blush',
        kr: '듀이 글로우 + 소프트 블러셔',
      },
      hair: { en: 'Natural waves, Honey-toned', kr: '내추럴 웨이브, 허니 톤' },
      outfit: {
        en: 'Pastel Knit + Mini Skirt',
        kr: '파스텔 니트 + 미니스커트',
      },
      mv: { en: 'Cozy Room / Light-filled MV', kr: '코지 룸 / 빛이 가득한 MV' },
    },
    mvTypes: ['Cozy Type', 'Light Type'],
  },
  C: {
    concept: 'SAVAGE',
    agency: 'SM',
    conceptId: 'iconic',
    position: { en: 'Main Dancer / Leader', kr: '메인 댄서 / 리더' },
    style: {
      makeup: {
        en: 'Bold Graphic Liner + Red Lip',
        kr: '볼드 그래픽 라이너 + 레드 립',
      },
      hair: { en: 'Edgy Cut, Vivid color', kr: '엣지 컷, 비비드 컬러' },
      outfit: { en: 'Crop Top + Cargo Pants', kr: '크롭탑 + 카고 팬츠' },
      mv: {
        en: 'Dance Performance / Rooftop MV',
        kr: '댄스 퍼포먼스 / 루프탑 MV',
      },
    },
    mvTypes: ['Moonlight', 'Retro Type'],
  },
  D: {
    concept: 'AURA',
    agency: 'JYP',
    conceptId: 'elegant',
    position: {
      en: 'Sub Vocal / Face of the Group',
      kr: '서브 보컬 / 비주얼 센터',
    },
    style: {
      makeup: {
        en: 'Glass Skin + Gradient Lip',
        kr: '글래스 스킨 + 그라데이션 립',
      },
      hair: { en: 'Long & Flowing, Ash-toned', kr: '롱 & 플로잉, 애쉬 톤' },
      outfit: {
        en: 'Silk Dress + Minimal Jewelry',
        kr: '실크 드레스 + 미니멀 주얼리',
      },
      mv: { en: 'Aesthetic Film / Nature MV', kr: '감성 필름 / 자연 MV' },
    },
    mvTypes: ['Moonlight', 'Light Type'],
  },
};

const MV_TYPES = [
  'Cozy Type',
  'Silhouette',
  'Moonlight',
  'Light Type',
  'Media Façade',
  'Retro Type',
];

const CONCEPTS = [
  {
    id: 'savage',
    label: 'SAVAGE',
    color: '#FF4466',
    desc: {
      en: 'Dark, fierce, powerful energy.\nBold styling with edge.',
      kr: '다크하고 강렬한 에너지.\n엣지 있는 볼드 스타일링.',
    },
    keywords: {
      en: ['Smoky Makeup', 'All-Black', 'Sharp Contouring', 'Leather & Chains'],
      kr: ['스모키 메이크업', '올블랙', '샤프 컨투어링', '레더 & 체인'],
    },
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=500&fit=crop',
    gradFrom: '#1a0008',
    gradTo: '#2d0a1a',
  },
  {
    id: 'elegant',
    label: 'ELEGANT',
    color: '#D4A574',
    desc: {
      en: 'Refined, graceful, cinematic.\nTimeless beauty & class.',
      kr: '세련되고 우아한 시네마틱 무드.\n타임리스한 아름다움.',
    },
    keywords: {
      en: ['Glass Skin', 'Silk & Minimal', 'Soft Contouring', 'Flowing Hair'],
      kr: ['글래스 스킨', '실크 & 미니멀', '소프트 컨투어링', '플로잉 헤어'],
    },
    image:
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&h=500&fit=crop',
    gradFrom: '#1a150a',
    gradTo: '#2a1f10',
  },
  {
    id: 'cute',
    label: 'CUTE',
    color: '#A088E8',
    desc: {
      en: 'Soft, bright, warm & playful.\nFresh and youthful vibes.',
      kr: '부드럽고 밝은 따뜻한 분위기.\n프레시하고 청순한 바이브.',
    },
    keywords: {
      en: ['Dewy Glow', 'Pastel Tones', 'Soft Blush', 'Natural Waves'],
      kr: ['듀이 글로우', '파스텔 톤', '소프트 블러셔', '내추럴 웨이브'],
    },
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=500&fit=crop',
    gradFrom: '#120a1a',
    gradTo: '#1a1028',
  },
  {
    id: 'iconic',
    label: 'ICONIC',
    color: '#E84AFF',
    desc: {
      en: 'Bold, trendsetting, unforgettable.\nMain character energy.',
      kr: '대담하고 트렌디한 잊을 수 없는 무대.\n메인 캐릭터 에너지.',
    },
    keywords: {
      en: [
        'Graphic Liner',
        'Vivid Color Hair',
        'Statement Outfit',
        'Bold Accessories',
      ],
      kr: [
        '그래픽 라이너',
        '비비드 컬러 헤어',
        '스테이트먼트 의상',
        '볼드 액세서리',
      ],
    },
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=500&fit=crop',
    gradFrom: '#1a0020',
    gradTo: '#280a30',
  },
];

const PACKAGES = [
  {
    id: 1,
    name: 'CASTING',
    items: ['Hair & Makeup', 'Outfit Styling', 'Cover Video'],
    featured: false,
    duration: { en: '~3 hours', kr: '약 3시간' },
  },
  {
    id: 2,
    name: 'TRAINEE',
    items: [
      'Personal Color',
      'Nail Art',
      'Hair & Makeup',
      'Outfit Styling',
      'Cover Video',
    ],
    featured: false,
    duration: { en: '~4 hours', kr: '약 4시간' },
  },
  {
    id: 3,
    name: 'ROOKIE',
    items: [
      'Personal Color',
      'Nail Art',
      'LPG (Face + Body)',
      'Hair & Makeup',
      'Outfit Styling',
      'HEMASTUDIO Cover Video',
    ],
    featured: false,
    duration: { en: '~5 hours', kr: '약 5시간' },
  },
  {
    id: 4,
    name: 'SHOWCASE',
    items: [
      'Personal Color',
      'Nail Art',
      'LPG (Face + Body)',
      'Skin Petit Treatment',
      'Hair & Makeup',
      'Outfit Styling',
      'HEMASTUDIO Cover Video',
    ],
    featured: false,
    duration: { en: '~5.5 hours', kr: '약 5시간 30분' },
  },
  {
    id: 5,
    name: 'DEBUT',
    items: [
      'Personal Color',
      'Nail Art',
      'LPG (Face + Body)',
      'Skin Petit Treatment',
      'Hair & Makeup',
      'Outfit Styling',
      'HEMASTUDIO Cover Video',
      'Album Release',
    ],
    featured: true,
    duration: { en: '~6 hours', kr: '약 6시간' },
  },
];
const PKG_KR = {
  'Hair & Makeup': '헤어/메이크업',
  'Outfit Styling': '의상',
  'Cover Video': '커버영상 촬영',
  'Personal Color': '퍼스널컬러 진단',
  'Nail Art': '네일아트',
  'LPG (Face + Body)': '엘피지오(페이스 + 바디)',
  'Skin Petit Treatment': '피부 쁘띠 시술',
  'HEMASTUDIO Cover Video': '헤마스튜디오 커버영상 촬영',
  'Album Release': '앨범발매',
};

const REVIEWS = {
  en: [
    {
      user: '@jessie_LA',
      stars: 5,
      text: 'Best experience in Seoul ever! Felt like a real K-pop star for a day.',
    },
    {
      user: '@mia_travels',
      stars: 5,
      text: "My friends couldn't believe it was me. The video quality is insane!",
    },
    {
      user: '@sakura_tokyo',
      stars: 5,
      text: 'I came alone and had the best time. Staff was so professional.',
    },
    {
      user: '@emma_uk',
      stars: 4,
      text: 'Exceeded all expectations. Already planning my next visit!',
    },
  ],
  kr: [
    {
      user: '@지수_seoul',
      stars: 5,
      text: '인생 최고의 경험이었어요! 진짜 K-pop 스타가 된 기분이에요.',
    },
    {
      user: '@민지_busan',
      stars: 5,
      text: '친구들이 저 못 알아봤어요. 영상 퀄리티 미쳤습니다!',
    },
    {
      user: '@사쿠라_tokyo',
      stars: 5,
      text: '혼자 갔는데 너무 좋았어요. 스탭분들 완전 프로!',
    },
    {
      user: '@예은_incheon',
      stars: 4,
      text: '기대 이상이었어요. 벌써 다음 방문 계획 중!',
    },
  ],
};
const FAQS = {
  en: [
    {
      q: 'Is it available in English?',
      a: 'Yes! All our staff and instructions are fully English-friendly. We also support Japanese and Chinese.',
    },
    {
      q: 'How long does the full experience take?',
      a: "Depending on the package, 3–6 hours. We'll send you a detailed schedule after booking.",
    },
    {
      q: 'When do I get my video?',
      a: 'Your edited cover video is delivered within 5–7 business days via email.',
    },
    {
      q: 'Can I come alone?',
      a: "Absolutely! Most of our guests come solo. It's designed as a personal experience.",
    },
    {
      q: 'Is it for men too?',
      a: 'Of course! K-pop has no gender limits. We style everyone to their best concept.',
    },
    {
      q: 'Where is the studio?',
      a: "HEMASTUDIO, Gangnam, Seoul. We'll send exact directions after booking.",
    },
    {
      q: 'How do I book?',
      a: "Select your package and pick a date. We'll confirm within 24 hours.",
    },
  ],
  kr: [
    {
      q: '영어로 진행 가능한가요?',
      a: '네! 모든 스탭과 안내가 영어를 지원합니다. 일본어, 중국어도 가능합니다.',
    },
    {
      q: '전체 체험은 얼마나 걸리나요?',
      a: '패키지에 따라 3~6시간입니다. 예약 후 상세 스케줄을 보내드립니다.',
    },
    {
      q: '영상은 언제 받나요?',
      a: '편집된 커버 영상은 이메일로 5~7 영업일 내 전달됩니다.',
    },
    {
      q: '혼자 가도 되나요?',
      a: '물론이죠! 대부분의 고객이 혼자 오십니다. 개인 체험으로 설계되어 있습니다.',
    },
    {
      q: '남자도 가능한가요?',
      a: '당연하죠! K-pop에 성별 제한은 없습니다. 모두에게 최적의 컨셉으로 스타일링합니다.',
    },
    {
      q: '스튜디오 위치가 어디인가요?',
      a: 'HEMASTUDIO, 강남, 서울입니다. 예약 후 정확한 위치를 안내드립니다.',
    },
    {
      q: '어떻게 예약하나요?',
      a: '패키지를 선택하고 날짜를 고르세요. 24시간 내 확정 안내를 드립니다.',
    },
  ],
};

// ═══════════════════════════════════════════
// SUB COMPONENTS
// ═══════════════════════════════════════════
function SmokeBackground() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    let id;
    let pts = [];
    const resize = () => {
      cv.width = window.innerWidth;
      cv.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    class P {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * cv.width;
        this.y = cv.height + Math.random() * 100;
        this.sz = Math.random() * 80 + 40;
        this.sy = -(Math.random() * 0.3 + 0.1);
        this.sx = (Math.random() - 0.5) * 0.2;
        this.op = Math.random() * 0.08 + 0.02;
        this.life = 0;
        this.max = Math.random() * 400 + 200;
      }
      update() {
        this.y += this.sy;
        this.x += this.sx;
        this.life++;
        if (this.life > this.max) this.reset();
      }
      draw() {
        const p = this.life / this.max;
        const a = this.op * (p < 0.3 ? p / 0.3 : p > 0.7 ? (1 - p) / 0.3 : 1);
        const g = ctx.createRadialGradient(
          this.x,
          this.y,
          0,
          this.x,
          this.y,
          this.sz
        );
        g.addColorStop(0, `rgba(184,77,255,${a})`);
        g.addColorStop(0.5, `rgba(255,107,204,${a * 0.5})`);
        g.addColorStop(1, `rgba(10,10,15,0)`);
        ctx.fillStyle = g;
        ctx.fillRect(
          this.x - this.sz,
          this.y - this.sz,
          this.sz * 2,
          this.sz * 2
        );
      }
    }
    for (let i = 0; i < 25; i++) {
      const p = new P();
      p.life = Math.random() * p.max;
      pts.push(p);
    }
    const anim = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      pts.forEach((p) => {
        p.update();
        p.draw();
      });
      id = requestAnimationFrame(anim);
    };
    anim();
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('resize', resize);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}

function NeonRing() {
  return (
    <div
      style={{
        width: 100,
        height: 100,
        borderRadius: '50%',
        position: 'relative',
        animation: 'spin 2s linear infinite',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: '3px solid transparent',
          borderTopColor: C.accent,
          borderRightColor: C.pink,
          boxShadow:
            '0 0 30px rgba(184,77,255,0.5), inset 0 0 30px rgba(255,107,204,0.2)',
        }}
      />
    </div>
  );
}

function FadeIn({ children, delay = 0, style = {} }) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setV(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div
      style={{
        opacity: v ? 1 : 0,
        transform: v ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════
export default function KEXApp() {
  const [lang, setLang] = useState('en');
  // Test overlay state
  const [showTest, setShowTest] = useState(false);
  const [testPhase, setTestPhase] = useState('name'); // name | quiz | loading | result
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [userName, setUserName] = useState('');
  const [userGender, setUserGender] = useState(null); // "M" | "F"
  const [selfieUrl, setSelfieUrl] = useState(null);
  const [loadStep, setLoadStep] = useState(0);
  const [result, setResult] = useState(null);
  const [selOpt, setSelOpt] = useState(null);
  const [fk, setFk] = useState(0);
  // Landing state
  const [openFaq, setOpenFaq] = useState(null);
  const [selPkg, setSelPkg] = useState(null);
  const [showPkgDetail, setShowPkgDetail] = useState(null);
  const [activeConcept, setActiveConcept] = useState('savage');
  const [activeCover, setActiveCover] = useState('savage'); // package id or null
  const fileRef = useRef(null);

  const t = useCallback((k) => T[k]?.[lang] || T[k]?.en || k, [lang]);
  const font =
    lang === 'kr'
      ? "'Pretendard','Inter',sans-serif"
      : "'Inter','Pretendard',sans-serif";
  const hFont =
    lang === 'kr'
      ? "'Pretendard','Montserrat',sans-serif"
      : "'Montserrat',sans-serif";
  const h2s = {
    fontFamily: hFont,
    fontWeight: 800,
    fontSize: lang === 'kr' ? 26 : 30,
    lineHeight: 1.3,
    margin: 0,
    color: '#FFFFFF',
  };
  const body = {
    fontSize: 16,
    lineHeight: 1.7,
    color: '#A8A8C0',
    fontFamily: font,
  };
  const sec = {
    position: 'relative',
    zIndex: 1,
    padding: '60px 24px',
    color: '#FFFFFF',
  };
  const badge = {
    display: 'inline-block',
    padding: '6px 16px',
    borderRadius: 50,
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: '0.1em',
  };
  const ctaBtn = {
    background: C.grad,
    color: '#fff',
    border: 'none',
    borderRadius: 50,
    padding: '18px 48px',
    fontSize: 16,
    fontWeight: 800,
    letterSpacing: '0.05em',
    cursor: 'pointer',
    boxShadow: '0 0 30px rgba(184,77,255,0.4), 0 0 60px rgba(255,107,204,0.2)',
    transition: 'all 0.3s',
    width: '100%',
    maxWidth: 340,
    fontFamily: hFont,
  };
  const cardS = {
    background: '#1E1E30',
    borderRadius: 16,
    padding: 22,
    cursor: 'pointer',
    transition: 'all 0.3s',
    border: '1px solid rgba(184,77,255,0.15)',
  };

  // ─── Test Logic ───
  const openTest = () => {
    setShowTest(true);
    setTestPhase('name');
    setQIdx(0);
    setAnswers([]);
    setSelfieUrl(null);
    setResult(null);
    setSelOpt(null);
    setUserName('');
    setUserGender(null);
    setFk((k) => k + 1);
    document.body.style.overflow = 'hidden';
  };
  const closeTest = () => {
    setShowTest(false);
    document.body.style.overflow = '';
  };

  const calc = useCallback(
    (ans) => {
      const c = { A: 0, B: 0, C: 0, D: 0 };
      ans.forEach((a) => c[a]++);
      const w = Object.entries(c).sort((a, b) => b[1] - a[1])[0][0];
      const d = RESULTS[w];
      const name = userName.trim();
      const first = (name[0] || 'a').toLowerCase();
      const g = userGender || 'F';

      // Gender-specific Korean idol name pools mapped by first letter/sound
      const maleNames = {
        a: ['아온', 'Aon'],
        b: ['빈우', 'Binwoo'],
        c: ['찬우', 'Chanwoo'],
        d: ['다온', 'Daon'],
        e: ['은호', 'Eunho'],
        f: ['하빈', 'Habin'],
        g: ['건우', 'Gunwoo'],
        h: ['하준', 'Hajun'],
        i: ['인우', 'Inwoo'],
        j: ['지호', 'Jiho'],
        k: ['카이', 'Kai'],
        l: ['루한', 'Luhan'],
        m: ['민호', 'Minho'],
        n: ['나율', 'Nayul'],
        o: ['온유', 'Onew'],
        p: ['필릭스', 'Felix'],
        q: ['규현', 'Gyuhyun'],
        r: ['리안', 'Rian'],
        s: ['서준', 'Seojun'],
        t: ['태양', 'Taeyang'],
        u: ['우진', 'Woojin'],
        v: ['빈센', 'Vincen'],
        w: ['원호', 'Wonho'],
        x: ['시우', 'Siwoo'],
        y: ['유겸', 'Yugyeom'],
        z: ['지훈', 'Jihun'],
      };
      const femaleNames = {
        a: ['아린', 'Arin'],
        b: ['보라', 'Bora'],
        c: ['채원', 'Chaewon'],
        d: ['다현', 'Dahyun'],
        e: ['이서', 'Iseo'],
        f: ['하은', 'Haeun'],
        g: ['가율', 'Gayul'],
        h: ['하윤', 'Hayun'],
        i: ['이안', 'Ian'],
        j: ['지유', 'Jiyu'],
        k: ['카리나', 'Karina'],
        l: ['라온', 'Raon'],
        m: ['미소', 'Miso'],
        n: ['나린', 'Narin'],
        o: ['오연', 'Oyeon'],
        p: ['하린', 'Harin'],
        q: ['규리', 'Gyuri'],
        r: ['리나', 'Rina'],
        s: ['서윤', 'Seoyun'],
        t: ['태리', 'Taeri'],
        u: ['유나', 'Yuna'],
        v: ['비안', 'Vian'],
        w: ['원영', 'Wonyoung'],
        x: ['시연', 'Siyeon'],
        y: ['유진', 'Yujin'],
        z: ['지율', 'Jiyul'],
      };
      // Korean surname matching
      const krSurnameM = {
        김: ['건우', 'Gunwoo'],
        이: ['이준', 'Ijun'],
        박: ['빈우', 'Binwoo'],
        최: ['찬우', 'Chanwoo'],
        정: ['지호', 'Jiho'],
        강: ['건', 'Gun'],
        조: ['준호', 'Junho'],
        윤: ['유겸', 'Yugyeom'],
        장: ['재현', 'Jaehyun'],
        임: ['인우', 'Inwoo'],
        한: ['하준', 'Hajun'],
        오: ['온유', 'Onew'],
        서: ['서준', 'Seojun'],
        신: ['시우', 'Siwoo'],
        권: ['규현', 'Gyuhyun'],
        황: ['하빈', 'Habin'],
        안: ['아온', 'Aon'],
        송: ['서준', 'Seojun'],
        류: ['리안', 'Rian'],
        홍: ['하준', 'Hajun'],
      };
      const krSurnameF = {
        김: ['가율', 'Gayul'],
        이: ['이서', 'Iseo'],
        박: ['보라', 'Bora'],
        최: ['채원', 'Chaewon'],
        정: ['지유', 'Jiyu'],
        강: ['가온', 'Gaon'],
        조: ['지율', 'Jiyul'],
        윤: ['유나', 'Yuna'],
        장: ['지유', 'Jiyu'],
        임: ['이안', 'Ian'],
        한: ['하윤', 'Hayun'],
        오: ['오연', 'Oyeon'],
        서: ['서윤', 'Seoyun'],
        신: ['시연', 'Siyeon'],
        권: ['규리', 'Gyuri'],
        황: ['하은', 'Haeun'],
        안: ['아린', 'Arin'],
        송: ['서윤', 'Seoyun'],
        류: ['리나', 'Rina'],
        홍: ['하린', 'Harin'],
      };

      const namePool = g === 'M' ? maleNames : femaleNames;
      const krPool = g === 'M' ? krSurnameM : krSurnameF;

      // Concept alt names (gender-specific)
      const conceptAltM = {
        A: [
          ['레이븐', 'Raven'],
          ['제이든', 'Jayden'],
          ['카인', 'Kain'],
          ['노아', 'Noa'],
          ['루이', 'Rui'],
        ],
        B: [
          ['하늘', 'Haneul'],
          ['솔', 'Sol'],
          ['별', 'Byeol'],
          ['온유', 'Onew'],
          ['찬', 'Chan'],
        ],
        C: [
          ['에이스', 'Ace'],
          ['블레이즈', 'Blaze'],
          ['타이거', 'Tiger'],
          ['스톰', 'Storm'],
          ['볼트', 'Bolt'],
        ],
        D: [
          ['미르', 'Mir'],
          ['아이든', 'Aiden'],
          ['루안', 'Ruan'],
          ['셀린', 'Selin'],
          ['유안', 'Yuan'],
        ],
      };
      const conceptAltF = {
        A: [
          ['레이', 'Rei'],
          ['노아', 'Noa'],
          ['루비', 'Ruby'],
          ['문별', 'Moonbyul'],
          ['제니', 'Jennie'],
        ],
        B: [
          ['하늘', 'Haneul'],
          ['별이', 'Byeori'],
          ['유리', 'Yuri'],
          ['보미', 'Bomi'],
          ['솔라', 'Solar'],
        ],
        C: [
          ['노바', 'Nova'],
          ['피닉스', 'Phoenix'],
          ['블레이즈', 'Blaze'],
          ['제시', 'Jessi'],
          ['화사', 'Hwasa'],
        ],
        D: [
          ['루나', 'Luna'],
          ['오로라', 'Aurora'],
          ['아이라', 'Aira'],
          ['셀린', 'Selin'],
          ['윈터', 'Winter'],
        ],
      };
      const conceptAlt = g === 'M' ? conceptAltM : conceptAltF;

      // Match: Korean surname → first char
      let base =
        krPool[name.substring(0, 1)] || namePool[first] || namePool['a'];

      // 40% chance concept alt name
      if (Math.random() > 0.6 && conceptAlt[w]) {
        base = conceptAlt[w][Math.floor(Math.random() * conceptAlt[w].length)];
      }

      return {
        ...d,
        stageNameKr: base[0],
        stageNameEn: base[1],
        realName: name,
      };
    },
    [userName, userGender]
  );

  const onAnswer = useCallback(
    (type) => {
      setSelOpt(type);
      setTimeout(() => {
        const na = [...answers, type];
        setAnswers(na);
        setSelOpt(null);
        if (qIdx < 6) {
          setQIdx((q) => q + 1);
          setFk((k) => k + 1);
        } else startLoad(na);
      }, 400);
    },
    [answers, qIdx]
  );

  const onBack = useCallback(() => {
    if (qIdx > 0) {
      setQIdx((q) => q - 1);
      setAnswers((a) => a.slice(0, -1));
      setFk((k) => k + 1);
    } else setTestPhase('name');
  }, [qIdx]);

  const startLoad = useCallback(
    (ans) => {
      setTestPhase('loading');
      setLoadStep(0);
      const r = calc(ans);
      setTimeout(() => setLoadStep(1), 800);
      setTimeout(() => setLoadStep(2), 1600);
      setTimeout(() => setLoadStep(3), 2400);
      setTimeout(() => {
        setResult(r);
        setTestPhase('result');
      }, 3200);
    },
    [calc]
  );

  const onSelfie = useCallback((e) => {
    const f = e.target.files?.[0];
    if (f) {
      const r = new FileReader();
      r.onload = (ev) => setSelfieUrl(ev.target.result);
      r.readAsDataURL(f);
    }
  }, []);

  // ═══════════════════════════════════════
  // LANDING PAGE SECTIONS
  // ═══════════════════════════════════════

  const Hero = () => (
    <div
      style={{
        ...sec,
        paddingTop: 80,
        paddingBottom: 40,
        background: '#0A0A0F',
      }}
    >
      {/* Top badge */}
      <FadeIn>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div
            style={{
              ...badge,
              background: 'rgba(184,77,255,0.15)',
              color: C.accent,
              fontFamily: "'Montserrat',sans-serif",
            }}
          >
            {t('kexBadge')}
          </div>
        </div>
      </FadeIn>

      {/* Main headline — Experience focused */}
      <FadeIn delay={200}>
        <h1
          style={{
            fontFamily: hFont,
            fontWeight: 900,
            fontSize: lang === 'kr' ? 34 : 38,
            lineHeight: 1.15,
            letterSpacing: lang === 'kr' ? '-0.03em' : '-0.02em',
            margin: 0,
            marginBottom: 16,
            textAlign: 'center',
            color: '#FFFFFF',
          }}
        >
          {t('expTitle')}
        </h1>
        <p
          style={{
            ...body,
            textAlign: 'center',
            marginBottom: 48,
            maxWidth: 340,
            margin: '0 auto 48px',
          }}
        >
          {t('expSub')}
        </p>
      </FadeIn>
    </div>
  );

  const ConceptSection = () => {
    const current = CONCEPTS.find((c) => c.id === activeConcept) || CONCEPTS[0];
    return (
      <div
        id="concepts"
        style={{
          ...sec,
          background: '#14142A',
          paddingTop: 40,
          paddingBottom: 40,
        }}
      >
        <h2
          style={{
            ...h2s,
            marginBottom: 6,
            whiteSpace: 'pre-line',
            textAlign: 'center',
            fontSize: lang === 'kr' ? 22 : 24,
          }}
        >
          {t('coverConceptTitle')}
        </h2>
        <p
          style={{
            ...body,
            textAlign: 'center',
            marginBottom: 24,
            maxWidth: 340,
            margin: '0 auto 24px',
            fontSize: 14,
          }}
        >
          {t('coverConceptSub')}
        </p>

        {/* Concept tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 8,
            marginBottom: 20,
            flexWrap: 'wrap',
          }}
        >
          {CONCEPTS.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveConcept(c.id)}
              style={{
                padding: '8px 18px',
                borderRadius: 50,
                border: `1.5px solid ${
                  activeConcept === c.id ? c.color : 'rgba(255,255,255,0.1)'
                }`,
                background:
                  activeConcept === c.id ? `${c.color}18` : 'transparent',
                color: activeConcept === c.id ? c.color : '#8888A8',
                fontSize: 12,
                fontWeight: 800,
                fontFamily: "'Montserrat',sans-serif",
                letterSpacing: '0.08em',
                cursor: 'pointer',
                transition: 'all 0.3s',
                boxShadow:
                  activeConcept === c.id ? `0 0 12px ${c.color}30` : 'none',
              }}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Compact mood card */}
        <div
          key={current.id}
          style={{
            background: `linear-gradient(170deg, ${current.gradFrom}, ${current.gradTo})`,
            borderRadius: 16,
            overflow: 'hidden',
            border: `1.5px solid ${current.color}25`,
          }}
        >
          {/* Photo - shorter */}
          <div style={{ position: 'relative', overflow: 'hidden' }}>
            <img
              src={current.image}
              alt={current.label}
              style={{
                width: '100%',
                height: 150,
                objectFit: 'cover',
                display: 'block',
                filter: 'brightness(0.75) contrast(1.1)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(to top, ${current.gradFrom}F0 0%, transparent 50%)`,
              }}
            />
            <div style={{ position: 'absolute', bottom: 14, left: 20 }}>
              <div
                style={{
                  fontFamily: "'Montserrat',sans-serif",
                  fontWeight: 900,
                  fontSize: 22,
                  color: '#FFFFFF',
                  letterSpacing: '0.05em',
                  textShadow: '0 2px 8px rgba(0,0,0,0.5)',
                }}
              >
                {current.label}
              </div>
            </div>
          </div>
          {/* Compact info */}
          <div style={{ padding: '16px 20px 20px' }}>
            <p
              style={{
                fontSize: 13,
                lineHeight: 1.6,
                color: '#B8B8D0',
                fontFamily: font,
                whiteSpace: 'pre-line',
                margin: '0 0 14px',
                textAlign: 'center',
              }}
            >
              {current.desc[lang]}
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 6,
                justifyContent: 'center',
              }}
            >
              {current.keywords[lang].map((kw, i) => (
                <span
                  key={i}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 50,
                    background: `${current.color}12`,
                    border: `1px solid ${current.color}25`,
                    color: '#D8D8F0',
                    fontSize: 11,
                    fontWeight: 600,
                    fontFamily: font,
                  }}
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const PackagesSection = () => (
    <div id="packages" style={{ ...sec, background: '#0A0A0F' }}>
      <h2 style={{ ...h2s, marginBottom: 8 }}>{t('choosePackage')}</h2>
      <p style={{ ...body, marginBottom: 24 }}>{t('pkgSub')}</p>
      <div
        style={{
          display: 'flex',
          gap: 16,
          overflowX: 'auto',
          paddingBottom: 16,
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          margin: '0 -24px',
          padding: '0 24px 16px',
        }}
      >
        {PACKAGES.map((pkg) => (
          <div
            key={pkg.id}
            style={{
              minWidth: 270,
              scrollSnapAlign: 'start',
              background: '#1A1A2E',
              borderRadius: 16,
              padding: '28px 22px',
              border: pkg.featured
                ? '1.5px solid rgba(184,77,255,0.5)'
                : '1px solid rgba(255,255,255,0.06)',
              boxShadow: pkg.featured
                ? '0 0 30px rgba(184,77,255,0.2)'
                : '0 2px 12px rgba(0,0,0,0.2)',
              position: 'relative',
              flexShrink: 0,
            }}
          >
            {pkg.featured && (
              <div
                style={{
                  position: 'absolute',
                  top: -1,
                  left: '50%',
                  transform: 'translateX(-50%) translateY(-50%)',
                  background: C.grad,
                  padding: '4px 16px',
                  borderRadius: 50,
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  fontFamily: font,
                }}
              >
                {t('mostPopular')}
              </div>
            )}
            <div
              style={{
                fontFamily: "'Montserrat',sans-serif",
                fontWeight: 900,
                fontSize: 20,
                letterSpacing: '0.05em',
                marginBottom: 20,
                color: pkg.featured ? C.accent : '#FFFFFF',
              }}
            >
              {pkg.name}
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                marginBottom: 24,
              }}
            >
              {pkg.items.map((item, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: 14,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    fontFamily: font,
                    color: '#D0D0E0',
                  }}
                >
                  <span
                    style={{
                      color: C.accent,
                      fontSize: 11,
                      fontWeight: 800,
                      fontFamily: "'Montserrat',sans-serif",
                      minWidth: 48,
                      flexShrink: 0,
                      paddingTop: 2,
                    }}
                  >
                    STEP {i + 1}
                  </span>
                  <span style={{ fontWeight: 500 }}>
                    {lang === 'kr' ? PKG_KR[item] || item : item}
                    {item === 'Album Release' && (
                      <span
                        style={{
                          color: C.pink,
                          fontSize: 10,
                          fontWeight: 700,
                          marginLeft: 4,
                        }}
                      >
                        ★
                      </span>
                    )}
                  </span>
                </div>
              ))}
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                marginBottom: 16,
                fontFamily: "'Montserrat',sans-serif",
                color: '#FFFFFF',
              }}
            >
              $___
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                onClick={() => {
                  setSelPkg(pkg.id);
                  setShowPkgDetail(pkg.id);
                }}
                style={{
                  width: '100%',
                  padding: '14px 0',
                  borderRadius: 50,
                  border: 'none',
                  background: 'rgba(184,77,255,0.15)',
                  color: '#fff',
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontSize: 14,
                  fontFamily: hFont,
                  letterSpacing: '0.05em',
                  transition: 'all 0.3s',
                }}
              >
                {t('select')}
              </button>
              <button
                onClick={() =>
                  alert(
                    lang === 'kr'
                      ? '결제 기능은 곧 오픈됩니다!'
                      : 'Payment coming soon!'
                  )
                }
                style={{
                  width: '100%',
                  padding: '14px 0',
                  borderRadius: 50,
                  border: 'none',
                  background: pkg.featured
                    ? C.grad
                    : 'linear-gradient(135deg, #B84DFF, #FF6BCC)',
                  color: '#fff',
                  fontWeight: 800,
                  cursor: 'pointer',
                  fontSize: 14,
                  fontFamily: hFont,
                  letterSpacing: '0.05em',
                  boxShadow: '0 0 20px rgba(184,77,255,0.3)',
                  transition: 'all 0.3s',
                }}
              >
                {t('pkgBuy')}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const CoverVideoSection = () => (
    <div id="videos" style={{ ...sec }}>
      <h2 style={{ ...h2s, marginBottom: 8, whiteSpace: 'pre-line' }}>
        {t('whatCover')}
      </h2>
      <p style={{ ...body, marginBottom: 24 }}>{t('filmedAt')}</p>
      <div
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}
      >
        {MV_TYPES.map((type) => (
          <div
            key={type}
            style={{
              background: C.card,
              borderRadius: 12,
              padding: '24px 8px',
              textAlign: 'center',
              border: '1px solid rgba(255,255,255,0.05)',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
          >
            <div style={{ fontSize: 24, marginBottom: 8 }}>▶️</div>
            <div style={{ fontSize: 11, fontWeight: 700, lineHeight: 1.3 }}>
              {type}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ─── Inline Test CTA (between sections) ───
  const TestCTA = () => (
    <div
      style={{
        ...sec,
        paddingTop: 20,
        paddingBottom: 20,
        background: '#0A0A0F',
      }}
    >
      <div
        style={{
          background:
            'linear-gradient(135deg, rgba(184,77,255,0.1), rgba(255,107,204,0.08))',
          border: '1px solid rgba(184,77,255,0.2)',
          borderRadius: 20,
          padding: '40px 24px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -40,
            right: -40,
            width: 160,
            height: 160,
            background:
              'radial-gradient(circle, rgba(184,77,255,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <h2
          style={{
            ...h2s,
            marginBottom: 12,
            whiteSpace: 'pre-line',
            fontSize: lang === 'kr' ? 22 : 24,
          }}
        >
          {t('testCtaTitle')}
        </h2>
        <p
          style={{
            ...body,
            marginBottom: 28,
            maxWidth: 300,
            margin: '0 auto 28px',
          }}
        >
          {t('testCtaSub')}
        </p>
        <div
          style={{
            display: 'flex',
            gap: 12,
            marginBottom: 24,
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              ...badge,
              background: 'rgba(255,107,204,0.12)',
              color: C.pink,
            }}
          >
            {t('min1')}
          </div>
          <div
            style={{
              ...badge,
              background: 'rgba(184,77,255,0.12)',
              color: C.accent,
            }}
          >
            {t('free')}
          </div>
        </div>
        <button
          style={{ ...ctaBtn, maxWidth: 300, margin: '0 auto' }}
          onClick={openTest}
        >
          {t('startQuiz')}
        </button>
      </div>
    </div>
  );

  const ReviewsSection = () => {
    const reviews = REVIEWS[lang];
    return (
      <div id="reviews" style={{ ...sec, background: '#14142A' }}>
        <h2 style={{ ...h2s, marginBottom: 24, whiteSpace: 'pre-line' }}>
          {t('reviewTitle')}
        </h2>
        <div
          style={{
            display: 'flex',
            gap: 16,
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            margin: '0 -24px',
            padding: '0 24px 16px',
          }}
        >
          {reviews.map((rv, i) => (
            <div
              key={i}
              style={{
                ...cardS,
                minWidth: 260,
                scrollSnapAlign: 'start',
                flexShrink: 0,
                cursor: 'default',
              }}
            >
              <div style={{ color: '#FFD700', fontSize: 14, marginBottom: 10 }}>
                {'★'.repeat(rv.stars)}
                {'☆'.repeat(5 - rv.stars)}
              </div>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.7,
                  margin: '0 0 12px',
                  fontFamily: font,
                  color: '#D8D8E8',
                }}
              >
                "{rv.text}"
              </p>
              <div style={{ fontSize: 13, color: C.accent, fontWeight: 700 }}>
                {rv.user}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const FaqSection = () => {
    const faqs = FAQS[lang];
    return (
      <div id="faq" style={{ ...sec, background: '#0A0A0F' }}>
        <h2 style={{ ...h2s, marginBottom: 24 }}>{t('gotQ')}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  background: 'none',
                  border: 'none',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                  color: '#E0E0F0',
                  padding: '20px 0',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontFamily: font,
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                {faq.q}
                <span
                  style={{
                    color: C.accent,
                    fontSize: 18,
                    transform: openFaq === i ? 'rotate(45deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s',
                    flexShrink: 0,
                    marginLeft: 12,
                  }}
                >
                  +
                </span>
              </button>
              <div
                style={{
                  maxHeight: openFaq === i ? 200 : 0,
                  overflow: 'hidden',
                  transition: 'max-height 0.3s ease',
                }}
              >
                <p
                  style={{
                    fontSize: 14,
                    lineHeight: 1.7,
                    color: '#A8A8C0',
                    fontFamily: font,
                    padding: '8px 0 18px',
                    margin: 0,
                  }}
                >
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const Footer = () => (
    <div
      style={{
        ...sec,
        textAlign: 'center',
        paddingBottom: 120,
        background: '#0A0A0F',
      }}
    >
      <h2 style={{ ...h2s, marginBottom: 24 }}>{t('debutWaiting')}</h2>
      <button
        style={{ ...ctaBtn, margin: '0 auto 32px', display: 'block' }}
        onClick={() =>
          document
            .getElementById('packages')
            ?.scrollIntoView({ behavior: 'smooth' })
        }
      >
        {t('startDebut')}
      </button>
      <div
        style={{
          fontSize: 12,
          fontFamily: "'Montserrat',sans-serif",
          fontWeight: 800,
          letterSpacing: '0.15em',
          color: C.accent,
          marginBottom: 12,
        }}
      >
        ✦ KEX ✦
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 20,
          marginBottom: 12,
        }}
      >
        {['Instagram', 'TikTok', 'X'].map((s) => (
          <span key={s} style={{ fontSize: 12, color: C.subText }}>
            {s}
          </span>
        ))}
      </div>
      <p
        style={{ fontSize: 12, color: C.subText, margin: 0, fontFamily: font }}
      >
        📍 {t('location')}
        <br />
        📧 contact@k-ex.com
      </p>
    </div>
  );

  // ═══════════════════════════════════════
  // PACKAGE DETAIL OVERLAY
  // ═══════════════════════════════════════
  const PackageDetail = () => {
    if (!showPkgDetail) return null;
    const pkg = PACKAGES.find((p) => p.id === showPkgDetail);
    if (!pkg) return null;
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 300,
          background: '#0E0E1A',
          overflowY: 'auto',
        }}
      >
        <div
          style={{ maxWidth: 480, margin: '0 auto', padding: '32px 24px 80px' }}
        >
          {/* Back */}
          <button
            onClick={() => setShowPkgDetail(null)}
            style={{
              background: 'none',
              border: 'none',
              color: '#B0B0C8',
              cursor: 'pointer',
              fontSize: 14,
              fontFamily: font,
              fontWeight: 600,
              marginBottom: 24,
              padding: 0,
            }}
          >
            {t('pkgBack')}
          </button>

          {/* Header */}
          <div style={{ marginBottom: 32 }}>
            {pkg.featured && (
              <div
                style={{
                  display: 'inline-block',
                  background: C.grad,
                  padding: '4px 14px',
                  borderRadius: 50,
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  marginBottom: 12,
                }}
              >
                {t('mostPopular')}
              </div>
            )}
            <h1
              style={{
                fontFamily: "'Montserrat',sans-serif",
                fontWeight: 900,
                fontSize: 32,
                color: pkg.featured ? C.accent : '#FFFFFF',
                letterSpacing: '0.03em',
                marginBottom: 8,
              }}
            >
              {pkg.name}
            </h1>
            <div
              style={{
                fontSize: 28,
                fontWeight: 800,
                fontFamily: "'Montserrat',sans-serif",
                color: '#FFFFFF',
              }}
            >
              $___
            </div>
          </div>

          {/* Info Cards */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 32 }}>
            <div
              style={{
                flex: 1,
                background: '#1A1A2E',
                borderRadius: 14,
                padding: '18px 16px',
                border: '1px solid rgba(184,77,255,0.1)',
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: '#9898B0',
                  fontFamily: font,
                  fontWeight: 600,
                  marginBottom: 6,
                }}
              >
                {t('pkgDuration')}
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#E8E8F0',
                  fontFamily: font,
                }}
              >
                {pkg.duration[lang]}
              </div>
            </div>
            <div
              style={{
                flex: 1,
                background: '#1A1A2E',
                borderRadius: 14,
                padding: '18px 16px',
                border: '1px solid rgba(184,77,255,0.1)',
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: '#9898B0',
                  fontFamily: font,
                  fontWeight: 600,
                  marginBottom: 6,
                }}
              >
                {t('pkgLocation')}
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#E8E8F0',
                  fontFamily: font,
                }}
              >
                {t('location')}
              </div>
            </div>
          </div>

          {/* Steps */}
          <div style={{ marginBottom: 40 }}>
            <h3
              style={{
                fontFamily: hFont,
                fontWeight: 800,
                fontSize: 18,
                color: '#FFFFFF',
                marginBottom: 20,
              }}
            >
              {t('pkgIncludes')}
            </h3>
            <div style={{ position: 'relative', paddingLeft: 32 }}>
              <div
                style={{
                  position: 'absolute',
                  left: 9,
                  top: 6,
                  bottom: 6,
                  width: 2,
                  background:
                    'linear-gradient(to bottom, rgba(184,77,255,0.6), rgba(255,107,204,0.4), rgba(184,77,255,0.2))',
                }}
              />
              {pkg.items.map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    gap: 16,
                    marginBottom: i < pkg.items.length - 1 ? 28 : 0,
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: -28,
                      top: 3,
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      background: C.accent,
                      boxShadow: '0 0 12px rgba(184,77,255,0.5)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span
                      style={{
                        fontSize: 8,
                        fontWeight: 800,
                        color: '#fff',
                        fontFamily: "'Montserrat',sans-serif",
                      }}
                    >
                      {i + 1}
                    </span>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 13,
                        color: C.accent,
                        fontWeight: 800,
                        fontFamily: "'Montserrat',sans-serif",
                        letterSpacing: '0.05em',
                        marginBottom: 3,
                      }}
                    >
                      STEP {i + 1}
                    </div>
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 600,
                        fontFamily: font,
                        color: '#E0E0F0',
                      }}
                    >
                      {lang === 'kr' ? PKG_KR[item] || item : item}
                      {item === 'Album Release' && (
                        <span
                          style={{
                            color: C.pink,
                            fontSize: 11,
                            fontWeight: 700,
                            marginLeft: 6,
                          }}
                        >
                          ★
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Book CTA */}
          <button
            style={{
              ...ctaBtn,
              margin: '0 auto',
              display: 'block',
              maxWidth: 360,
            }}
            onClick={() =>
              alert(
                lang === 'kr'
                  ? '예약 기능은 곧 오픈됩니다!'
                  : 'Booking coming soon!'
              )
            }
          >
            {t('pkgBookNow')}
          </button>
        </div>
      </div>
    );
  };

  // ═══════════════════════════════════════
  // TEST OVERLAY (Full-screen modal)
  // ═══════════════════════════════════════
  const TestOverlay = () => {
    if (!showTest) return null;

    // ─── Name Input Phase ───
    if (testPhase === 'name') {
      const canStart = userName.trim() && userGender;
      return (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 300,
            background: '#0E0E1A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              maxWidth: 480,
              width: '100%',
              padding: '24px',
              textAlign: 'center',
            }}
          >
            <button
              onClick={closeTest}
              style={{
                position: 'absolute',
                top: 24,
                right: 24,
                background: 'none',
                border: 'none',
                color: '#B0B0C8',
                cursor: 'pointer',
                fontSize: 14,
                fontFamily: font,
                fontWeight: 600,
              }}
            >
              {t('close')}
            </button>
            <FadeIn>
              <div style={{ fontSize: 48, marginBottom: 24 }}>🎤</div>
              <h2
                style={{
                  fontFamily: hFont,
                  fontWeight: 800,
                  fontSize: lang === 'kr' ? 26 : 28,
                  color: '#FFFFFF',
                  marginBottom: 12,
                }}
              >
                {t('nameTitle')}
              </h2>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: '#A8A8C0',
                  fontFamily: font,
                  marginBottom: 36,
                }}
              >
                {t('nameSub')}
              </p>
            </FadeIn>
            <FadeIn delay={200}>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder={t('namePlaceholder')}
                maxLength={20}
                style={{
                  width: '100%',
                  maxWidth: 300,
                  padding: '18px 24px',
                  borderRadius: 50,
                  border: '1.5px solid rgba(184,77,255,0.3)',
                  background: '#1A1A2E',
                  color: '#FFFFFF',
                  fontSize: 18,
                  fontFamily: font,
                  fontWeight: 600,
                  textAlign: 'center',
                  outline: 'none',
                  transition: 'border-color 0.3s',
                  boxShadow: '0 0 20px rgba(184,77,255,0.1)',
                }}
                onFocus={(e) =>
                  (e.target.style.borderColor = 'rgba(184,77,255,0.7)')
                }
                onBlur={(e) =>
                  (e.target.style.borderColor = 'rgba(184,77,255,0.3)')
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && canStart) setTestPhase('quiz');
                }}
              />
            </FadeIn>
            <FadeIn delay={300}>
              <div
                style={{
                  marginTop: 24,
                  display: 'flex',
                  gap: 12,
                  justifyContent: 'center',
                }}
              >
                {[
                  ['M', t('genderM')],
                  ['F', t('genderF')],
                ].map(([g, label]) => (
                  <button
                    key={g}
                    onClick={() => setUserGender(g)}
                    style={{
                      padding: '14px 36px',
                      borderRadius: 50,
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: 15,
                      fontWeight: 700,
                      fontFamily: font,
                      transition: 'all 0.3s',
                      letterSpacing: '0.03em',
                      background: userGender === g ? C.grad : '#1A1A2E',
                      color: userGender === g ? '#FFFFFF' : '#A8A8C0',
                      boxShadow:
                        userGender === g
                          ? '0 0 20px rgba(184,77,255,0.3)'
                          : 'none',
                      border:
                        userGender === g
                          ? '1.5px solid transparent'
                          : '1.5px solid rgba(184,77,255,0.2)',
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={400}>
              <button
                style={{
                  ...ctaBtn,
                  margin: '28px auto 0',
                  display: 'block',
                  maxWidth: 300,
                  opacity: canStart ? 1 : 0.4,
                  pointerEvents: canStart ? 'auto' : 'none',
                }}
                onClick={() => canStart && setTestPhase('quiz')}
              >
                {t('nameStart')}
              </button>
            </FadeIn>
          </div>
        </div>
      );
    }

    // ─── Quiz Phase ───
    if (testPhase === 'quiz') {
      const q = QUESTIONS[qIdx];
      const prog = ((qIdx + 1) / 7) * 100;
      return (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 300,
            background: '#0E0E1A',
            overflowY: 'auto',
          }}
        >
          <div
            style={{
              maxWidth: 480,
              margin: '0 auto',
              padding: '24px 24px 40px',
              minHeight: '100vh',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 16,
              }}
            >
              <button
                onClick={onBack}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#B0B0C8',
                  cursor: 'pointer',
                  fontSize: 14,
                  fontFamily: font,
                  padding: '8px 0',
                  fontWeight: 600,
                }}
              >
                {t('back')}
              </button>
              <span
                style={{
                  color: '#D0D0E0',
                  fontSize: 14,
                  fontWeight: 700,
                  fontFamily: "'Montserrat',sans-serif",
                }}
              >
                Q{qIdx + 1} / 7
              </span>
              <button
                onClick={closeTest}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#B0B0C8',
                  cursor: 'pointer',
                  fontSize: 13,
                  fontFamily: font,
                  fontWeight: 600,
                }}
              >
                {t('close')}
              </button>
            </div>
            <div
              style={{
                height: 5,
                borderRadius: 4,
                background: 'rgba(255,255,255,0.12)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${prog}%`,
                  background: C.grad,
                  borderRadius: 4,
                  transition: 'width 0.4s ease',
                  boxShadow: '0 0 12px rgba(184,77,255,0.6)',
                }}
              />
            </div>
            <div
              key={fk}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                animation: 'fadeSlideIn 0.4s ease both',
              }}
            >
              <h2
                style={{
                  fontFamily: hFont,
                  fontWeight: 800,
                  fontSize: lang === 'kr' ? 24 : 26,
                  lineHeight: 1.4,
                  color: '#FFFFFF',
                  textAlign: 'center',
                  marginTop: 40,
                  marginBottom: 36,
                  whiteSpace: 'pre-line',
                }}
              >
                {q.q[lang]}
              </h2>
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                {q.options.map((o, i) => (
                  <div
                    key={i}
                    onClick={() => !selOpt && onAnswer(o.type)}
                    style={{
                      background: '#1A1A2E',
                      borderRadius: 16,
                      padding: '20px 22px',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                      border:
                        selOpt === o.type
                          ? '1.5px solid rgba(184,77,255,0.7)'
                          : '1.5px solid rgba(184,77,255,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      fontFamily: font,
                      opacity: selOpt && selOpt !== o.type ? 0.35 : 1,
                      transform: selOpt === o.type ? 'scale(0.97)' : 'scale(1)',
                      boxShadow:
                        selOpt === o.type
                          ? '0 0 24px rgba(184,77,255,0.35)'
                          : '0 2px 8px rgba(0,0,0,0.2)',
                      animation: `fadeSlideIn 0.4s ease ${i * 0.08}s both`,
                    }}
                  >
                    <span style={{ fontSize: 30, flexShrink: 0 }}>
                      {o.emoji}
                    </span>
                    <span
                      style={{
                        fontSize: 16,
                        fontWeight: 600,
                        color: '#E8E8F0',
                      }}
                    >
                      {o.text[lang]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // ─── Loading Phase ───
    if (testPhase === 'loading') {
      const steps = [t('loadStep1'), t('loadStep2'), t('loadStep3')];
      return (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 300,
            background: '#0E0E1A',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div style={{ marginBottom: 48 }}>
            <NeonRing />
          </div>
          <h2
            style={{
              fontFamily: hFont,
              fontWeight: 800,
              fontSize: lang === 'kr' ? 24 : 28,
              color: '#FFFFFF',
              marginBottom: 32,
              whiteSpace: 'pre-line',
            }}
          >
            {t('analyzing')}
          </h2>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              alignItems: 'center',
            }}
          >
            {steps.map((s, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  color:
                    loadStep > i
                      ? C.accent
                      : loadStep === i
                      ? '#E8E8F0'
                      : '#6B6B88',
                  transition: 'all 0.4s',
                  fontSize: 16,
                  fontWeight: loadStep >= i ? 600 : 400,
                  fontFamily: font,
                }}
              >
                <span style={{ width: 20, textAlign: 'center' }}>
                  {loadStep > i ? '✓' : loadStep === i ? '○' : '·'}
                </span>
                {s}
              </div>
            ))}
          </div>
        </div>
      );
    }

    // ─── Result Phase ───
    if (testPhase === 'result' && result) {
      const r = result;
      const pos = r.position[lang];
      const sty = (k) => r.style[k][lang];
      return (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 300,
            background: '#0E0E1A',
            overflowY: 'auto',
          }}
        >
          <div
            style={{
              maxWidth: 480,
              margin: '0 auto',
              padding: '32px 24px 80px',
            }}
          >
            <button
              onClick={closeTest}
              style={{
                display: 'block',
                marginLeft: 'auto',
                background: 'none',
                border: 'none',
                color: '#B0B0C8',
                cursor: 'pointer',
                fontSize: 14,
                fontFamily: font,
                marginBottom: 20,
                fontWeight: 600,
              }}
            >
              {t('close')}
            </button>

            {/* Debut Card */}
            <div
              style={{
                background: 'linear-gradient(170deg, #1C1C32 0%, #141428 100%)',
                borderRadius: 20,
                border: '1.5px solid rgba(184,77,255,0.35)',
                boxShadow:
                  '0 0 50px rgba(184,77,255,0.15), 0 20px 60px rgba(0,0,0,0.4)',
                padding: '36px 28px',
                marginBottom: 28,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -60,
                  right: -60,
                  width: 200,
                  height: 200,
                  background:
                    'radial-gradient(circle, rgba(184,77,255,0.12) 0%, transparent 70%)',
                  pointerEvents: 'none',
                }}
              />
              {/* Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  marginBottom: 32,
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background:
                      'linear-gradient(135deg, rgba(184,77,255,0.25), rgba(255,107,204,0.2))',
                    border: '2px solid rgba(184,77,255,0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 22,
                    flexShrink: 0,
                    boxShadow: '0 0 16px rgba(184,77,255,0.2)',
                  }}
                >
                  ✦
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Montserrat',sans-serif",
                      fontWeight: 800,
                      fontSize: 16,
                      letterSpacing: '0.15em',
                      color: C.accent,
                    }}
                  >
                    KEX
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: '#9898B0',
                      letterSpacing: '0.15em',
                      fontWeight: 600,
                      fontFamily: font,
                    }}
                  >
                    {t('officialProfile')}
                  </div>
                </div>
              </div>
              {/* Stage Name */}
              <div style={{ textAlign: 'center', marginBottom: 32 }}>
                <div
                  style={{
                    fontSize: 12,
                    color: '#9898B0',
                    letterSpacing: '0.25em',
                    marginBottom: 10,
                    fontWeight: 700,
                    fontFamily: font,
                    textTransform: 'uppercase',
                  }}
                >
                  {t('stageName')}
                </div>
                <div
                  style={{
                    fontFamily: hFont,
                    fontWeight: 900,
                    fontSize: 40,
                    background: C.grad,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '0.02em',
                    filter: 'drop-shadow(0 0 24px rgba(184,77,255,0.5))',
                    lineHeight: 1.2,
                  }}
                >
                  ✦ {r.stageNameKr} ✦
                </div>
                <div
                  style={{
                    fontSize: 16,
                    color: '#9898B0',
                    fontFamily: "'Montserrat',sans-serif",
                    fontWeight: 600,
                    marginTop: 8,
                    letterSpacing: '0.1em',
                  }}
                >
                  ({r.stageNameEn})
                </div>
              </div>
              {/* Info rows */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                  marginBottom: 28,
                }}
              >
                {[
                  [t('agencyStyle'), r.agency],
                  [t('position'), pos],
                  [t('concept'), r.concept],
                ].map(([l, v]) => (
                  <div
                    key={l}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0 4px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: 14,
                        color: '#9898B0',
                        fontFamily: font,
                        fontWeight: 500,
                      }}
                    >
                      {l}
                    </span>
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: 700,
                        color: '#E8E8F0',
                      }}
                    >
                      {v}
                    </span>
                  </div>
                ))}
              </div>
              {/* Divider */}
              <div
                style={{
                  height: 1,
                  background:
                    'linear-gradient(90deg, transparent, rgba(184,77,255,0.25), transparent)',
                  margin: '4px 0 24px',
                }}
              />
              {/* Style Guide */}
              <div
                style={{
                  fontSize: 12,
                  letterSpacing: '0.25em',
                  color: '#9898B0',
                  marginBottom: 20,
                  fontWeight: 700,
                  textAlign: 'center',
                  fontFamily: font,
                }}
              >
                {t('styleGuide')}
              </div>
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                {[
                  ['💄', sty('makeup')],
                  ['💇', sty('hair')],
                  ['👗', sty('outfit')],
                  ['🎬', sty('mv')],
                ].map(([e, tx], i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      padding: '0 4px',
                    }}
                  >
                    <span style={{ fontSize: 20 }}>{e}</span>
                    <span
                      style={{
                        fontSize: 14,
                        fontFamily: font,
                        color: '#D0D0E4',
                        fontWeight: 500,
                      }}
                    >
                      {tx}
                    </span>
                  </div>
                ))}
              </div>
              {/* Footer */}
              <div style={{ textAlign: 'center', marginTop: 32 }}>
                <div
                  style={{
                    fontSize: 13,
                    fontFamily: "'Montserrat',sans-serif",
                    fontWeight: 800,
                    letterSpacing: '0.15em',
                    color: C.accent,
                  }}
                >
                  ✦ KEX ✦
                </div>
                <div style={{ fontSize: 12, color: '#7878A0', marginTop: 4 }}>
                  k-ex.com
                </div>
              </div>
            </div>

            {/* Share */}
            <button
              style={{ ...ctaBtn, margin: '0 auto 16px', display: 'block' }}
            >
              {t('shareCard')}
            </button>
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 24,
                marginBottom: 48,
              }}
            >
              {['Instagram', 'TikTok', 'X', 'Copy'].map((p) => (
                <button
                  key={p}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#9898B0',
                    fontSize: 13,
                    cursor: 'pointer',
                    fontFamily: "'Inter',sans-serif",
                    transition: 'color 0.2s',
                    fontWeight: 500,
                  }}
                  onMouseEnter={(e) => (e.target.style.color = C.accent)}
                  onMouseLeave={(e) => (e.target.style.color = '#9898B0')}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Matched Concept */}
            {(() => {
              const mc = CONCEPTS.find((c) => c.id === r.conceptId);
              if (!mc) return null;
              return (
                <div style={{ marginBottom: 48 }}>
                  <h3
                    style={{
                      fontFamily: hFont,
                      fontWeight: 700,
                      fontSize: lang === 'kr' ? 18 : 20,
                      color: '#FFFFFF',
                      marginBottom: 16,
                      textAlign: 'center',
                    }}
                  >
                    {t('yourConcept')}
                  </h3>
                  <div
                    style={{
                      borderRadius: 16,
                      overflow: 'hidden',
                      border: `1.5px solid ${mc.color}30`,
                      boxShadow: `0 0 24px ${mc.color}15`,
                    }}
                  >
                    {/* Concept photo */}
                    <div style={{ position: 'relative', overflow: 'hidden' }}>
                      <img
                        src={mc.image}
                        alt={mc.label}
                        style={{
                          width: '100%',
                          height: 180,
                          objectFit: 'cover',
                          display: 'block',
                          filter: 'brightness(0.75) contrast(1.1)',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: `linear-gradient(to top, ${mc.gradFrom}F0 0%, transparent 50%)`,
                        }}
                      />
                      <div
                        style={{ position: 'absolute', bottom: 16, left: 20 }}
                      >
                        <span
                          style={{
                            fontFamily: "'Montserrat',sans-serif",
                            fontWeight: 900,
                            fontSize: 22,
                            color: '#FFFFFF',
                            textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                          }}
                        >
                          {mc.label}
                        </span>
                      </div>
                    </div>
                    {/* Keywords + description */}
                    <div style={{ padding: '20px', background: mc.gradTo }}>
                      <p
                        style={{
                          fontSize: 13,
                          lineHeight: 1.6,
                          color: '#B8B8D0',
                          fontFamily: font,
                          whiteSpace: 'pre-line',
                          margin: '0 0 16px',
                          textAlign: 'center',
                        }}
                      >
                        {mc.desc[lang]}
                      </p>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: 8,
                          justifyContent: 'center',
                        }}
                      >
                        {mc.keywords[lang].map((kw, i) => (
                          <span
                            key={i}
                            style={{
                              padding: '6px 14px',
                              borderRadius: 50,
                              background: `${mc.color}15`,
                              border: `1px solid ${mc.color}25`,
                              color: '#D0D0E8',
                              fontSize: 11,
                              fontWeight: 600,
                              fontFamily: font,
                            }}
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Book CTA */}
            <div
              style={{
                textAlign: 'center',
                background:
                  'linear-gradient(135deg, rgba(184,77,255,0.1), rgba(255,107,204,0.07))',
                border: '1px solid rgba(184,77,255,0.2)',
                borderRadius: 20,
                padding: '36px 24px',
              }}
            >
              <h2
                style={{
                  fontFamily: hFont,
                  fontWeight: 800,
                  fontSize: lang === 'kr' ? 20 : 22,
                  color: '#FFFFFF',
                  marginBottom: 20,
                  whiteSpace: 'pre-line',
                  lineHeight: 1.4,
                }}
              >
                {t('resultBookTitle')}
              </h2>
              <button
                style={{ ...ctaBtn, margin: '0 auto' }}
                onClick={() => {
                  closeTest();
                  setTimeout(
                    () =>
                      document
                        .getElementById('packages')
                        ?.scrollIntoView({ behavior: 'smooth' }),
                    100
                  );
                }}
              >
                {t('resultBookBtn')}
              </button>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  // ═══════════════════════════════════════
  // RENDER
  // ═══════════════════════════════════════
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
        @keyframes spin{to{transform:rotate(360deg);}}
        @keyframes fadeSlideIn{from{opacity:0;transform:translateY(12px);}to{opacity:1;transform:translateY(0);}}
        *{box-sizing:border-box;margin:0;padding:0;}
        body{background:${C.bg};margin:0;color:#FFFFFF;}
        ::-webkit-scrollbar{display:none;}
        html{scroll-behavior:smooth;color:#FFFFFF;}
      `}</style>
      <SmokeBackground />

      {/* Lang Toggle */}
      <div
        style={{
          position: 'fixed',
          top: 16,
          right: 16,
          zIndex: 200,
          display: 'flex',
          background: C.card,
          borderRadius: 50,
          padding: 3,
          border: '1px solid rgba(184,77,255,0.2)',
        }}
      >
        {['en', 'kr'].map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            style={{
              padding: '8px 16px',
              borderRadius: 50,
              border: 'none',
              cursor: 'pointer',
              background: lang === l ? C.grad : 'transparent',
              color: lang === l ? '#fff' : C.subText,
              fontSize: 12,
              fontWeight: 700,
              transition: 'all 0.3s',
              letterSpacing: '0.05em',
              fontFamily:
                l === 'kr' ? "'Pretendard',sans-serif" : "'Inter',sans-serif",
            }}
          >
            {l === 'en' ? 'EN' : '한'}
          </button>
        ))}
      </div>

      {/* LANDING PAGE */}
      <div
        style={{
          color: C.text,
          minHeight: '100vh',
          position: 'relative',
          zIndex: 1,
          overflowX: 'hidden',
          maxWidth: 480,
          margin: '0 auto',
          fontFamily: font,
        }}
      >
        <Hero />
        <TestCTA />
        <ConceptSection />
        <PackagesSection />
        <ReviewsSection />
        <FaqSection />
        <Footer />
      </div>

      {/* TEST OVERLAY */}
      <TestOverlay />
      {/* PACKAGE DETAIL OVERLAY */}
      <PackageDetail />
    </>
  );
}
