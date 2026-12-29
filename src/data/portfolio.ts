export interface ProfileFact {
  label: string;
  value: string;
}

export interface EducationItem {
  id: string;
  period: string;
  level: string;
  institution: string;
  program?: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  category: string;
  description: string;
  icon:
    | 'mic'
    | 'crown'
    | 'rocket'
    | 'megaphone'
    | 'shield'
    | 'calendar'
    | 'heart'
    | 'hands'
    | 'book';
}

export type SkillCategoryKey =
  | 'technical'
  | 'design'
  | 'data'
  | 'business'
  | 'soft';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategoryKey;
  description: string;
  /**
   * Optional user-editable proficiency (0–100).
   * Intentionally null by default so no fabricated levels are displayed.
   */
  level: number | null;
}

export interface SkillCategoryMeta {
  key: SkillCategoryKey;
  label: string;
  shortLabel: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  visualNote: string;
  githubUrl: string;
  liveDemoUrl: string;
  featured: boolean;
}

export interface DriveItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  accent: 'cobalt' | 'cyan' | 'indigo';
  icon: 'cpu' | 'trending' | 'sparkles';
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'award' | 'leadership' | 'event' | 'volunteer' | 'training';
  categoryLabel: string;
  roleOrNote: string;
  certificateNumber?: string;
  previewImage: string;
  fileUrl: string;
  fileType: 'pdf' | 'image';
}

export interface ContactInfoItem {
  id: 'email' | 'whatsapp' | 'instagram' | 'linkedin' | 'github';
  label: string;
  value: string;
  href: string;
  isPlaceholder: boolean;
}

export const PROFILE = {
  initials: 'AR',
  name: 'Abdul Rohman',
  kicker: 'Hello, welcome to my portfolio',
  headline: 'Building Ideas Into Digital Experiences.',
  heroDescription:
    'Halo! Saya Abdul Rohman, mahasiswa Sistem Informasi yang memiliki ketertarikan pada teknologi, sistem informasi, digital business, creative development, dan pengembangan solusi digital.',
  location: 'Based in Jakarta, Indonesia',
  roleLine: 'Information Systems Student',
  focusLine: 'Creative & Technology Enthusiast',
  defaultPortrait: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.47.14_9a73f86e.jpeg',
  portraitAlt: 'Foto profil Abdul Rohman',
  aboutParagraphs: [
    'Perkenalkan, saya Abdul Rohman. Saya merupakan mahasiswa Sistem Informasi di Sekolah Tinggi Teknologi Terpadu Nurul Fikri (STT-NF).',
    'Saya memiliki ketertarikan terhadap perkembangan teknologi digital, sistem informasi, pengembangan bisnis, desain, serta bagaimana teknologi dapat digunakan untuk menciptakan solusi yang memberikan manfaat bagi banyak orang.',
    'Saya senang mempelajari hal-hal baru, bekerja sama dalam tim, mengikuti kegiatan organisasi, dan mengembangkan kemampuan melalui berbagai pengalaman.',
  ],
  facts: [
    { label: 'Nama', value: 'Abdul Rohman' },
    { label: 'Pendidikan', value: 'S1 Sistem Informasi' },
    { label: 'Kampus', value: 'STT Terpadu Nurul Fikri' },
    { label: 'Domisili', value: 'Pluit, Jakarta Utara' },
    { label: 'Hobi', value: 'Renang dan Bulutangkis' },
    {
      label: 'Interest',
      value: 'Information Systems, Technology, UI/UX, Web Development',
    },
  ] as ProfileFact[],
  anchorHighlights: [
    { label: 'Domisili', value: 'Jakarta, Indonesia' },
    { label: 'Program Studi', value: 'S1 Sistem Informasi' },
    { label: 'Institusi', value: 'STT Terpadu Nurul Fikri' },
    { label: 'Fokus Karya', value: 'Web, Data & Kreatif' },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    id: 'stt-nf',
    period: 'Saat Ini',
    level: 'Universitas',
    institution: 'STT Terpadu Nurul Fikri',
    program: 'Program Studi S1 Sistem Informasi',
    description:
      'Mempelajari integrasi sistem informasi, pengembangan teknologi web, basis data, UI/UX, analisis data, serta pengelolaan solusi digital untuk kebutuhan bisnis.',
  },
  {
    id: 'sma-alhunafa',
    period: 'Pendidikan Menengah Atas',
    level: 'Sekolah Menengah Atas',
    institution: 'Pondok Pesantren Tahfidz Alhunafa Boarding School',
    description:
      'Membangun kedisiplinan, kepemimpinan organisasi sebagai Ketua Keamanan OSIS, serta keseimbangan antara pendidikan akademik dan pembinaan karakter.',
  },
  {
    id: 'smp-alhunafa',
    period: 'Pendidikan Menengah Pertama',
    level: 'Sekolah Menengah Pertama',
    institution: 'Pondok Pesantren Tahfidz Alhunafa Boarding School',
    description:
      'Menumbuhkan kemandirian, kerja sama tim, dan dasar pengembangan diri di lingkungan pendidikan berasrama.',
  },
  {
    id: 'sdn-rambatan',
    period: 'Pendidikan Dasar',
    level: 'Sekolah Dasar',
    institution: 'SDN Rambatan Kulon 2',
    description:
      'Fondasi awal pendidikan akademik, rasa ingin tahu terhadap berbagai bidang, dan pembentukan nilai tanggung jawab.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'mc-event',
    role: 'Master of Ceremonies (MC)',
    organization: 'Event Kampus & Luar Kampus',
    period: '1 Tahun',
    category: 'Public Speaking',
    description:
      'Memandu jalannya berbagai acara kampus maupun luar kampus dengan komunikasi yang komunikatif, terstruktur, dan mampu menjaga antusiasme audiens.',
    icon: 'mic',
  },
  {
    id: 'ketua-peraq',
    role: 'Ketua Organisasi',
    organization: 'PERAQ (Pegang Erat Quran Mu)',
    period: '1 Tahun',
    category: 'Kepemimpinan',
    description:
      'Memimpin kepengurusan, menyusun arah program pembinaan, serta mengoordinasikan kolaborasi anggota organisasi PERAQ (Pegang Erat Quran Mu).',
    icon: 'crown',
  },
  {
    id: 'po-bizcourse',
    role: 'Project Officer',
    organization: 'BizCourse 1 & 2',
    period: '1 Tahun',
    category: 'Manajemen Proyek',
    description:
      'Bertanggung jawab memimpin perencanaan, penyusunan konsep, koordinasi lintas divisi, hingga eksekusi rangkaian acara BizCourse 1 dan BizCourse 2.',
    icon: 'rocket',
  },
  {
    id: 'duta-quran',
    role: 'Brand Ambassador',
    organization: 'DutaQuran Indonesia',
    period: '1 Tahun',
    category: 'Representasi & Komunikasi',
    description:
      'Memiliki pengalaman sebagai representasi dan ambassador yang mendukung kegiatan serta penyampaian informasi organisasi.',
    icon: 'megaphone',
  },
  {
    id: 'osis-security',
    role: 'Ketua Keamanan OSIS',
    organization: 'Organisasi Siswa Intra Sekolah',
    period: '3 Tahun',
    category: 'Kepemimpinan',
    description:
      'Memiliki pengalaman dalam organisasi sekolah selama tiga tahun, khususnya dalam koordinasi, kedisiplinan, tanggung jawab, dan kepemimpinan.',
    icon: 'shield',
  },
  {
    id: 'bizclub',
    role: 'Staff Event',
    organization: 'UKM BIZCLUB',
    period: '1 Tahun',
    category: 'Manajemen Acara',
    description:
      'Berpartisipasi dalam kegiatan organisasi kampus, khususnya dalam persiapan dan pelaksanaan event.',
    icon: 'calendar',
  },
  {
    id: 'lppm',
    role: 'Volunteer',
    organization: 'LPPM Kampus',
    period: '1 Tahun',
    category: 'Pengabdian Masyarakat',
    description:
      'Berpartisipasi dalam kegiatan sosial dan pengabdian masyarakat yang diselenggarakan kampus.',
    icon: 'heart',
  },
  {
    id: 'cianjur',
    role: 'Volunteer',
    organization: 'Kegiatan Sosial Cianjur',
    period: '1 Tahun',
    category: 'Kemanusiaan',
    description:
      'Terlibat dalam kegiatan sukarelawan dan membantu masyarakat secara langsung di lapangan.',
    icon: 'hands',
  },
  {
    id: 'tpa-bekasi',
    role: 'Pengajar TPA',
    organization: 'Bekasi',
    period: '1 Tahun',
    category: 'Pendidikan',
    description:
      'Memiliki pengalaman mengajar dan membantu kegiatan pendidikan keagamaan.',
    icon: 'book',
  },
];

export const SKILL_CATEGORIES: SkillCategoryMeta[] = [
  {
    key: 'technical',
    label: 'Vibe Coding',
    shortLabel: 'Vibe Coding',
    summary:
      'Vibe coding dalam pengembangan aplikasi web dan pengelolaan basis data.',
  },
  {
    key: 'design',
    label: 'Design & Creative',
    shortLabel: 'Design',
    summary:
      'Desainer tingkat menengah dalam perancangan antarmuka, visual branding, dan eksplorasi kreatif.',
  },
  {
    key: 'data',
    label: 'Data Analysis & HR Tools',
    shortLabel: 'Data & HR',
    summary:
      'Analisis data dengan Microsoft Excel tingkat menengah serta pengoperasian sistem web OrangeHRM.',
  },
  {
    key: 'business',
    label: 'Business & Management',
    shortLabel: 'Business',
    summary: 'Strategi bisnis digital, pemasaran, serta koordinasi proyek.',
  },
  {
    key: 'soft',
    label: 'Soft Skills',
    shortLabel: 'Soft Skills',
    summary: 'Kepemimpinan, komunikasi efektif, dan kolaborasi lintas tim.',
  },
];

export const INITIAL_SKILLS: SkillItem[] = [
  // Vibe Coding
  { id: 'html', name: 'HTML', category: 'technical', description: 'Struktur semantik & aksesibilitas web.', level: null },
  { id: 'css', name: 'CSS', category: 'technical', description: 'Layout responsif, Grid, Flexbox & styling.', level: null },
  { id: 'javascript', name: 'JavaScript', category: 'technical', description: 'Interaktivitas & logika sisi klien.', level: null },
  { id: 'php', name: 'PHP', category: 'technical', description: 'Pengembangan backend & logika server.', level: null },
  { id: 'mysql', name: 'MySQL', category: 'technical', description: 'Perancangan & pengelolaan basis data relasional.', level: null },
  { id: 'bootstrap', name: 'Bootstrap', category: 'technical', description: 'Prototyping UI responsif cepat.', level: null },
  { id: 'laravel', name: 'Laravel', category: 'technical', description: 'Framework PHP untuk aplikasi web terstruktur.', level: null },

  // Design & Creative
  { id: 'uiux', name: 'UI/UX Design', category: 'design', description: 'Perancangan alur dan antarmuka yang jelas.', level: null },
  { id: 'canva', name: 'Canva', category: 'design', description: 'Desain konten publikasi & materi visual.', level: null },
  { id: 'figma', name: 'Figma', category: 'design', description: 'Wireframing, sistem desain & prototipe.', level: null },
  { id: 'graphic', name: 'Graphic Design', category: 'design', description: 'Komposisi visual, tipografi & identitas.', level: null },
  { id: 'creative', name: 'Creative Thinking', category: 'design', description: 'Eksplorasi konsep dan solusi segar.', level: null },

  // Data Analysis & HR Tools
  { id: 'data-analysis', name: 'Data Analysis', category: 'data', description: 'Mengolah dan membaca data untuk mendukung keputusan bisnis.', level: null },
  { id: 'excel', name: 'Microsoft Excel', category: 'data', description: 'Ahli Excel tingkat menengah: Function, PivotTable & PowerQuery.', level: null },
  { id: 'orangehrm', name: 'OrangeHRM', category: 'data', description: 'Mampu mengoperasikan web OrangeHRM untuk administrasi SDM.', level: null },

  // Business & Management
  { id: 'digital-business', name: 'Digital Business', category: 'business', description: 'Pengembangan model & inovasi bisnis digital.', level: null },
  { id: 'digital-marketing', name: 'Digital Marketing', category: 'business', description: 'Strategi komunikasi & jangkauan audiens.', level: null },
  { id: 'business-strategy', name: 'Business Strategy', category: 'business', description: 'Pemetaan peluang dan arah pertumbuhan.', level: null },
  { id: 'project-mgmt', name: 'Project Management', category: 'business', description: 'Perencanaan tahapan dan koordinasi eksekusi.', level: null },
  { id: 'team-collab', name: 'Team Collaboration', category: 'business', description: 'Sinergi kerja efektif bersama lintas peran.', level: null },

  // Soft Skills
  { id: 'leadership', name: 'Leadership', category: 'soft', description: 'Pengalaman memimpin dan menjaga kedisiplinan tim.', level: null },
  { id: 'communication', name: 'Communication', category: 'soft', description: 'Penyampaian gagasan secara runtut dan jelas.', level: null },
  { id: 'problem-solving', name: 'Problem Solving', category: 'soft', description: 'Analisis kendala dan pencarian solusi praktis.', level: null },
  { id: 'time-mgmt', name: 'Time Management', category: 'soft', description: 'Mengatur prioritas kuliah, organisasi & proyek.', level: null },
  { id: 'teamwork', name: 'Teamwork', category: 'soft', description: 'Bekerja bersama untuk mencapai tujuan bersama.', level: null },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'personal-portfolio',
    number: '01',
    title: 'Personal Portfolio Website',
    category: 'Web Development',
    year: '2026',
    shortDescription:
      'Website portfolio personal untuk menampilkan identitas, pengalaman, keterampilan, dan perjalanan profesional.',
    fullDescription:
      'Dirancang dengan memadukan estetika modern minimalis, nuansa futuristik bernuansa biru midnight, serta garis topografi halus. Dibangun secara modular menggunakan React, TypeScript, Tailwind CSS, dan Framer Motion agar mudah dikembangkan dan diperbarui.',
    highlights: [
      'Arsitektur berbasis komponen yang rapi dan mudah diedit',
      'Navigasi floating glass dengan indikator aktif halus',
      'Slot foto profil dan thumbnail proyek yang dapat diganti',
      'Responsif penuh dari layar smartphone hingga desktop lebar',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    image: '/src/assets/images/project_portfolio_concept_1798551519946.jpg',
    imageAlt: 'Concept artwork representing minimalist web portfolio architecture',
    visualNote: 'Visual konseptual sementara — dapat diganti dengan tangkapan layar proyek asli.',
    githubUrl: 'https://github.com/username/personal-portfolio',
    liveDemoUrl: '#home',
    featured: true,
  },
  {
    id: 'coffee-shop-system',
    number: '02',
    title: 'Coffee Shop Management System',
    category: 'Web Application',
    year: 'Editable',
    shortDescription:
      'Pengembangan aplikasi manajemen coffee shop yang mencakup pengelolaan produk, transaksi, dan operasional.',
    fullDescription:
      'Eksplorasi pengembangan sistem aplikasi web untuk membantu alur kerja kedai kopi secara terstruktur, mulai dari katalog produk, pencatatan transaksi pesanan, hingga pemantauan data operasional harian menggunakan basis data relasional.',
    highlights: [
      'Struktur katalog menu dan manajemen kategori produk',
      'Alur pencatatan transaksi dan riwayat pesanan terpusat',
      'Skema basis data relasional berbasis MySQL',
      'Antarmuka manajemen yang bersih dan mudah dipahami',
    ],
    technologies: ['PHP', 'Laravel', 'MySQL', 'Bootstrap'],
    image: '/src/assets/images/project_coffee_concept_1798551520842.jpg',
    imageAlt: 'Minimalist studio still life concept representing coffee shop management system',
    visualNote: 'Visual konseptual sementara — dapat diganti dengan tangkapan layar sistem asli.',
    githubUrl: 'https://github.com/username/coffee-shop-management',
    liveDemoUrl: '#',
    featured: false,
  },
  {
    id: 'digital-business-project',
    number: '03',
    title: 'Digital Business Project',
    category: 'Digital Business',
    year: 'Editable',
    shortDescription:
      'Project eksplorasi pengembangan ide bisnis, strategi digital, dan pemanfaatan teknologi.',
    fullDescription:
      'Proyek akademik dan eksplorasi bisnis yang berfokus pada perumusan nilai tambah produk, analisis audiens target, strategi pemasaran digital, serta pemanfaatan kanal teknologi untuk membangun model bisnis yang relevan dan berkelanjutan.',
    highlights: [
      'Perumusan konsep bisnis dan identifikasi peluang pasar',
      'Penyusunan strategi komunikasi dan kanal digital',
      'Perancangan prototipe identitas serta materi presentasi',
      'Evaluasi alur pengalaman pelanggan secara menyeluruh',
    ],
    technologies: ['Digital Strategy', 'Figma', 'Canva', 'Market Analysis'],
    image: '/src/assets/images/project_business_concept_1798551520871.jpg',
    imageAlt: 'Abstract smoked glass architectural concept representing digital business growth',
    visualNote: 'Visual konseptual sementara — dapat diganti dengan deck atau studi kasus asli.',
    githubUrl: '#',
    liveDemoUrl: '#',
    featured: false,
  },
  {
    id: 'event-creative-campaign',
    number: '04',
    title: 'Event & Creative Campaign',
    category: 'Event Management',
    year: 'Editable',
    shortDescription:
      'Pengalaman dalam perencanaan kegiatan, pengembangan konsep acara, branding, dan publikasi.',
    fullDescription:
      'Dokumentasi pengalaman keterlibatan dalam perencanaan serta pelaksanaan acara organisasi, mulai dari penyusunan konsep kreatif, koordinasi teknis antar divisi, pengembangan arah visual publikasi, hingga komunikasi dengan peserta.',
    highlights: [
      'Pengembangan konsep tema acara dan susunan agenda',
      'Koordinasi tim lintas divisi sebelum dan saat acara',
      'Perancangan materi publikasi digital yang konsisten',
      'Pendampingan operasional untuk kelancaran pelaksanaan',
    ],
    technologies: ['Event Planning', 'Creative Direction', 'Canva', 'Teamwork'],
    image: '/src/assets/images/project_campaign_concept_1798551520146.jpg',
    imageAlt: 'Architectural stage lighting beams concept representing event management and campaign',
    visualNote: 'Visual konseptual sementara — dapat diganti dengan dokumentasi acara asli.',
    githubUrl: '#',
    liveDemoUrl: '#',
    featured: true,
  },
];

export const DRIVES: DriveItem[] = [
  {
    id: 'technology',
    index: '01',
    title: 'Technology',
    subtitle: 'Web & Digital Solutions',
    description:
      'Ketertarikan pada perkembangan teknologi dan pengembangan solusi digital.',
    accent: 'cobalt',
    icon: 'cpu',
  },
  {
    id: 'business',
    index: '02',
    title: 'Business',
    subtitle: 'Strategy & Opportunities',
    description:
      'Ketertarikan dalam membangun ide bisnis, memahami pasar, dan menciptakan peluang.',
    accent: 'cyan',
    icon: 'trending',
  },
  {
    id: 'creativity',
    index: '03',
    title: 'Creativity',
    subtitle: 'Design & Experience',
    description:
      'Ketertarikan dalam mengeksplorasi ide, desain, dan pengalaman digital yang menarik.',
    accent: 'indigo',
    icon: 'sparkles',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-mtq-juara1',
    title: 'Juara I — Musabaqah Tilawatil Qur’an (MTQ)',
    issuer: 'Muslim Scholar Festival 2026 · Duta Qur’an Indonesia',
    date: '14–17 Juni 2026',
    category: 'award',
    categoryLabel: 'Award',
    roleOrNote: 'Juara I lomba MTQ tingkat festival',
    certificateNumber: '001/MSF/01/06/YATARISMAHU/26',
    previewImage: '/assets/aistudio/IMG_4432_d88473c1.PNG',
    fileUrl: '/assets/aistudio/IMG_4432_d88473c1.PNG',
    fileType: 'image',
  },
  {
    id: 'cert-bizcourse-po',
    title: 'Bizcourse — “Perfume Era: Spill the Problems, Spray the Solutions!”',
    issuer: 'STT-NF & UKM Bizclub',
    date: '2026',
    category: 'leadership',
    categoryLabel: 'Leadership',
    roleOrNote: 'Project Officer',
    previewImage: '/assets/certificates/bizcourse_po.png',
    fileUrl: '/assets/aistudio/Abdul_Rohman_PO_4363c7dd.pdf',
    fileType: 'pdf',
  },
  {
    id: 'cert-peraq-batch1',
    title: 'PERAQ: Pegang Erat Qur’anmu Batch 1',
    issuer: 'Duta Qur’an Indonesia · Rumah Tahfidz Bani Nur Falah',
    date: '26 Juli 2026',
    category: 'volunteer',
    categoryLabel: 'Volunteer',
    roleOrNote: 'Volunteer & Ketua Panitia PERAQ',
    certificateNumber: '004/01/DUTAQU/PERAQ/2026',
    previewImage: '/assets/aistudio/abdul_rohman_084f6d20.png',
    fileUrl: '/assets/aistudio/abdul_rohman_084f6d20.png',
    fileType: 'image',
  },
  {
    id: 'cert-bem-mengabdi',
    title: 'BEM Mengabdi 2026–2027',
    issuer: 'Departemen Sosial Masyarakat BEM STT-NF',
    date: '2026–2027',
    category: 'volunteer',
    categoryLabel: 'Volunteer',
    roleOrNote: 'Sertifikat Kontribusi Sosial Masyarakat',
    previewImage: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.41.17_0a4b987d.jpeg',
    fileUrl: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.41.17_0a4b987d.jpeg',
    fileType: 'image',
  },
  {
    id: 'cert-biztrip',
    title: 'BizTrip — Exploring Snack Industry',
    issuer: 'PT Indofood Fortuna Makmur · STT-NF & Bizclub',
    date: '14 Juli 2026',
    category: 'event',
    categoryLabel: 'Event',
    roleOrNote: 'Panitia Acara Kunjungan Industri',
    previewImage: '/assets/certificates/biztrip.png',
    fileUrl: '/assets/aistudio/Abdul_Rohman_Biztrip_b99c3656.pdf',
    fileType: 'pdf',
  },
  {
    id: 'cert-sekolah-mentor',
    title: 'Sekolah Mentor untuk Mahasiswa',
    issuer: 'BKPK · STT Terpadu Nurul Fikri',
    date: '29–30 Agustus 2026',
    category: 'leadership',
    categoryLabel: 'Leadership',
    roleOrNote: 'Sertifikat Penghargaan Partisipasi & Kontribusi',
    previewImage: '/assets/certificates/sekolah_mentor.png',
    fileUrl: '/assets/aistudio/Abdul_Rohman_3e15527a.pdf',
    fileType: 'pdf',
  },
  {
    id: 'cert-webinar-excel',
    title: 'Webinar Microsoft Excel — “Fast Track Paham Excel”',
    issuer: 'Miraxcell',
    date: '6 Desember 2026',
    category: 'training',
    categoryLabel: 'Training',
    roleOrNote: 'Materi: Function, PivotTable, dan PowerQuery',
    previewImage: '/assets/certificates/webinar_excel.png',
    fileUrl: '/assets/aistudio/Sertifikat_Exceel_b888a4af.pdf',
    fileType: 'pdf',
  },
];

/**
 * Contact details for Abdul Rohman.
 */
export const CONTACT_INFO: ContactInfoItem[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'abdull81737@gmail.com',
    href: 'mailto:abdull81737@gmail.com',
    isPlaceholder: false,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '089526593788',
    href: 'https://wa.me/6289526593788',
    isPlaceholder: false,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@wirodra',
    href: 'https://instagram.com/wirodra',
    isPlaceholder: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/abdul-rohman-0a6672345',
    href: 'https://www.linkedin.com/in/abdul-rohman-0a6672345?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    isPlaceholder: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/0110125075-oss',
    href: 'https://github.com/0110125075-oss',
    isPlaceholder: false,
  },
];
