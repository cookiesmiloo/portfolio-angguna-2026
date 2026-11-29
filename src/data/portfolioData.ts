
// ==========================================
// PORTFOLIO DATA - ANGGUNA TAFA IDA
// ==========================================

// PROJECT
export type Project = {
  title: string;
  category: string;
  year?: string;
  image: string;
  imageAlt: string;
  description: string;
  role: string;
  tools: string[];
  duration?: string;
  concept?: boolean;
  details: string[];

  // Tambahan dokumentasi
  documentation?: {
    image: string;
    imageAlt: string;
  }[];
};


// SOCIAL MEDIA
export type SocialLink = {
  label: string;
  value: string;
  href: string;
};

// DESIGN PROCESS
export type DesignProcess = {
  title: string;
  description: string;
};

// EXPERIENCE
export type Experience = {
  title: string;
  organization: string;
  period?: string;
  responsibilities?: string[];
  description?: string;
};

// EDUCATION
export type Education = {
  institution: string;
  degree: string;
  major: string;
  gpa?: string;
  period?: string;
  description?: string;
};

// CERTIFICATION
export interface Certification {
  title: string;
  organization: string;
  issueDate?: string;
  certificateNumber?: string;
  validUntil?: string;
  category?: string;
  image?: string;
  credentialUrl?: string;
}


// SPECIALIZATION & TECH STACK
export type TechStackCategory = {
  title: string;
  icon: string;
  skills: string[];
};

// PROFESSIONAL CONTRIBUTION
export type ProfessionalContribution = {
  title: string;
  description: string;
};

// MAIN PORTFOLIO DATA
export type PortfolioData = {
  name: string;
  role: string;
  profileImage: string;
  profileImageAlt: string;
  introduction: string;
  about: string;
  email?: string;

  designApproach: DesignProcess[];

  skills: string[];
  tools: string[];

  techStack: TechStackCategory[];
  professionalContributions: ProfessionalContribution[];

  experiences: Experience[];
  organizationalExperience: Experience[];

  education: Education[];
  certifications: Certification[];

  projects: Project[];
  socialLinks: SocialLink[];
};

// ==========================================
// PORTFOLIO CONTENT
// ==========================================

export const portfolioData = {
  // ----------------------------------------
  // PROFILE
  // ----------------------------------------

  name: "Angguna Tafa Ida",

  role: "UI/UX Designer",

  profileImage: "/assets/foto.angguna.jpeg",

  profileImageAlt: "Foto profil Angguna Tafa Ida",

  introduction:
    "lulusan D3 Teknik Informatika Politeknik Negeri Semarang (2023–2026) dengan pengalaman merancang antarmuka aplikasi mobile dan web menggunakan Figma, serta aktif mengeksplorasi workflow desain berbasis AI.",
  about:
    "Saya Angguna Tafa Ida lulusan D3 Teknik Informatika Politeknik Negeri Semarang, yang berfokus pada UI/UX Design dan pengembangan produk digital. Berpengalaman sebagai UI/UX Design Intern di PT Nusantara Global Inovasi, terlibat dalam perancangan antarmuka aplikasi eTicketing dan Passenger Information System (PIS) serta pengembangan prototype di Figma. Selama perkuliahan, saya mengerjakan berbagai proyek desain aplikasi mobile dan website, mulai dari riset pengguna hingga desain antarmuka. Saat ini, saya juga mengeksplorasi workflow desain berbasis AI, mulai dari menyusun product requirements hingga menghasilkan prototype fungsional dengan Figma Agent, untuk mempercepat proses desain tanpa mengesampingkan kebutuhan pengguna. Pengalaman berorganisasi di Himpunan Mahasiswa Elektro turut membentuk kemampuan komunikasi, kolaborasi, dan pemecahan masalah. Saya antusias untuk terus belajar dan menciptakan solusi digital yang fungsional, intuitif, dan berorientasi pada pengguna.",

  email: "anggunatafaida10@gmail.com",

  // ----------------------------------------
  // DESIGN PROCESS
  // ----------------------------------------

  designApproach: [
    {
      title: "Research dan Discovery",
      description:
        "Memahami kebutuhan, masalah pengguna, tujuan bisnis, serta menganalisis pasar dan kompetitor untuk menemukan peluang dan menentukan solusi yang tepat.",
    },
    {
      title: "Wireframing",
      description:
        "Menyusun kerangka dan alur produk melalui wireframe low-fidelity untuk memastikan struktur, navigasi, dan pengalaman pengguna sebelum masuk ke tahap visual.",
    },
    {
      title: "UI Design",
      description:
        "Mengembangkan wireframe menjadi desain antarmuka yang menarik, konsisten, dan mudah digunakan dengan menerapkan design principles, usability, serta accessibility.",
    },
    {
      title: "Prototyping",
      description:
        "Membuat prototype interaktif untuk menggambarkan alur dan interaksi produk, sekaligus mempermudah komunikasi ide dengan stakeholder dan developer.",
    },
    {
      title: "Testing dan Evaluation",
      description:
        "Menguji desain melalui usability testing dan feedback pengguna untuk mengevaluasi pengalaman, menemukan kendala, serta melakukan perbaikan agar solusi semakin optimal.",
    },
  ] satisfies DesignProcess[],

  // ----------------------------------------
  // SKILLS
  // ----------------------------------------

  skills: [
    "UX Research",
    "User Flow",
    "Information Architecture",
    "Wireframing",
    "Prototyping",
    "UI Design",
    "Responsive Design",
    "Design Systems",
    "Developer Handoff",
  ],

  // ----------------------------------------
  // TOOLS & TECHNOLOGIES
  // ----------------------------------------

  tools: [
    "Figma",
    "Unity",
    "VS Code",
    "Canva",
    "CapCut",
    "HTML",
    "CSS",
    "JavaScript",
  ],

  // ----------------------------------------
  // SPECIALIZATION & TECH STACK
  // ----------------------------------------

  techStack: [
    {
      title: "UI/UX Design",
      icon: "design",
      skills: [
        "UI Design",
        "UX Design",
        "Wireframing",
        "Prototyping",
        "Design Systems",
        "Responsive Design",
      ],
    },
    {
      title: "UX Research & Strategy",
      icon: "research",
      skills: [
        "UX Research",
        "User Flow",
        "Information Architecture",
        "Human-Centered Design",
        "User Experience",
      ],
    },
    {
      title: "Pemahaman Frontend",
      icon: "code",
      skills: [
        "HTML",
        "CSS",
        "JavaScript Dasar",
      ],
    },
    {
      title: "Design Tools & Workflow",
      icon: "tools",
      skills: [
        "Figma",
        "Figma Agent (AI-Assisted Design)",
        "Visual Studio Code",
        "Canva",
        "CapCut",
      ],
    },
  ] satisfies TechStackCategory[],

  // ----------------------------------------
  // PROFESSIONAL CONTRIBUTIONS
  // ----------------------------------------

  professionalContributions: [
    {
      title: "Design UI/UX Aplikasi Digital",
      description:
        "Terlibat dalam perancangan dan penyempurnaan antarmuka aplikasi eTicketing dan Passenger Information System (PIS) selama magang di PT Nusantara Global Inovasi.",
    },
    {
      title: "Wireframe & Prototype",
      description:
        "Merancang wireframe dan prototype interaktif di Figma untuk memvisualisasikan alur pengguna serta membantu tim dalam proses pengembangan produk.",
    },
    {
      title: "Aset Visual Produk",
      description:
        "Membuat banner aplikasi dan aset visual pendukung untuk menyampaikan fitur produk secara jelas sekaligus meningkatkan kualitas tampilan aplikasi.",
    },
    {
      title: "Eksplorasi Desain Berpusat pada Pengguna",
      description:
        "Mengerjakan berbagai proyek desain aplikasi mobile dan website dalam konteks akademik, mencakup user flow, wireframe, desain antarmuka, dan prototype interaktif.",
    },
  ] satisfies ProfessionalContribution[],

  // ----------------------------------------
  // INTERNSHIP EXPERIENCE
  // ----------------------------------------

  experiences: [
    {
      title: "UI/UX Designer Intern",
      organization: "PT Nusantara Global Inovasi",
      period: "Agustus–Desember 2025",
      responsibilities: [
        "Berkontribusi dalam desain dan perbaikan aplikasi eTicketing dan Passenger Information System (PIS), mendukung pengembangan pengalaman digital yang berfokus pada pengguna.",
        "Mendesain banner aplikasi dan aset visual pendukung untuk mengomunikasikan fitur produk serta meningkatkan tampilan visual produk.",
        "Mengembangkan dan menyempurnakan desain UI serta prototipe menggunakan Figma, mendukung eksplorasi desain dan pengembangan produk.",
      ],
    },
  ] satisfies Experience[],

// ----------------------------------------
// ORGANIZATIONAL EXPERIENCE
// ----------------------------------------

  organizationalExperience: [] satisfies Experience[],

// ----------------------------------------
// EDUCATION
// ----------------------------------------

education: [
  {
    institution: "Politeknik Negeri Semarang (POLINES)",
    degree: "D3",
    major: "Teknik Informatika",
    gpa: "3.74",
    period: "2023 - 2026",
    description:
      "Selama menempuh pendidikan vokasi diploma tiga fokus mendalam pada bidang UI/UX Design dan Pemrograman Game. Saya mempelajari perancangan antarmuka aplikasi mobile dan web menggunakan Figma, mulai dari wireframing, UI design, hingga prototyping dengan memperhatikan kebutuhan dan pengalaman pengguna. Selain itu, saya juga mengeksplorasi pengembangan game melalui pemrograman dan implementasi elemen interaktif untuk menciptakan pengalaman digital yang menarik."
  },
] satisfies Education[],

  // ----------------------------------------
  // CERTIFICATIONS
  // ----------------------------------------

      certifications: [] as Certification[],

  // ----------------------------------------
  // PROJECTS
  // ----------------------------------------

  
projects: [

{
  title: "UI/UX Design Dashboard Sistem Pemantauan (Monitoring) Elektrokoagulasi",
  category: "Proyek",
  year: "2026",
  image: "/assets/foto-monitoring1.png",
  imageAlt: "Tampilan antarmuka web dashboard sistem monitoring elektrokoagulasi",

  description:
    "Perancangan UI/UX web dashboard untuk sistem pemantauan (monitoring) elektrokoagulasi yang dirancang untuk menyajikan informasi kualitas air dan parameter kelistrikan dalam satu antarmuka terintegrasi. Dashboard ini menampilkan parameter kualitas air yang meliputi TDS (Total Dissolved Solids), pH, dan kekeruhan (turbidity), serta parameter kelistrikan berupa arus, tegangan, dan daya. Perancangan antarmuka juga mencakup visualisasi grafik tren, riwayat data, status proses pengolahan, serta fitur kendali jarak jauh untuk motor dan pompa, dengan mengutamakan penyajian informasi yang informatif, terstruktur, dan mudah dipahami oleh pengguna.",

  role: "UI/UX Designer",

  tools: [
    "Figma",
    "UI Design",
    "UX Design",
    "Dashboard Design",
    "Data Visualization",
    "Interaction Design",
    "Wireframing",
    "Prototyping"
  ],

  concept: false,

  details: [
    "Dashboard Monitoring => Merancang halaman utama yang menyajikan ringkasan kondisi sistem, status kualitas air, konektivitas perangkat, serta informasi sensor dalam satu tampilan.",

    "Monitoring Kualitas Air => Merancang tampilan informasi parameter pH, TDS (Total Dissolved Solids), dan kekeruhan (turbidity), dilengkapi nilai pengukuran, indikator status, serta rentang parameter normal.",

    "Monitoring Parameter Kelistrikan => Menyusun tampilan informasi parameter kelistrikan berupa arus, tegangan, dan daya agar pengguna dapat memahami kondisi operasional proses elektrokoagulasi.",

    "Visualisasi Grafik Tren => Merancang komponen grafik untuk menyajikan perubahan nilai parameter kualitas air dan kelistrikan agar informasi pengukuran lebih mudah diamati dan dianalisis.",

    "Riwayat Data Monitoring => Merancang antarmuka halaman riwayat untuk menampilkan data pemantauan sebelumnya sehingga pengguna dapat meninjau hasil pengukuran.",

    "Kendali Perangkat => Merancang tampilan kontrol untuk pengoperasian motor dan pompa melalui dashboard, dilengkapi indikator status perangkat.",

    "Monitoring Proses Pengolahan => Merancang visualisasi tahapan proses elektrokoagulasi untuk memberikan gambaran status dan perkembangan proses pengolahan air.",

    "Aktivitas Sistem => Menyusun komponen informasi aktivitas terbaru, status sensor, dan kondisi konektivitas perangkat agar pengguna dapat mengetahui informasi operasional sistem."
  ],

  documentation: [
    {
      image: "/assets/foto-monitoring2.png",
      imageAlt: "Dokumentasi desain UI/UX dashboard sistem monitoring elektrokoagulasi"
    }
  ],
},
  
   {
        title: "IQROTOPIA: Game Edukasi Pengenalan Huruf Hijaiyah Berbasis Interaksi Visual-Spasial dan Asosiasi Objek",
        category: "Tugas Akhir",
        year: "2026",
        image: "/assets/foto-iqrotopia1.png",
        imageAlt: "Tampilan antarmuka permainan edukasi IQROTOPIA",

        description:
          "IQROTOPIA merupakan game edukasi berbasis Android yang dikembangkan secara berkelompok 2 orang untuk membantu anak usia 5–7 tahun mengenal dan mempelajari huruf hijaiyah melalui pengalaman bermain yang interaktif. Pengembangan menggunakan metode Game Development Life Cycle (GDLC) dengan pendekatan visual-spasial dan asosiasi objek hewan. Permainan ini menghadirkan empat mini game, yaitu pengenalan huruf hijaiyah, menulis huruf hijaiyah, kuis edukasi, serta koleksi dan puzzle hewan untuk mendukung proses pembelajaran yang menyenangkan.",

        role: "UI Design & Game Development (Team Project)",

        tools: [
          "Unity 6",
          "Visual Studio Code",
          "C#",
          "Figma",
          "Canva",
          "Game Development Life Cycle (GDLC)",
          "UI Design",
          "Storyboarding",
          "Interaction Design"
        ],

        concept: false,

        details: [
          "Pengenalan Huruf Hijaiyah => Memperkenalkan 28 huruf hijaiyah dasar, enam jenis harakat, pelafalan audio, serta perubahan bentuk huruf pada posisi tunggal, awal, tengah, dan akhir melalui mekanisme drag and drop serta asosiasi ilustrasi hewan dan kosakata bahasa Arab.",

          "Menulis Huruf Hijaiyah => Melatih kemampuan menulis 28 huruf hijaiyah melalui fitur tracing menggunakan sentuhan jari, dilengkapi panduan visual dan empat pilihan warna untuk mendukung koordinasi motorik halus anak.",

          "Kuis Iqrotopia => Menguji pemahaman anak melalui 10 soal pilihan ganda yang diacak dari materi pengenalan dan penulisan huruf hijaiyah, dilengkapi sistem skor dan reward koin untuk meningkatkan motivasi belajar.",

          "Koleksi Hewan Iqrotopia => Menyediakan delapan koleksi hewan yang dapat dibuka menggunakan koin hasil aktivitas belajar, dilengkapi ilustrasi, nama hewan dalam bahasa Arab, dan informasi pendukung pembelajaran.",

          "Puzzle Hewan Iqrotopia => Menghadirkan permainan menyusun potongan gambar hewan berdasarkan ilustrasi contoh untuk melatih kemampuan berpikir dan pengenalan visual anak.",

          "Sistem Reward dan Unlock => Memberikan 10 koin untuk setiap huruf yang berhasil ditulis dan setiap jawaban kuis yang benar. Koin digunakan untuk membuka koleksi hewan dan akses permainan puzzle.",

          "Pengaturan Audio => Menyediakan pengaturan musik latar dan efek suara untuk menyesuaikan pengalaman bermain."
        ],
        documentation: [
        {
          image: "/assets/foto-iqrotopia2.png",
          imageAlt: "Dokumentasi aplikasi Iqrotopia",
        },
      ],
      },

  {
    title: "Perancangan Ulang Desain UI/UX Aplikasi E-Ticketing Trans Jogja Berbasis Android Pada Perangkat EDC (Electronic Data Capture)",
    category: "UI/UX Design",
    year: "2025",
    image: "/assets/foto-transjogja1.png",
    imageAlt:
      "Tampilan aplikasi e-ticketing Trans Jogja untuk perangkat Android EDC",
    description:
      "Proyek ini berfokus pada perancangan ulang UI/UX aplikasi e-ticketing Trans Jogja berbasis Android yang digunakan pada perangkat EDC (Electronic Data Capture). Perancangan dilakukan menggunakan framework Double Diamond melalui tahapan user research, identifikasi masalah, pengembangan solusi, hingga menghasilkan desain akhir. Dengan pendekatan Atomic Design, proyek ini bertujuan untuk menstandarisasi sistem e-ticketing, menyederhanakan tampilan dan navigasi, serta mengintegrasikan fitur dengan fungsi serupa. Selain itu, penambahan fitur pencarian pada Dashboard diharapkan dapat memudahkan petugas dalam menemukan fitur yang dibutuhkan dan meningkatkan kenyamanan penggunaan aplikasi.",
    role: "UI/UX Design Intern",
   tools: [
            "Figma",
            "Iconify",
            "Trace Image",
            "Microsoft Edge",
            "Double Diamond",
            "Atomic Design",
            "UI Design",
            "Wireframing",
            "Prototyping"
          ],
    details: [
      "Standardisasi Antarmuka => Menyatukan tampilan sistem e-ticketing EDC agar lebih konsisten dan terstruktur.",
      "Dashboard Terintegrasi => Menyediakan akses ke berbagai fitur operasional, pengaturan perangkat, profil pengguna, dan informasi layanan.",
      "Pencatatan Transaksi Awal (PTA) => Mendukung proses transaksi melalui fitur metode pembayaran, manifest penumpang, dan Lembar Muatan Bus (LMB).",
      "Pencatatan Transaksi Selesai (PTS) => Menyediakan fitur top up, informasi kartu, pembuatan kartu baru, dan penggantian kartu.",
      "Fitur Pencarian => Memudahkan petugas menemukan fitur yang dibutuhkan melalui kolom pencarian pada Dashboard.",
      "Antarmuka Sederhana => Mengutamakan tampilan yang lebih simpel, navigasi yang jelas, dan kemudahan penggunaan bagi petugas."
    ],

    documentation: [
  {
    image: "/assets/foto-transjogja2.png",
    imageAlt: "Dokumentasi desain antarmuka aplikasi e-ticketing Trans Jogja",
  },
],
      
    },

    {
      title: "BannerApp eNotaris",
      category: "Promotional Design",
      year: "2025",
      image: "/assets/foto-notaris1.png",
      imageAlt: "Desain banner promosi aplikasi eNotaris untuk Google Play Store",
      description:
        "Perancangan banner promosi aplikasi eNotaris untuk Google Play Store yang bertujuan memperkenalkan fitur dan manfaat aplikasi kepada calon pengguna. Desain menggabungkan visual antarmuka aplikasi, informasi fitur utama, serta warna biru yang konsisten untuk menciptakan tampilan profesional, modern, dan informatif.",
      role: "UI/UX Design Intern",
      tools: ["Figma", "Visual Design", "Layout Design"],
      concept: true,
      details: [
        "Merancang banner promosi aplikasi eNotaris untuk kebutuhan Google Play Store.",
        "Menggabungkan tampilan antarmuka aplikasi dengan informasi fitur dan manfaat produk.",
        "Menerapkan konsistensi warna dan elemen visual untuk memperkuat identitas aplikasi."
      ],

       documentation: [
  {
    image: "/assets/foto-notaris2.png",
    imageAlt: "Dokumentasi desain banner aplikasi eNotaris",
  },
],
    },

    {
      title: "Project Base Learning - LibroMate (Library Administration Application)",
      category: "Mobile Application",
      year: "2024",
      image: "/assets/foto-libromate1.png",
      imageAlt: "Tampilan antarmuka aplikasi perpustakaan LibroMate",
      description:
        "LibroMate merupakan aplikasi perpustakaan berbasis Android yang dirancang untuk mendukung administrasi Perpustakaan Politeknik Negeri Semarang dalam menggantikan proses pengelolaan data secara konvensional. Aplikasi ini bertujuan untuk mempermudah pencatatan dan pembaruan data, mempercepat akses informasi buku dan jurnal, serta meningkatkan efisiensi pelayanan operasional perpustakaan melalui sistem digital.",
      role: "UI/UX & Design Support",
      tools: [
        "Figma",
        "UI Design",
        "Design Reference",
        "Interface Refinement",
        "Visual Documentation"
      ],
      concept: true,
      details: [
        "Digital Library Administration => Mendukung proses administrasi perpustakaan melalui pengelolaan data buku dan jurnal secara digital.",

        "Data Management => Mempermudah pencatatan dan pembaruan data perpustakaan untuk mendukung pengelolaan informasi yang lebih terstruktur.",

        "Information Accessibility => Mendukung kemudahan akses informasi koleksi buku dan jurnal bagi pengguna.",

        "UI Design Support => Membantu mencari referensi desain antarmuka serta memberikan masukan dalam proses revisi dan penyempurnaan tampilan aplikasi.",

        "Visual Documentation => Mendukung pembuatan materi presentasi dan dokumentasi visual sebagai bagian dari penyampaian hasil proyek."
      
        ],
        documentation: [
        {
          image: "/assets/foto-libromate2.png",
          imageAlt: "Dokumentasi aplikasi LibroMate",
        },
      ],
    },

    {
      title: "Tugas Besar UI/UX Design AdefanFoods",
      category: "Mobile Application",
      year: "2024",
      image: "/assets/foto-adefanfoods1.png",
      imageAlt: "Tampilan antarmuka aplikasi pemesanan makanan AdefanFoods",
      description:
        "AdefanFoods merupakan proyek perancangan UI/UX aplikasi pemesanan makanan berbasis mobile yang dikembangkan sebagai tugas besar untuk menerapkan prinsip desain antarmuka dan pengalaman pengguna. Perancangan berfokus pada kemudahan pengguna dalam menemukan dan memilih menu makanan, menyederhanakan alur pemesanan hingga pembayaran, serta menyediakan akses ke riwayat pesanan dan informasi akun melalui antarmuka yang konsisten, intuitif, dan mudah digunakan.",
      role: "UI/UX Designer",
      tools: ["Figma",
              "UI Design",
              "User Flow",
              "Wireframing",
              "Prototyping"
            ],
      concept: true,
      details: [
        "Menu Makanan => Menyediakan tampilan daftar menu untuk memudahkan pengguna menemukan dan memilih makanan sesuai kebutuhan.",

        "Alur Pemesanan => Merancang alur pemesanan makanan hingga proses pembayaran agar lebih sederhana dan mudah dipahami.",

        "Riwayat Pesanan => Menyediakan halaman riwayat untuk membantu pengguna melihat informasi pesanan sebelumnya.",

        "Profil Pengguna => Menyediakan halaman informasi akun untuk memudahkan pengguna mengakses data profil.",

        "Konsistensi Antarmuka => Menerapkan tata letak dan elemen visual yang konsisten untuk menciptakan pengalaman penggunaan yang intuitif dan nyaman.",
      ],
      documentation: [
        {
          image: "/assets/foto-adefanfoods2.png",
          imageAlt: "Dokumentasi aplikasi AdefanFoods",
        },
      ],
    },

    {
      title: "Tugas Besar UI/UX Design Elizabeth Website",
      category: "Website Design",
      year: "2024",
      image: "/assets/foto-webelizabeth1.png",
      imageAlt: "Desain antarmuka website e-commerce Elizabeth",
      description:
        "Perancangan UI/UX website e-commerce Elizabeth dengan mempertimbangkan kebutuhan user persona ibu rumah tangga serta mengoptimalkan tipografi untuk meningkatkan keterbacaan dan kenyamanan pengguna.",
      role: "UI/UX Designer",
      tools: [ "Figma",
               "User Persona",
               "User Flow",
               "UI Design",
               "Typography",
               "Jost Font"
      ],
      concept: true,
      details: [
        "Pengembangan konsep dan antarmuka website e-commerce berdasarkan user persona ibu rumah tangga.",
        "Pemilihan font Jost dan penyesuaian ukuran teks untuk meningkatkan keterbacaan informasi.",
        "Perancangan tampilan website yang intuitif untuk mendukung kenyamanan pengguna dalam menjelajahi produk."
      ],
      documentation: [
        {
          image: "/assets/foto-webelizabeth2.png",
          imageAlt: "Dokumentasi website e-commerce Elizabeth",
        },
      ],
    },
  ] satisfies Project[],

  // ----------------------------------------
  // SOCIAL MEDIA
  // ----------------------------------------

  socialLinks: [
    {
      label: "LinkedIn",
      value: "LinkedIn",
      href: "https://www.linkedin.com/in/angguna-tafa-ida",
    },
    {
      label: "Dribbble",
      value: "Dribbble",
      href: "https://dribbble.com/angguna-29",
    },
    {
      label: "WhatsApp",
      value: "WhatsApp",
      href: "https://wa.me/6281542150568",
    },
    {
      label: "Email",
      value: "Email",
      href: "mailto:anggunatafaida10@gmail.com",
    },
    {
      label: "Instagram",
      value: "Instagram",
      href: "https://www.instagram.com/anggunzyy_/",
    },
  ] satisfies SocialLink[],

} satisfies PortfolioData;
