import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";

export const musicArticles: Article[] = [
  {
    id: "1",
    title: "Proses Rekaman Studio: Dari Konsep Hingga Master",
    excerpt:
      "Rekaman profesional bukan hanya soal memasang mikrofon. Pelajari tahapan lengkap produksi musik dari pre-production hingga mastering.",
    date: "12 Mei 2026",
    category: "Studio",
    slug: "proses-rekaman-studio",
  },
  {
    id: "2",
    title: "Mixing vs Mastering: Apa Bedanya?",
    excerpt:
      "Banyak musisi bingung membedakan mixing dan mastering. Artikel ini menjelaskan peran masing-masing dalam rantai produksi audio.",
    date: "15 Mei 2026",
    category: "Teknis",
    slug: "mixing-vs-mastering",
  },
  {
    id: "3",
    title: "Cara Mendistribusikan Musik ke Spotify dan Apple Music",
    excerpt:
      "Setelah rekaman selesai, langkah berikutnya adalah distribusi digital. Pelajari cara mendaftarkan musik Anda ke platform streaming.",
    date: "24 Mei 2026",
    category: "Distribusi",
    slug: "distribusi-musik-streaming",
  },
  {
    id: "4",
    title: "Peralatan Home Studio Esensial untuk Pemula",
    excerpt:
      "Ingin membangun studio musik sendiri di rumah? Berikut adalah daftar peralatan esensial paling hemat untuk memulai produksi musik.",
    date: "15 Juni 2026",
    category: "Peralatan",
    slug: "peralatan-home-studio-pemula",
  },
  {
    id: "5",
    title: "Memahami DAW Terbaik untuk Kebutuhan Anda",
    excerpt:
      "Dari FL Studio hingga Ableton Live, setiap software DAW memiliki keunggulan tersendiri. Temukan DAW yang paling sesuai dengan alur kerja Anda.",
    date: "15 Juni 2026",
    category: "Software",
    slug: "memilih-daw-terbaik",
  },
  {
    id: "6",
    title: "Vokal Nempel di Mix: Teknik Dasar agar Suara Lebih Maju",
    excerpt:
      "Vokal sering tenggelam saat lagu makin ramai. Pelajari teknik EQ, compression, dan automation sederhana agar vokal tetap jelas dan emosional.",
    date: "4 Juli 2026",
    category: "Teknis",
    slug: "vokal-nempel-di-mix",
  },
  {
    id: "7",
    title: "Release Plan Single 30 Hari: Strategi Rilis Musik yang Lebih Rapi",
    excerpt:
      "Rilis lagu tanpa perencanaan sering lewat begitu saja. Gunakan timeline 30 hari untuk membangun hype sebelum dan sesudah tanggal rilis.",
    date: "4 Juli 2026",
    category: "Distribusi",
    slug: "release-plan-single-30-hari",
  },
  {
    id: "8",
    title: "Template Mixing Dasar: Cara Hemat Waktu untuk Produksi Lagu Rutin",
    excerpt:
      "Membangun template mixing membuat workflow lebih konsisten dan cepat. Cocok untuk produser yang merilis lagu secara berkala.",
    date: "7 Agustus 2026",
    category: "Teknis",
    slug: "template-mixing-dasar",
  },
  {
    id: "9",
    title: "Monetisasi Musisi Independen di Era Streaming: Dari Royalti sampai Merchandise",
    excerpt:
      "Pendapatan musisi tidak hanya dari stream. Pahami kombinasi kanal monetisasi agar karier musik lebih berkelanjutan.",
    date: "7 Agustus 2026",
    category: "Distribusi",
    slug: "monetisasi-musisi-independen-streaming",
  },
  {
    id: "10",
    title: "Panduan Soundproofing Studio Rumahan yang Efektif dan Terjangkau",
    excerpt:
      "Rekaman di rumah sering terganggu suara luar. Pelajari solusi akustik dan soundproofing praktis yang tidak perlu biaya besar untuk hasil yang lebih profesional.",
    date: "8 September 2026",
    category: "Studio",
    slug: "soundproofing-studio-rumahan",
  },
  {
    id: "11",
    title: "Kolaborasi Musisi di Era Digital: Cara Kerja Bareng Jarak Jauh",
    excerpt:
      "Internet membuka peluang kolaborasi tanpa batas geografis. Simak alat, platform, dan workflow terbaik untuk mengerjakan proyek musik bersama secara remote.",
    date: "8 September 2026",
    category: "Studio",
    slug: "kolaborasi-musisi-jarak-jauh",
  },
  {
    id: "12",
    title: "Memahami Royalti Musik: Dari Streaming Hingga Performing Rights",
    excerpt:
      "Royalti adalah sumber pendapatan utama musisi di era digital. Kenali jenis-jenis royalti dan cara mengelolanya agar karya Anda tetap menghasilkan.",
    date: "10 Oktober 2026",
    category: "Bisnis Musik",
    slug: "memahami-royalti-musik",
  },
  {
    id: "13",
    title: "Tips Membangun Home Studio dengan Budget Terbatas",
    excerpt:
      "Tak perlu biaya besar untuk mulai memproduksi musik berkualitas. Simak panduan menyusun home studio fungsional dengan anggaran yang efisien.",
    date: "12 Oktober 2026",
    category: "Studio",
    slug: "membangun-home-studio-budget",
  },
  {
    id: "14",
    title: "Checklist Merilis Lagu ke Platform Digital",
    excerpt:
      "Persiapan metadata, sampul, hak cipta, dan jadwal rilis membantu distribusi lagu berjalan lebih rapi dan mengurangi koreksi setelah tayang.",
    date: "14 November 2026",
    category: "Distribusi",
    slug: "checklist-rilis-lagu-digital",
  },
  {
    id: "15",
    title: "Membuat Split Sheet: Menyepakati Pembagian Hak dan Royalti Musik",
    excerpt:
      "Catatan pembagian kontribusi sejak awal membantu penulis lagu, produser, dan kolaborator memiliki pemahaman yang sama tentang karya.",
    date: "16 November 2026",
    category: "Bisnis Musik",
    slug: "split-sheet-pembagian-hak-royalti",
  },
  {
    id: "16", title: "Persiapan Sebelum Sesi Rekaman Vokal", excerpt: "Persiapan lagu, kondisi suara, dan komunikasi dengan produser membantu sesi vokal berjalan lebih fokus dan efisien.", date: "8 Desember 2026", category: "Studio", slug: "persiapan-sebelum-sesi-rekaman-vokal",
  },
  {
    id: "17", title: "Cara Memberi Brief Produksi Musik kepada Produser", excerpt: "Brief yang jelas membantu produser memahami arah lagu tanpa menghilangkan ruang kreatif dalam proses produksi.", date: "8 Desember 2026", category: "Produksi", slug: "brief-produksi-musik-untuk-produser",
  },
];

export const musicArticleDetails: Record<string, ArticleDetail> = {
  "proses-rekaman-studio": {
    slug: "proses-rekaman-studio",
    category: "Studio",
    readTime: "7 menit",
    date: "12 Mei 2026",
    title: "Proses Rekaman Studio: Dari Konsep Hingga Master",
    subtitle:
      "Produksi musik yang rapi selalu dimulai dari perencanaan yang jelas. Dari ide lagu sampai file final, setiap tahap punya peran penting.",
    author: {
      name: "Tim Produksi Michael Music",
      role: "Studio Engineer",
    },
    content: [
      {
        type: "paragraph",
        text: "Banyak musisi mengira proses rekaman selesai ketika vokal sudah terekam. Padahal, hasil akhir yang profesional bergantung pada rangkaian kerja yang disiplin: pre-production, tracking, editing, mixing, hingga mastering.",
      },
      {
        type: "heading",
        text: "Tahap 1: Pre-Production",
      },
      {
        type: "list",
        items: [
          "Menyusun aransemen dan menentukan tempo final.",
          "Membuat demo untuk menguji struktur lagu.",
          "Menetapkan referensi sound sesuai genre.",
          "Menyiapkan jadwal take per instrumen agar sesi efisien.",
        ],
      },
      {
        type: "heading",
        text: "Tahap 2: Tracking dan Editing",
      },
      {
        type: "paragraph",
        text: "Di tahap tracking, kualitas performa dan pemilihan mikrofon sangat menentukan karakter audio. Setelah itu, engineer melakukan comping, tuning seperlunya, dan pembersihan noise agar materi siap masuk tahap mixing.",
      },
      {
        type: "quote",
        text: "Rekaman yang baik bukan yang paling keras, tetapi yang paling jujur menangkap emosi lagu.",
      },
      {
        type: "heading",
        text: "Tahap 3: Mixing dan Mastering",
      },
      {
        type: "paragraph",
        text: "Mixing menyeimbangkan semua elemen lagu agar saling menyatu, sementara mastering menyiapkan hasil akhir agar konsisten di berbagai platform seperti Spotify, YouTube, dan Apple Music. Kombinasi keduanya menentukan pengalaman dengar pendengar.",
      },
    ],
    tags: ["Studio", "Recording", "Mixing", "Mastering"],
  },
  "mixing-vs-mastering": {
    slug: "mixing-vs-mastering",
    category: "Teknis",
    readTime: "6 menit",
    date: "15 Mei 2026",
    title: "Mixing vs Mastering: Apa Bedanya?",
    subtitle:
      "Keduanya sering disamakan, padahal fungsi mixing dan mastering berbeda. Memahami perbedaannya membantu musisi mengambil keputusan produksi yang tepat.",
    author: {
      name: "Tim Audio Michael Music",
      role: "Mixing Engineer",
    },
    content: [
      {
        type: "paragraph",
        text: "Mixing bekerja di level multitrack: vokal, drum, bass, gitar, synth, dan elemen lain diolah agar terdengar seimbang. Mastering bekerja di level stereo final untuk memoles hasil akhir dan memastikan kualitas terjaga lintas perangkat.",
      },
      {
        type: "heading",
        text: "Apa yang Terjadi Saat Mixing?",
      },
      {
        type: "list",
        items: [
          "Mengatur level volume antar instrumen.",
          "Membentuk karakter tonal dengan EQ.",
          "Mengontrol dinamika menggunakan kompresor.",
          "Memberi ruang dimensi dengan reverb dan delay.",
        ],
      },
      {
        type: "heading",
        text: "Apa yang Terjadi Saat Mastering?",
      },
      {
        type: "list",
        items: [
          "Menyeimbangkan tonal keseluruhan lagu.",
          "Menjaga loudness agar sesuai standar platform.",
          "Meningkatkan konsistensi antar lagu dalam satu EP/album.",
          "Menyiapkan format final untuk distribusi digital.",
        ],
      },
      {
        type: "paragraph",
        text: "Jika mixing adalah menyusun tiap komponen masakan, mastering adalah plating terakhir sebelum disajikan. Keduanya perlu agar karya terdengar matang dan kompetitif.",
      },
    ],
    tags: ["Audio", "Mixing", "Mastering", "Produksi Musik"],
  },
  "distribusi-musik-streaming": {
    slug: "distribusi-musik-streaming",
    category: "Distribusi",
    readTime: "5 menit",
    date: "24 Mei 2026",
    title: "Cara Mendistribusikan Musik ke Spotify dan Apple Music",
    subtitle:
      "Setelah proses produksi selesai, distribusi digital adalah langkah penting agar lagu Anda bisa ditemukan pendengar di berbagai platform streaming.",
    author: {
      name: "Tim Rilis Digital Michael Music",
      role: "Digital Distribution",
    },
    content: [
      {
        type: "paragraph",
        text: "Musisi independen kini bisa merilis lagu tanpa label besar, tetapi tetap perlu strategi distribusi yang benar. Kunci utamanya adalah metadata rapi, artwork sesuai standar, dan jadwal rilis yang terencana.",
      },
      {
        type: "heading",
        text: "Checklist Sebelum Rilis",
      },
      {
        type: "list",
        items: [
          "Siapkan file audio WAV 24-bit berkualitas final master.",
          "Gunakan artwork cover dengan resolusi yang sesuai ketentuan distributor.",
          "Pastikan judul lagu, nama artis, dan credit sudah konsisten.",
          "Tentukan tanggal rilis minimal 2-3 minggu sebelum publish.",
        ],
      },
      {
        type: "heading",
        text: "Sesudah Lagu Tayang",
      },
      {
        type: "paragraph",
        text: "Optimalkan profil artis, dorong playlist pitching, dan jalankan konten promosi pendek di media sosial. Distribusi bukan sekadar upload file, tetapi proses membangun momentum audiens secara berkelanjutan.",
      },
    ],
    tags: ["Distribusi", "Spotify", "Apple Music", "Rilis Digital"],
  },
  "peralatan-home-studio-pemula": {
    slug: "peralatan-home-studio-pemula",
    category: "Peralatan",
    readTime: "6 menit",
    date: "15 Juni 2026",
    title: "Peralatan Home Studio Esensial untuk Pemula",
    subtitle:
      "Membangun workstation musik pribadi tidak melulu mahal. Fokus pada perangkat inti adalah kunci efisiensi budget.",
    author: {
      name: "Tim Audio Michael Music",
      role: "Gear Consultant",
    },
    content: [
      {
        type: "paragraph",
        text: "Membuat musik dari kenyamanan kamar sendiri kini bukan lagi impian yang mahal. Berkat kemajuan teknologi audio digital, Anda bisa merekam, memproduksi, dan memproses musik berkualitas tinggi hanya dengan beberapa alat utama.",
      },
      {
        type: "heading",
        text: "1. Komputer atau Laptop (DAW Host)",
      },
      {
        type: "paragraph",
        text: "Komputer Anda adalah otak dari studio. Pastikan memiliki RAM minimal 8GB (direkomendasikan 16GB) dan penyimpanan SSD agar pemuatan instrumen virtual serta pengolahan audio berjalan lancar.",
      },
      {
        type: "heading",
        text: "2. Audio Interface (Soundcard)",
      },
      {
        type: "paragraph",
        text: "Audio interface mengubah sinyal analog dari mikrofon atau instrumen menjadi data digital. Pilihlah interface yang memiliki preamp berkualitas baik dengan opsi phantom power 48V.",
      },
      {
        type: "heading",
        text: "3. Mikrofon Kondensor & Headphone Monitor",
      },
      {
        type: "paragraph",
        text: "Untuk vokal atau instrumen akustik, mikrofon kondensor adalah pilihan standar. Pasangkan dengan headphone monitor tipe closed-back agar suara instrumen tidak bocor kembali ke rekaman mikrofon.",
      },
    ],
    tags: ["Home Studio", "Audio Interface", "Mikrofon", "Gear Guide"],
  },
  "memilih-daw-terbaik": {
    slug: "memilih-daw-terbaik",
    category: "Software",
    readTime: "5 menit",
    date: "15 Juni 2026",
    title: "Memahami DAW Terbaik untuk Kebutuhan Anda",
    subtitle:
      "Memilih software utama untuk berkreasi musik bisa membingungkan. Mari bandingkan DAW terpopuler di kalangan produser musik.",
    author: {
      name: "Tim Kreatif Michael Music",
      role: "Music Producer",
    },
    content: [
      {
        type: "paragraph",
        text: "Digital Audio Workstation (DAW) adalah perangkat lunak utama tempat Anda merekam, menyusun aransemen, melakukan mixing, dan mengekspor musik. Tidak ada DAW yang mutlak terbaik, melainkan mana yang paling cocok dengan kreativitas Anda.",
      },
      {
        type: "heading",
        text: "FL Studio: Surganya Pembuat Beat",
      },
      {
        type: "paragraph",
        text: "Sangat populer untuk genre EDM, hip-hop, dan pop. FL Studio terkenal dengan fitur Step Sequencer-nya yang intuitif dan lisensi update gratis seumur hidup.",
      },
      {
        type: "heading",
        text: "Ableton Live: Terbaik untuk Live Performance & Loop",
      },
      {
        type: "paragraph",
        text: "Jika alur kerja Anda banyak bermain dengan contoh suara (sampling) atau ingin menggunakannya untuk penampilan langsung di panggung, Ableton Live memiliki Session View yang sangat fleksibel.",
      },
      {
        type: "heading",
        text: "Logic Pro & Reaper: Pilihan Rekaman Klasik",
      },
      {
        type: "paragraph",
        text: "Logic Pro adalah pilihan eksklusif pengguna Mac dengan instrumen bawaan yang melimpah. Sementara Reaper sangat ringan dan fleksibel dengan lisensi yang sangat terjangkau.",
      },
    ],
    tags: ["DAW", "Software", "FL Studio", "Ableton", "Logic Pro"],
  },
  "vokal-nempel-di-mix": {
    slug: "vokal-nempel-di-mix",
    category: "Teknis",
    readTime: "6 menit",
    date: "4 Juli 2026",
    title: "Vokal Nempel di Mix: Teknik Dasar agar Suara Lebih Maju",
    subtitle:
      "Vokal adalah pusat perhatian di banyak genre. Dengan penanganan yang tepat, vokal bisa terdengar jelas tanpa harus terlalu keras.",
    author: {
      name: "Tim Audio Michael Music",
      role: "Mixing Engineer",
    },
    content: [
      {
        type: "paragraph",
        text: "Masalah paling umum dalam mixing adalah vokal terasa tertutup instrumen lain, terutama ketika aransemen mulai padat. Solusinya bukan sekadar menaikkan volume vokal, tetapi membangun ruang frekuensi dan dinamika yang seimbang.",
      },
      {
        type: "heading",
        text: "Langkah Dasar Membuat Vokal Lebih Maju",
      },
      {
        type: "list",
        items: [
          "High-pass filter seperlunya untuk membersihkan low rumble yang tidak perlu.",
          "Cut frekuensi boxy pada vokal jika terdengar keruh, lalu boost presence secara halus.",
          "Gunakan compressor dengan setting moderat agar level vokal lebih stabil.",
          "Beri de-esser untuk mengontrol sibilance tanpa membuat vokal kusam.",
        ],
      },
      {
        type: "heading",
        text: "Peran Automation dalam Chorus",
      },
      {
        type: "paragraph",
        text: "Automation volume sangat membantu menjaga artikulasi kata-kata penting, terutama di bagian chorus yang ramai. Naikkan level vokal sedikit pada frase kunci agar emosi lagu tetap sampai ke pendengar.",
      },
      {
        type: "quote",
        text: "Mix vokal yang bagus bukan yang paling keras, tapi yang paling mudah dipahami dan dirasakan.",
      },
      {
        type: "paragraph",
        text: "Selain plugin, kualitas performa vokal saat tracking tetap krusial. Rekaman yang baik sejak awal akan jauh lebih mudah dipoles saat mixing dan memberi hasil akhir yang lebih natural.",
      },
    ],
    tags: ["Vokal", "Mixing", "EQ", "Compression"],
  },
  "release-plan-single-30-hari": {
    slug: "release-plan-single-30-hari",
    category: "Distribusi",
    readTime: "7 menit",
    date: "4 Juli 2026",
    title: "Release Plan Single 30 Hari: Strategi Rilis Musik yang Lebih Rapi",
    subtitle:
      "Single yang bagus butuh strategi publikasi yang terstruktur. Rencana 30 hari membantu Anda mengubah rilis lagu menjadi momentum audiens.",
    author: {
      name: "Tim Rilis Digital Michael Music",
      role: "Campaign Planner",
    },
    content: [
      {
        type: "paragraph",
        text: "Banyak musisi hanya fokus pada tanggal rilis, padahal keberhasilan single sangat dipengaruhi aktivitas sebelum dan sesudah hari H. Release plan membantu Anda menjaga konsistensi pesan, konten, dan engagement selama satu siklus kampanye.",
      },
      {
        type: "heading",
        text: "Minggu 1-2: Persiapan dan Teaser",
      },
      {
        type: "list",
        items: [
          "Finalisasi master, artwork, dan metadata distribusi.",
          "Rilis teaser audio 10-15 detik di media sosial.",
          "Bangun pre-save campaign untuk Spotify.",
          "Siapkan narasi cerita di balik lagu untuk materi promosi.",
        ],
      },
      {
        type: "heading",
        text: "Minggu 3-4: Hari Rilis dan Follow-Up",
      },
      {
        type: "list",
        items: [
          "Publish konten rilis utama di semua kanal pada hari yang sama.",
          "Dorong user-generated content dengan challenge atau duet reels.",
          "Bagikan insight proses kreatif untuk memperpanjang umur kampanye.",
          "Pantau data streaming awal untuk evaluasi promosi berikutnya.",
        ],
      },
      {
        type: "quote",
        text: "Rilis musik yang efektif bukan ledakan satu hari, melainkan percakapan yang dibangun bertahap.",
      },
      {
        type: "paragraph",
        text: "Dengan timeline yang realistis, Anda bisa menjaga energi tim, konsistensi konten, dan peluang lagu masuk radar audiens baru. Strategi sederhana namun konsisten sering lebih kuat daripada promosi besar yang sekali lewat.",
      },
    ],
    tags: ["Rilis Musik", "Distribusi", "Marketing", "Spotify"],
  },
  "template-mixing-dasar": {
    slug: "template-mixing-dasar",
    category: "Teknis",
    readTime: "6 menit",
    date: "7 Agustus 2026",
    title:
      "Template Mixing Dasar: Cara Hemat Waktu untuk Produksi Lagu Rutin",
    subtitle:
      "Template mixing yang baik membantu Anda fokus pada kreativitas, bukan mengulang setup teknis dari nol di setiap proyek.",
    author: {
      name: "Tim Audio Michael Music",
      role: "Mix Engineer",
    },
    content: [
      {
        type: "paragraph",
        text: "Produser yang aktif merilis lagu sering kehilangan waktu hanya untuk menata session awal. Dengan template mixing, Anda bisa memulai lebih cepat dengan struktur channel, routing, dan plugin dasar yang sudah siap.",
      },
      {
        type: "heading",
        text: "Elemen Template yang Disarankan",
      },
      {
        type: "list",
        items: [
          "Grouping standar: drums, bass, instrument, vocal, FX.",
          "Bus processing ringan untuk menjaga headroom awal.",
          "Marker section lagu agar editing lebih cepat.",
          "Utility tracks untuk referensi dan A/B check.",
        ],
      },
      {
        type: "quote",
        text: "Template yang baik mempercepat keputusan kreatif tanpa membatasi karakter lagu.",
      },
      {
        type: "paragraph",
        text: "Template bukan aturan kaku. Gunakan sebagai fondasi, lalu sesuaikan sesuai genre dan kebutuhan proyek. Dengan pendekatan ini, konsistensi output meningkat tanpa mengorbankan orisinalitas.",
      },
    ],
    tags: ["Mixing", "Template", "DAW", "Workflow"],
  },
  "monetisasi-musisi-independen-streaming": {
    slug: "monetisasi-musisi-independen-streaming",
    category: "Distribusi",
    readTime: "7 menit",
    date: "7 Agustus 2026",
    title:
      "Monetisasi Musisi Independen di Era Streaming: Dari Royalti sampai Merchandise",
    subtitle:
      "Karier musik berkelanjutan membutuhkan strategi pendapatan yang beragam. Streaming penting, tetapi bukan satu-satunya sumber pemasukan.",
    author: {
      name: "Tim Rilis Digital Michael Music",
      role: "Artist Development",
    },
    content: [
      {
        type: "paragraph",
        text: "Banyak musisi independen berharap semua biaya produksi kembali dari platform streaming. Pada praktiknya, penghasilan lebih stabil biasanya datang dari kombinasi beberapa kanal monetisasi yang saling mendukung.",
      },
      {
        type: "heading",
        text: "Kanal Monetisasi yang Bisa Digabung",
      },
      {
        type: "list",
        items: [
          "Royalti streaming dan publishing dengan metadata yang rapi.",
          "Live performance dan event komunitas.",
          "Merchandise eksklusif untuk fanbase inti.",
          "Lisensi musik untuk konten, iklan, atau film pendek.",
        ],
      },
      {
        type: "quote",
        text: "Musisi independen yang sehat finansial biasanya tidak bergantung pada satu sumber pendapatan.",
      },
      {
        type: "paragraph",
        text: "Mulai dari target kecil yang terukur, lalu evaluasi kanal mana yang paling efektif untuk audiens Anda. Strategi monetisasi bertahap akan membantu karier musik bertahan lebih panjang dan lebih stabil.",
      },
    ],
    tags: ["Monetisasi", "Musisi Independen", "Streaming", "Distribusi"],
  },
  "soundproofing-studio-rumahan": {
    slug: "soundproofing-studio-rumahan",
    category: "Studio",
    readTime: "7 menit",
    date: "8 September 2026",
    title: "Panduan Soundproofing Studio Rumahan yang Efektif dan Terjangkau",
    subtitle:
      "Ruangan yang tidak akustik bisa merusak kualitas rekaman terbaik sekalipun. Pelajari solusi soundproofing dan treatment akustik yang realistis untuk home studio.",
    author: {
      name: "Tim Produksi Michael Musik Production",
      role: "Audio Engineer",
    },
    content: [
      {
        type: "paragraph",
        text: "Salah satu tantangan terbesar musisi yang merekam di rumah adalah akustik ruangan yang buruk. Suara luar, dengung dinding, dan pantulan frekuensi rendah bisa merusak kejernihan rekaman meski menggunakan mikrofon seharga jutaan rupiah. Kabar baiknya, ada banyak solusi terjangkau yang bisa diterapkan tanpa harus merenovasi rumah.",
      },
      {
        type: "heading",
        text: "Perbedaan Soundproofing dan Acoustic Treatment",
      },
      {
        type: "paragraph",
        text: "Soundproofing bertujuan mencegah suara masuk atau keluar ruangan, sementara acoustic treatment mengontrol bagaimana suara berperilaku di dalam ruangan. Untuk home studio, acoustic treatment biasanya lebih prioritas dan lebih terjangkau dibanding soundproofing penuh.",
      },
      {
        type: "heading",
        text: "Solusi Acoustic Treatment yang Terjangkau",
      },
      {
        type: "list",
        items: [
          "Rockwool atau foam panel: bahan penyerap suara yang efektif, bisa dibeli di toko bangunan dengan harga terjangkau.",
          "Bass trap di sudut ruangan: sudut adalah area penumpukan frekuensi rendah — pasang bass trap untuk meminimalkan efek ini.",
          "Diffuser DIY: panel kayu dengan pola tidak beraturan membantu menyebarkan gelombang suara agar lebih natural.",
          "Karpet tebal dan furnitur berlapis kain: membantu menyerap mid dan high frequency secara signifikan.",
          "Gorden tebal di jendela: solusi cepat dan murah untuk mengurangi refleksi dan kebocoran suara.",
        ],
      },
      {
        type: "quote",
        text: "Ruangan terbaik untuk merekam adalah ruangan yang terdengar paling natural — bukan yang paling sunyi.",
      },
      {
        type: "heading",
        text: "Tips Memilih Posisi Rekaman",
      },
      {
        type: "paragraph",
        text: "Posisikan kursi mixing dan mikrofon rekaman setidaknya 60 cm dari dinding terdekat untuk meminimalkan pantulan langsung. Hindari sudut ruangan dan jendela tanpa treatment. Jika memungkinkan, rekam vokal di dalam lemari pakaian yang penuh — hasilnya sering lebih bersih dari studio yang tidak di-treat dengan benar.",
      },
      {
        type: "paragraph",
        text: "Investasi pada acoustic treatment yang baik akan terasa langsung pada kualitas rekaman Anda. Mulai dari area yang paling kritis: dinding di belakang monitor, samping kanan-kiri posisi mix, dan plafon di atas titik dengarin.",
      },
    ],
    tags: ["Studio", "Soundproofing", "Akustik", "Home Studio"],
  },
  "kolaborasi-musisi-jarak-jauh": {
    slug: "kolaborasi-musisi-jarak-jauh",
    category: "Studio",
    readTime: "6 menit",
    date: "8 September 2026",
    title: "Kolaborasi Musisi di Era Digital: Cara Kerja Bareng Jarak Jauh",
    subtitle:
      "Kolaborasi musik lintas kota bahkan lintas negara kini lebih mudah dari sebelumnya. Dengan workflow dan alat yang tepat, jarak bukan lagi hambatan kreativitas.",
    author: {
      name: "Tim Produksi Michael Musik Production",
      role: "Audio Engineer",
    },
    content: [
      {
        type: "paragraph",
        text: "Pandemi mengajarkan industri musik bahwa kolaborasi tidak harus terjadi dalam satu ruangan. Kini, musisi dari Jakarta dan produser dari Bandung, atau bahkan dari dua negara berbeda, bisa mengerjakan satu proyek secara real-time dengan kualitas yang tidak kalah dari sesi studio langsung.",
      },
      {
        type: "heading",
        text: "Platform dan Alat Kolaborasi Remote Terbaik",
      },
      {
        type: "list",
        items: [
          "Splice: platform berbagi stem dan file proyek DAW secara cloud, mendukung banyak format populer.",
          "Bandlab: DAW berbasis browser gratis dengan fitur kolaborasi real-time yang cocok untuk pemula.",
          "Audiomovers Listento: streaming audio berkualitas tinggi untuk session real-time dengan latensi minimal.",
          "Dropbox atau Google Drive: untuk berbagi file stem, bounce, dan referensi secara cepat dan terorganisir.",
          "Notion (app musik): untuk kolaborasi pada partitur dan notasi musik secara real-time.",
        ],
      },
      {
        type: "heading",
        text: "Workflow Remote Session yang Efisien",
      },
      {
        type: "list",
        items: [
          "Tentukan DAW utama yang digunakan bersama sejak awal untuk menghindari masalah kompatibilitas.",
          "Buat folder struktur proyek yang konsisten: stems, bounce, reference, mix, master.",
          "Gunakan naming convention yang jelas pada setiap file agar tidak ada kebingungan versi.",
          "Jadwalkan sesi review bersama via video call setiap beberapa iterasi agar arah kreatif tetap selaras.",
        ],
      },
      {
        type: "quote",
        text: "Kolaborasi terbaik bukan yang paling lancar teknisnya, tapi yang paling jelas komunikasi kreatifnya.",
      },
      {
        type: "heading",
        text: "Hal yang Perlu Disepakati di Awal",
      },
      {
        type: "paragraph",
        text: "Sebelum memulai proyek kolaborasi, sepakati pembagian kredit lagu, hak kepemilikan rekaman (master rights), persentase royalti, dan rencana distribusi. Ketidakjelasan di awal sering menjadi sumber konflik setelah lagu sukses. Jika perlu, tuangkan dalam perjanjian tertulis yang ditandatangani kedua belah pihak.",
      },
    ],
    tags: ["Kolaborasi", "Remote", "Studio", "Produksi Musik"],
  },
  "memahami-royalti-musik": {
    slug: "memahami-royalti-musik",
    category: "Bisnis Musik",
    readTime: "7 menit",
    date: "10 Oktober 2026",
    title: "Memahami Royalti Musik: Dari Streaming Hingga Performing Rights",
    subtitle:
      "Di era digital, royalti menjadi tulang punggung pendapatan musisi. Memahami jenis dan sumbernya membantu Anda memaksimalkan penghasilan dari karya.",
    author: {
      name: "Tim Produksi Michael Music",
      role: "Music Business Consultant",
    },
    content: [
      {
        type: "paragraph",
        text: "Banyak musisi fokus pada proses kreatif namun kurang memahami sisi bisnis dari karya mereka, terutama royalti. Padahal, royalti adalah sumber pendapatan jangka panjang yang bisa terus mengalir selama karya Anda digunakan atau diputar.",
      },
      {
        type: "heading",
        text: "Jenis-Jenis Royalti Musik",
      },
      {
        type: "list",
        items: [
          "Royalti Mekanik — diperoleh ketika lagu digandakan atau didistribusikan, termasuk streaming dan penjualan digital.",
          "Royalti Performing Rights — diperoleh ketika lagu diputar di publik, seperti radio, kafe, konser, atau TV.",
          "Royalti Sinkronisasi — diperoleh ketika lagu digunakan dalam film, iklan, atau konten video.",
          "Royalti Master — diperoleh pemilik rekaman master ketika rekaman digunakan.",
        ],
      },
      {
        type: "heading",
        text: "Peran Lembaga Manajemen Kolektif",
      },
      {
        type: "paragraph",
        text: "Di Indonesia, Lembaga Manajemen Kolektif Nasional (LMKN) dan berbagai LMK berperan menghimpun dan mendistribusikan royalti performing rights kepada pencipta dan pemilik hak terkait. Mendaftarkan karya Anda ke LMK adalah langkah penting agar royalti dapat terkumpul dengan baik.",
      },
      {
        type: "quote",
        text: "Karya musik yang tidak terdaftar hak ciptanya berisiko kehilangan royalti yang seharusnya menjadi hak Anda.",
      },
      {
        type: "heading",
        text: "Cara Memaksimalkan Royalti",
      },
      {
        type: "list",
        items: [
          "Daftarkan hak cipta lagu Anda secara resmi.",
          "Gunakan distributor digital terpercaya untuk mengelola rilisan streaming.",
          "Daftar ke lembaga manajemen kolektif untuk royalti performing rights.",
          "Catat metadata lagu dengan lengkap dan akurat.",
        ],
      },
      {
        type: "paragraph",
        text: "Memahami royalti adalah bagian penting dari karier musik yang berkelanjutan. Tim kami dapat membantu Anda mengelola aspek bisnis dan hak karya musik agar hasil kerja keras Anda terlindungi dan menghasilkan.",
      },
    ],
    tags: ["Royalti", "Bisnis Musik", "Hak Cipta", "Streaming"],
  },
  "membangun-home-studio-budget": {
    slug: "membangun-home-studio-budget",
    category: "Studio",
    readTime: "6 menit",
    date: "12 Oktober 2026",
    title: "Tips Membangun Home Studio dengan Budget Terbatas",
    subtitle:
      "Kualitas produksi tidak selalu soal peralatan mahal. Dengan perencanaan cermat, Anda bisa membangun home studio fungsional tanpa menguras kantong.",
    author: {
      name: "Tim Produksi Michael Music",
      role: "Studio Engineer",
    },
    content: [
      {
        type: "paragraph",
        text: "Impian memiliki studio sendiri kini semakin terjangkau berkat kemajuan teknologi audio. Namun banyak musisi pemula terjebak membeli peralatan mahal yang belum tentu dibutuhkan. Kunci membangun home studio yang baik adalah memprioritaskan kebutuhan dasar terlebih dahulu.",
      },
      {
        type: "heading",
        text: "Peralatan Dasar yang Wajib Dimiliki",
      },
      {
        type: "list",
        items: [
          "Komputer atau laptop dengan spesifikasi memadai untuk menjalankan DAW.",
          "Audio interface untuk konversi sinyal analog ke digital.",
          "Headphone atau monitor studio untuk monitoring akurat.",
          "Mikrofon kondensor untuk vokal dan instrumen akustik.",
          "DAW (Digital Audio Workstation) — banyak pilihan gratis atau terjangkau.",
        ],
      },
      {
        type: "heading",
        text: "Prioritaskan Akustik Ruangan",
      },
      {
        type: "paragraph",
        text: "Banyak orang mengabaikan akustik ruangan dan langsung membeli peralatan mahal. Padahal, perlakuan akustik sederhana seperti panel busa, karpet, dan tirai tebal dapat meningkatkan kualitas rekaman secara signifikan dengan biaya minim.",
      },
      {
        type: "quote",
        text: "Ruangan yang diperlakukan dengan baik dan mikrofon murah sering menghasilkan rekaman lebih baik daripada mikrofon mahal di ruangan yang buruk.",
      },
      {
        type: "heading",
        text: "Tips Menghemat Anggaran",
      },
      {
        type: "list",
        items: [
          "Mulai dari peralatan esensial, tambah secara bertahap sesuai kebutuhan.",
          "Manfaatkan plugin dan sample library gratis berkualitas.",
          "Pertimbangkan peralatan bekas dari sumber terpercaya.",
          "Investasikan pada monitoring yang baik sebelum membeli gear tambahan.",
        ],
      },
      {
        type: "paragraph",
        text: "Dengan perencanaan yang tepat, home studio sederhana sudah cukup untuk menghasilkan karya berkualitas. Jika Anda ingin produksi tingkat profesional, tim studio kami siap membantu dari rekaman hingga mastering.",
      },
    ],
    tags: ["Home Studio", "Produksi Musik", "Peralatan", "Tips"],
  },
  "checklist-rilis-lagu-digital": {
    slug: "checklist-rilis-lagu-digital",
    category: "Distribusi",
    readTime: "6 menit",
    date: "14 November 2026",
    title: "Checklist Merilis Lagu ke Platform Digital",
    subtitle:
      "Rilis yang tertata dimulai jauh sebelum tanggal tayang: pastikan berkas audio, informasi karya, materi visual, dan jadwal promosi siap.",
    author: {
      name: "Tim Musik Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
      role: "Music Production Team",
    },
    content: [
      {
        type: "paragraph",
        text: "Distribusi digital membuat musisi independen dapat menjangkau pendengar lintas wilayah. Agar prosesnya lancar, siapkan kebutuhan teknis dan administrasi sebelum mengirim lagu ke distributor pilihan Anda.",
      },
      {
        type: "heading",
        text: "Siapkan Audio dan Informasi Karya",
      },
      {
        type: "list",
        items: [
          "Pastikan master final sudah diperiksa melalui beberapa perangkat dengar.",
          "Periksa ejaan judul, nama artis, penulis, produser, dan kontributor.",
          "Pastikan hak atas rekaman dan komposisi telah dibicarakan dengan pihak terkait.",
          "Tentukan versi lagu, bahasa, tanggal rilis, dan label jika ada.",
        ],
      },
      {
        type: "heading",
        text: "Periksa Sampul dan Jadwal",
      },
      {
        type: "paragraph",
        text: "Ikuti spesifikasi sampul dan format berkas yang diminta distributor serta platform tujuan. Beri waktu untuk proses pemeriksaan, siapkan tautan pra-simpan jika tersedia, dan rencanakan konten promosi yang dapat dibagikan sebelum maupun setelah lagu rilis.",
      },
      {
        type: "quote",
        text: "Detail kecil seperti ejaan nama dan kredit kontributor ikut menentukan pengalaman pendengar serta keterlacakan karya.",
      },
      {
        type: "paragraph",
        text: "Setelah lagu tayang, cek halaman artis dan informasi lagu di tiap platform. Simpan berkas master, sampul, dan bukti persetujuan di satu tempat agar mudah digunakan untuk kebutuhan berikutnya. Tim produksi kami siap membantu menyiapkan lagu dan materi rilis secara terstruktur.",
      },
    ],
    tags: ["Distribusi Musik", "Rilis Lagu", "Metadata", "Musisi Independen"],
  },
  "split-sheet-pembagian-hak-royalti": {
    slug: "split-sheet-pembagian-hak-royalti",
    category: "Bisnis Musik",
    readTime: "7 menit",
    date: "16 November 2026",
    title: "Membuat Split Sheet: Menyepakati Pembagian Hak dan Royalti Musik",
    subtitle:
      "Split sheet mencatat siapa yang berkontribusi pada sebuah lagu dan kesepakatan pembagiannya, sehingga semua pihak memiliki acuan yang sama.",
    author: {
      name: "Tim Musik Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
      role: "Music Production Team",
    },
    content: [
      {
        type: "paragraph",
        text: "Sebuah lagu dapat melibatkan penulis lirik, komposer, produser, dan kolaborator lain. Jika pembagian kontribusi hanya dibicarakan lisan, ingatan para pihak bisa berbeda ketika lagu mulai dipakai atau menghasilkan pendapatan.",
      },
      {
        type: "heading",
        text: "Informasi yang Perlu Dicatat",
      },
      {
        type: "list",
        items: [
          "Judul sementara atau final dan tanggal pencatatan.",
          "Nama lengkap serta kontak setiap kontributor.",
          "Peran dan kontribusi masing-masing terhadap komposisi atau rekaman.",
          "Persentase pembagian yang telah disepakati dan hak yang dicakup.",
          "Persetujuan para pihak serta cara memperbarui catatan bila ada perubahan.",
        ],
      },
      {
        type: "heading",
        text: "Bicarakan Sebelum Lagu Dirilis",
      },
      {
        type: "paragraph",
        text: "Bedakan kepemilikan komposisi dari kepemilikan rekaman master, karena pihak dan kesepakatannya dapat berbeda. Jangan menganggap kontribusi otomatis memberi persentase tertentu; bahas ruang lingkupnya bersama dan tuliskan hasilnya dalam dokumen yang dapat dipahami semua pihak.",
      },
      {
        type: "quote",
        text: "Kesepakatan yang dibicarakan dengan terbuka sejak awal membantu kolaborasi tetap sehat ketika karya berkembang.",
      },
      {
        type: "paragraph",
        text: "Simpan salinan yang dapat diakses seluruh kontributor dan minta nasihat profesional jika ada ketidakjelasan hak atau penggunaan. Split sheet adalah catatan kesepakatan; pastikan bentuk dokumennya sesuai dengan kebutuhan dan aturan yang berlaku.",
      },
    ],
    tags: ["Split Sheet", "Hak Cipta Musik", "Royalti", "Kolaborasi Musisi"],
  },
  "persiapan-sebelum-sesi-rekaman-vokal": {
    slug: "persiapan-sebelum-sesi-rekaman-vokal", category: "Studio", readTime: "5 menit", date: "8 Desember 2026", title: "Persiapan Sebelum Sesi Rekaman Vokal", subtitle: "Sesi rekaman vokal lebih efektif ketika penyanyi datang dengan materi, energi, dan ekspektasi yang telah dipersiapkan.", author: { name: "Tim MH Music Production", role: "Recording & Production" },
    content: [
      { type: "paragraph", text: "Rekaman vokal bukan hanya tentang suara yang bagus pada hari itu. Persiapan sebelum masuk studio membantu penyanyi lebih fokus pada interpretasi dan mengurangi pengulangan yang tidak perlu." },
      { type: "heading", text: "Checklist Sebelum Masuk Studio" },
      { type: "list", items: ["Pelajari lirik, nada, dan bagian yang membutuhkan perhatian khusus.", "Siapkan referensi karakter vokal atau suasana lagu untuk didiskusikan.", "Jaga istirahat dan hidrasi sesuai kebutuhan tubuh Anda.", "Datang tepat waktu agar ada ruang untuk sound check dan pemanasan."] },
      { type: "heading", text: "Komunikasikan Kebutuhan Anda" },
      { type: "paragraph", text: "Sampaikan jika ada bagian yang ingin dicoba dengan gaya tertentu atau jika Anda membutuhkan arahan. Produser dan engineer dapat membantu memilih take yang paling kuat, tetapi keputusan kreatif lebih mudah diambil ketika arah lagu dipahami bersama." },
      { type: "quote", text: "Take yang baik lahir dari persiapan teknis, tetapi juga dari rasa aman untuk bereksperimen." },
      { type: "paragraph", text: "Setelah sesi selesai, simpan catatan perubahan lirik atau aransemen agar proses editing berikutnya tetap selaras dengan visi lagu." },
    ], tags: ["Rekaman Vokal", "Studio Musik", "Produksi Musik", "Penyanyi"],
  },
  "brief-produksi-musik-untuk-produser": {
    slug: "brief-produksi-musik-untuk-produser", category: "Produksi", readTime: "5 menit", date: "8 Desember 2026", title: "Cara Memberi Brief Produksi Musik kepada Produser", subtitle: "Brief yang ringkas dan terarah memudahkan produser menerjemahkan ide menjadi aransemen yang sesuai dengan identitas artis.", author: { name: "Tim MH Music Production", role: "Recording & Production" },
    content: [
      { type: "paragraph", text: "Setiap artis membawa cerita dan referensi yang berbeda. Brief produksi membantu menyatukan gambaran tentang emosi, pendengar, dan karakter lagu sebelum pengerjaan aransemen dimulai." },
      { type: "heading", text: "Isi Brief yang Membantu" },
      { type: "list", items: ["Demo lagu atau progresi dasar yang paling mendekati ide awal.", "Referensi karya untuk suasana, energi, atau struktur; jelaskan bagian yang Anda sukai.", "Pesan utama lagu dan pendengar yang ingin dijangkau.", "Elemen yang wajib ada serta batasan yang ingin dihindari.", "Target rilis dan tahapan feedback yang realistis."] },
      { type: "heading", text: "Berikan Arah, Bukan Mengunci Proses" },
      { type: "paragraph", text: "Referensi berguna untuk membangun bahasa yang sama, bukan untuk menyalin karya lain. Beri produser ruang mengusulkan pilihan musikal yang memperkuat lagu dan tetap diskusikan perubahan secara terbuka." },
      { type: "quote", text: "Brief yang jelas memberi arah; kolaborasi yang baik memberi lagu kesempatan untuk berkembang." },
      { type: "paragraph", text: "Simpan keputusan penting dari setiap tahap agar revisi lebih terarah. Dengan komunikasi yang rapi, waktu studio dapat digunakan untuk membuat pilihan kreatif terbaik." },
    ], tags: ["Produksi Musik", "Produser Musik", "Aransemen", "Studio"],
  },
};

