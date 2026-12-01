(() => {
  const body = document.body;
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle?.querySelector('.theme-icon');
  const langToggle = document.getElementById('lang-toggle');
  const navShell = document.getElementById('nav-shell');
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const backToTop = document.getElementById('back-to-top');
  const yearEl = document.getElementById('year');
  const projectGrid = document.getElementById('project-grid');
  const searchInput = document.getElementById('project-search');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');
  const modalCloseButtons = Array.from(document.querySelectorAll('[data-close-modal]'));

  const THEME_KEY = 'portfolio-theme';
  const LANG_KEY = 'portfolio-lang';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentLang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'id';

  const I18N = {
    id: {
      skip_link: 'Lewati ke konten utama',
      brand_aria: 'Beranda Muhammad Rakha',
      nav_aria: 'Navigasi utama',
      menu_open: 'Buka menu navigasi',
      menu_close: 'Tutup menu navigasi',
      nav_home: 'HOME', nav_about: 'ABOUT', nav_skills: 'SKILLS', nav_projects: 'PROJECTS', nav_experience: 'EXPERIENCE', nav_contact: 'CONTACT',
      home_aria: 'Beranda',
      hero_badge: 'Siap Belajar & Berkolaborasi',
      hero_eyebrow: 'Portofolio Siswa PPLG',
      hero_role: 'Front-End Web Developer / Pelajar PPLG',
      hero_intro: 'Saya siswa kelas X PPLG A di SMK Negeri 2 Banjarmasin yang sedang mempelajari pengembangan web dan gim. Saya senang membuat tampilan yang rapi, mudah digunakan, dan bermanfaat bagi pengguna.',
      hero_fact_location: 'Banjarmasin, Indonesia',
      hero_fact_focus: 'Front-End & UI',
      hero_fact_level: 'Kelas X PPLG A',
      hero_facts_aria: 'Ringkasan profil',
      hero_stats_aria: 'Ringkasan angka',
      hero_cta_projects: 'Lihat Projects',
      hero_cta_contact: 'Hubungi Saya',
      stat_projects: 'Proyek Selesai',
      stat_skills: 'Kategori Skill',
      stat_journey: 'Perjalanan Belajar',
      profile_alt: 'Foto Muhammad Rakha',
      profile_caption: 'X PPLG A · SMKN 2 Banjarmasin',
      hero_chip: 'Sedang belajar',

      about_aria: 'Tentang saya',
      eyebrow_about: 'Tentang',
      about_title: 'Tentang Saya',
      about_subtitle: 'Profil singkat, latar belakang pendidikan, dan arah pengembangan diri saya di bidang teknologi.',
      about_profile_title: 'Profil Singkat',
      about_profile_p1: 'Saya adalah pelajar jurusan Pengembangan Perangkat Lunak dan Gim (PPLG) yang memiliki minat pada front-end web development. Saya menikmati proses merancang antarmuka, menyusun struktur halaman, dan mengubah ide menjadi tampilan yang bisa digunakan.',
      about_profile_p2: 'Saat ini saya terus belajar dasar-dasar HTML, CSS, JavaScript, serta penggunaan tools pendukung untuk membangun proyek web dan game edukasi. Saya terbiasa belajar dari praktik langsung, mencoba, memperbaiki, dan mengevaluasi hasil karya.',
      about_info_title: 'Informasi',
      about_edu_label: 'Pendidikan', about_edu_value: 'SMK Negeri 2 Banjarmasin - PPLG',
      about_class_label: 'Kelas', about_class_value: 'X PPLG A',
      about_interest_label: 'Minat Teknologi', about_interest_value: 'Front-End Web, UI, Game Edukasi',
      about_goal_label: 'Tujuan Karier', about_goal_value: 'Menjadi Front-End Web Developer yang mampu membuat produk digital bermanfaat',

      skills_aria: 'Keahlian',
      eyebrow_skills: 'Keahlian',
      skills_title: 'Tech Stack & Skills',
      skills_subtitle: 'Kemampuan teknis dan nonteknis yang sedang saya pelajari dan kembangkan secara realistis.',
      skills_category_frontend: 'Front-End',
      skills_category_tools: 'Tools & Workflow',
      skills_category_creative: 'Kreatif & Game',
      skills_category_soft: 'Soft Skills',
      skills_frontend_aria: 'Skill front-end',
      skills_tools_aria: 'Skill tools dan workflow',
      skills_creative_aria: 'Skill kreatif dan game',
      skills_soft_aria: 'Daftar soft skill',
      skill_js: 'JavaScript Dasar',
      skill_responsive: 'Responsive Layout Dasar',
      skill_git: 'Git & GitHub Dasar',
      skill_devtools: 'Browser DevTools',
      skill_vercel: 'Deploy Vercel (Dasar)',
      skill_level_design: 'Desain Level',
      skill_educational_game: 'Game Edukasi',
      skill_communication: 'Komunikasi', skill_teamwork: 'Kerja Tim', skill_learning: 'Mau Belajar', skill_time: 'Manajemen Waktu Dasar', skill_problem: 'Problem Solving Dasar', skill_responsibility: 'Tanggung Jawab',
      skills_note: 'Catatan: Skill di atas mencerminkan kemampuan yang sedang saya pelajari dan terus saya tingkatkan.',

      projects_aria: 'Proyek',
      eyebrow_projects: 'Karya',
      projects_title: 'Karya Pilihan',
      projects_subtitle: 'Beberapa proyek pilihan yang pernah saya kerjakan. Gunakan pencarian atau filter untuk menjelajahi.',
      projects_search_label: 'Cari proyek', projects_search_placeholder: 'Cari nama, teknologi, atau fitur...',
      projects_filter_label: 'Filter kategori', projects_filter_aria: 'Filter kategori proyek',
      filter_all: 'Semua', filter_web: 'Web', filter_game: 'Game',
      project_detail_btn: 'Detail Proyek', project_empty: 'Tidak ada proyek yang cocok dengan filter atau pencarian Anda.',
      project_tech: 'Teknologi', project_role: 'Peran',
      modal_close: 'Tutup detail proyek',
      modal_gallery: 'Galeri Proyek',
      modal_background: 'Latar Belakang / Masalah', modal_need: 'Kebutuhan', modal_goal: 'Tujuan',
      modal_tech_role: 'Teknologi & Peran', modal_tech: 'Teknologi', modal_role: 'Peran pribadi',
      modal_features: 'Fitur Utama', modal_process: 'Proses Pengerjaan', modal_challenge_solution: 'Tantangan & Solusi',
      modal_challenge: 'Tantangan', modal_solution: 'Solusi', modal_result_learning: 'Hasil & Pembelajaran',
      modal_result: 'Hasil', modal_learning: 'Pembelajaran', modal_links: 'Tautan', modal_no_links: 'Belum ada tautan untuk proyek ini.',

      experience_aria: 'Pengalaman',
      eyebrow_experience: 'Pengalaman',
      experience_title: 'Pengalaman', experience_subtitle: 'Pengalaman belajar, proyek, dan aktivitas yang relevan dengan pengembangan diri saya.',
      exp1_title: 'Pendidikan PPLG - SMK Negeri 2 Banjarmasin', exp1_role: 'Siswa Kelas X PPLG A', exp1_desc: 'Mempelajari dasar pemrograman, logika, pembuatan website, dan pengembangan gim. Aktif mengerjakan tugas praktik dan proyek pembelajaran.',
      exp2_title: 'Proyek Game Edukasi "Ayo Tebalkan Huruf"', exp2_role: 'Perancang Konsep & Desain Level', exp2_desc: 'Merancang ide, tampilan, dan alur level game edukasi untuk anak PAUD. Berkolaborasi dengan bantuan AI untuk logika kode dan melakukan pengujian fitur.',
      exp3_title: 'Juara 3 liga futsal', exp3_role: 'Pemain', exp3_desc: 'Menjuarai liga futsal tingkat club dengan performa yang baik dan kolaborasi tim yang kuat.',

      contact_aria: 'Kontak',
      eyebrow_contact: 'Kontak',
      contact_title: 'Kontak', contact_subtitle: 'Hubungi saya melalui kontak profesional di bawah ini atau kirim pesan lewat formulir.',
      contact_info_title: 'Informasi Kontak', contact_lead: 'Saya terbuka untuk diskusi seputar web, UI, dan proyek belajar.', contact_scratch_project: 'Ayo Tebalkan Huruf',
      contact_form_title: 'Kirim Pesan', form_badge: 'Pesan Cepat',
      form_name_label: 'Nama', form_name_placeholder: 'Nama kamu',
      form_email_label: 'Email', form_email_placeholder: 'nama@email.com',
      form_message_label: 'Pesan', form_message_placeholder: 'Tulis pesan kamu...',
      form_submit: 'Kirim Pesan', form_hint: 'Pesan akan dibuka di aplikasi email Anda.',
      form_name_error: 'Nama minimal 2 karakter.', form_email_required: 'Email wajib diisi.', form_email_invalid: 'Format email tidak valid.',
      form_message_error: 'Pesan minimal 10 karakter agar jelas.', form_invalid: 'Periksa kembali input yang ditandai.',
      form_success: 'Pesan valid. Membuka aplikasi email Anda...',
      footer_text: 'Dibuat dengan HTML, CSS, dan JavaScript.', footer_aria: 'Tautan footer', footer_home: 'Home', footer_projects: 'Projects', footer_contact: 'Contact',
      back_to_top: 'Kembali ke atas',
      theme_to_light: 'Aktifkan mode terang', theme_to_dark: 'Aktifkan mode gelap',
      theme_light_active: 'Mode terang aktif', theme_dark_active: 'Mode gelap aktif',
      lang_toggle_aria: 'Switch to English', lang_toggle_title: 'English', lang_toggle_text: 'EN'
    },
    en: {
      skip_link: 'Skip to main content',
      brand_aria: 'Muhammad Rakha home',
      nav_aria: 'Main navigation',
      menu_open: 'Open navigation menu',
      menu_close: 'Close navigation menu',
      nav_home: 'HOME', nav_about: 'ABOUT', nav_skills: 'SKILLS', nav_projects: 'PROJECTS', nav_experience: 'EXPERIENCE', nav_contact: 'CONTACT',
      home_aria: 'Home',
      hero_badge: 'Ready to Learn & Collaborate',
      hero_eyebrow: 'PPLG Student Portfolio',
      hero_role: 'Front-End Web Developer / PPLG Student',
      hero_intro: 'I am a Grade X PPLG A student at SMK Negeri 2 Banjarmasin, currently learning web and game development. I enjoy building clean, easy-to-use, and useful interfaces for users.',
      hero_fact_location: 'Banjarmasin, Indonesia',
      hero_fact_focus: 'Front-End & UI',
      hero_fact_level: 'Grade X PPLG A',
      hero_facts_aria: 'Profile summary',
      hero_stats_aria: 'At a glance',
      hero_cta_projects: 'View Projects',
      hero_cta_contact: 'Contact Me',
      stat_projects: 'Completed Projects',
      stat_skills: 'Skill Categories',
      stat_journey: 'Learning Journey',
      profile_alt: 'Photo of Muhammad Rakha',
      profile_caption: 'X PPLG A · SMKN 2 Banjarmasin',
      hero_chip: 'Currently learning',

      about_aria: 'About me',
      eyebrow_about: 'About',
      about_title: 'About Me',
      about_subtitle: 'A short profile, educational background, and my development direction in technology.',
      about_profile_title: 'Short Profile',
      about_profile_p1: 'I am a Software and Game Development (PPLG) student with an interest in front-end web development. I enjoy designing interfaces, structuring pages, and turning ideas into usable visuals.',
      about_profile_p2: 'I am currently learning the basics of HTML, CSS, JavaScript, and supporting tools to build web and educational game projects. I am used to learning through hands-on practice, trying, improving, and evaluating my work.',
      about_info_title: 'Information',
      about_edu_label: 'Education', about_edu_value: 'SMK Negeri 2 Banjarmasin - PPLG',
      about_class_label: 'Class', about_class_value: 'X PPLG A',
      about_interest_label: 'Tech Interests', about_interest_value: 'Front-End Web, UI, Educational Games',
      about_goal_label: 'Career Goal', about_goal_value: 'To become a Front-End Web Developer who builds useful digital products',

      skills_aria: 'Skills',
      eyebrow_skills: 'Skills',
      skills_title: 'Tech Stack & Skills',
      skills_subtitle: 'Technical and soft skills I am realistically learning and developing.',
      skills_category_frontend: 'Front-End',
      skills_category_tools: 'Tools & Workflow',
      skills_category_creative: 'Creative & Games',
      skills_category_soft: 'Soft Skills',
      skills_frontend_aria: 'Front-end skills',
      skills_tools_aria: 'Tools and workflow skills',
      skills_creative_aria: 'Creative and game skills',
      skills_soft_aria: 'Soft skills list',
      skill_js: 'Basic JavaScript',
      skill_responsive: 'Basic Responsive Layout',
      skill_git: 'Basic Git & GitHub',
      skill_devtools: 'Browser DevTools',
      skill_vercel: 'Basic Vercel Deployment',
      skill_level_design: 'Level Design',
      skill_educational_game: 'Educational Games',
      skill_communication: 'Communication', skill_teamwork: 'Teamwork', skill_learning: 'Willingness to Learn', skill_time: 'Basic Time Management', skill_problem: 'Basic Problem Solving', skill_responsibility: 'Responsibility',
      skills_note: 'Note: The skills above reflect abilities I am currently learning and continuously improving.',

      projects_aria: 'Projects',
      eyebrow_projects: 'Works',
      projects_title: 'Selected Works',
      projects_subtitle: 'A selection of projects I have worked on. Use search or filters to explore them.',
      projects_search_label: 'Search projects', projects_search_placeholder: 'Search by name, technology, or feature...',
      projects_filter_label: 'Filter category', projects_filter_aria: 'Project category filter',
      filter_all: 'All', filter_web: 'Web', filter_game: 'Game',
      project_detail_btn: 'Project Details', project_empty: 'No projects match your filter or search.',
      project_tech: 'Technology', project_role: 'Role',
      modal_close: 'Close project details',
      modal_gallery: 'Project Gallery',
      modal_background: 'Background / Problem', modal_need: 'Need', modal_goal: 'Goal',
      modal_tech_role: 'Technology & Role', modal_tech: 'Technology', modal_role: 'Personal role',
      modal_features: 'Key Features', modal_process: 'Development Process', modal_challenge_solution: 'Challenges & Solutions',
      modal_challenge: 'Challenge', modal_solution: 'Solution', modal_result_learning: 'Results & Learning',
      modal_result: 'Result', modal_learning: 'Learning', modal_links: 'Links', modal_no_links: 'No links available for this project yet.',

      experience_aria: 'Experience',
      eyebrow_experience: 'Experience',
      experience_title: 'Experience', experience_subtitle: 'Learning experiences, projects, and activities relevant to my development.',
      exp1_title: 'PPLG Education - SMK Negeri 2 Banjarmasin', exp1_role: 'Grade X PPLG A Student', exp1_desc: 'Learning programming basics, logic, website creation, and game development. Actively working on practical assignments and learning projects.',
      exp2_title: 'Educational Game Project "Ayo Tebalkan Huruf"', exp2_role: 'Concept & Level Designer', exp2_desc: 'Designed the idea, visuals, and level flow for an educational game for preschool children. Collaborated with AI assistance for code logic and tested features.',
      exp3_title: '3rd Place Futsal League', exp3_role: 'Player', exp3_desc: 'Won 3rd place in a club-level futsal league with good performance and strong teamwork.',

      contact_aria: 'Contact',
      eyebrow_contact: 'Contact',
      contact_title: 'Contact', contact_subtitle: 'Reach me through the professional contacts below or send a message through the form.',
      contact_info_title: 'Contact Information', contact_lead: 'I am open to discussions about web, UI, and learning projects.', contact_scratch_project: 'Ayo Tebalkan Huruf',
      contact_form_title: 'Send Message', form_badge: 'Quick Message',
      form_name_label: 'Name', form_name_placeholder: 'Your name',
      form_email_label: 'Email', form_email_placeholder: 'name@email.com',
      form_message_label: 'Message', form_message_placeholder: 'Write your message...',
      form_submit: 'Send Message', form_hint: 'Your message will open in your email app.',
      form_name_error: 'Name must be at least 2 characters.', form_email_required: 'Email is required.', form_email_invalid: 'Invalid email format.',
      form_message_error: 'Message must be at least 10 characters for clarity.', form_invalid: 'Please check the highlighted inputs.',
      form_success: 'Message is valid. Opening your email app...',
      footer_text: 'Built with HTML, CSS, and JavaScript.', footer_aria: 'Footer links', footer_home: 'Home', footer_projects: 'Projects', footer_contact: 'Contact',
      back_to_top: 'Back to top',
      theme_to_light: 'Switch to light mode', theme_to_dark: 'Switch to dark mode',
      theme_light_active: 'Light mode active', theme_dark_active: 'Dark mode active',
      lang_toggle_aria: 'Ganti ke Bahasa Indonesia', lang_toggle_title: 'Bahasa Indonesia', lang_toggle_text: 'ID'
    }
  };

  function t(key) { return (I18N[currentLang] && I18N[currentLang][key]) || I18N.id[key] || key; }
  function linkLabel(link) {
    return typeof link.label === 'object' ? (link.label[currentLang] || link.label.id) : link.label;
  }

  const projects = [
    {
      id: 'ayo-tebalkan-huruf',
      image: 'assets/images/1back.png',
      visualText: 'Scratch / TurboWarp',
      tech: ['Scratch', 'TurboWarp', 'Desain Level', 'AI Assist'],
      links: [{ url: 'https://scratch.mit.edu/projects/1381673250', label: { id: 'Mainkan di Scratch', en: 'Play on Scratch' } }],
      i18n: {
        id: {
          title: 'Ayo Tebalkan Huruf', category: 'game', categoryLabel: 'Game Edukasi',
          summary: 'Game edukasi untuk anak PAUD berlatih menebalkan huruf A, B, dan C dengan panduan interaktif.',
          problem: 'Anak PAUD membutuhkan media latihan menulis huruf yang menarik, sederhana, dan memberi umpan balik jelas.',
          goal: 'Membuat game edukasi yang membantu anak berlatih menebalkan huruf secara bertahap dan menyenangkan.',
          role: 'Desainer konsep, tampilan, alur level, dan pengujian gameplay.',
          features: ['Huruf A, B, C', 'Level terkunci', 'Progres tersimpan', 'Kucing pemandu', 'Dubbing & musik'],
          detail: {
            background: 'Proyek ini dibuat sebagai media belajar interaktif untuk anak PAUD agar latihan menebalkan huruf terasa seperti bermain, bukan sekadar tugas menulis.',
            process: 'Saya merancang ide, tampilan, alur level, dan aset pendukung. Pengembangan logika dibantu AI (Claude) lalu saya uji dan sesuaikan agar alurnya nyaman untuk anak.',
            challenge: 'Tantangan utamanya adalah membuat deteksi huruf yang sudah terisi terasa adil dan memastikan alur level mudah dipahami anak.',
            solution: 'Saya memecah fitur menjadi level bertahap, menambahkan panduan visual/kucing pemandu, serta melakukan pengujian berulang pada setiap bagian interaksi.',
            result: 'Game dapat dimainkan di Scratch dan memiliki alur belajar yang lebih jelas dengan progres, level, dan umpan balik.',
            learning: 'Saya belajar pentingnya merancang pengalaman pengguna sesuai target audiens dan memecah masalah besar menjadi fitur-fitur kecil yang bisa diuji.'
          }
        },
        en: {
          title: 'Ayo Tebalkan Huruf', category: 'game', categoryLabel: 'Educational Game',
          summary: 'An educational game for preschool children to practice tracing letters A, B, and C with interactive guidance.',
          problem: 'Preschool children need an engaging, simple letter-tracing practice medium that provides clear feedback.',
          goal: 'Create an educational game that helps children practice tracing letters gradually and enjoyably.',
          role: 'Concept designer, UI designer, level flow designer, and gameplay tester.',
          features: ['Letters A, B, C', 'Locked levels', 'Saved progress', 'Guide cat', 'Dubbing & background music'],
          detail: {
            background: 'This project was created as an interactive learning medium for preschool children so that letter-tracing practice feels like playing, not just a writing task.',
            process: 'I designed the idea, visuals, level flow, and supporting assets. Code logic was assisted by AI (Claude), then I tested and adjusted it so the flow felt comfortable for children.',
            challenge: 'The main challenge was making filled-letter detection feel fair and ensuring the level flow was easy for children to understand.',
            solution: 'I broke features into gradual levels, added visual guidance/a guide cat, and performed repeated testing on each interaction.',
            result: 'The game can be played on Scratch and has a clearer learning flow with progress, levels, and feedback.',
            learning: 'I learned the importance of designing user experience for the target audience and breaking big problems into small, testable features.'
          }
        }
      }
    },
    {
      id: 'pricelist-restoran',
      image: 'assets/images/Screenshot 2026-12-01 133146.png',
      gallery: [
        'assets/images/1000179089.jpg',
        'assets/images/menu resto.jpg'
      ],
      visualText: 'Latihan HTML & CSS',
      tech: ['HTML', 'CSS'],
      links: [
        { url: 'https://menu-restoran-pi.vercel.app/', label: { id: 'Live Demo', en: 'Live Demo' } },
        { url: 'https://github.com/rakhamuhammad113-star/Menu-restoran', label: { id: 'Repositori GitHub', en: 'GitHub Repository' } }
      ],
      i18n: {
        id: {
          title: 'Pricelist Restoran Sederhana', category: 'web', categoryLabel: 'Website',
          summary: 'Website daftar harga menu untuk restoran sederhana sebagai latihan membuat halaman web yang informatif.',
          problem: 'Pelanggan membutuhkan daftar menu dan harga yang mudah dibaca tanpa harus bertanya satu per satu.',
          goal: 'Menyusun halaman pricelist yang rapi, jelas, dan mudah diakses.',
          role: 'Front-end developer (latihan).',
          features: ['Daftar menu', 'Harga jelas', 'Tata letak rapi', 'Mudah dibaca'],
          detail: {
            background: 'Proyek latihan ini dibuat untuk memahami dasar penyusunan struktur halaman web dan penataan informasi menggunakan HTML dan CSS.',
            process: 'Saya menentukan informasi yang harus ditampilkan, membuat struktur HTML, lalu menata tampilan dengan CSS agar hierarki menu dan harga mudah dibaca.',
            challenge: 'Tantangannya adalah menjaga tampilan tetap rapi ketika daftar menu cukup banyak dan dilihat di layar kecil.',
            solution: 'Saya menggunakan layout sederhana, jarak antar elemen yang konsisten, dan pengelompokan menu agar pengguna cepat menemukan informasi.',
            result: 'Halaman pricelist dapat menampilkan informasi menu dengan lebih terstruktur dan mudah dipahami.',
            learning: 'Saya belajar dasar struktur HTML, styling CSS, dan pentingnya keterbacaan dalam desain antarmuka.'
          }
        },
        en: {
          title: 'Simple Restaurant Pricelist', category: 'web', categoryLabel: 'Website',
          summary: 'A menu price list website for a simple restaurant, built as practice for creating informative web pages.',
          problem: 'Customers need a menu and price list that is easy to read without having to ask one by one.',
          goal: 'Create a clean, clear, and accessible pricelist page.',
          role: 'Front-end developer (practice).',
          features: ['Menu list', 'Clear pricing', 'Clean layout', 'Easy to read'],
          detail: {
            background: 'This practice project was created to understand the basics of web page structure and information layout using HTML and CSS.',
            process: 'I determined the information to display, built the HTML structure, then styled it with CSS so the menu and price hierarchy was easy to read.',
            challenge: 'The challenge was keeping the layout neat when the menu list was long and viewed on small screens.',
            solution: 'I used a simple layout, consistent spacing, and menu grouping so users could quickly find information.',
            result: 'The pricelist page presents menu information in a more structured and understandable way.',
            learning: 'I learned HTML structure basics, CSS styling, and the importance of readability in interface design.'
          }
        }
      }
    },
    {
      id: 'nyomotaset',
      image: 'assets/images/nyomotaset.png',
      visualText: 'NyomotAset',
      tech: ['HTML', 'CSS', 'JavaScript'],
      links: [
        { url: 'https://nyomot-aset.vercel.app/', label: { id: 'Live Demo', en: 'Live Demo' } },
        { url: 'https://github.com/rakhamuhammad113-star/NyomotAset', label: { id: 'Repositori GitHub', en: 'GitHub Repository' } }
      ],
      i18n: {
        id: {
          title: 'NyomotAset', category: 'web', categoryLabel: 'Website',
          summary: 'Website berbagi aset animasi terbuka untuk siswa animasi Skenda agar dapat mencari dan menggunakan aset dengan mudah.',
          problem: 'Siswa animasi Skenda sering kesulitan menemukan aset animasi yang siap pakai, rapi, dan mudah diakses untuk kebutuhan belajar maupun proyek.',
          goal: 'Menyediakan platform web sederhana untuk berbagi dan mengakses aset animasi secara terbuka, sehingga proses belajar dan produksi animasi menjadi lebih efisien.',
          role: 'Front-end web developer (perancangan antarmuka, implementasi halaman, dan penataan konten aset).',
          features: ['Katalog aset animasi', 'Tampilan berbasis web yang mudah diakses', 'Informasi aset yang jelas', 'Tautan demo & repositori', 'Desain responsif'],
          detail: {
            background: 'NyomotAset dibuat sebagai wadah berbagi aset animasi terbuka yang ditujukan untuk siswa animasi Skenda. Proyek ini berangkat dari kebutuhan akan sumber aset yang mudah ditemukan dan digunakan dalam kegiatan belajar.',
            process: 'Saya merancang struktur halaman, menyiapkan tampilan katalog aset, lalu mengimplementasikan antarmuka menggunakan HTML, CSS, dan JavaScript. Setelah itu, saya melakukan pengecekan tampilan agar tetap nyaman digunakan di berbagai ukuran layar.',
            challenge: 'Tantangan utamanya adalah menyusun tampilan aset agar tetap rapi, mudah dijelajahi, dan informatif tanpa membuat halaman terasa berat.',
            solution: 'Saya menggunakan layout yang sederhana, pengelompokan konten yang jelas, serta gaya visual yang konsisten agar pengguna dapat menemukan aset dengan cepat.',
            result: 'Website NyomotAset dapat diakses secara online dan menjadi media berbagi aset animasi yang lebih terstruktur untuk siswa animasi Skenda.',
            learning: 'Saya belajar mengelola penyajian konten digital dalam bentuk katalog web, serta pentingnya struktur informasi dan desain responsif agar website bermanfaat bagi pengguna.'
          }
        },
        en: {
          title: 'NyomotAset', category: 'web', categoryLabel: 'Website',
          summary: 'An open animation asset sharing website for Skenda animation students to easily find and use assets.',
          problem: 'Skenda animation students often struggle to find ready-to-use, well-organized, and easily accessible animation assets for learning and project needs.',
          goal: 'Provide a simple web platform for openly sharing and accessing animation assets, making the learning and animation production process more efficient.',
          role: 'Front-end web developer (interface design, page implementation, and asset content organization).',
          features: ['Animation asset catalog', 'Easy-to-access web interface', 'Clear asset information', 'Demo & repository links', 'Responsive design'],
          detail: {
            background: 'NyomotAset was created as an open animation asset sharing platform for Skenda animation students. The project came from the need for asset sources that are easy to find and use in learning activities.',
            process: 'I designed the page structure, prepared the asset catalog display, and implemented the interface using HTML, CSS, and JavaScript. I then checked the layout to keep it comfortable across different screen sizes.',
            challenge: 'The main challenge was organizing the asset display to stay neat, easy to browse, and informative without making the page feel heavy.',
            solution: 'I used a simple layout, clear content grouping, and consistent visual styling so users could find assets quickly.',
            result: 'The NyomotAset website is accessible online and serves as a more structured animation asset sharing medium for Skenda animation students.',
            learning: 'I learned how to manage digital content presentation in a web catalog format, and the importance of information structure and responsive design to make a website useful for users.'
          }
        }
      }
    }
  ];

  function getProject(p) { return { ...p, ...(p.i18n[currentLang] || p.i18n.id) }; }

  function applyTheme(theme) {
    const isLight = theme === 'light';
    body.classList.toggle('light-mode', isLight);
    if (themeIcon) themeIcon.textContent = isLight ? '☀' : '☾';
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', isLight ? t('theme_to_dark') : t('theme_to_light'));
      themeToggle.setAttribute('title', isLight ? t('theme_light_active') : t('theme_dark_active'));
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    applyTheme(saved === 'light' ? 'light' : 'dark');
  }

  themeToggle?.addEventListener('click', () => {
    const next = body.classList.contains('light-mode') ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  function closeMenu() {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', t('menu_open'));
    navMenu?.classList.remove('open');
  }

  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    menuToggle.setAttribute('aria-label', !expanded ? t('menu_close') : t('menu_open'));
    navMenu?.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!navMenu || !menuToggle) return;
    if (window.innerWidth > 900) return;
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
  });

  navLinks.forEach((link) => link.addEventListener('click', closeMenu));

  function updateOnScroll() {
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 500);
    navShell?.classList.toggle('is-scrolled', window.scrollY > 20);
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          const active = link.getAttribute('href') === id;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'page');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 });
    sections.forEach((section) => observer.observe(section));
  }

  let activeFilter = 'all';
  let searchTerm = '';
  let lastFocus = null;
  let currentModalProjectId = null;

  function getFilteredProjects() {
    return projects.map(getProject).filter((project) => {
      const matchFilter = activeFilter === 'all' || project.category === activeFilter;
      const haystack = [project.title, project.summary, project.categoryLabel, ...project.tech, ...project.features].join(' ').toLowerCase();
      const matchSearch = haystack.includes(searchTerm.toLowerCase().trim());
      return matchFilter && matchSearch;
    });
  }

  function projectCardHTML(project) {
    const visualClass = project.visualClass ? ` ${project.visualClass}` : '';
    const visual = project.image
      ? `<img src="${project.image}" alt="${project.title}" loading="lazy">`
      : `<span>${project.visualText}</span>`;
    const liveLink = project.links?.length
      ? `<a class="project-live" href="${project.links[0].url}" target="_blank" rel="noopener noreferrer">${linkLabel(project.links[0])} <span aria-hidden="true">↗</span></a>`
      : '';
    return `
      <article class="project-card" data-category="${project.category}">
        <div class="project-visual${visualClass}">${visual}</div>
        <div class="project-body">
          <div class="project-meta">
            <span class="badge">${project.categoryLabel}</span>
          </div>
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
          <ul class="project-details-list">
            <li><strong>${t('project_tech')}:</strong> ${project.tech.join(', ')}</li>
            <li><strong>${t('project_role')}:</strong> ${project.role}</li>
          </ul>
          <div class="project-card-footer">
            <button class="btn btn-outline btn-sm" type="button" data-project-id="${project.id}">${t('project_detail_btn')} <span aria-hidden="true">→</span></button>
            ${liveLink}
          </div>
        </div>
      </article>
    `;
  }

  function renderProjects() {
    if (!projectGrid) return;
    const filtered = getFilteredProjects();
    if (!filtered.length) {
      projectGrid.innerHTML = `<p class="empty-state">${t('project_empty')}</p>`;
      return;
    }
    projectGrid.innerHTML = filtered.map(projectCardHTML).join('');
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      activeFilter = btn.dataset.filter || 'all';
      renderProjects();
    });
  });

  searchInput?.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderProjects();
  });

  function openModal(projectId) {
    const raw = projects.find((p) => p.id === projectId);
    if (!raw || !modal || !modalContent) return;
    const project = getProject(raw);
    currentModalProjectId = projectId;
    lastFocus = document.activeElement;

    const links = project.links.length
      ? `<ul>${project.links.map((l) => `<li><a href="${l.url}" target="_blank" rel="noopener noreferrer">${linkLabel(l)} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul>`
      : `<p>${t('modal_no_links')}</p>`;

    const modalImageClass = project.visualClass ? ` ${project.visualClass}` : '';
    const modalImage = project.image
      ? `<div class="modal-hero-image${modalImageClass}"><img src="${project.image}" alt="${project.title}"></div>`
      : '';

    const gallery = project.gallery?.length
      ? `<section class="modal-gallery-section">
           <h4>${t('modal_gallery')}</h4>
           <div class="modal-gallery">${project.gallery.map((src, i) => `<figure><img src="${src}" alt="${project.title} ${i + 1}" loading="lazy"></figure>`).join('')}</div>
         </section>`
      : '';

    modalContent.innerHTML = `
      <h3 id="modal-title">${project.title}</h3>
      <p class="modal-subtitle">${project.categoryLabel} · ${project.tech.join(', ')}</p>
      ${modalImage}
      <div class="modal-grid">
        <section><h4>${t('modal_background')}</h4><p>${project.detail.background}</p><p><strong>${t('modal_need')}:</strong> ${project.problem}</p></section>
        <section><h4>${t('modal_goal')}</h4><p>${project.goal}</p></section>
        <section><h4>${t('modal_tech_role')}</h4><p><strong>${t('modal_tech')}:</strong> ${project.tech.join(', ')}</p><p><strong>${t('modal_role')}:</strong> ${project.role}</p></section>
        <section><h4>${t('modal_features')}</h4><ul>${project.features.map((f) => `<li>${f}</li>`).join('')}</ul></section>
        <section><h4>${t('modal_process')}</h4><p>${project.detail.process}</p></section>
        <section><h4>${t('modal_challenge_solution')}</h4><p><strong>${t('modal_challenge')}:</strong> ${project.detail.challenge}</p><p><strong>${t('modal_solution')}:</strong> ${project.detail.solution}</p></section>
        <section><h4>${t('modal_result_learning')}</h4><p><strong>${t('modal_result')}:</strong> ${project.detail.result}</p><p><strong>${t('modal_learning')}:</strong> ${project.detail.learning}</p></section>
        ${gallery}
        <section><h4>${t('modal_links')}</h4>${links}</section>
      </div>
    `;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    body.classList.add('modal-open');
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    body.classList.remove('modal-open');
    currentModalProjectId = null;
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  projectGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-project-id]');
    if (btn) openModal(btn.dataset.projectId);
  });

  modalCloseButtons.forEach((btn) => btn.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('open')) closeModal();
  });

  modal?.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !modal.classList.contains('open')) return;
    const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  function setError(id, message) {
    const el = document.getElementById(id);
    if (el) el.textContent = message;
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function getFormValues() {
    return {
      name: form?.name.value.trim() || '',
      email: form?.email.value.trim() || '',
      message: form?.message.value.trim() || ''
    };
  }

  function validateContactForm(showSuccess = false) {
    if (!form) return false;
    const { name, email, message } = getFormValues();
    let valid = true;
    setError('name-error', '');
    setError('email-error', '');
    setError('message-error', '');
    status.textContent = '';
    status.className = 'form-status';

    if (name.length < 2) { setError('name-error', t('form_name_error')); valid = false; }
    if (!email) { setError('email-error', t('form_email_required')); valid = false; }
    else if (!validateEmail(email)) { setError('email-error', t('form_email_invalid')); valid = false; }
    if (message.length < 10) { setError('message-error', t('form_message_error')); valid = false; }

    if (!valid) {
      status.textContent = t('form_invalid');
      status.classList.add('error');
    } else if (showSuccess) {
      status.textContent = t('form_success');
      status.classList.add('success');
    }
    return valid;
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const { name, email, message } = getFormValues();
    if (!validateContactForm(true)) return;
    const subject = encodeURIComponent((currentLang === 'en' ? 'Portfolio message from ' : 'Pesan Portofolio dari ') + name);
    const bodyText = encodeURIComponent(`${currentLang === 'en' ? 'Name' : 'Nama'}: ${name}\nEmail: ${email}\n\n${currentLang === 'en' ? 'Message' : 'Pesan'}:\n${message}`);
    const mailto = `mailto:rakhamuhammad113@gmail.com?subject=${subject}&body=${bodyText}`;
    form.reset();
    window.location.href = mailto;
  });

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    localStorage.setItem(LANG_KEY, currentLang);
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria-label');
      if (key) el.setAttribute('aria-label', t(key));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (key) el.setAttribute('alt', t(key));
    });

    if (langToggle) {
      langToggle.textContent = t('lang_toggle_text');
      langToggle.setAttribute('aria-label', t('lang_toggle_aria'));
      langToggle.setAttribute('title', t('lang_toggle_title'));
    }

    const isLight = body.classList.contains('light-mode');
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', isLight ? t('theme_to_dark') : t('theme_to_light'));
      themeToggle.setAttribute('title', isLight ? t('theme_light_active') : t('theme_dark_active'));
    }
    if (menuToggle) {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-label', expanded ? t('menu_close') : t('menu_open'));
    }

    renderProjects();
    if (currentModalProjectId && modal?.classList.contains('open')) {
      const id = currentModalProjectId;
      const focusEl = modal.querySelector('.modal-close');
      openModal(id);
      focusEl?.focus();
    }

    const hasStatus = status && status.textContent.trim();
    const hasErrors = ['name-error', 'email-error', 'message-error'].some((id) => document.getElementById(id)?.textContent.trim());
    if (hasStatus || hasErrors) validateContactForm(status.classList.contains('success'));
  }

  langToggle?.addEventListener('click', () => {
    applyLanguage(currentLang === 'id' ? 'en' : 'id');
  });

  initTheme();
  applyLanguage(currentLang);
  updateOnScroll();
})();
