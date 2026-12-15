/*
  Isi halaman bahasa Inggris (index.html). Struktur ko.js sama persis.
  Setelah mengubah berkas ini, jalankan "npm run build", atau cukup push ke GitHub
  karena GitHub Actions menjalankan build secara otomatis.
  Isian url yang dikosongkan ("") tidak ditampilkan.
*/
const IMG = './Asset/img/';

export default {
  lang: 'en',
  langSwitch: { href: './ko.html', hreflang: 'ko', label: '한국어', aria: 'Korean version' },
  motionKey: 'nst-motion',
  wordmark: 'NURHALIZAH',
  wordmarkMark: '.',
  homeAria: 'Nurhalizah, home',
  navAria: 'Main navigation',
  mobileNavAria: 'Mobile navigation',
  nav: [['portfolio', 'Work'], ['about', 'About'], ['experience', 'Experience'], ['contact', 'Contact']],
  mobileNav: [['home', 'Home'], ['portfolio', 'Work'], ['about', 'About'], ['experience', 'Experience'], ['contact', 'Contact']],
  motion: { pause: 'Pause animation', play: 'Turn animation on', label: 'Motion', on: 'on', off: 'off' },
  letsTalk: 'Let’s talk',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  skip: 'Skip to work',
  fallback: { mark: 'N.', text: 'Preview not available' },

  // Berkas CV. Contoh: './Asset/cv/cv-nurhalizah.pdf'. Kosong = tombol CV disembunyikan.
  cv: '',

  hero: {
    topline: ['ELECTRICAL ENGINEER', 'POWER · EMBEDDED · HARDWARE'],
    status: 'RESEARCH ASSISTANT · LKFT UGM',
    title: 'PORTFOLIO',
    portrait: IMG + 'nurhalizah-portrait.png',
    portraitAlt: 'Nurhalizah Salzabila Tappi in graduation attire with a cap and medal',
    hello: 'Hello, I’m',
    name: 'NURHALIZAH',
    roleLines: ['ELECTRICAL', 'ENGINEER'],
    tagline: 'From PCB layout to real-time control.',
    intro: 'I design and test hardware for power and embedded systems.',
    cta: 'See my work',
    location: 'YOGYAKARTA, INDONESIA',
    manifesto: ['Model it. Build it.', 'Test it in real time.'],
    stats: {
      projects: ['SELECTED', 'PROJECTS'],
      roles: ['WORK & LAB', 'ROLES'],
      trainings: 'TRAININGS',
      trainingsAria: 'See trainings in the work archive'
    },
    cvLabel: 'DOWNLOAD CV',
    reel: { label: 'VIEW THESIS PROJECT', sub: 'TYPHOON HIL' },
    scroll: 'SCROLL TO DISCOVER',
    edition: 'SELECTED WORK / 2023–2026'
  },

  work: {
    eyebrow: '01 / SELECTED WORK',
    title: 'PROJECTS & TRAINING',
    all: 'All',
    showAll: 'ALL WORK',
    showSelected: 'SELECTED WORK',
    filtersAria: 'Work categories',
    search: 'Search',
    searchAria: 'Search work',
    placeholder: 'Keyword…',
    empty: q => `Nothing found for “${q}”.`,
    reset: 'Reset search',
    more: 'Show more work',
    count: (shown, total) => `${shown} of ${total} items`,
    open: title => `View ${title}`,
    types: { render: 'IMAGE SET', video: 'FILM / VIDEO', website: 'WEBSITE', image: 'PHOTO' },
    trainingCategory: 'Training'
  },

  // Proyek dan pelatihan. featured: true = tampil di tiga kartu utama.
  // type "render" dengan renders[] = beberapa gambar yang dapat digeser di jendela detail.
  projects: [
    {
      featured: true, type: 'render', category: 'Power Electronics', year: '2026',
      title: 'Grid-Following Inverter in Typhoon HIL',
      role: 'Undergraduate thesis',
      description: 'Designed a grid-following inverter controller in PLECS, ran it on a TI F28069M microcontroller, and connected it to a virtual grid on a Typhoon HIL604 to test grid synchronization in real time. The controller uses a PLL, an outer power loop and an inner current loop in the dq frame. Stability and dynamic response were tested under changing grid conditions and power reference steps.',
      image: IMG + 'thesis-setup.jpg', media: '',
      renders: [{ image: IMG + 'thesis-setup.jpg' }, { image: IMG + 'thesis-control.png' }]
    },
    {
      featured: true, type: 'image', category: 'PCB', year: '2025',
      title: 'Humanoid Dance Robot',
      role: 'Electronics Engineer, Gadjah Mada Robotic Team',
      description: 'Designed power-distribution PCBs in Autodesk Eagle, assembled the boards and cabling, and calibrated Dynamixel servos with Dynamixel Wizard. Handled hardware troubleshooting during testing and live demonstrations.',
      image: IMG + 'robot-pcb.jpg', media: IMG + 'robot-pcb.jpg'
    },
    {
      featured: true, type: 'image', category: 'Embedded', year: '2025',
      title: 'Cow Anomaly Tracking',
      role: 'Capstone project, DTETI FT UGM',
      description: 'STM32-based IoT monitor that reads load-cell and temperature sensors and sends the data over MQTT. Designed multi-layer PCBs, switched to perfboard assembly to keep the hardware on schedule, and tested the system on the bench and in the field.',
      image: IMG + 'capstone-console.jpg', media: IMG + 'capstone-console.jpg'
    },
    {
      type: 'image', category: 'Research', year: '2026',
      title: 'Solar Paint',
      role: 'Sustainable manufacturing project, ERIC UGM',
      description: 'Assisted faculty research on photovoltaic solar paint by preparing precursor solutions for thin-film formulation and running the SILAR deposition process.',
      image: IMG + 'solar-paint.jpg', media: IMG + 'solar-paint.jpg'
    },
    {
      type: 'image', category: 'Community', year: '2025',
      title: 'Street Lighting Optimization',
      role: 'Community service, KKN-PPM UGM',
      description: 'Surveyed underlit areas of a village, planned the lamp layout, and added light sensors so the lamps switch on automatically. Led the on-site installation.',
      image: IMG + 'street-lighting.jpg', media: IMG + 'street-lighting.jpg'
    },
    {
      type: 'image', category: 'PCB', year: '2024',
      title: 'SI-LINTANG Electric Wildlife Barrier',
      role: 'Electronics & Instrumentation Lab, DIKE FMIPA UGM',
      description: 'Soldered PCBs from the technical schematics and completed the mechanical assembly of prototypes for an electric barrier that reduces conflict between wildlife and people.',
      image: IMG + 'silintang.jpg', media: IMG + 'silintang.jpg'
    },
    {
      type: 'image', category: 'Training', year: '2026',
      title: 'Overseas Technical Talent Training Program',
      role: 'Korea Chamber of Commerce and Industry (KCCI) & UGM',
      description: 'Three modules: schematic and PCB layout in Altium Designer, HDL simulation in Icarus Verilog with implementation on a Zybo board in Vivado, and core-level firmware debugging in STM32CubeIDE. Best Participant in the Korean language class (200 hours, beginner level, highest score 97/100).',
      image: IMG + 'kcci-altium.jpg', media: IMG + 'kcci-altium.jpg'
    },
    {
      type: 'image', category: 'Training', year: '2024',
      title: 'Programmable Logic Controller (PLC) Training',
      role: 'KMTETI FT UGM',
      description: 'Wrote ladder logic programs in EcoStruxure Machine Expert for automated control sequences, configured digital I/O mapping, timers, and counters, and verified the logic in simulation.',
      image: IMG + 'plc-wiring.jpg', media: IMG + 'plc-wiring.jpg'
    }
  ],

  about: {
    eyebrow: '02 / ABOUT',
    title: ['FROM PCB LAYOUT', 'TO REAL-TIME ', 'CONTROL.'],
    text: 'I studied Electrical Engineering at Universitas Gadjah Mada, focusing on power electronics, embedded systems, and instrumentation. I now work as a research assistant on the Energy Transition Team at LKFT UGM.',
    panelHeading: 'EDUCATION & SKILLS',
    eduLabel: 'EDUCATION',
    education: [
      { title: 'Universitas Gadjah Mada', meta: '2022–2026', text: 'B.Eng. in Electrical Engineering, GPA 3.20 / 4.00.' },
      { title: 'KCCI & UGM', meta: '2026', text: 'Overseas Technical Talent Training Program.' },
      { title: 'Courses & Training', text: 'PLC Training, KMTETI FT UGM · Korean language, 200 hours' }
    ],
    toolkitLabel: 'TOOLKIT',
    skills: ['PLECS', 'Typhoon HIL', 'STM32', 'TI C2000', 'Altium Designer', 'Autodesk Eagle', 'Verilog & Vivado', 'EcoStruxure', 'MQTT'],
    processHeading: 'FROM MODEL TO HARDWARE',
    process: [
      ['01', 'MODEL', 'Simulate the circuit and its control in PLECS before touching hardware.'],
      ['02', 'DESIGN', 'Draw schematics and route PCBs in Altium Designer or Autodesk Eagle.'],
      ['03', 'BUILD', 'Assemble and solder the boards, then write firmware for STM32 or TI C2000.'],
      ['04', 'TEST', 'Check the system on the bench, in Typhoon HIL, and in the field.'],
      ['05', 'REPORT', 'Write the results into a technical report, as in the PT Vale internship study.']
    ],
    quote: { lines: ['Driven by curiosity,', 'grounded in teamwork,'], em: ['ready to build something', 'meaningful together.'], sign: 'Nurhalizah', bottom: ['LET’S BUILD', 'THE NEXT BOARD.'] }
  },

  journey: {
    eyebrow: '03 / EXPERIENCE',
    title: 'WORK, LAB & TEAMS',
    resume: 'RESUME',
    experiences: [
      { date: 'APR 2026 · PRESENT', title: 'Research Assistant', place: 'Energy Transition Team, LKFT UGM', text: 'Coordinate operations, reporting, and communication between internal researchers and external partners on national energy studies, including solar PV feasibility, regional grid masterplans, electric stove conversion, transmission routing through protected forest, and renewable energy tariffs. I also open national focus group discussions for the team.' },
      { date: 'AUG 2025 – DEC 2026', title: 'Mentor & Curriculum Developer', place: 'Jago Robotika', text: 'Wrote structured learning modules and taught programming and hardware basics in interactive classes. Mentored student teams building working prototypes for robotics competitions.' },
      { date: 'JAN – FEB 2025', title: 'Electrical Engineer Intern', place: 'PT Vale Indonesia Tbk', text: 'Observed daily electrical operations and field maintenance at a mining facility, then wrote a technical study report that links the on-site inspections to power engineering principles and industry standards.' },
      { date: 'SEP – DEC 2024', title: 'Laboratory Assistant', place: 'Basic Science Laboratory, DTETI FT UGM', text: 'Supervised undergraduate lab sessions on basic electric circuits, electronic components, and measuring instruments. Helped students troubleshoot their experiments while keeping the lab safe and the measurements accurate.' }
    ],
    milestonesEyebrow: 'A FEW MILESTONES',
    milestonesTitle: ['SMALL STEPS.', 'REAL HARDWARE.'],
    // project harus sama persis dengan title salah satu entri di projects
    milestones: [
      { title: 'Best Participant, Korean class', year: '2026', project: 'Overseas Technical Talent Training Program' },
      { title: 'Thesis in Typhoon HIL', year: '2026', project: 'Grid-Following Inverter in Typhoon HIL' },
      { title: 'Gadjah Mada Robotic Team', year: '2025', project: 'Humanoid Dance Robot' }
    ]
  },

  contact: {
    eyebrow: '04 / CONTACT',
    title: ['LET’S WORK', 'TOGETHER'],
    text: ['For job openings, collaboration,', 'or questions about a project, send me an email.'],
    cta: 'SEND AN EMAIL',
    email: 'nurhalizahtappi@gmail.com',
    emailLabel: 'EMAIL',
    // Isi url untuk menampilkan tautan.
    linkedin: { label: 'LINKEDIN', handle: 'nurhalizahsalzabilatappi', url: 'https://www.linkedin.com/in/nurhalizahsalzabilatappi/' },
    github: { label: 'GITHUB', handle: '', url: '' },
    basedLabel: 'BASED IN',
    based: 'Yogyakarta, Indonesia',
    card: { top: 'NURHALIZAH', topSub: 'THESIS / HIL', title: ['GRID-FOLLOWING', 'INVERTER.'], caption: 'OPEN THE THESIS PROJECT.', aria: 'Open the thesis project' }
  },

  footer: { text: year => `© ${year} NURHALIZAH SALZABILA TAPPI.`, top: 'Back to top' },

  dialog: {
    close: 'Close',
    loading: 'Loading film…',
    failed: 'The preview could not be loaded. Open the original source to watch it.',
    retry: 'Try again',
    stagesAria: 'Image set',
    prev: 'Previous image',
    next: 'Next image',
    shot: 'IMAGE',
    website: 'Visit website',
    source: 'Open original',
    embedNote: 'If the owner restricts the video, use “Open original”.'
  }
};
