/*
  Isi halaman bahasa Korea (ko.html). Struktur sama persis dengan en.js.
  Teks Korea masih draf terjemahan dan perlu diperiksa penutur asli.
*/
const IMG = './Asset/img/';

export default {
  lang: 'ko',
  langSwitch: { href: './index.html', hreflang: 'en', label: 'EN', aria: 'English version' },
  motionKey: 'nst-motion',
  wordmark: 'NURHALIZAH',
  wordmarkMark: '.',
  homeAria: 'Nurhalizah, 홈',
  navAria: '주 메뉴',
  mobileNavAria: '모바일 메뉴',
  nav: [['portfolio', '작업'], ['about', '소개'], ['experience', '경력'], ['contact', '연락처']],
  mobileNav: [['home', '홈'], ['portfolio', '작업'], ['about', '소개'], ['experience', '경력'], ['contact', '연락처']],
  motion: { pause: '애니메이션 멈추기', play: '애니메이션 켜기', label: 'Motion', on: 'on', off: 'off' },
  letsTalk: '연락하기',
  menuOpen: '메뉴 열기',
  menuClose: '메뉴 닫기',
  skip: '작업으로 건너뛰기',
  fallback: { mark: 'N.', text: '미리보기를 불러올 수 없습니다' },

  cv: '',

  hero: {
    topline: ['ELECTRICAL ENGINEER', '전력 · 임베디드 · 하드웨어'],
    status: 'LKFT UGM 연구 보조원',
    title: 'PORTFOLIO',
    portrait: IMG + 'nurhalizah-portrait.png',
    portraitAlt: '학사모와 메달을 착용한 Nurhalizah Salzabila Tappi',
    hello: '안녕하세요,',
    name: 'NURHALIZAH',
    roleLines: ['ELECTRICAL', 'ENGINEER'],
    tagline: 'PCB 설계부터 실시간 제어까지.',
    intro: '전력·임베디드 시스템용 하드웨어를 설계하고 검증합니다.',
    cta: '작업 보기',
    location: 'YOGYAKARTA, INDONESIA',
    manifesto: ['모델링하고, 만들고,', '실시간으로 시험합니다.'],
    stats: {
      projects: ['주요', '프로젝트'],
      roles: ['업무·실험실', '경력'],
      trainings: '교육 과정',
      trainingsAria: '작업 목록에서 교육 과정 보기'
    },
    cvLabel: '이력서 다운로드',
    reel: { label: '졸업 논문 프로젝트 보기', sub: 'TYPHOON HIL' },
    scroll: '스크롤해서 보기',
    edition: 'SELECTED WORK / 2023–2026'
  },

  work: {
    eyebrow: '01 / 주요 작업',
    title: '프로젝트와 교육',
    all: '전체',
    rail: { all: '전체 보기', slide: '슬라이드 보기', previous: '이전 작업', next: '다음 작업' },
    filtersAria: '작업 분류',
    search: '검색',
    searchAria: '작업 검색',
    placeholder: '검색어…',
    empty: q => `“${q}”에 해당하는 작업이 없습니다.`,
    reset: '검색 초기화',
    open: title => `${title} 보기`,
    types: { render: '이미지 세트', video: '영상', website: '웹사이트', image: '사진' },
    trainingCategory: '교육'
  },

  projects: [
    {
      featured: true, type: 'render', category: '전력전자', year: '2026',
      title: 'Typhoon HIL 기반 계통 추종형 인버터',
      role: '학부 졸업 논문',
      description: 'PLECS로 계통 추종형 인버터 제어기를 설계해 TI F28069M 마이크로컨트롤러에서 실행하고, Typhoon HIL604의 가상 계통과 연결해 실시간으로 계통 동기화를 검증했습니다. 제어기는 PLL, dq 좌표계의 외부 전력 루프와 내부 전류 루프로 구성됩니다. 계통 조건 변화와 전력 지령 계단 변화에서 안정성과 동적 응답을 시험했습니다.',
      image: IMG + 'thesis-setup.jpg', media: '',
      renders: [{ image: IMG + 'thesis-setup.jpg' }, { image: IMG + 'thesis-control.png' }]
    },
    {
      featured: true, type: 'image', category: 'PCB', year: '2025',
      title: '휴머노이드 댄스 로봇',
      role: '가자마다 로봇팀 전자 엔지니어',
      description: 'Autodesk Eagle로 전원 분배 PCB를 설계하고 보드 조립과 배선을 맡았으며, Dynamixel Wizard로 Dynamixel 서보를 설정하고 보정했습니다. 시험과 시연 중 하드웨어 문제를 진단하고 정비했습니다.',
      image: IMG + 'robot-pcb.jpg', media: IMG + 'robot-pcb.jpg'
    },
    {
      featured: true, type: 'image', category: '임베디드', year: '2025',
      title: '소 이상 징후 추적 시스템',
      role: '캡스톤 프로젝트, DTETI FT UGM',
      description: '로드셀과 온도 센서 데이터를 읽어 MQTT로 전송하는 STM32 기반 IoT 가축 모니터링 장치입니다. 다층 PCB를 설계했고, 일정을 맞추기 위해 만능기판 조립으로 전환한 뒤 실험실과 현장에서 시스템을 검증했습니다.',
      image: IMG + 'capstone-console.jpg', media: IMG + 'capstone-console.jpg'
    },
    {
      type: 'image', category: '연구', year: '2026',
      title: '솔라 페인트',
      role: '지속가능 제조 프로젝트, ERIC UGM',
      description: '태양광 페인트 연구에서 박막 재료용 전구체 용액을 준비하고 SILAR 공정을 수행해 교수진의 연구를 보조했습니다.',
      image: IMG + 'solar-paint.jpg', media: IMG + 'solar-paint.jpg'
    },
    {
      type: 'image', category: '지역사회', year: '2025',
      title: '가로등 최적화',
      role: '지역사회 봉사 프로젝트, KKN-PPM UGM',
      description: '마을에서 조명이 부족한 구역을 조사해 가로등 배치를 계획하고, 조도 센서를 달아 자동으로 켜지도록 했습니다. 현장 설치 작업을 이끌었습니다.',
      image: IMG + 'street-lighting.jpg', media: IMG + 'street-lighting.jpg'
    },
    {
      type: 'image', category: 'PCB', year: '2024',
      title: 'SI-LINTANG 전기식 야생동물 차단 장치',
      role: '전자·계측 연구실, DIKE FMIPA UGM',
      description: '야생동물과 사람 사이의 충돌을 줄이는 전기 차단 장치의 시제품을 위해 회로도에 맞춰 PCB를 납땜하고 기구 조립을 마쳤습니다.',
      image: IMG + 'silintang.jpg', media: IMG + 'silintang.jpg'
    },
    {
      type: 'image', category: '교육', year: '2026',
      title: '해외 기술인재 양성 과정',
      role: '대한상공회의소(KCCI) & UGM',
      description: 'Altium Designer를 이용한 회로도·PCB 설계, Icarus Verilog HDL 시뮬레이션과 Vivado를 이용한 Zybo 보드 구현, STM32CubeIDE 코어 수준 펌웨어 디버깅의 세 모듈을 이수했습니다. 한국어 수업 최우수 수강생(200시간, 초급, 최고 점수 97/100)으로 선정되었습니다.',
      image: IMG + 'kcci-altium.jpg', media: IMG + 'kcci-altium.jpg'
    },
    {
      type: 'image', category: '교육', year: '2024',
      title: 'PLC 교육',
      role: 'KMTETI FT UGM',
      description: 'EcoStruxure Machine Expert로 자동 제어 시퀀스용 래더 로직을 작성하고, 디지털 I/O 매핑, 타이머, 카운터를 설정한 뒤 시뮬레이션으로 동작을 확인했습니다.',
      image: IMG + 'plc-wiring.jpg', media: IMG + 'plc-wiring.jpg'
    }
  ],

  loop: {
    eyebrow: '졸업 논문 / 계통 추종형 인버터',
    title: ['제어기는', '이렇게 ', '작동합니다.'],
    text: '졸업 논문에서 제어기는 실제 마이크로컨트롤러에서 실행되고, 인버터와 계통은 실시간으로 시뮬레이션됩니다. 블록을 선택하면 역할을 볼 수 있습니다.',
    open: '졸업 논문 프로젝트 열기',
    project: 'Typhoon HIL 기반 계통 추종형 인버터',
    controller: ['TI F28069M', '실제 마이크로컨트롤러. 제어기는 PLECS로 설계.'],
    plant: ['TYPHOON HIL604', '실시간 시뮬레이션'],
    wires: ['전압과 전류', 'PWM 신호'],
    parts: ['계통', '인버터'],
    stages: [
      { name: '측정', out: '전압, 전류', title: '측정', text: 'ADC가 3상 전압과 전류를 읽고, 소프트웨어가 이를 다시 볼트와 암페어 값으로 환산합니다.' },
      { name: '동기화', out: '계통 위상각, dq 값', title: '계통 동기화', text: 'PLL(위상 동기 루프)이 계통의 위상각을 찾습니다. 이 각도로 3상 신호를 dq 값으로 변환하면 정상 상태에서 값이 일정해져 제어하기 쉬워집니다.' },
      { name: '전력 루프', out: '전류 지령', title: '외부 전력 루프', text: '측정한 유효전력과 무효전력을 지령과 비교합니다. 두 개의 PI 제어기가 그 차이를 전류 지령으로 바꿉니다.' },
      { name: '전류 루프', out: '전압 지령', title: '내부 전류 루프', text: '또 다른 두 개의 PI 제어기가 전류가 지령을 따르도록 합니다. 비간섭 항과 계통 전압 항을 더한 뒤 결과를 다시 3상으로 변환합니다.' },
      { name: 'PWM', out: '스위칭 신호', title: 'PWM 생성', text: '전압 지령의 크기를 조정하고 제한한 뒤, 인버터를 구동하는 PWM 신호로 변환합니다.' },
      { name: '플랜트', out: '전압, 전류', title: '실시간 응답', text: 'Typhoon HIL604가 인버터와 계통을 시뮬레이션하고 전압과 전류를 마이크로컨트롤러로 돌려보냅니다. 계통 조건 변화와 전력 지령 계단 변화에서 제어기를 시험했습니다.' }
    ]
  },

  about: {
    eyebrow: '02 / 소개',
    title: ['PCB 설계부터', '실시간 ', '제어까지.'],
    text: '가자마다 대학교(UGM)에서 전기공학을 전공하며 전력전자, 임베디드 시스템, 계측을 중점적으로 공부했습니다. 현재 LKFT UGM 에너지 전환팀에서 연구 보조원으로 일하고 있습니다.',
    panelHeading: '학력과 기술',
    eduLabel: '학력',
    education: [
      { title: '가자마다 대학교(UGM)', meta: '2022–2026', text: '전기공학 학사, 학점 3.20 / 4.00.' },
      { title: 'KCCI & UGM', meta: '2026', text: '해외 기술인재 양성 과정.' },
      { title: '교육 과정', text: 'PLC 교육, KMTETI FT UGM · 한국어 200시간' }
    ],
    toolkitLabel: '도구',
    skills: ['PLECS', 'Typhoon HIL', 'STM32', 'TI C2000', 'Altium Designer', 'Autodesk Eagle', 'Verilog & Vivado', 'EcoStruxure', 'MQTT'],
    processHeading: '모델에서 하드웨어까지',
    process: [
      ['01', '모델링', '하드웨어를 다루기 전에 PLECS로 회로와 제어를 시뮬레이션합니다.'],
      ['02', '설계', 'Altium Designer나 Autodesk Eagle로 회로도를 그리고 PCB를 배선합니다.'],
      ['03', '제작', '보드를 조립·납땜하고 STM32나 TI C2000용 펌웨어를 작성합니다.'],
      ['04', '시험', '실험실, Typhoon HIL, 현장에서 시스템을 확인합니다.'],
      ['05', '보고', 'PT Vale 인턴십 보고서처럼 결과를 기술 보고서로 정리합니다.']
    ],
    quote: { lines: ['호기심으로 시작하고,', '팀워크로 다지며,'], em: ['함께 의미 있는 것을', '만들 준비가 되어 있습니다.'], sign: 'Nurhalizah', bottom: ['LET’S BUILD', 'THE NEXT BOARD.'] }
  },

  journey: {
    eyebrow: '03 / 경력',
    title: '업무, 실험실, 팀',
    resume: '이력서',
    experiences: [
      { date: '2026.04 · 현재', title: '연구 보조원', place: 'LKFT UGM 에너지 전환팀', text: '태양광 발전 타당성 조사, 지역 전력망 마스터플랜, 전기레인지 전환, 보호림 구간 송전선로 경로 선정, 신재생 에너지 요금 정책 등 국가 에너지 연구에서 내부 연구진과 외부 협력 기관 사이의 운영, 보고, 소통을 조율합니다. 국가 단위 포커스 그룹 토의(FGD)의 개회도 맡고 있습니다.' },
      { date: '2025.08 – 2026.12', title: '멘토 및 교육과정 개발자', place: 'Jago Robotika', text: '구조화된 학습 모듈을 만들고, 참여형 수업에서 프로그래밍과 하드웨어 기초를 가르쳤습니다. 로봇 대회에 출전하는 학생 팀이 작동하는 시제품을 완성하도록 지도했습니다.' },
      { date: '2025.01 – 2025.02', title: '전기 엔지니어 인턴', place: 'PT Vale Indonesia Tbk', text: '광산 시설의 일상적인 전기 설비 운영과 현장 유지보수를 관찰하고, 현장 점검 내용을 전력 공학 원리 및 산업 표준과 연결한 기술 보고서를 작성했습니다.' },
      { date: '2024.09 – 2024.12', title: '실험 조교', place: 'DTETI FT UGM 기초과학실험실', text: '기초 전기회로, 전자 부품, 측정 장비를 다루는 학부 실험 수업을 지도했습니다. 학생들의 실험 문제 해결을 돕고, 실험실 안전과 정확한 측정을 관리했습니다.' }
    ],
    milestonesEyebrow: '주요 이정표',
    milestonesTitle: ['작은 걸음,', '실제 하드웨어.'],
    milestones: [
      { title: '한국어 수업 최우수 수강생', year: '2026', project: '해외 기술인재 양성 과정' },
      { title: 'Typhoon HIL 졸업 논문', year: '2026', project: 'Typhoon HIL 기반 계통 추종형 인버터' },
      { title: '가자마다 로봇팀', year: '2025', project: '휴머노이드 댄스 로봇' }
    ]
  },

  contact: {
    eyebrow: '04 / 연락처',
    title: ['LET’S WORK', 'TOGETHER'],
    text: ['채용, 협업, 프로젝트 관련 문의는', '이메일로 연락해 주세요.'],
    cta: '이메일 보내기',
    email: 'nurhalizahtappi@gmail.com',
    emailLabel: '이메일',
    linkedin: { label: 'LINKEDIN', handle: 'nurhalizahsalzabilatappi', url: 'https://www.linkedin.com/in/nurhalizahsalzabilatappi/' },
    github: { label: 'GITHUB', handle: '', url: '' },
    basedLabel: '거주지',
    based: 'Yogyakarta, Indonesia',
    card: { top: 'NURHALIZAH', topSub: 'THESIS / HIL', title: ['GRID-FOLLOWING', 'INVERTER.'], caption: '졸업 논문 프로젝트 열기', aria: '졸업 논문 프로젝트 열기' }
  },

  footer: { text: year => `© ${year} NURHALIZAH SALZABILA TAPPI.`, top: '맨 위로' },

  dialog: {
    close: '닫기',
    loading: '영상을 불러오는 중…',
    failed: '미리보기를 불러오지 못했습니다. 원본 링크에서 확인해 주세요.',
    retry: '다시 시도',
    stagesAria: '이미지 세트',
    prev: '이전 이미지',
    next: '다음 이미지',
    shot: 'IMAGE',
    website: '웹사이트 방문',
    source: '원본 열기',
    embedNote: '영상이 제한된 경우 “원본 열기”를 이용해 주세요.'
  }
};
