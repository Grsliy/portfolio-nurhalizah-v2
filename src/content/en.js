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
    rail: { all: 'SHOW ALL', slide: 'SLIDE VIEW', previous: 'Previous projects', next: 'Next projects' },
    filtersAria: 'Work categories',
    search: 'Search',
    searchAria: 'Search work',
    placeholder: 'Keyword…',
    empty: q => `Nothing found for “${q}”.`,
    reset: 'Reset search',
    open: title => `View ${title}`,
    types: { render: 'IMAGE SET', video: 'FILM / VIDEO', website: 'WEBSITE', image: 'PHOTO' },
    trainingCategory: 'Training'
  },

  // Proyek dan pelatihan. featured: true = tampil paling depan di deretan.
  // problem, work, tools, dan result tampil di jendela detail. Hapus result jika belum ada hasilnya.
  // renders[] = gambar beserta keterangannya. Pakai type "render" jika gambarnya lebih dari satu.
  // focus = bagian foto yang ditampilkan di kartu (object-position).
  projects: [
    {
      featured: true, type: 'render', category: 'Power Electronics', year: '2026', period: 'Dec 2025 – Jun 2026',
      title: 'Grid-Following Inverter in Typhoon HIL',
      role: 'Undergraduate thesis',
      problem: 'An inverter connected to the grid has to stay synchronized with it, even when the grid conditions change.',
      work: [
        'Designed the controller in PLECS, with a PLL, an outer power loop, and an inner current loop in the dq frame.',
        'Ran the controller on a TI F28069M microcontroller and connected it to a virtual inverter and grid on a Typhoon HIL604.',
        'Tested grid synchronization with changing grid conditions and power reference steps.'
      ],
      tools: ['PLECS', 'TI F28069M', 'Typhoon HIL604'],
      result: 'Control stability and system response were validated in real time under changing grid conditions.',
      image: IMG + 'thesis-setup.jpg', media: '',
      renders: [
        { image: IMG + 'thesis-setup.jpg', caption: 'Test setup: PLECS, the TI F28069M board, and the Typhoon HIL604' },
        { image: IMG + 'thesis-control.png', caption: 'Controller model in PLECS' }
      ]
    },
    {
      featured: true, type: 'render', category: 'PCB', year: '2025', period: 'Nov 2023 – Aug 2025',
      title: 'Humanoid Dance Robot',
      role: 'Electronics Engineer, Gadjah Mada Robotic Team',
      problem: 'A humanoid dance robot moves with smart servos, which need a reliable power supply and careful calibration.',
      work: [
        'Designed power-distribution PCBs in Autodesk Eagle, then assembled the boards and cabling.',
        'Configured and calibrated the Dynamixel servos with Dynamixel Wizard.',
        'Handled hardware troubleshooting and maintenance during testing and live demonstrations.'
      ],
      tools: ['Autodesk Eagle', 'Dynamixel Wizard', 'Dynamixel servos'],
      result: 'The team brought its robots to the national round of the Indonesian Robot Contest (KRI) in 2024.',
      image: IMG + 'robot-contest.jpg', focus: '50% 68%', media: '',
      renders: [
        { image: IMG + 'robot-contest.jpg', caption: 'The team at the Indonesian Robot Contest (KRI) national round, 2024' },
        { image: IMG + 'robot-pcb.jpg', caption: 'Circuit board for the robot' }
      ]
    },
    {
      featured: true, type: 'render', category: 'Embedded', year: '2025', period: 'Feb – Nov 2025',
      title: 'Cow Anomaly Tracking',
      role: 'Capstone project, DTETI FT UGM',
      problem: 'A drop in appetite is an early sign of illness in dairy cows, but feeding is still mostly checked by hand. Our team built a sensor system that records feeding data and detects anomalies.',
      work: [
        'Designed multi-layer PCBs, then switched to hand-assembled perfboard to keep the hardware on schedule.',
        'Developed STM32 firmware for load-cell and temperature sensor calibration and MQTT communication.',
        'Tested the system on the bench and in the field.'
      ],
      tools: ['STM32', 'MQTT', 'Load cell', 'PCB design'],
      result: 'The team finished a feeder prototype, tested it in the field, and presented it at an exhibition booth.',
      image: IMG + 'capstone-booth.jpg', focus: '50% 78%', media: '',
      renders: [
        { image: IMG + 'capstone-booth.jpg', caption: 'The team and the feeder prototype at the exhibition booth' },
        { image: IMG + 'capstone-console.jpg', caption: 'Firmware console during MQTT testing' }
      ]
    },
    {
      type: 'image', category: 'Research', year: '2026', period: 'Dec 2025 – Apr 2026',
      title: 'Solar Paint',
      role: 'Sustainable manufacturing project, ERIC UGM',
      problem: 'Faculty research on photovoltaic solar paint needs thin-film material that is prepared step by step in the laboratory.',
      work: [
        'Prepared precursor solutions for the thin-film formulation.',
        'Ran the SILAR deposition process under faculty research guidelines.'
      ],
      tools: ['SILAR'],
      image: IMG + 'solar-paint.jpg', media: '',
      renders: [
        { image: IMG + 'solar-paint.jpg', caption: 'Preparing a precursor solution' }
      ]
    },
    {
      type: 'render', category: 'Community', year: '2025', period: 'Jul 2025',
      title: 'Street Lighting Optimization',
      role: 'Community service, KKN-PPM UGM',
      problem: 'Some areas of the village were underlit at night.',
      work: [
        'Surveyed the underlit areas and planned the lamp layout.',
        'Added light sensors so the lamps work automatically.',
        'Led the on-site installation.'
      ],
      tools: ['Light sensors'],
      result: 'The street lights were installed on site. They switch on automatically, which avoids unnecessary power use.',
      image: IMG + 'street-lamp.jpg', media: '',
      renders: [
        { image: IMG + 'street-lamp.jpg', caption: 'Preparing a lamp for installation' },
        { image: IMG + 'street-lighting.jpg', caption: 'On-site work in the village' }
      ]
    },
    {
      type: 'render', category: 'PCB', year: '2024', period: 'May – Jul 2024',
      title: 'SI-LINTANG Electric Wildlife Barrier',
      role: 'Electronics & Instrumentation Lab, DIKE FMIPA UGM',
      problem: 'Wild animals can cause faults on the electricity network. SI-LINTANG is a PLN innovation that keeps them away, for a more reliable network and safer animals.',
      work: [
        'Soldered the prototype PCBs from the technical schematics.',
        'Completed the mechanical assembly to the design specifications.',
        'Worked with the development team on the prototyping process.'
      ],
      tools: ['PCB soldering'],
      image: IMG + 'silintang.jpg', media: '',
      renders: [
        { image: IMG + 'silintang.jpg', caption: 'Prototype electronics on the workbench' },
        { image: IMG + 'silintang-team.jpg', caption: 'The SI-LINTANG project team with the prototypes' }
      ]
    },
    {
      type: 'image', category: 'Training', year: '2026', period: 'Jul – Nov 2026',
      title: 'Overseas Technical Talent Training Program',
      role: 'Korea Chamber of Commerce and Industry (KCCI) & UGM',
      problem: 'Practice hardware engineering from PCB design to digital logic and firmware.',
      work: [
        'Electronic Hardware Design: schematics and PCB layouts in Altium Designer.',
        'Semiconductor Design: HDL simulation in Icarus Verilog and implementation on a Zybo board with Vivado.',
        'Firmware Development: core-level debugging in STM32CubeIDE.'
      ],
      tools: ['Altium Designer', 'Icarus Verilog', 'Vivado', 'Zybo', 'STM32CubeIDE'],
      result: 'Best Participant in the Korean language class (200 hours, beginner level, highest score 97/100).',
      image: IMG + 'kcci-altium.jpg', media: '',
      renders: [
        { image: IMG + 'kcci-altium.jpg', caption: 'PCB layout in Altium Designer' }
      ]
    },
    {
      type: 'image', category: 'Training', year: '2024', period: 'Oct – Nov 2024',
      title: 'Programmable Logic Controller (PLC) Training',
      role: 'KMTETI FT UGM',
      problem: 'Learn how industrial automation is controlled with a PLC.',
      work: [
        'Wrote ladder logic programs for automated control sequences.',
        'Configured digital I/O mapping, timers, and counters.',
        'Simulated and verified the logic.'
      ],
      tools: ['EcoStruxure Machine Expert'],
      image: IMG + 'plc-wiring.jpg', media: '',
      renders: [
        { image: IMG + 'plc-wiring.jpg', caption: 'Wiring practice during the training' }
      ]
    }
  ],

  // Bagian cara kerja pengendali skripsi. project harus sama persis dengan title salah satu entri di projects.
  // Tahap terakhir di stages adalah plant yang disimulasikan di Typhoon HIL604.
  loop: {
    eyebrow: 'THESIS / GRID-FOLLOWING INVERTER',
    title: ['HOW THE', 'CONTROLLER ', 'WORKS.'],
    text: 'In my thesis, the controller runs on a real microcontroller, while the inverter and the grid are simulated in real time. Select a block to see what it does.',
    open: 'OPEN THE THESIS PROJECT',
    project: 'Grid-Following Inverter in Typhoon HIL',
    controller: ['TI F28069M', 'Real microcontroller. Controller designed in PLECS.'],
    plant: ['TYPHOON HIL604', 'Real-time simulation'],
    wires: ['Voltage and current', 'PWM signals'],
    parts: ['GRID', 'INVERTER'],
    stages: [
      { name: 'MEASURE', out: 'Voltage, current', title: 'Measure', text: 'The ADC reads the three-phase voltage and current, then the software scales them back to volts and amperes.' },
      { name: 'SYNCHRONIZE', out: 'Grid angle, dq values', title: 'Synchronize with the grid', text: 'A phase-locked loop (PLL) finds the grid angle. With that angle, the three-phase signals become dq values, which stay constant in steady state and are easier to control.' },
      { name: 'POWER LOOP', out: 'Current reference', title: 'Outer power loop', text: 'Measured active and reactive power are compared with their references. Two PI controllers turn the differences into current references.' },
      { name: 'CURRENT LOOP', out: 'Voltage reference', title: 'Inner current loop', text: 'Two more PI controllers make the current follow its reference. Decoupling and grid voltage terms are added before the result returns to three-phase form.' },
      { name: 'PWM', out: 'Switching signals', title: 'Generate PWM', text: 'The voltage reference is scaled, limited, and converted into the PWM signals that drive the inverter.' },
      { name: 'PLANT', out: 'Voltage, current', title: 'Respond in real time', text: 'The Typhoon HIL604 simulates the inverter and the grid, then sends voltage and current back to the microcontroller. The controller was tested here under changing grid conditions and power reference steps.' }
    ]
  },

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
      { date: 'APR 2026 · PRESENT', title: 'Research Assistant', place: 'Energy Transition Team, LKFT UGM', image: IMG + 'lkft-discussion.jpg', caption: 'Group photo after a discussion session with the energy studies team and partners', text: 'Coordinate operations, reporting, and communication between internal researchers and external partners on national energy studies, including solar PV feasibility, regional grid masterplans, electric stove conversion, transmission routing through protected forest, and renewable energy tariffs. I also open national focus group discussions for the team.' },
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
    problem: 'THE PROBLEM',
    goal: 'THE GOAL',
    work: 'WHAT I DID',
    tools: 'TOOLS',
    result: 'RESULT',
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
