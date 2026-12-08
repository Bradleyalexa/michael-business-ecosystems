import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";

export const podcastArticles: Article[] = [
  {
    id: "1",
    title: "Memulai Podcast: Panduan Lengkap dari Nol",
    excerpt:
      "Dari konsep, peralatan, distribusi, hingga promosi, ini fondasi yang perlu Anda siapkan untuk membangun podcast yang bertahan lama.",
    date: "18 Mei 2026",
    category: "Panduan",
    slug: "memulai-podcast-panduan",
  },
  {
    id: "2",
    title: "Mengapa Podcast adalah Medium yang Tepat untuk Bisnis Anda",
    excerpt:
      "Podcast bukan hanya sarana hiburan. Medium ini efektif untuk membangun otoritas, kedekatan, dan kepercayaan audiens terhadap brand Anda.",
    date: "18 Mei 2026",
    category: "Bisnis",
    slug: "podcast-untuk-bisnis",
  },
  {
    id: "3",
    title: "Tips Mendapatkan Tamu Podcast yang Berkualitas",
    excerpt:
      "Tamu yang tepat dapat menaikkan kualitas percakapan sekaligus memperluas jangkauan episode Anda. Persiapan pendekatan jadi faktor penentu.",
    date: "24 Mei 2026",
    category: "Tips",
    slug: "tips-tamu-podcast-berkualitas",
  },
  {
    id: "4",
    title: "Peralatan Dasar Podcast untuk Hasil Audio Profesional",
    excerpt:
      "Tidak perlu studio mahal untuk menghasilkan audio jernih. Pahami peralatan dasar esensial dari mikrofon hingga software editing.",
    date: "11 Juni 2026",
    category: "Peralatan",
    slug: "peralatan-dasar-podcast-profesional",
  },
  {
    id: "5",
    title: "Cara Mengatasi Gugup dan Berbicara Lancar saat Podcasting",
    excerpt:
      "Merasa kaku atau gugup di depan mikrofon? Temukan teknik olah vokal, latihan pernapasan, dan penyusunan naskah agar bicara lebih mengalir.",
    date: "15 Juni 2026",
    category: "Teknik",
    slug: "cara-bicara-lancar-podcast",
  },
  {
    id: "6",
    title: "Struktur Episode Podcast 20 Menit yang Bikin Betah Didengar",
    excerpt:
      "Durasi pendek bisa sangat kuat jika strukturnya tepat. Pelajari format episode 20 menit agar flow pembahasan tetap padat dan engaging.",
    date: "4 Juli 2026",
    category: "Panduan",
    slug: "struktur-episode-podcast-20-menit",
  },
  {
    id: "7",
    title: "Repurpose 1 Episode Jadi 10 Konten: Strategi Growth Podcast",
    excerpt:
      "Satu rekaman podcast bisa dipecah jadi banyak konten lintas platform. Gunakan strategi repurpose agar jangkauan meningkat tanpa rekaman ulang.",
    date: "4 Juli 2026",
    category: "Bisnis",
    slug: "repurpose-episode-jadi-konten",
  },
  {
    id: "8",
    title: "Teknik Opening 30 Detik yang Bikin Pendengar Langsung Nempel",
    excerpt:
      "Detik pertama menentukan apakah audiens lanjut mendengar. Pelajari struktur opening singkat yang tajam untuk meningkatkan retensi podcast.",
    date: "7 Agustus 2026",
    category: "Teknik",
    slug: "teknik-opening-30-detik-podcast",
  },
  {
    id: "9",
    title: "Menjaga Konsistensi Rilis Podcast Mingguan Tanpa Kewalahan",
    excerpt:
      "Konsistensi adalah kunci pertumbuhan podcast, tapi banyak kreator berhenti karena kelelahan. Simak sistem produksi mingguan yang realistis.",
    date: "7 Agustus 2026",
    category: "Panduan",
    slug: "konsistensi-rilis-podcast-mingguan",
  },
  {
    id: "12",
    title: "Teknik Wawancara Podcast yang Menghidupkan Percakapan",
    excerpt:
      "Wawancara yang baik membuat tamu nyaman dan percakapan mengalir. Pelajari teknik bertanya dan mendengarkan yang membuat episode lebih menarik.",
    date: "10 September 2026",
    category: "Produksi",
    slug: "teknik-wawancara-podcast",
  },
  {
    id: "13",
    title: "Strategi Promosi Podcast agar Menjangkau Pendengar Baru",
    excerpt:
      "Konten bagus saja tidak cukup; podcast perlu dipromosikan. Simak strategi distribusi dan pemasaran untuk memperluas jangkauan pendengar Anda.",
    date: "12 September 2026",
    category: "Pemasaran",
    slug: "strategi-promosi-podcast",
  },
  {
    id: "14",
    title: "Menulis Judul dan Deskripsi Episode Podcast yang Mudah Ditemukan",
    excerpt:
      "Judul yang jelas membantu calon pendengar memahami manfaat episode. Pelajari cara menyusun judul, deskripsi, dan kata kunci tanpa membuatnya terasa seperti clickbait.",
    date: "14 November 2026",
    category: "Pemasaran",
    slug: "judul-deskripsi-episode-podcast",
  },
  {
    id: "15",
    title: "Monetisasi Podcast: Menyiapkan Kerja Sama Sponsor yang Sehat",
    excerpt:
      "Kerja sama sponsor yang baik selaras dengan audiens dan menjaga kepercayaan pendengar. Kenali metrik, format iklan, dan hal yang perlu disepakati.",
    date: "16 November 2026",
    category: "Bisnis",
    slug: "monetisasi-podcast-kerja-sama-sponsor",
  },
  {
    id: "14", title: "Membuat Kalender Konten Podcast yang Realistis", excerpt: "Kalender konten membantu podcaster menyiapkan topik, tamu, promosi, dan produksi tanpa kehilangan ritme.", date: "8 Desember 2026", category: "Strategi", slug: "kalender-konten-podcast-realistik",
  },
  {
    id: "15", title: "Cara Menjaga Percakapan Podcast Tetap Natural", excerpt: "Persiapan yang tepat membuat host lebih siap mendengar, menggali cerita, dan menjaga episode tetap nyaman diikuti.", date: "8 Desember 2026", category: "Tips", slug: "menjaga-percakapan-podcast-natural",
  },
];

export const podcastArticleDetails: Record<string, ArticleDetail> = {
  "memulai-podcast-panduan": {
    slug: "memulai-podcast-panduan",
    category: "Panduan",
    readTime: "7 menit",
    date: "18 Mei 2026",
    title: "Memulai Podcast: Panduan Lengkap dari Nol",
    subtitle:
      "Podcast yang baik tidak dimulai dari alat mahal, tetapi dari konsep yang jelas, alur produksi yang rapi, dan konsistensi dalam eksekusi.",
    author: {
      name: "Tim Podcast Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
      role: "Podcast Producer",
    },
    content: [
      {
        type: "paragraph",
        text: "Banyak orang ingin mulai podcast, tetapi berhenti di tahap ide karena bingung harus mulai dari mana. Pendekatan yang paling efektif adalah menyederhanakan proses: tentukan topik, siapkan format, lalu bangun kebiasaan produksi yang realistis.",
      },
      {
        type: "heading",
        text: "Fondasi yang Perlu Disiapkan",
      },
      {
        type: "list",
        items: [
          "Tentukan audiens utama dan topik yang benar-benar Anda kuasai.",
          "Pilih format episode: solo, interview, atau panel diskusi.",
          "Gunakan peralatan audio yang cukup bersih untuk tahap awal.",
          "Susun jadwal rilis yang konsisten sejak awal.",
        ],
      },
      {
        type: "paragraph",
        text: "Setelah fondasi siap, fokus berikutnya adalah workflow. Buat proses yang sederhana dari recording, editing, penulisan deskripsi, hingga distribusi. Workflow yang rapi akan menjaga podcast tetap berjalan bahkan saat kesibukan meningkat.",
      },
      {
        type: "quote",
        text: "Podcast yang bertahan lama biasanya dibangun dengan sistem yang realistis, bukan semangat yang meledak di awal saja.",
      },
    ],
    tags: ["Podcast", "Panduan", "Produksi", "Konten"],
  },
  "podcast-untuk-bisnis": {
    slug: "podcast-untuk-bisnis",
    category: "Bisnis",
    readTime: "6 menit",
    date: "18 Mei 2026",
    title: "Mengapa Podcast adalah Medium yang Tepat untuk Bisnis Anda",
    subtitle:
      "Podcast memberi ruang bagi bisnis untuk membangun kedekatan dan otoritas melalui percakapan yang lebih dalam daripada format konten singkat.",
    author: {
      name: "Tim Strategi Konten",
      role: "Brand Communication",
    },
    content: [
      {
        type: "paragraph",
        text: "Berbeda dari iklan konvensional, podcast memungkinkan brand hadir lewat percakapan yang lebih santai dan bernilai. Audiens tidak merasa dijual, melainkan diajak memahami cara berpikir, pengalaman, dan nilai yang dipegang oleh bisnis Anda.",
      },
      {
        type: "heading",
        text: "Nilai Podcast untuk Brand",
      },
      {
        type: "list",
        items: [
          "Membangun kredibilitas melalui insight yang konsisten.",
          "Memperkuat hubungan dengan audiens lewat format yang intim.",
          "Membuka peluang kolaborasi melalui tamu dan jaringan baru.",
          "Menghasilkan aset konten yang bisa dipotong ke berbagai platform.",
        ],
      },
      {
        type: "paragraph",
        text: "Podcast juga sangat fleksibel. Satu episode dapat diturunkan menjadi klip video, kutipan media sosial, artikel blog, dan newsletter. Artinya, investasi produksi audio bisa memberi dampak jauh lebih luas dibanding satu kanal saja.",
      },
    ],
    tags: ["Podcast", "Bisnis", "Branding", "Marketing"],
  },
  "tips-tamu-podcast-berkualitas": {
    slug: "tips-tamu-podcast-berkualitas",
    category: "Tips",
    readTime: "5 menit",
    date: "24 Mei 2026",
    title: "Tips Mendapatkan Tamu Podcast yang Berkualitas",
    subtitle:
      "Tamu yang relevan dapat meningkatkan kualitas diskusi dan memperluas jangkauan podcast Anda, tetapi pendekatan yang tepat tetap menjadi kunci.",
    author: {
      name: "Tim Host Development",
      role: "Show Researcher",
    },
    content: [
      {
        type: "paragraph",
        text: "Mengundang tamu bukan sekadar mencari nama besar. Tamu yang baik adalah mereka yang relevan dengan audiens, mampu bercerita dengan jelas, dan punya sudut pandang yang memperkaya percakapan.",
      },
      {
        type: "heading",
        text: "Strategi Mendekati Calon Tamu",
      },
      {
        type: "list",
        items: [
          "Jelaskan tema episode dan manfaat bagi audiens secara singkat.",
          "Tunjukkan kenapa calon tamu cocok untuk topik tersebut.",
          "Buat proses booking yang sederhana dan tidak bertele-tele.",
          "Siapkan brief sebelum rekaman agar tamu merasa lebih aman.",
        ],
      },
      {
        type: "quote",
        text: "Tamu yang merasa dihargai sebelum rekaman biasanya memberi percakapan yang jauh lebih terbuka saat rekaman berlangsung.",
      },
      {
        type: "paragraph",
        text: "Setelah episode tayang, jangan berhenti di situ. Bangun relasi lanjutan dengan tamu, karena jaringan yang baik sering menjadi sumber kolaborasi episode-episode terbaik berikutnya.",
      },
    ],
    tags: ["Podcast", "Interview", "Guest", "Host"],
  },
  "peralatan-dasar-podcast-profesional": {
    slug: "peralatan-dasar-podcast-profesional",
    category: "Peralatan",
    readTime: "5 menit",
    date: "11 Juni 2026",
    title: "Peralatan Dasar Podcast untuk Hasil Audio Profesional",
    subtitle:
      "Kualitas audio adalah penentu utama retensi pendengar podcast. Berikut panduan memilih alat sesuai anggaran Anda.",
    author: {
      name: "Tim Podcast Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
      role: "Audio Engineer",
    },
    content: [
      {
        type: "paragraph",
        text: "Banyak podcast pemula gagal mempertahankan pendengar bukan karena topiknya kurang menarik, tetapi karena kualitas audio yang buruk atau bising. Kunci utama audio podcast yang baik adalah pilihan mikrofon yang tepat dan penanganan ruangan.",
      },
      {
        type: "heading",
        text: "1. Mikrofon: USB vs XLR",
      },
      {
        type: "paragraph",
        text: "Mikrofon USB adalah pilihan termudah (plug-and-play), cocok untuk pemula. Sedangkan mikrofon XLR menawarkan kualitas audio yang lebih matang tetapi memerlukan audio interface tambahan.",
      },
      {
        type: "heading",
        text: "2. Headphone Monitor & Software Editing",
      },
      {
        type: "paragraph",
        text: "Gunakan headphone closed-back untuk memantau suara tanpa adanya kebocoran suara. Untuk software (DAW), Audacity (gratis) atau Reaper (sangat terjangkau) adalah opsi yang sangat disarankan untuk editing podcast.",
      },
    ],
    tags: ["Podcast", "Audio Gear", "Mikrofon", "Produksi"],
  },
  "cara-bicara-lancar-podcast": {
    slug: "cara-bicara-lancar-podcast",
    category: "Teknik",
    readTime: "6 menit",
    date: "15 Juni 2026",
    title: "Cara Mengatasi Gugup dan Berbicara Lancar saat Podcasting",
    subtitle:
      "Kemampuan berbicara yang luwes di depan mikrofon dapat dilatih. Hilangkan kecemasan Anda dengan panduan praktis ini.",
    author: {
      name: "Tim Talent Development",
      role: "Vocal & Presentation Coach",
    },
    content: [
      {
        type: "paragraph",
        text: "Sangat wajar jika Anda merasa gugup atau kaku saat pertama kali berbicara di depan mikrofon. Bahkan podcaster berpengalaman pun membutuhkan latihan khusus sebelum memulai rekaman agar suara terdengar natural dan bersahabat.",
      },
      {
        type: "heading",
        text: "1. Membuat Script Outline (Bukan Teks Lengkap)",
      },
      {
        type: "paragraph",
        text: "Membaca teks lengkap sering kali membuat Anda terdengar monoton seperti membaca buku. Cukup tulis poin-poin penting (outline) agar cara penyampaian Anda tetap santai dan mengalir secara spontan.",
      },
      {
        type: "heading",
        text: "2. Latihan Pernapasan dan Pemanasan Suara",
      },
      {
        type: "paragraph",
        text: "Lakukan pernapasan diafragma selama 2-3 menit sebelum merekam. Pemanasan artikulasi sederhana seperti melafalkan huruf vokal dengan jelas membantu mengurangi slip-of-the-tongue saat berbicara cepat.",
      },
    ],
    tags: ["Podcast", "Public Speaking", "Vokal", "Tips Trik"],
  },
  "struktur-episode-podcast-20-menit": {
    slug: "struktur-episode-podcast-20-menit",
    category: "Panduan",
    readTime: "6 menit",
    date: "4 Juli 2026",
    title: "Struktur Episode Podcast 20 Menit yang Bikin Betah Didengar",
    subtitle:
      "Pendengar menyukai episode yang jelas arahnya. Struktur yang rapi membantu host menyampaikan ide tanpa berputar-putar.",
    author: {
      name: "Tim Podcast Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
      role: "Show Producer",
    },
    content: [
      {
        type: "paragraph",
        text: "Durasi 20 menit ideal untuk banyak audiens mobile yang mendengarkan saat perjalanan atau jeda kerja. Tantangannya adalah menjaga fokus topik tetap tajam tanpa kehilangan kedalaman pembahasan.",
      },
      {
        type: "heading",
        text: "Format Praktis 20 Menit",
      },
      {
        type: "list",
        items: [
          "Menit 0-2: Hook pembuka, konteks topik, dan janji nilai episode.",
          "Menit 3-12: Pembahasan inti dalam 2-3 poin utama.",
          "Menit 13-17: Contoh kasus atau pengalaman praktis.",
          "Menit 18-20: Ringkasan, call to action, dan teaser episode berikutnya.",
        ],
      },
      {
        type: "heading",
        text: "Agar Flow Tidak Kaku",
      },
      {
        type: "paragraph",
        text: "Gunakan outline poin, bukan naskah penuh. Teknik ini menjaga spontanitas bicara sambil memastikan Anda tetap on-track terhadap tujuan episode.",
      },
      {
        type: "quote",
        text: "Episode yang terstruktur membuat pendengar merasa waktunya dihargai.",
      },
      {
        type: "paragraph",
        text: "Sebelum publish, dengarkan ulang 1x sebagai audiens baru. Potong bagian repetitif dan sisakan poin yang paling bernilai agar retensi pendengar tetap tinggi sampai akhir episode.",
      },
    ],
    tags: ["Podcast", "Struktur Episode", "Host", "Konten"],
  },
  "repurpose-episode-jadi-konten": {
    slug: "repurpose-episode-jadi-konten",
    category: "Bisnis",
    readTime: "7 menit",
    date: "4 Juli 2026",
    title: "Repurpose 1 Episode Jadi 10 Konten: Strategi Growth Podcast",
    subtitle:
      "Growth podcast tidak selalu butuh rekaman lebih banyak. Kunci utamanya adalah mendistribusikan satu ide ke banyak format konten.",
    author: {
      name: "Tim Strategi Konten",
      role: "Growth and Distribution",
    },
    content: [
      {
        type: "paragraph",
        text: "Satu episode podcast sering hanya dikonsumsi oleh audiens yang sudah loyal. Padahal, materi yang sama bisa menjangkau audiens baru jika diolah ulang menjadi konten pendek untuk berbagai platform.",
      },
      {
        type: "heading",
        text: "Contoh Breakdown 1 Episode",
      },
      {
        type: "list",
        items: [
          "3-4 short clips vertikal untuk reels/shorts.",
          "1 carousel berisi ringkasan poin penting.",
          "1 thread atau caption panjang dengan insight utama.",
          "1 artikel blog dari transkrip episode.",
          "1 newsletter mingguan berbasis tema episode.",
          "1 kutipan visual untuk posting statis.",
        ],
      },
      {
        type: "heading",
        text: "Workflow Supaya Efisien",
      },
      {
        type: "list",
        items: [
          "Buat timecode highlight saat proses editing audio.",
          "Siapkan template desain agar produksi konten turunan lebih cepat.",
          "Jadwalkan distribusi konten selama 7-14 hari setelah episode tayang.",
          "Pantau performa tiap format untuk menentukan pola yang paling efektif.",
        ],
      },
      {
        type: "quote",
        text: "Di era distribusi digital, menang bukan yang paling banyak merekam, tetapi yang paling cerdas mengemas ulang pesan.",
      },
      {
        type: "paragraph",
        text: "Dengan strategi repurpose yang konsisten, setiap episode bekerja lebih lama untuk brand Anda. Hasilnya adalah efisiensi produksi lebih baik dan pertumbuhan audiens yang lebih stabil.",
      },
    ],
    tags: ["Podcast", "Repurpose", "Content Marketing", "Growth"],
  },
  "teknik-opening-30-detik-podcast": {
    slug: "teknik-opening-30-detik-podcast",
    category: "Teknik",
    readTime: "5 menit",
    date: "7 Agustus 2026",
    title: "Teknik Opening 30 Detik yang Bikin Pendengar Langsung Nempel",
    subtitle:
      "Pembuka episode yang kuat memberi alasan jelas bagi pendengar untuk bertahan sampai akhir. Teknik ini bisa diterapkan bahkan oleh host pemula.",
    author: {
      name: "Tim Podcast Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
      role: "Show Development",
    },
    content: [
      {
        type: "paragraph",
        text: "Pendengar biasanya memutuskan dalam hitungan detik apakah sebuah episode layak dilanjutkan. Opening yang terlalu panjang atau berputar-putar membuat audiens cepat berpindah ke konten lain.",
      },
      {
        type: "heading",
        text: "Struktur Opening 30 Detik",
      },
      {
        type: "list",
        items: [
          "Kalimat hook yang menyinggung masalah audiens.",
          "Janji nilai: apa yang akan pendengar dapatkan.",
          "Satu alasan kenapa topik ini relevan sekarang.",
          "Transisi cepat ke isi utama tanpa intro berlebihan.",
        ],
      },
      {
        type: "quote",
        text: "Opening yang efektif tidak menjelaskan semuanya, tapi membuat pendengar penasaran untuk lanjut.",
      },
      {
        type: "paragraph",
        text: "Uji beberapa versi opening dan pantau retensi menit pertama. Perbaikan kecil di bagian pembuka sering memberi dampak besar pada performa keseluruhan episode.",
      },
    ],
    tags: ["Podcast", "Opening", "Retensi", "Host"],
  },
  "konsistensi-rilis-podcast-mingguan": {
    slug: "konsistensi-rilis-podcast-mingguan",
    category: "Panduan",
    readTime: "6 menit",
    date: "7 Agustus 2026",
    title: "Menjaga Konsistensi Rilis Podcast Mingguan Tanpa Kewalahan",
    subtitle:
      "Rilis mingguan bisa terasa berat tanpa sistem. Dengan workflow yang sederhana, tim kecil sekalipun bisa tetap konsisten.",
    author: {
      name: "Tim Strategi Konten",
      role: "Production Workflow",
    },
    content: [
      {
        type: "paragraph",
        text: "Banyak podcast berhenti bukan karena kurang ide, tetapi karena proses produksi yang tidak realistis. Konsistensi membutuhkan sistem kerja yang berulang, bukan tenaga ekstra setiap minggu.",
      },
      {
        type: "heading",
        text: "Workflow Mingguan yang Disarankan",
      },
      {
        type: "list",
        items: [
          "Hari 1: riset topik dan outline episode.",
          "Hari 2: rekaman 1-2 episode sekaligus (batching).",
          "Hari 3: editing dan pembuatan asset promosi.",
          "Hari 4-7: distribusi konten turunan dan evaluasi data.",
        ],
      },
      {
        type: "quote",
        text: "Podcast bertumbuh dari ritme yang konsisten, bukan dari episode yang sesekali sempurna.",
      },
      {
        type: "paragraph",
        text: "Mulailah dengan target yang bisa dipenuhi minimal 8 minggu berturut-turut. Setelah ritme stabil, baru tingkatkan kualitas produksi secara bertahap agar pertumbuhan tetap sehat.",
      },
    ],
    tags: ["Podcast", "Konsistensi", "Workflow", "Produksi"],
  },
  "teknik-wawancara-podcast": {
    slug: "teknik-wawancara-podcast",
    category: "Produksi",
    readTime: "6 menit",
    date: "10 September 2026",
    title: "Teknik Wawancara Podcast yang Menghidupkan Percakapan",
    subtitle:
      "Episode wawancara yang menarik lahir dari persiapan matang dan kemampuan mendengarkan. Pelajari teknik agar percakapan terasa alami dan berbobot.",
    author: {
      name: "Tim Podcast Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
      role: "Podcast Producer",
    },
    content: [
      {
        type: "paragraph",
        text: "Format wawancara adalah salah satu yang paling populer dalam dunia podcast. Namun wawancara yang membosankan dapat membuat pendengar berhenti di tengah episode. Kunci wawancara yang menghidupkan percakapan terletak pada persiapan, teknik bertanya, dan kemampuan mendengarkan secara aktif.",
      },
      {
        type: "heading",
        text: "Persiapan Sebelum Wawancara",
      },
      {
        type: "list",
        items: [
          "Riset latar belakang dan karya narasumber secara mendalam.",
          "Siapkan daftar pertanyaan, namun jangan terpaku padanya.",
          "Tentukan tujuan dan benang merah percakapan.",
          "Pastikan kualitas audio kedua pihak baik sebelum mulai merekam.",
        ],
      },
      {
        type: "heading",
        text: "Teknik Bertanya yang Efektif",
      },
      {
        type: "list",
        items: [
          "Gunakan pertanyaan terbuka yang mengundang cerita, bukan jawaban ya/tidak.",
          "Ajukan pertanyaan lanjutan berdasarkan jawaban narasumber.",
          "Hindari pertanyaan yang terlalu panjang atau berlapis.",
          "Beri ruang bagi narasumber untuk berpikir dan menjawab.",
        ],
      },
      {
        type: "quote",
        text: "Pewawancara terbaik lebih banyak mendengarkan daripada berbicara — percakapan terbaik lahir dari rasa ingin tahu yang tulus.",
      },
      {
        type: "heading",
        text: "Mendengarkan Secara Aktif",
      },
      {
        type: "paragraph",
        text: "Banyak pewawancara sibuk memikirkan pertanyaan berikutnya sehingga melewatkan momen menarik dari jawaban narasumber. Dengan mendengarkan aktif, Anda dapat menangkap peluang untuk menggali lebih dalam dan menciptakan momen percakapan yang berkesan bagi pendengar.",
      },
      {
        type: "paragraph",
        text: "Dengan latihan dan persiapan, kemampuan wawancara Anda akan terus berkembang. Tim produksi kami siap membantu Anda menghasilkan episode wawancara yang berkualitas dari segi konten maupun teknis.",
      },
    ],
    tags: ["Wawancara", "Podcast", "Produksi", "Konten"],
  },
  "strategi-promosi-podcast": {
    slug: "strategi-promosi-podcast",
    category: "Pemasaran",
    readTime: "6 menit",
    date: "12 September 2026",
    title: "Strategi Promosi Podcast agar Menjangkau Pendengar Baru",
    subtitle:
      "Podcast hebat tidak akan berkembang tanpa promosi. Strategi distribusi dan pemasaran yang tepat membantu karya Anda menjangkau audiens yang lebih luas.",
    author: {
      name: "Tim Podcast Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
      role: "Podcast Producer",
    },
    content: [
      {
        type: "paragraph",
        text: "Memproduksi podcast berkualitas hanyalah separuh dari pekerjaan. Agar karya Anda didengar, dibutuhkan strategi promosi yang konsisten. Banyak podcaster berbakat gagal berkembang karena mengabaikan aspek pemasaran.",
      },
      {
        type: "heading",
        text: "Manfaatkan Media Sosial",
      },
      {
        type: "list",
        items: [
          "Buat potongan audio atau video pendek (audiogram) sebagai teaser episode.",
          "Bagikan kutipan menarik dari episode dalam bentuk visual.",
          "Gunakan platform yang sesuai dengan audiens target Anda.",
          "Dorong interaksi dengan mengajukan pertanyaan kepada pengikut.",
        ],
      },
      {
        type: "heading",
        text: "Optimalkan Penemuan (Discoverability)",
      },
      {
        type: "list",
        items: [
          "Tulis judul dan deskripsi episode yang jelas dan mengandung kata kunci.",
          "Distribusikan podcast ke berbagai platform populer.",
          "Buat halaman atau website khusus untuk podcast Anda.",
          "Konsisten dengan branding, logo, dan nama acara.",
        ],
      },
      {
        type: "quote",
        text: "Promosi yang baik bukan sekadar menyebarkan tautan, melainkan membangun komunitas yang menantikan setiap episode baru.",
      },
      {
        type: "heading",
        text: "Kolaborasi dan Jaringan",
      },
      {
        type: "paragraph",
        text: "Berkolaborasi dengan podcaster lain atau mengundang narasumber yang memiliki audiens sendiri dapat memperluas jangkauan secara signifikan. Cross-promotion antar podcast adalah salah satu strategi paling efektif untuk mendapatkan pendengar baru yang relevan.",
      },
      {
        type: "paragraph",
        text: "Dengan strategi promosi yang terencana dan konsisten, podcast Anda berpeluang bertumbuh lebih cepat. Tim kami siap membantu merancang strategi konten dan distribusi yang sesuai dengan tujuan Anda.",
      },
    ],
    tags: ["Promosi", "Pemasaran", "Podcast", "Pertumbuhan"],
  },
  "judul-deskripsi-episode-podcast": {
    slug: "judul-deskripsi-episode-podcast",
    category: "Pemasaran",
    readTime: "6 menit",
    date: "14 November 2026",
    title: "Menulis Judul dan Deskripsi Episode Podcast yang Mudah Ditemukan",
    subtitle:
      "Judul dan deskripsi yang informatif membuat episode lebih mudah dipahami, dicari, dan dipilih oleh pendengar yang tepat.",
    author: {
      name: "Tim Podcast Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
      role: "Podcast Producer",
    },
    content: [
      {
        type: "paragraph",
        text: "Sebelum menekan tombol play, calon pendengar biasanya melihat judul dan deskripsi episode. Keduanya perlu menjelaskan topik serta alasan episode itu layak didengar, tanpa menjanjikan sesuatu yang tidak dibahas.",
      },
      {
        type: "heading",
        text: "Mulai dari Pertanyaan Pendengar",
      },
      {
        type: "paragraph",
        text: "Tentukan satu kebutuhan atau pertanyaan utama yang dijawab episode. Tempatkan topik penting di bagian awal judul, gunakan kata-kata yang biasa dipakai audiens, dan hindari istilah internal yang hanya dipahami tim produksi.",
      },
      {
        type: "list",
        items: [
          "Buat judul spesifik dan mudah dibaca di layar ponsel.",
          "Sebutkan nama tamu jika relevan dengan daya tarik episode.",
          "Hindari judul sensasional yang tidak sesuai isi percakapan.",
          "Gunakan pola judul yang konsisten agar identitas acara mudah dikenali.",
        ],
      },
      {
        type: "heading",
        text: "Tulis Deskripsi yang Berguna",
      },
      {
        type: "paragraph",
        text: "Dalam beberapa kalimat, ringkas pokok pembahasan, sebutkan narasumber, dan jelaskan hal yang akan dibawa pulang pendengar. Tambahkan tautan atau catatan pendukung bila diperlukan, lalu periksa kembali nama dan informasi sebelum episode diterbitkan.",
      },
      {
        type: "quote",
        text: "Metadata yang baik membantu pendengar menemukan isi yang tepat dan membantu kreator menyampaikan janji episode dengan jujur.",
      },
      {
        type: "paragraph",
        text: "Sesudah rilis, amati episode mana yang paling banyak ditemukan dan diselesaikan. Gunakan pola yang berhasil sebagai bahan belajar, bukan alasan untuk mengulang judul yang sama. Tim produksi kami dapat membantu merancang kemasan konten yang sesuai karakter podcast Anda.",
      },
    ],
    tags: ["Podcast", "Judul Episode", "Deskripsi", "Pemasaran Konten"],
  },
  "monetisasi-podcast-kerja-sama-sponsor": {
    slug: "monetisasi-podcast-kerja-sama-sponsor",
    category: "Bisnis",
    readTime: "7 menit",
    date: "16 November 2026",
    title: "Monetisasi Podcast: Menyiapkan Kerja Sama Sponsor yang Sehat",
    subtitle:
      "Sponsor dapat mendukung keberlanjutan podcast ketika produk, cara penyampaian, dan kesepakatannya cocok dengan kebutuhan pendengar.",
    author: {
      name: "Tim Podcast Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
      role: "Podcast Producer",
    },
    content: [
      {
        type: "paragraph",
        text: "Monetisasi bukan hanya soal jumlah unduhan. Bagi sponsor, kecocokan audiens dan kepercayaan yang dibangun kreator juga bernilai. Karena itu, persiapan kerja sama dimulai dengan memahami pendengar dan tujuan acara.",
      },
      {
        type: "heading",
        text: "Siapkan Gambaran Audiens dan Performa",
      },
      {
        type: "list",
        items: [
          "Jelaskan tema acara, profil pendengar, dan jadwal rilis.",
          "Bagikan data performa yang tersedia secara jujur dan konsisten.",
          "Tunjukkan contoh episode serta cara Anda berinteraksi dengan audiens.",
          "Tentukan kategori produk yang memang relevan bagi pendengar.",
        ],
      },
      {
        type: "heading",
        text: "Sepakati Format dan Batas Editorial",
      },
      {
        type: "paragraph",
        text: "Diskusikan apakah sponsor mendapat penyebutan singkat, segmen khusus, atau episode kolaborasi. Sepakati jumlah penayangan, jadwal, materi yang disediakan, proses persetujuan, kompensasi, dan cara menangani perubahan jadwal secara tertulis.",
      },
      {
        type: "quote",
        text: "Kerja sama terbaik memberi nilai bagi sponsor sekaligus menjaga alasan pendengar mempercayai podcast Anda.",
      },
      {
        type: "paragraph",
        text: "Sampaikan hubungan komersial dengan transparan dan jaga agar rekomendasi tetap sesuai pengalaman serta kebijakan acara. Evaluasi hasil setelah kampanye selesai, lalu gunakan pembelajaran itu untuk menyusun kerja sama berikutnya. Tim kami dapat membantu menyiapkan format sponsor yang terasa alami bagi program Anda.",
      },
    ],
    tags: ["Monetisasi", "Sponsor", "Podcast", "Bisnis Kreatif"],
  },
  "kalender-konten-podcast-realistik": {
    slug: "kalender-konten-podcast-realistik", category: "Strategi", readTime: "5 menit", date: "8 Desember 2026", title: "Membuat Kalender Konten Podcast yang Realistis", subtitle: "Rencana yang realistis membantu tim podcast menjaga kualitas episode sekaligus memberi ruang untuk promosi dan evaluasi.", author: { name: "Tim Podcast Michael Huang", role: "Content & Production" },
    content: [
      { type: "paragraph", text: "Konsistensi podcast tidak hanya bergantung pada semangat merekam. Kalender konten membantu tim melihat rangkaian kerja dari penentuan topik sampai publikasi, sehingga jadwal tidak selalu ditentukan pada menit terakhir." },
      { type: "heading", text: "Komponen Kalender yang Berguna" },
      { type: "list", items: ["Tema atau tujuan setiap episode serta pendengar yang ingin dijangkau.", "Status calon tamu, waktu rekam, dan kebutuhan riset.", "Tenggat editing, persetujuan materi, serta jadwal tayang.", "Rencana potongan video, kutipan, dan materi promosi setelah episode rilis."] },
      { type: "heading", text: "Sisakan Ruang untuk Perubahan" },
      { type: "paragraph", text: "Jadwal yang baik tidak harus penuh. Beri jeda untuk revisi, tamu yang berhalangan, atau topik yang mendadak relevan. Lebih baik membuat target yang dapat dipenuhi daripada frekuensi tinggi yang berhenti setelah beberapa minggu." },
      { type: "quote", text: "Kalender konten yang realistis membuat konsistensi terasa seperti sistem, bukan tekanan." },
      { type: "paragraph", text: "Tinjau kalender setiap bulan dan gunakan data sederhana—topik, respons audiens, serta beban produksi—untuk memilih perbaikan pada periode berikutnya." },
    ], tags: ["Podcast", "Kalender Konten", "Strategi Konten", "Produksi Podcast"],
  },
  "menjaga-percakapan-podcast-natural": {
    slug: "menjaga-percakapan-podcast-natural", category: "Tips", readTime: "5 menit", date: "8 Desember 2026", title: "Cara Menjaga Percakapan Podcast Tetap Natural", subtitle: "Episode yang nyaman didengar lahir dari riset, struktur yang longgar, dan rasa ingin tahu yang tulus dari host.", author: { name: "Tim Podcast Michael Huang", role: "Content & Production" },
    content: [
      { type: "paragraph", text: "Pendengar dapat merasakan ketika percakapan hanya mengikuti daftar pertanyaan. Persiapan tetap penting, tetapi host perlu memberi ruang agar tamu dapat bercerita dengan caranya sendiri." },
      { type: "heading", text: "Siapkan Peta, Bukan Naskah Kaku" },
      { type: "list", items: ["Pelajari latar belakang tamu dan pilih beberapa tema utama.", "Susun pertanyaan pembuka yang ringan untuk membangun kenyamanan.", "Gunakan pertanyaan lanjutan berdasarkan jawaban, bukan sekadar pindah ke daftar berikutnya.", "Tandai poin penting yang perlu dirangkum sebelum episode selesai."] },
      { type: "heading", text: "Dengarkan dengan Aktif" },
      { type: "paragraph", text: "Host tidak perlu takut memberi jeda atau meminta contoh ketika jawaban masih umum. Respons yang benar-benar menanggapi cerita tamu membuat pendengar merasa diajak mengikuti percakapan, bukan mendengar wawancara formal." },
      { type: "quote", text: "Percakapan yang natural bukan tanpa persiapan; ia adalah persiapan yang memberi ruang untuk mendengar." },
      { type: "paragraph", text: "Setelah rekaman, catat momen yang terasa hidup dan pelajari polanya. Evaluasi kecil dari satu episode dapat membuat kemampuan host berkembang secara konsisten." },
    ], tags: ["Podcast", "Wawancara", "Host Podcast", "Komunikasi"],
  },
};
