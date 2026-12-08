import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";

export const softwareHouseArticles: Article[] = [
  {
    id: "1",
    title: "Mengapa Bisnis Tetap Membutuhkan Website Meski Sudah Punya Media Sosial?",
    excerpt:
      "Media sosial bagus untuk menjangkau audiens, tetapi website adalah aset digital milik Anda sendiri yang bekerja 24 jam membangun kredibilitas dan konversi.",
    date: "2 Desember 2026",
    category: "Website Bisnis",
    slug: "mengapa-bisnis-membutuhkan-website-resmi",
  },
  {
    id: "2",
    title: "Pentingnya Integrasi Teknologi untuk Efisiensi Operasional Perusahaan",
    excerpt:
      "Pekerjaan manual yang berulang memakan waktu dan rawan kesalahan. Pelajari bagaimana integrasi sistem digital mempercepat alur kerja dan pengambilan keputusan.",
    date: "2 Desember 2026",
    category: "Transformasi Digital",
    slug: "pentingnya-integrasi-teknologi-operasional-bisnis",
  },
  {
    id: "3",
    title: "Website Company Profile vs Custom Web App: Mana yang Tepat untuk Bisnis Anda?",
    excerpt:
      "Bingung menentukan apakah bisnis cukup dengan website profil atau sudah butuh aplikasi web kustom? Simak perbandingan fungsi, skala, dan strateginya.",
    date: "2 Desember 2026",
    category: "Strategi Digital",
    slug: "website-company-profile-vs-custom-web-app",
  },
  {
    id: "4", title: "Checklist Sebelum Memulai Proyek Website Bisnis", excerpt: "Tujuan, audiens, konten, dan alur konversi yang jelas membuat proses pembuatan website lebih efisien sejak awal.", date: "8 Desember 2026", category: "Website Bisnis", slug: "checklist-sebelum-proyek-website-bisnis",
  },
  {
    id: "5", title: "Landing Page yang Efektif: Elemen Penting untuk Mengubah Pengunjung Menjadi Prospek", excerpt: "Landing page perlu menjawab kebutuhan pengunjung dengan pesan yang jelas, bukti kepercayaan, dan langkah berikutnya yang mudah dilakukan.", date: "8 Desember 2026", category: "Strategi Digital", slug: "elemen-landing-page-efektif",
  },
];

export const softwareHouseArticleDetails: Record<string, ArticleDetail> = {
  "mengapa-bisnis-membutuhkan-website-resmi": {
    slug: "mengapa-bisnis-membutuhkan-website-resmi",
    category: "Website Bisnis",
    readTime: "5 menit baca",
    date: "2 Desember 2026",
    title: "Mengapa Bisnis Tetap Membutuhkan Website Meski Sudah Punya Media Sosial?",
    subtitle:
      "Di era pencarian serba cepat, calon klien hampir selalu memeriksa website resmi sebelum memutuskan bekerja sama. Pahami mengapa website adalah fondasi kredibilitas bisnis.",
    author: {
      name: "Alexander",
      role: "Partner — Software House & Web Agency",
    },
    tags: [
      "Website Bisnis",
      "Company Profile",
      "Web Agency Jakarta",
      "Branding Digital",
      "Konversi Pelanggan",
    ],
    content: [
      {
        type: "paragraph",
        text: "Banyak pemilik usaha merasa cukup hanya mengandalkan akun Instagram, TikTok, atau WhatsApp Business untuk berjualan. Padahal, ketika calon klien korporat, mitra bisnis, atau pelanggan baru ingin memastikan keseriusan perusahaan Anda, hal pertama yang mereka lakukan adalah mengetik nama brand Anda di Google.",
      },
      {
        type: "heading",
        text: "1. Kredibilitas dan Kepercayaan Profesional",
      },
      {
        type: "paragraph",
        text: "Website dengan domain resmi dan tampilan yang rapi langsung memberikan kesan bahwa bisnis Anda dikelola secara profesional dan terpercaya. Bagi bisnis jasa, B2B, maupun UMKM yang ingin naik kelas, website sering menjadi pembeda utama saat dibandingkan dengan kompetitor.",
      },
      {
        type: "heading",
        text: "2. Aset Digital yang Sepenuhnya Anda Miliki",
      },
      {
        type: "paragraph",
        text: "Akun media sosial bergantung pada algoritma dan kebijakan platform pihak ketiga yang sewaktu-waktu bisa berubah atau terkena pembatasan. Sebaliknya, website adalah rumah digital milik Anda sepenuhnya — Anda bebas mengatur struktur informasi, alur penawaran, dan pengalaman pengunjung tanpa gangguan iklan kompetitor.",
      },
      {
        type: "heading",
        text: "3. Bekerja 24 Jam untuk Menjelaskan Layanan dan Menangkap Prospek",
      },
      {
        type: "list",
        items: [
          "Menampilkan katalog produk, layanan, portofolio, dan FAQ secara terstruktur sehingga tim admin tidak perlu menjawab pertanyaan dasar berulang kali.",
          "Dapat ditemukan melalui pencarian Google saat calon pelanggan aktif mencari solusi yang Anda tawarkan.",
          "Terhubung langsung ke tombol konsultasi WhatsApp, formulir penawaran, atau sistem booking online kapan saja.",
        ],
      },
      {
        type: "quote",
        text: "Media sosial membantu orang mengenal brand Anda, sementara website meyakinkan mereka untuk benar-benar bertransaksi dan percaya jangka panjang.",
      },
      {
        type: "paragraph",
        text: "Dengan menggabungkan kekuatan media sosial sebagai pintu masuk dan website profesional sebagai pusat informasi dan konversi, bisnis Anda memiliki fondasi digital yang jauh lebih stabil untuk bertumbuh.",
      },
    ],
  },

  "pentingnya-integrasi-teknologi-operasional-bisnis": {
    slug: "pentingnya-integrasi-teknologi-operasional-bisnis",
    category: "Transformasi Digital",
    readTime: "6 menit baca",
    date: "2 Desember 2026",
    title: "Pentingnya Integrasi Teknologi untuk Efisiensi Operasional Perusahaan",
    subtitle:
      "Ketika bisnis mulai berkembang, pencatatan manual dan data yang tersebar di banyak spreadsheet sering menjadi penghambat pertumbuhan. Integrasi sistem adalah jawabannya.",
    author: {
      name: "Alexander",
      role: "Partner — Software House & Web Agency",
    },
    tags: [
      "Integrasi Teknologi",
      "Transformasi Digital",
      "Sistem Bisnis",
      "Efisiensi Operasional",
      "Software House Jakarta",
    ],
    content: [
      {
        type: "paragraph",
        text: "Pada tahap awal merintis usaha, pencatatan pesanan lewat chat dan rekap manual di spreadsheet masih terasa cukup. Namun, begitu jumlah pelanggan, cabang, atau tim bertambah, cara kerja yang terpisah-pisah mulai menimbulkan masalah: data tidak sinkron, laporan terlambat, hingga peluang penjualan yang terlewat.",
      },
      {
        type: "heading",
        text: "Tanda Bisnis Anda Sudah Membutuhkan Integrasi Teknologi",
      },
      {
        type: "list",
        items: [
          "Tim harus menyalin data yang sama berulang kali dari chat, form, ke file laporan terpisah.",
          "Sulit memantau status pesanan, stok, atau jadwal layanan secara real-time.",
          "Pemilik bisnis membutuhkan waktu berhari-hari hanya untuk melihat ringkasan performa penjualan atau operasional.",
          "Sering terjadi human error dalam penagihan, pencatatan klien, atau tindak lanjut prospek.",
        ],
      },
      {
        type: "heading",
        text: "Manfaat Nyata Integrasi Sistem Digital",
      },
      {
        type: "list",
        items: [
          "Alur kerja lebih cepat: Website, formulir pendaftaran, pembayaran online, dan dashboard internal saling terhubung otomatis.",
          "Data terpusat dan akurat: Manajemen bisa mengambil keputusan berdasarkan data terbaru, bukan perkiraan.",
          "Pengalaman pelanggan lebih baik: Respons lebih cepat, proses booking atau transaksi lebih praktis, dan status layanan transparan.",
          "Siap ekspansi: Sistem yang terstruktur memudahkan bisnis membuka cabang baru atau menambah tim tanpa kekacauan operasional.",
        ],
      },
      {
        type: "quote",
        text: "Teknologi yang tepat bukan untuk membuat pekerjaan makin rumit, melainkan untuk menghilangkan pekerjaan berulang agar tim Anda bisa fokus melayani pelanggan dan mengembangkan bisnis.",
      },
      {
        type: "paragraph",
        text: "Integrasi teknologi tidak harus langsung besar dan mahal. Anda bisa memulainya secara bertahap dari kebutuhan yang paling berdampak — misalnya menghubungkan website dengan sistem pencatatan prospek atau dashboard operasional khusus sesuai alur kerja perusahaan Anda.",
      },
    ],
  },

  "website-company-profile-vs-custom-web-app": {
    slug: "website-company-profile-vs-custom-web-app",
    category: "Strategi Digital",
    readTime: "5 menit baca",
    date: "2 Desember 2026",
    title: "Website Company Profile vs Custom Web App: Mana yang Tepat untuk Bisnis Anda?",
    subtitle:
      "Memilih jenis solusi digital yang tepat sejak awal membantu Anda menghemat anggaran dan memastikan teknologi benar-benar menjawab kebutuhan bisnis.",
    author: {
      name: "Alexander",
      role: "Partner — Software House & Web Agency",
    },
    tags: [
      "Company Profile",
      "Custom Web App",
      "Jasa Pembuatan Website",
      "Solusi Digital",
    ],
    content: [
      {
        type: "paragraph",
        text: "Salah satu pertanyaan paling sering muncul saat perusahaan ingin go-digital adalah: apakah cukup membuat website company profile, atau perlu sekalian membangun custom web application? Jawabannya bergantung pada tujuan utama dan kompleksitas proses bisnis Anda saat ini.",
      },
      {
        type: "heading",
        text: "Kapan Website Company Profile adalah Pilihan Terbaik?",
      },
      {
        type: "list",
        items: [
          "Fokus utama Anda adalah membangun citra profesional, memperkenalkan layanan, menampilkan portofolio, dan menghasilkan leads melalui WhatsApp atau formulir kontak.",
          "Cocok untuk firma jasa (hukum, konsultan, klinik, agensi), perusahaan manufaktur/B2B, kontraktor, maupun brand baru.",
          "Waktu pengerjaan relatif cepat (sekitar 2–4 minggu) dengan biaya investasi yang efisien.",
        ],
      },
      {
        type: "heading",
        text: "Kapan Bisnis Membutuhkan Custom Web Application?",
      },
      {
        type: "list",
        items: [
          "Anda membutuhkan fitur interaktif khusus seperti portal klien, sistem booking & penjadwalan otomatis, dashboard manajemen internal, CRM, atau manajemen inventori.",
          "Alur kerja perusahaan unik sehingga software jadi di pasaran tidak sesuai atau terlalu kaku untuk kebutuhan tim Anda.",
          "Membutuhkan hak akses bertingkat (admin, staf, manajemen, klien) dan laporan data otomatis.",
        ],
      },
      {
        type: "quote",
        text: "Strategi terbaik adalah memulai dari solusi yang paling sesuai dengan tahap bisnis Anda hari ini, dengan arsitektur yang tetap fleksibel untuk dikembangkan saat bisnis bertumbuh.",
      },
      {
        type: "paragraph",
        text: "Tim Software House & Web Agency kami siap membantu memetakan kebutuhan digital Anda secara objektif — mulai dari website company profile yang elegan hingga pengembangan sistem web kustom sesuai alur operasional perusahaan.",
      },
    ],
  },
  "checklist-sebelum-proyek-website-bisnis": {
    slug: "checklist-sebelum-proyek-website-bisnis", category: "Website Bisnis", readTime: "6 menit", date: "8 Desember 2026", title: "Checklist Sebelum Memulai Proyek Website Bisnis", subtitle: "Persiapan yang tepat membuat tim bisnis dan pengembang memiliki arah yang sama sebelum desain dan pengembangan dimulai.", author: { name: "Alexander", role: "Partner — Software House & Web Agency" },
    content: [
      { type: "paragraph", text: "Website yang baik dimulai dari keputusan bisnis, bukan sekadar pilihan desain. Sebelum proyek berjalan, pemilik bisnis perlu menyepakati tujuan dan informasi yang harus diterima pengunjung." },
      { type: "heading", text: "Yang Perlu Disiapkan" },
      { type: "list", items: ["Tujuan utama website: membangun kredibilitas, menghasilkan prospek, menjual produk, atau melayani pelanggan.", "Profil audiens dan pertanyaan utama yang perlu dijawab website.", "Daftar layanan, portofolio, testimoni, serta materi visual yang sudah tersedia.", "Alur tindakan pengunjung, misalnya menghubungi WhatsApp, mengisi formulir, atau membuat janji.", "Pihak internal yang berwenang memberi masukan dan persetujuan."] },
      { type: "heading", text: "Tentukan Ukuran Keberhasilan" },
      { type: "paragraph", text: "Pilih ukuran yang terkait dengan tujuan, seperti kualitas leads, jumlah konsultasi, atau kejelasan informasi bagi pelanggan. Hal ini membantu tim mengutamakan fitur dan halaman yang benar-benar bernilai." },
      { type: "quote", text: "Website yang efektif menyelesaikan masalah pengunjung sekaligus mendukung tujuan bisnis yang terukur." },
      { type: "paragraph", text: "Dengan brief yang rapi, proses desain, penulisan konten, dan pengembangan dapat berjalan lebih fokus serta lebih mudah dievaluasi bersama." },
    ], tags: ["Website Bisnis", "Web Development", "Brief Website", "Web Agency Jakarta"],
  },
  "elemen-landing-page-efektif": {
    slug: "elemen-landing-page-efektif", category: "Strategi Digital", readTime: "6 menit", date: "8 Desember 2026", title: "Landing Page yang Efektif: Elemen Penting untuk Mengubah Pengunjung Menjadi Prospek", subtitle: "Landing page yang terarah membantu calon pelanggan memahami penawaran dan mengambil tindakan tanpa harus mencari informasi ke banyak halaman.", author: { name: "Alexander", role: "Partner — Software House & Web Agency" },
    content: [
      { type: "paragraph", text: "Saat seseorang datang dari iklan, pencarian, atau media sosial, ia perlu memahami penawaran dalam beberapa detik pertama. Landing page memusatkan perhatian pada satu tujuan agar pesan dan tindakan berikutnya tidak bercampur." },
      { type: "heading", text: "Elemen Utama Landing Page" },
      { type: "list", items: ["Judul yang menjelaskan manfaat utama secara spesifik.", "Penjelasan singkat tentang masalah yang dibantu dan cara layanan bekerja.", "Bukti kepercayaan seperti portofolio, testimoni, sertifikasi, atau hasil yang relevan.", "Call to action yang jelas, misalnya konsultasi, demo, atau permintaan penawaran.", "Formulir atau kontak yang ringkas dan mudah digunakan di perangkat seluler."] },
      { type: "heading", text: "Kurangi Hambatan untuk Bertindak" },
      { type: "paragraph", text: "Hindari memasukkan terlalu banyak tujuan dalam satu halaman. Gunakan bahasa yang sederhana, jelaskan langkah berikutnya, dan uji apakah pengunjung dapat menemukan informasi inti tanpa harus menggulir terlalu jauh." },
      { type: "quote", text: "Landing page yang baik tidak memaksa pengunjung; ia membuat keputusan berikutnya terasa jelas dan mudah." },
      { type: "paragraph", text: "Setelah halaman tayang, tinjau perilaku pengunjung dan kualitas leads. Perbaikan kecil pada pesan, bukti, atau formulir dapat memberi dampak berarti pada konversi." },
    ], tags: ["Landing Page", "Konversi", "Website Bisnis", "Strategi Digital"],
  },
};
