import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";

export const churchArticles: Article[] = [
  {
    id: "1",
    title: "Makna Baptisan Air dalam Iman Kristen",
    excerpt:
      "Baptisan bukan sekadar ritual, melainkan pernyataan iman dan identitas baru sebagai pengikut Kristus.",
    date: "15 Mei 2026",
    category: "Iman",
    slug: "makna-baptisan-air",
  },
  {
    id: "2",
    title: "Pelayanan Sosial: Menjangkau Komunitas Sekitar",
    excerpt:
      "Gereja dipanggil menjadi berkat. Lihat bagaimana jemaat Glory Ministry menjangkau banyak jiwa melalui aksi nyata.",
    date: "20 Mei 2026",
    category: "Pelayanan",
    slug: "pelayanan-sosial-komunitas",
  },
  {
    id: "3",
    title: "Jadwal Retret Spiritual 2026 dan Persiapannya",
    excerpt:
      "Retret adalah waktu untuk berhenti, memulihkan hati, dan mendengar suara Tuhan dengan lebih jelas.",
    date: "20 Mei 2026",
    category: "Kegiatan",
    slug: "jadwal-retret-spiritual-2026",
  },
  {
    id: "4",
    title: "Membangun Kehidupan Doa yang Konsisten",
    excerpt:
      "Doa bukan sekadar rutinitas, melainkan napas kehidupan rohani. Pelajari cara membangun kebiasaan doa yang hidup dan bermakna setiap hari.",
    date: "18 Juni 2026",
    category: "Renungan",
    slug: "kehidupan-doa-konsisten",
  },
  {
    id: "5",
    title: "Pentingnya Kelompok Kecil dalam Pertumbuhan Iman",
    excerpt:
      "Kelompok kecil adalah tempat di mana iman bertumbuh melalui relasi, saling menguatkan, dan belajar firman bersama.",
    date: "18 Juni 2026",
    category: "Komunitas",
    slug: "kelompok-kecil-pertumbuhan-iman",
  },
  {
    id: "6",
    title: "Disiplin Membaca Alkitab Setiap Hari: Mulai dari 15 Menit",
    excerpt:
      "Banyak jemaat rindu lebih dekat dengan Tuhan, tapi bingung mulai dari mana. Artikel ini membagikan pola sederhana membaca Alkitab yang konsisten.",
    date: "4 Juli 2026",
    category: "Renungan",
    slug: "disiplin-baca-alkitab-15-menit",
  },
  {
    id: "7",
    title: "Melayani dengan Sehat: Menjaga Hati agar Tidak Burnout",
    excerpt:
      "Pelayanan yang berdampak membutuhkan hati yang dipulihkan. Pahami cara menjaga ritme melayani agar tetap kuat secara rohani dan emosional.",
    date: "4 Juli 2026",
    category: "Pelayanan",
    slug: "melayani-dengan-sehat-anti-burnout",
  },
  {
    id: "8",
    title: "Arti Sabat bagi Pekerja Modern: Belajar Berhenti untuk Pulih",
    excerpt:
      "Kesibukan sering membuat kita kehilangan ritme istirahat rohani. Temukan makna sabat yang relevan untuk kehidupan kerja masa kini.",
    date: "7 Agustus 2026",
    category: "Renungan",
    slug: "arti-sabat-pekerja-modern",
  },
  {
    id: "9",
    title: "Membangun Mezbah Keluarga Harian di Tengah Jadwal Padat",
    excerpt:
      "Ibadah keluarga tidak harus panjang, tapi perlu konsisten. Simak pola sederhana agar mezbah keluarga tetap hidup setiap hari.",
    date: "7 Agustus 2026",
    category: "Komunitas",
    slug: "membangun-mezbah-keluarga-harian",
  },
  {
    id: "10",
    title: "Kekuatan Pengampunan: Mengapa Memaafkan adalah Tanda Iman yang Kuat",
    excerpt:
      "Pengampunan bukan tanda kelemahan, melainkan cerminan kasih Allah yang telah kita terima. Pelajari mengapa mengampuni adalah salah satu tindakan iman terkuat.",
    date: "8 September 2026",
    category: "Renungan",
    slug: "kekuatan-pengampunan-tanda-iman",
  },
  {
    id: "11",
    title: "Pemuridan Generasi Muda: Mendampingi Anak dan Remaja Bertumbuh dalam Iman",
    excerpt:
      "Generasi muda adalah masa depan gereja. Pahami pendekatan pemuridan yang relevan, kontekstual, dan berdampak jangka panjang untuk anak dan remaja.",
    date: "8 September 2026",
    category: "Komunitas",
    slug: "pemuridan-generasi-muda-iman",
  },
  {
    id: "12",
    title: "Pentingnya Doa dalam Kehidupan Sehari-hari Orang Percaya",
    excerpt:
      "Doa bukan sekadar ritual, melainkan nafas kehidupan rohani. Pelajari bagaimana membangun kehidupan doa yang konsisten dan bermakna.",
    date: "10 Oktober 2026",
    category: "Iman",
    slug: "pentingnya-doa-kehidupan-sehari-hari",
  },
  {
    id: "13",
    title: "Melayani dalam Gereja: Menemukan Panggilan dan Karunia Anda",
    excerpt:
      "Setiap orang percaya dipanggil untuk melayani sesuai karunia yang Tuhan berikan. Temukan cara mengenali dan mengembangkan karunia pelayanan Anda.",
    date: "12 Oktober 2026",
    category: "Pelayanan",
    slug: "melayani-gereja-panggilan-karunia",
  },
  {
    id: "14",
    title: "Mengelola Kecemasan dengan Iman, Doa, dan Dukungan Komunitas",
    excerpt:
      "Iman dapat menguatkan kita saat menghadapi kecemasan. Kenali langkah rohani dan dukungan sehari-hari yang dapat menolong dalam proses pemulihan.",
    date: "14 November 2026",
    category: "Iman",
    slug: "mengelola-kecemasan-iman-komunitas",
  },
  {
    id: "15",
    title: "Membangun Komunitas Gereja yang Ramah bagi Pendatang Baru",
    excerpt:
      "Sambutan sederhana, perhatian yang tulus, dan tindak lanjut yang menghormati pilihan dapat membantu orang baru merasa diterima di gereja.",
    date: "16 November 2026",
    category: "Komunitas",
    slug: "komunitas-gereja-ramah-pendatang-baru",
  },
  {
    id: "16", title: "Menjaga Iman di Tengah Rutinitas yang Padat", excerpt: "Kesibukan tidak harus menjauhkan kita dari Tuhan. Kebiasaan kecil yang dilakukan dengan sadar dapat menjaga hati tetap terarah.", date: "8 Desember 2026", category: "Renungan", slug: "menjaga-iman-di-tengah-rutinitas",
  },
  {
    id: "17", title: "Belajar Menguatkan Sesama dalam Komunitas Gereja", excerpt: "Kehadiran, doa, dan perhatian yang tulus dapat menjadi cara sederhana untuk saling menopang dalam perjalanan iman.", date: "8 Desember 2026", category: "Komunitas", slug: "menguatkan-sesama-dalam-komunitas-gereja",
  },
];

export const churchArticleDetails: Record<string, ArticleDetail> = {
  "makna-baptisan-air": {
    slug: "makna-baptisan-air",
    category: "Iman",
    readTime: "6 menit",
    date: "15 Mei 2026",
    title: "Makna Baptisan Air dalam Iman Kristen",
    subtitle:
      "Baptisan air bukan sekadar tradisi gereja. Baptisan adalah tanda ketaatan, pertobatan, dan komitmen untuk hidup baru di dalam Kristus.",
    author: {
      name: "Tim Pastoral Glory Ministry",
      role: "Redaksi Gereja",
    },
    content: [
      {
        type: "paragraph",
        text: "Dalam perjalanan iman Kristen, baptisan air adalah langkah penting yang menegaskan keputusan seseorang untuk mengikuti Yesus. Tindakan ini bukan syarat keselamatan, namun menjadi pernyataan publik bahwa seseorang telah percaya kepada Kristus dan memilih hidup dalam ketaatan pada firman Tuhan.",
      },
      {
        type: "heading",
        text: "Apa Arti Baptisan Air?",
      },
      {
        type: "paragraph",
        text: "Secara sederhana, baptisan air melambangkan kematian manusia lama dan kebangkitan manusia baru. Saat seseorang dibaptis, ia menyatakan bahwa hidup lamanya sudah ditinggalkan dan ia memasuki hidup baru yang dipimpin Roh Kudus. Baptisan juga menjadi simbol penyatuan kita dengan kematian dan kebangkitan Kristus.",
      },
      {
        type: "quote",
        text: "Karena itu pergilah, jadikanlah semua bangsa murid-Ku dan baptislah mereka dalam nama Bapa dan Anak dan Roh Kudus. - Matius 28:19",
      },
      {
        type: "heading",
        text: "Mengapa Orang Percaya Perlu Dibaptis?",
      },
      {
        type: "list",
        items: [
          "Sebagai bentuk ketaatan kepada perintah Tuhan Yesus.",
          "Sebagai kesaksian iman di depan jemaat dan keluarga.",
          "Sebagai momen komitmen untuk meninggalkan hidup lama.",
          "Sebagai langkah awal bertumbuh dalam komunitas rohani.",
        ],
      },
      {
        type: "paragraph",
        text: "Baptisan bukan akhir, melainkan awal perjalanan bersama Tuhan. Setelah dibaptis, setiap orang percaya dipanggil untuk terus belajar firman, berdoa, melayani, dan hidup dalam persekutuan yang sehat.",
      },
      {
        type: "heading",
        text: "Persiapan Sebelum Baptisan",
      },
      {
        type: "list",
        items: [
          "Ikuti kelas pembinaan baptisan untuk memahami dasar iman Kristen.",
          "Konsultasikan kesiapan rohani bersama tim pastoral.",
          "Siapkan kesaksian singkat tentang perjalanan iman Anda.",
          "Undang keluarga atau sahabat sebagai dukungan rohani.",
        ],
      },
      {
        type: "paragraph",
        text: "Jika Anda rindu dibaptis, kami mengundang Anda untuk mendaftar pada sesi baptisan berikutnya. Tim gereja siap mendampingi Anda secara pribadi agar keputusan ini menjadi langkah yang kokoh dalam iman.",
      },
    ],
    tags: ["Iman", "Baptisan", "Pemuridan", "Gereja"],
  },
  "pelayanan-sosial-komunitas": {
    slug: "pelayanan-sosial-komunitas",
    category: "Pelayanan",
    readTime: "6 menit",
    date: "20 Mei 2026",
    title: "Pelayanan Sosial: Menjangkau Komunitas Sekitar",
    subtitle:
      "Gereja dipanggil menjadi garam dan terang, bukan hanya di ruang ibadah, tetapi juga di tengah kebutuhan masyarakat sekitar.",
    author: {
      name: "Tim Pelayanan Sosial Glory Ministry",
      role: "Kepedulian Jemaat",
    },
    content: [
      {
        type: "paragraph",
        text: "Pelayanan sosial adalah ekspresi kasih Tuhan yang nyata. Melalui program bantuan pangan, dukungan pendidikan, dan kunjungan pastoral, gereja dapat hadir bagi keluarga yang membutuhkan penguatan secara rohani maupun praktis.",
      },
      {
        type: "heading",
        text: "Fokus Pelayanan Komunitas",
      },
      {
        type: "list",
        items: [
          "Distribusi paket sembako untuk keluarga rentan.",
          "Program beasiswa dan perlengkapan sekolah anak.",
          "Kunjungan doa dan konseling bagi lansia serta pasien.",
          "Kolaborasi relawan jemaat untuk tanggap bencana lokal.",
        ],
      },
      {
        type: "paragraph",
        text: "Ketika gereja hadir secara konsisten, masyarakat tidak hanya menerima bantuan, tetapi juga merasakan harapan. Pelayanan sosial yang sehat selalu berangkat dari relasi, bukan sekadar kegiatan seremonial.",
      },
      {
        type: "quote",
        text: "Aku berkata kepadamu, sesungguhnya segala sesuatu yang kamu lakukan untuk salah seorang dari saudara-Ku yang paling hina ini, kamu telah melakukannya untuk Aku. - Matius 25:40",
      },
      {
        type: "heading",
        text: "Cara Jemaat Dapat Terlibat",
      },
      {
        type: "list",
        items: [
          "Mendaftar sebagai relawan tetap untuk kunjungan komunitas.",
          "Mendukung program sosial melalui persembahan kasih bulanan.",
          "Menjadi mentor belajar bagi anak-anak dari keluarga prasejahtera.",
          "Mengajak kelompok kecil terlibat dalam aksi sosial terjadwal.",
        ],
      },
      {
        type: "paragraph",
        text: "Setiap anggota jemaat memiliki peran yang berharga. Melalui doa, waktu, tenaga, dan sumber daya yang kita bagikan, gereja bisa menjadi saluran kasih Kristus yang relevan dan berdampak bagi kota kita.",
      },
    ],
    tags: ["Pelayanan", "Komunitas", "Misi", "Kasih"],
  },
  "jadwal-retret-spiritual-2026": {
    slug: "jadwal-retret-spiritual-2026",
    category: "Kegiatan",
    readTime: "4 menit",
    date: "20 Mei 2026",
    title: "Jadwal Retret Spiritual 2026 dan Persiapannya",
    subtitle:
      "Retret tahunan adalah momen untuk berhenti sejenak, memulihkan hati, dan kembali menyelaraskan hidup dengan panggilan Tuhan.",
    author: {
      name: "Tim Penggembalaan Glory Ministry",
      role: "Koordinator Kegiatan",
    },
    content: [
      {
        type: "paragraph",
        text: "Retret rohani dirancang agar jemaat memiliki ruang untuk berdoa, merenung, dan diperlengkapi. Dalam ritme hidup yang cepat, retret membantu kita memperbarui fokus kepada Tuhan dan sesama.",
      },
      {
        type: "heading",
        text: "Hal yang Perlu Dipersiapkan",
      },
      {
        type: "list",
        items: [
          "Mendaftarkan diri sesuai tenggat waktu panitia.",
          "Menyiapkan perlengkapan pribadi dan Alkitab.",
          "Mendoakan hati yang terbuka untuk dibentuk Tuhan.",
          "Mengatur jadwal agar dapat mengikuti retret secara penuh.",
        ],
      },
      {
        type: "quote",
        text: "Datanglah kepada-Ku, semua yang letih lesu dan berbeban berat, Aku akan memberi kelegaan kepadamu. - Matius 11:28",
      },
      {
        type: "paragraph",
        text: "Kami mendorong setiap jemaat untuk mengambil bagian dalam retret ini. Bersama-sama kita belajar membangun kehidupan doa yang kuat, hubungan yang sehat, dan komitmen pelayanan yang semakin matang.",
      },
    ],
    tags: ["Retret", "Pertumbuhan", "Komunitas", "Doa"],
  },
  "kehidupan-doa-konsisten": {
    slug: "kehidupan-doa-konsisten",
    category: "Renungan",
    readTime: "7 menit",
    date: "18 Juni 2026",
    title: "Membangun Kehidupan Doa yang Konsisten",
    subtitle:
      "Banyak orang percaya merindukan kehidupan doa yang lebih dalam, namun kesulitan menjaga konsistensi. Artikel ini membagikan prinsip praktis untuk membangun kebiasaan doa yang bermakna.",
    author: {
      name: "Tim Pastoral Glory Ministry",
      role: "Redaksi Gereja",
    },
    content: [
      {
        type: "paragraph",
        text: "Doa adalah percakapan pribadi dengan Tuhan — bukan monolog formal, melainkan dialog penuh kepercayaan antara anak dan Bapa surgawi. Namun di tengah kesibukan hidup modern, banyak orang percaya merasa kehidupan doa mereka kering dan tidak konsisten.",
      },
      {
        type: "heading",
        text: "Mengapa Doa Sering Terabaikan?",
      },
      {
        type: "list",
        items: [
          "Kesibukan dan jadwal yang padat membuat doa tergeser oleh aktivitas lain.",
          "Perasaan bahwa doa tidak langsung menjawab kebutuhan sehingga motivasi menurun.",
          "Kurangnya pemahaman bahwa doa adalah kebutuhan rohani, bukan sekadar kewajiban.",
          "Gangguan digital — ponsel dan media sosial merebut waktu yang bisa digunakan untuk berdoa.",
        ],
      },
      {
        type: "heading",
        text: "Prinsip Membangun Kebiasaan Doa",
      },
      {
        type: "list",
        items: [
          "Tentukan waktu tetap — pilih waktu spesifik setiap hari (pagi sebelum aktivitas atau malam sebelum tidur) dan jadikan non-negotiable.",
          "Mulai dari yang sederhana — tidak harus lama. 5-10 menit doa yang tulus lebih bermakna daripada 1 jam tanpa fokus.",
          "Gunakan panduan — jurnal doa, daftar syukur, atau model doa ACTS (Adoration, Confession, Thanksgiving, Supplication) membantu mengarahkan doa.",
          "Berdoa dengan firman — baca satu ayat Alkitab lalu respons dalam doa. Ini membantu doa tetap berdasarkan kebenaran.",
          "Cari partner doa — berdoa bersama teman atau pasangan meningkatkan akuntabilitas dan kedalaman doa.",
        ],
      },
      {
        type: "quote",
        text: "Tetaplah berdoa dan jangan jemu-jemu. — Kolose 4:2",
      },
      {
        type: "heading",
        text: "Ketika Doa Terasa Hambar",
      },
      {
        type: "paragraph",
        text: "Setiap orang percaya pernah mengalami musim kering dalam kehidupan doa. Ini bukan tanda kegagalan rohani, melainkan bagian alami dari perjalanan iman. Ketika doa terasa hambar, tetaplah datang kepada Tuhan — bahkan dengan kata-kata yang sederhana. Kesetiaan dalam musim kering justru membentuk iman yang lebih tangguh.",
      },
      {
        type: "paragraph",
        text: "Di Glory Ministry Church, kami percaya bahwa kehidupan doa yang sehat adalah fondasi dari segala pelayanan dan pertumbuhan iman. Bergabunglah dalam doa bersama setiap ibadah atau hubungi tim pastoral kami jika Anda ingin pendampingan doa secara pribadi.",
      },
    ],
    tags: ["Doa", "Renungan", "Kehidupan Rohani", "Pertumbuhan Iman"],
  },
  "kelompok-kecil-pertumbuhan-iman": {
    slug: "kelompok-kecil-pertumbuhan-iman",
    category: "Komunitas",
    readTime: "6 menit",
    date: "18 Juni 2026",
    title: "Pentingnya Kelompok Kecil dalam Pertumbuhan Iman",
    subtitle:
      "Gereja bukan hanya soal ibadah Minggu. Kelompok kecil adalah tempat di mana iman dipraktikkan, hubungan dibangun, dan setiap orang dikenal secara pribadi.",
    author: {
      name: "Tim Pemuridan Glory Ministry",
      role: "Koordinator Kelompok Kecil",
    },
    content: [
      {
        type: "paragraph",
        text: "Dalam gereja yang semakin besar, mudah bagi seseorang untuk merasa tersembunyi di tengah keramaian. Ibadah Minggu memberikan inspirasi dan penyembahan, namun pertumbuhan iman yang sesungguhnya sering terjadi dalam lingkaran yang lebih kecil dan intim — di situlah kelompok kecil berperan.",
      },
      {
        type: "heading",
        text: "Apa Itu Kelompok Kecil?",
      },
      {
        type: "paragraph",
        text: "Kelompok kecil (cell group atau small group) adalah perkumpulan 5-12 orang yang bertemu secara rutin untuk belajar firman, berdoa, berbagi kehidupan, dan saling mendukung. Di Glory Ministry Church, kelompok kecil bertemu setiap minggu di rumah-rumah anggota atau secara online.",
      },
      {
        type: "heading",
        text: "Manfaat Bergabung di Kelompok Kecil",
      },
      {
        type: "list",
        items: [
          "Pertumbuhan iman yang lebih dalam — belajar firman secara interaktif dan relevan dengan kehidupan sehari-hari.",
          "Akuntabilitas rohani — memiliki teman yang mengenal Anda dan mendorong Anda bertumbuh.",
          "Dukungan dalam pergumulan — tempat aman untuk berbagi beban dan didoakan secara spesifik.",
          "Penemuan karunia — kelompok kecil menjadi ruang latihan untuk menemukan dan mengembangkan karunia pelayanan.",
          "Relasi yang otentik — membangun persahabatan yang lebih dari sekadar kenalan di ibadah Minggu.",
        ],
      },
      {
        type: "quote",
        text: "Besi menajamkan besi, orang menajamkan sesamanya. — Amsal 27:17",
      },
      {
        type: "heading",
        text: "Bagaimana Kelompok Kecil di Glory Ministry Berjalan?",
      },
      {
        type: "list",
        items: [
          "Ice breaker — pembuka ringan untuk mencairkan suasana dan membangun keakraban.",
          "Pujian dan penyembahan — waktu menyembah bersama dalam suasana intim.",
          "Diskusi firman — pembahasan perikop Alkitab atau tema khotbah minggu sebelumnya secara interaktif.",
          "Doa bersama — saling mendoakan pergumulan dan syukur secara spesifik.",
          "Fellowship — makan bersama atau kegiatan sosial ringan untuk mempererat hubungan.",
        ],
      },
      {
        type: "paragraph",
        text: "Jika Anda belum bergabung di kelompok kecil, ini adalah saat yang tepat untuk memulai. Tidak perlu menunggu sempurna atau merasa siap — datang apa adanya dan biarkan komunitas ini menjadi tempat Anda bertumbuh bersama. Hubungi tim kami untuk informasi kelompok kecil terdekat di area Anda.",
      },
    ],
    tags: ["Kelompok Kecil", "Komunitas", "Pemuridan", "Persekutuan"],
  },
  "disiplin-baca-alkitab-15-menit": {
    slug: "disiplin-baca-alkitab-15-menit",
    category: "Renungan",
    readTime: "6 menit",
    date: "4 Juli 2026",
    title: "Disiplin Membaca Alkitab Setiap Hari: Mulai dari 15 Menit",
    subtitle:
      "Konsistensi membaca firman tidak dibangun dari target besar, melainkan dari langkah kecil yang dilakukan setiap hari dengan hati yang lapar akan Tuhan.",
    author: {
      name: "Tim Pastoral Glory Ministry",
      role: "Redaksi Pemuridan",
    },
    content: [
      {
        type: "paragraph",
        text: "Banyak orang percaya memiliki niat baik untuk membaca Alkitab, tetapi berhenti di tengah jalan karena merasa tertinggal atau tidak paham. Kabar baiknya, pertumbuhan rohani tidak menuntut kesempurnaan, melainkan kesetiaan dalam ritme harian.",
      },
      {
        type: "heading",
        text: "Pola Sederhana 15 Menit",
      },
      {
        type: "list",
        items: [
          "5 menit membaca satu perikop pendek.",
          "5 menit menandai satu ayat kunci dan menulis satu kalimat refleksi.",
          "5 menit berdoa berdasarkan ayat yang dibaca.",
        ],
      },
      {
        type: "heading",
        text: "Agar Konsisten dalam Jangka Panjang",
      },
      {
        type: "list",
        items: [
          "Tentukan jam tetap setiap hari dan jadikan prioritas utama.",
          "Gunakan rencana bacaan mingguan agar tidak bingung memilih teks.",
          "Simpan catatan renungan singkat untuk melihat jejak pertumbuhan iman.",
          "Cari teman akuntabilitas yang saling mengingatkan dengan kasih.",
        ],
      },
      {
        type: "quote",
        text: "Firman-Mu itu pelita bagi kakiku dan terang bagi jalanku. - Mazmur 119:105",
      },
      {
        type: "paragraph",
        text: "Jangan menunggu waktu luang baru membaca firman. Mulailah dari waktu yang Anda miliki hari ini, dan izinkan Roh Kudus membentuk kebiasaan yang mengakar. Dalam proses itu, hati kita akan semakin peka mendengar suara Tuhan.",
      },
    ],
    tags: ["Alkitab", "Renungan", "Pemuridan", "Disiplin Rohani"],
  },
  "melayani-dengan-sehat-anti-burnout": {
    slug: "melayani-dengan-sehat-anti-burnout",
    category: "Komunitas",
    readTime: "7 menit",
    date: "4 Juli 2026",
    title: "Melayani dengan Sehat: Menjaga Hati agar Tidak Burnout",
    subtitle:
      "Pelayan Tuhan dipanggil untuk setia, tetapi juga perlu menjaga jiwa. Pelayanan yang berkelanjutan lahir dari hati yang terus dipulihkan dalam hadirat-Nya.",
    author: {
      name: "Tim Penggembalaan Glory Ministry",
      role: "Care and Leadership Development",
    },
    content: [
      {
        type: "paragraph",
        text: "Burnout dalam pelayanan bisa terjadi ketika seseorang terus memberi tanpa ruang untuk dipulihkan. Tanda-tandanya antara lain kelelahan emosional, mudah tersinggung, kehilangan sukacita melayani, dan mulai menjalankan tugas secara mekanis.",
      },
      {
        type: "heading",
        text: "Penyebab Umum Burnout Pelayanan",
      },
      {
        type: "list",
        items: [
          "Tidak memiliki ritme sabat dan istirahat yang sehat.",
          "Ekspektasi berlebihan terhadap diri sendiri.",
          "Kurangnya delegasi dan kerja tim yang seimbang.",
          "Melupakan kehidupan pribadi dengan Tuhan di luar tugas pelayanan.",
        ],
      },
      {
        type: "heading",
        text: "Langkah Praktis Menjaga Kesehatan Rohani",
      },
      {
        type: "list",
        items: [
          "Jadwalkan waktu teduh yang tidak berorientasi persiapan pelayanan.",
          "Bangun budaya saling dukung dalam tim, termasuk evaluasi dan doa bersama.",
          "Berani berkata cukup saat kapasitas sedang penuh.",
          "Berkonsultasi dengan pemimpin rohani ketika mulai merasa kewalahan.",
        ],
      },
      {
        type: "quote",
        text: "Pelayanan terbaik lahir bukan dari kelelahan yang dipaksakan, tetapi dari hati yang tinggal dalam kasih Tuhan.",
      },
      {
        type: "paragraph",
        text: "Jika Anda sedang lelah dalam melayani, jangan memikul beban sendirian. Datanglah kepada pemimpin dan komunitas rohani yang dapat menolong Anda dipulihkan. Tuhan tidak hanya peduli pada apa yang kita kerjakan, tetapi juga pada kondisi hati kita.",
      },
    ],
    tags: ["Pelayanan", "Burnout", "Pemulihan", "Kepemimpinan"],
  },
  "arti-sabat-pekerja-modern": {
    slug: "arti-sabat-pekerja-modern",
    category: "Renungan",
    readTime: "6 menit",
    date: "7 Agustus 2026",
    title: "Arti Sabat bagi Pekerja Modern: Belajar Berhenti untuk Pulih",
    subtitle:
      "Sabat bukan sekadar tidak bekerja, melainkan memberi ruang bagi jiwa untuk kembali berpusat pada Tuhan di tengah ritme hidup yang cepat.",
    author: {
      name: "Tim Pastoral Glory Ministry",
      role: "Redaksi Renungan",
    },
    content: [
      {
        type: "paragraph",
        text: "Budaya kerja modern sering memuja produktivitas tanpa henti. Akibatnya, banyak orang percaya mengalami kelelahan batin dan kehilangan kepekaan rohani. Prinsip sabat mengundang kita berhenti sejenak untuk dipulihkan.",
      },
      {
        type: "heading",
        text: "Praktik Sabat yang Bisa Dimulai Minggu Ini",
      },
      {
        type: "list",
        items: [
          "Tetapkan satu blok waktu khusus tanpa pekerjaan dan notifikasi.",
          "Gunakan waktu itu untuk doa, firman, dan syukur keluarga.",
          "Lakukan aktivitas pemulihan yang menenangkan hati.",
          "Evaluasi ritme hidup dan serahkan beban kepada Tuhan.",
        ],
      },
      {
        type: "quote",
        text: "Datanglah kepada-Ku, semua yang letih lesu dan berbeban berat, Aku akan memberi kelegaan kepadamu. - Matius 11:28",
      },
      {
        type: "paragraph",
        text: "Sabat membantu kita mengingat bahwa identitas kita bukan ditentukan oleh performa, melainkan oleh kasih Allah. Dari hati yang dipulihkan, kita kembali bekerja dan melayani dengan kekuatan yang baru.",
      },
    ],
    tags: ["Sabat", "Renungan", "Pemulihan", "Iman"],
  },
  "membangun-mezbah-keluarga-harian": {
    slug: "membangun-mezbah-keluarga-harian",
    category: "Komunitas",
    readTime: "7 menit",
    date: "7 Agustus 2026",
    title: "Membangun Mezbah Keluarga Harian di Tengah Jadwal Padat",
    subtitle:
      "Mezbah keluarga menjadi tempat orang tua dan anak bertumbuh bersama dalam firman, doa, dan relasi yang sehat.",
    author: {
      name: "Tim Pemuridan Glory Ministry",
      role: "Family Discipleship",
    },
    content: [
      {
        type: "paragraph",
        text: "Banyak keluarga Kristen rindu beribadah bersama, namun kesibukan membuat momen itu sulit dijaga. Kabar baiknya, mezbah keluarga tidak harus rumit. Yang terpenting adalah konsistensi dan hati yang terbuka.",
      },
      {
        type: "heading",
        text: "Format Sederhana 10-15 Menit",
      },
      {
        type: "list",
        items: [
          "Baca satu bagian firman yang singkat dan mudah dipahami.",
          "Ajak setiap anggota keluarga berbagi satu pelajaran utama.",
          "Berdoa bergantian untuk kebutuhan keluarga dan orang lain.",
          "Tutup dengan ucapan syukur atas hal kecil hari itu.",
        ],
      },
      {
        type: "quote",
        text: "Keluarga yang berdoa bersama sedang membangun fondasi iman lintas generasi.",
      },
      {
        type: "paragraph",
        text: "Mulailah dari ritme yang realistis, misalnya tiga kali seminggu, lalu tingkatkan perlahan. Dalam jangka panjang, mezbah keluarga menjadi ruang aman untuk membentuk karakter, kasih, dan kepekaan rohani anak-anak.",
      },
    ],
    tags: ["Mezbah Keluarga", "Pemuridan", "Doa", "Komunitas"],
  },
  "kekuatan-pengampunan-tanda-iman": {
    slug: "kekuatan-pengampunan-tanda-iman",
    category: "Renungan",
    readTime: "7 menit",
    date: "8 September 2026",
    title: "Kekuatan Pengampunan: Mengapa Memaafkan adalah Tanda Iman yang Kuat",
    subtitle:
      "Pengampunan adalah salah satu perintah yang paling sulit sekaligus paling membebaskan. Ketika kita mengampuni, kita tidak hanya melepaskan orang lain — kita juga melepaskan diri sendiri.",
    author: {
      name: "Tim Redaksi Glory Ministry Church",
      role: "Pastoral Team",
    },
    content: [
      {
        type: "paragraph",
        text: "Dalam perjalanan iman, salah satu ujian terberat yang dihadapi setiap orang percaya adalah pengampunan. Luka yang dalam, pengkhianatan, atau ketidakadilan bisa membuat hati mengeras dan menutup diri. Namun Yesus dengan jelas mengajarkan bahwa pengampunan bukan pilihan — melainkan fondasi dari kehidupan iman yang sejati.",
      },
      {
        type: "heading",
        text: "Pengampunan Bukan Berarti Menyetujui Kesalahan",
      },
      {
        type: "paragraph",
        text: "Banyak orang enggan mengampuni karena mengira itu berarti membenarkan perbuatan yang menyakiti mereka. Padahal pengampunan adalah keputusan untuk melepaskan beban kepahitan dari hati kita sendiri — bukan pernyataan bahwa tindakan yang menyakiti kita itu benar. Mengampuni adalah tindakan yang lebih membebaskan si pemberi daripada si penerima.",
      },
      {
        type: "heading",
        text: "Apa yang Alkitab Katakan tentang Pengampunan?",
      },
      {
        type: "list",
        items: [
          "Matius 6:14-15: \"Karena jikalau kamu mengampuni kesalahan orang, Bapamu yang di sorga akan mengampuni kamu juga.\"",
          "Efesus 4:32: \"Hendaklah kamu ramah seorang terhadap yang lain, penuh kasih mesra dan saling mengampuni, sebagaimana Allah di dalam Kristus telah mengampuni kamu.\"",
          "Kolose 3:13: \"Sabarlah kamu seorang terhadap yang lain, dan ampunilah seorang akan yang lain apabila yang seorang menaruh dendam terhadap yang lain.\"",
        ],
      },
      {
        type: "quote",
        text: "Pengampunan tidak mengubah masa lalu, tetapi membuka jalan menuju masa depan yang lebih terang.",
      },
      {
        type: "heading",
        text: "Langkah Praktis Menuju Pengampunan",
      },
      {
        type: "list",
        items: [
          "Akui rasa sakit itu nyata: jangan memendam atau menyangkal luka yang ada.",
          "Bawa kepada Tuhan dalam doa: minta kekuatan untuk mengampuni, bukan mengandalkan kekuatan sendiri.",
          "Pilih pengampunan setiap hari: pengampunan sering kali adalah proses, bukan keputusan sekali.",
          "Cari dukungan pastoral atau konseling jika luka terlalu berat ditanggung sendiri.",
        ],
      },
      {
        type: "paragraph",
        text: "Pengampunan adalah tanda iman yang paling nyata karena mencerminkan kasih Allah yang tidak bersyarat. Semakin kita merenungkan betapa kita telah diampuni, semakin kita dimampukan untuk mengampuni orang lain.",
      },
    ],
    tags: ["Pengampunan", "Renungan", "Iman", "Pemulihan"],
  },
  "pemuridan-generasi-muda-iman": {
    slug: "pemuridan-generasi-muda-iman",
    category: "Komunitas",
    readTime: "8 menit",
    date: "8 September 2026",
    title: "Pemuridan Generasi Muda: Mendampingi Anak dan Remaja Bertumbuh dalam Iman",
    subtitle:
      "Generasi muda menghadapi tekanan zaman yang berbeda. Gereja dan keluarga dipanggil bersama-sama untuk mendampingi mereka dengan pendekatan yang relevan dan penuh kasih.",
    author: {
      name: "Tim Redaksi Glory Ministry Church",
      role: "Youth and Family Ministry",
    },
    content: [
      {
        type: "paragraph",
        text: "Generasi muda hari ini tumbuh di tengah arus informasi digital yang tak henti mengalir, tekanan sosial yang kompleks, dan krisis identitas yang nyata. Gereja dipanggil untuk hadir bukan hanya sebagai tempat ibadah mingguan, tetapi sebagai komunitas yang benar-benar mendampingi pertumbuhan iman anak dan remaja secara menyeluruh.",
      },
      {
        type: "heading",
        text: "Mengapa Pemuridan Generasi Muda Mendesak?",
      },
      {
        type: "paragraph",
        text: "Penelitian menunjukkan bahwa iman yang dibangun pada masa kanak-kanak dan remaja memiliki dampak yang jauh lebih langgeng dibanding iman yang ditemukan di usia dewasa. Fondasi rohani yang kuat di usia muda menjadi pelindung dari berbagai godaan dan krisis yang akan dihadapi di fase kehidupan selanjutnya.",
      },
      {
        type: "heading",
        text: "Prinsip Pemuridan Generasi Muda yang Efektif",
      },
      {
        type: "list",
        items: [
          "Relasional sebelum institusional: anak dan remaja bertumbuh ketika merasa dikenal, bukan sekadar diajar.",
          "Kontekstual dan relevan: sampaikan kebenaran Firman dalam bahasa dan konteks kehidupan mereka sehari-hari.",
          "Libatkan orang tua: pemuridan yang paling kuat terjadi di rumah, bukan hanya di gereja.",
          "Beri ruang untuk bertanya: jangan takut dengan pertanyaan kritis — itu tanda iman yang sedang bergulat secara sehat.",
          "Model kehidupan, bukan hanya pengajaran: keteladanan pembimbing lebih kuat dari seribu khotbah.",
        ],
      },
      {
        type: "quote",
        text: "Pemuridan terbaik terjadi bukan di atas panggung, melainkan di meja makan, di perjalanan, dan dalam momen-momen sehari-hari bersama.",
      },
      {
        type: "heading",
        text: "Peran Gereja dan Keluarga yang Saling Melengkapi",
      },
      {
        type: "paragraph",
        text: "Gereja tidak bisa menggantikan keluarga, dan keluarga tidak bisa sepenuhnya menggantikan komunitas gereja. Keduanya dirancang Tuhan untuk bekerja bersama. Program pembinaan remaja di gereja akan lebih berdampak ketika orang tua turut aktif terlibat, berdoa bersama, dan memperkuat nilai-nilai yang diajarkan di rumah.",
      },
      {
        type: "paragraph",
        text: "Glory Ministry Church membuka pendampingan bagi orang tua yang ingin membangun pemuridan yang lebih kuat bersama anak-anak mereka. Bergabunglah dalam komunitas kami dan mulailah perjalanan ini bersama.",
      },
    ],
    tags: ["Pemuridan", "Remaja", "Komunitas", "Keluarga"],
  },
  "pentingnya-doa-kehidupan-sehari-hari": {
    slug: "pentingnya-doa-kehidupan-sehari-hari",
    category: "Iman",
    readTime: "6 menit",
    date: "10 Oktober 2026",
    title: "Pentingnya Doa dalam Kehidupan Sehari-hari Orang Percaya",
    subtitle:
      "Doa adalah sarana komunikasi dengan Tuhan yang memperkuat iman dan menghadirkan damai sejahtera di tengah kesibukan hidup.",
    author: {
      name: "Tim Pastoral Glory Ministry",
      role: "Redaksi Gereja",
    },
    content: [
      {
        type: "paragraph",
        text: "Doa adalah salah satu praktik iman yang paling mendasar namun sering terabaikan dalam kesibukan sehari-hari. Padahal, melalui doa seorang percaya membangun hubungan yang intim dengan Tuhan dan menemukan kekuatan untuk menghadapi tantangan hidup.",
      },
      {
        type: "heading",
        text: "Mengapa Doa Itu Penting?",
      },
      {
        type: "paragraph",
        text: "Doa bukan sekadar menyampaikan permohonan, tetapi juga wujud penyerahan diri dan pengakuan akan ketergantungan kita kepada Tuhan. Yesus sendiri memberikan teladan dengan sering menyendiri untuk berdoa, menunjukkan betapa pentingnya doa dalam kehidupan rohani.",
      },
      {
        type: "heading",
        text: "Membangun Kehidupan Doa yang Konsisten",
      },
      {
        type: "list",
        items: [
          "Tetapkan waktu khusus setiap hari untuk berdoa, misalnya pagi atau malam hari.",
          "Mulailah dengan ucapan syukur sebelum menyampaikan permohonan.",
          "Gunakan firman Tuhan sebagai dasar dan panduan doa.",
          "Jangan terpaku pada kata-kata indah — berdoalah dengan jujur dari hati.",
          "Luangkan waktu untuk diam dan mendengarkan tuntunan Tuhan.",
        ],
      },
      {
        type: "quote",
        text: "Doa yang konsisten bukan tentang panjangnya kata, melainkan tentang ketulusan hati yang terus mencari wajah Tuhan.",
      },
      {
        type: "heading",
        text: "Doa di Tengah Kesibukan",
      },
      {
        type: "paragraph",
        text: "Hidup modern sering membuat kita merasa tidak punya waktu untuk berdoa. Namun doa tidak harus selalu panjang. Doa singkat di sela aktivitas, ucapan syukur sebelum makan, atau permohonan di tengah perjalanan tetap bermakna. Yang terpenting adalah menjadikan doa sebagai bagian alami dari keseharian.",
      },
      {
        type: "paragraph",
        text: "Glory Ministry Church mengundang Anda untuk bertumbuh dalam kehidupan doa bersama komunitas. Bergabunglah dalam persekutuan doa kami dan rasakan kekuatan doa yang mengubahkan.",
      },
    ],
    tags: ["Doa", "Iman", "Kehidupan Rohani", "Pertumbuhan"],
  },
  "melayani-gereja-panggilan-karunia": {
    slug: "melayani-gereja-panggilan-karunia",
    category: "Pelayanan",
    readTime: "6 menit",
    date: "12 Oktober 2026",
    title: "Melayani dalam Gereja: Menemukan Panggilan dan Karunia Anda",
    subtitle:
      "Setiap orang percaya memiliki karunia unik yang dapat digunakan untuk membangun tubuh Kristus. Mengenali karunia adalah langkah awal melayani dengan sukacita.",
    author: {
      name: "Tim Pastoral Glory Ministry",
      role: "Redaksi Gereja",
    },
    content: [
      {
        type: "paragraph",
        text: "Pelayanan dalam gereja bukan hanya tanggung jawab pendeta atau pengurus, melainkan panggilan bagi setiap orang percaya. Alkitab mengajarkan bahwa setiap orang menerima karunia dari Roh Kudus untuk digunakan membangun gereja dan memuliakan Tuhan.",
      },
      {
        type: "heading",
        text: "Memahami Karunia Rohani",
      },
      {
        type: "paragraph",
        text: "Karunia rohani adalah kemampuan khusus yang diberikan Tuhan kepada setiap orang percaya. Ada yang dikaruniai mengajar, melayani, memberi, memimpin, atau menunjukkan belas kasihan. Tidak ada karunia yang lebih tinggi dari yang lain — semuanya penting dan saling melengkapi.",
      },
      {
        type: "heading",
        text: "Cara Menemukan Karunia Anda",
      },
      {
        type: "list",
        items: [
          "Perhatikan hal-hal yang Anda nikmati dan lakukan dengan sukacita.",
          "Minta masukan dari pemimpin rohani dan rekan sepelayanan.",
          "Cobalah berbagai bidang pelayanan untuk menemukan yang paling sesuai.",
          "Berdoa memohon tuntunan Tuhan untuk mengenali panggilan Anda.",
        ],
      },
      {
        type: "quote",
        text: "Ketika Anda melayani sesuai karunia yang Tuhan berikan, pelayanan tidak lagi terasa sebagai beban, melainkan sumber sukacita.",
      },
      {
        type: "heading",
        text: "Melayani dengan Hati yang Benar",
      },
      {
        type: "paragraph",
        text: "Pelayanan sejati lahir dari kasih kepada Tuhan dan sesama, bukan dari keinginan dipuji atau diakui. Melayani dengan rendah hati dan kesetiaan, sekecil apa pun perannya, memiliki nilai yang besar di hadapan Tuhan.",
      },
      {
        type: "paragraph",
        text: "Glory Ministry Church membuka berbagai kesempatan pelayanan bagi Anda yang ingin bertumbuh dan melayani. Temukan karunia Anda dan bergabunglah dalam pelayanan bersama kami.",
      },
    ],
    tags: ["Pelayanan", "Karunia Rohani", "Panggilan", "Gereja"],
  },
  "mengelola-kecemasan-iman-komunitas": {
    slug: "mengelola-kecemasan-iman-komunitas",
    category: "Iman",
    readTime: "7 menit",
    date: "14 November 2026",
    title: "Mengelola Kecemasan dengan Iman, Doa, dan Dukungan Komunitas",
    subtitle:
      "Kecemasan dapat terasa berat. Praktik iman, hubungan yang suportif, dan bantuan profesional dapat berjalan bersama dalam merawat kesejahteraan diri.",
    author: {
      name: "Tim Pastoral Glory Ministry",
      role: "Pastoral Care",
    },
    content: [
      {
        type: "paragraph",
        text: "Setiap orang dapat mengalami rasa cemas ketika menghadapi tekanan, perubahan, atau ketidakpastian. Mengalami kecemasan bukan tanda bahwa iman seseorang kurang. Kita dapat membawa pergumulan itu kepada Tuhan sekaligus mencari pertolongan yang tepat.",
      },
      {
        type: "heading",
        text: "Langkah Kecil untuk Menenangkan Diri",
      },
      {
        type: "list",
        items: [
          "Ambil jeda dan atur napas dengan perlahan sambil menyadari keadaan saat ini.",
          "Ceritakan pergumulan kepada orang tepercaya tanpa merasa harus segera menemukan jawaban.",
          "Jaga kebutuhan dasar seperti istirahat, makan, dan rutinitas yang menolong.",
          "Gunakan doa, pembacaan firman, atau jurnal sebagai ruang refleksi yang menenangkan.",
        ],
      },
      {
        type: "heading",
        text: "Iman dan Bantuan Profesional Dapat Berjalan Bersama",
      },
      {
        type: "paragraph",
        text: "Jika kecemasan berlangsung lama, mengganggu aktivitas sehari-hari, atau terasa semakin berat, pertimbangkan berbicara dengan tenaga kesehatan mental yang kompeten. Pemimpin rohani dapat mendampingi secara pastoral, tetapi tidak menggantikan penanganan profesional ketika dibutuhkan.",
      },
      {
        type: "quote",
        text: "Meminta pertolongan adalah langkah berani untuk merawat hidup yang Tuhan percayakan kepada kita.",
      },
      {
        type: "paragraph",
        text: "Komunitas gereja dapat hadir dengan mendengarkan, berdoa bersama, dan membantu menghubungkan seseorang dengan dukungan yang sesuai tanpa menghakimi. Glory Ministry Church mendorong siapa pun yang sedang bergumul untuk mencari pendampingan yang aman dan penuh kasih.",
      },
    ],
    tags: ["Iman", "Kesehatan Mental", "Doa", "Dukungan Komunitas"],
  },
  "komunitas-gereja-ramah-pendatang-baru": {
    slug: "komunitas-gereja-ramah-pendatang-baru",
    category: "Komunitas",
    readTime: "6 menit",
    date: "16 November 2026",
    title: "Membangun Komunitas Gereja yang Ramah bagi Pendatang Baru",
    subtitle:
      "Rasa diterima tumbuh melalui perhatian yang konsisten, informasi yang jelas, dan ruang bagi setiap orang untuk mengenal komunitas dengan nyaman.",
    author: {
      name: "Tim Redaksi Glory Ministry Church",
      role: "Community Ministry",
    },
    content: [
      {
        type: "paragraph",
        text: "Datang ke gereja untuk pertama kali dapat terasa canggung karena seseorang belum mengenal tempat, tata ibadah, maupun orang-orang di dalamnya. Sikap ramah membantu mengurangi kecanggungan tanpa membuat pendatang baru merasa menjadi pusat perhatian.",
      },
      {
        type: "heading",
        text: "Sambut dengan Hangat dan Tidak Memaksa",
      },
      {
        type: "list",
        items: [
          "Sapa dengan ramah dan tawarkan bantuan praktis tentang lokasi atau alur ibadah.",
          "Perkenalkan diri dan tanyakan nama dengan sopan, tanpa mendesak informasi pribadi.",
          "Jelaskan kegiatan serta pilihan untuk ikut, tanpa menganggap mereka harus langsung berkomitmen.",
          "Hormati kenyamanan dan keputusan setiap orang setelah ibadah selesai.",
        ],
      },
      {
        type: "heading",
        text: "Bangun Tindak Lanjut yang Menghormati Privasi",
      },
      {
        type: "paragraph",
        text: "Jika seseorang bersedia dihubungi, lakukan tindak lanjut yang singkat dan personal. Sampaikan informasi kelompok kecil atau kegiatan yang sesuai, dan beri ruang bagi mereka untuk memilih apakah ingin bergabung.",
      },
      {
        type: "quote",
        text: "Keramahan yang tulus terlihat dari perhatian yang memberi ruang, bukan dari tekanan untuk segera menjadi bagian.",
      },
      {
        type: "paragraph",
        text: "Komunitas yang sehat melatih seluruh jemaat untuk saling mengenal, menjaga batas pribadi, dan menemani orang baru secara konsisten. Langkah sederhana ini menolong gereja menjadi tempat bertumbuh yang aman bagi banyak orang.",
      },
    ],
    tags: ["Komunitas Gereja", "Keramahan", "Pelayanan", "Persekutuan"],
  },
  "menjaga-iman-di-tengah-rutinitas": {
    slug: "menjaga-iman-di-tengah-rutinitas", category: "Renungan", readTime: "5 menit", date: "8 Desember 2026", title: "Menjaga Iman di Tengah Rutinitas yang Padat", subtitle: "Di tengah pekerjaan, studi, dan tanggung jawab keluarga, kita tetap dapat menyediakan ruang untuk mendengar dan merespons Tuhan.", author: { name: "Tim Pastoral Glory Ministry", role: "Ministry Care" },
    content: [
      { type: "paragraph", text: "Kesibukan sering membuat waktu terasa penuh sebelum hari dimulai. Hubungan dengan Tuhan tidak selalu dibangun lewat momen panjang, tetapi lewat kesediaan untuk hadir dan mengarahkan hati kepada-Nya di tengah rutinitas." },
      { type: "heading", text: "Mulai dari Langkah yang Realistis" },
      { type: "list", items: ["Sisihkan waktu singkat yang konsisten untuk berdoa dan membaca firman.", "Gunakan jeda perjalanan atau istirahat untuk mengucap syukur dan menata hati.", "Catat satu hal yang ingin direnungkan sepanjang hari.", "Beri ruang untuk beristirahat agar tubuh dan jiwa tidak terus-menerus terburu-buru."] },
      { type: "heading", text: "Jangan Menjalani Sendiri" },
      { type: "paragraph", text: "Komunitas membantu kita tetap bertumbuh ketika motivasi menurun. Bagikan pergumulan dengan orang yang dapat dipercaya dan izinkan mereka mendoakan Anda." },
      { type: "quote", text: "Iman yang bertumbuh bukan selalu iman yang sibuk, melainkan iman yang kembali mengingat sumber kekuatannya." },
      { type: "paragraph", text: "Mulailah dari satu kebiasaan sederhana minggu ini. Kesetiaan dalam hal kecil dapat menolong kita melihat kehadiran Tuhan dalam seluruh ritme hidup." },
    ], tags: ["Renungan", "Iman", "Doa", "Kehidupan Rohani"],
  },
  "menguatkan-sesama-dalam-komunitas-gereja": {
    slug: "menguatkan-sesama-dalam-komunitas-gereja", category: "Komunitas", readTime: "5 menit", date: "8 Desember 2026", title: "Belajar Menguatkan Sesama dalam Komunitas Gereja", subtitle: "Komunitas yang sehat memberi ruang untuk hadir, mendengar, dan bertumbuh bersama tanpa menghakimi.", author: { name: "Tim Pastoral Glory Ministry", role: "Ministry Care" },
    content: [
      { type: "paragraph", text: "Tidak semua orang yang hadir di gereja sedang berada dalam keadaan mudah. Kadang yang dibutuhkan bukan jawaban cepat, melainkan seseorang yang mau hadir, mendengar, dan mengingatkan bahwa ia tidak berjalan sendiri." },
      { type: "heading", text: "Cara Sederhana untuk Menguatkan" },
      { type: "list", items: ["Tanyakan kabar dengan tulus dan dengarkan tanpa buru-buru memberi penilaian.", "Berdoalah bersama bila orang tersebut bersedia.", "Tawarkan bantuan yang spesifik dan realistis, bukan janji yang sulit dijalankan.", "Jaga cerita pribadi yang dibagikan sebagai bentuk penghormatan dan kepercayaan."] },
      { type: "heading", text: "Bertumbuh dalam Kepekaan" },
      { type: "paragraph", text: "Menguatkan tidak berarti mengambil alih masalah orang lain. Kita dapat menemani, mengarahkan pada pertolongan yang tepat bila diperlukan, dan terus mengasihi dengan bijaksana." },
      { type: "quote", text: "Komunitas menjadi kuat ketika setiap orang belajar memberi ruang bagi orang lain untuk didengar dan dipulihkan." },
      { type: "paragraph", text: "Mulailah dari lingkaran terdekat: keluarga, kelompok kecil, atau teman pelayanan. Kehadiran yang konsisten sering menjadi kesaksian yang paling nyata." },
    ], tags: ["Komunitas Gereja", "Pelayanan", "Persekutuan", "Kepedulian"],
  },
};
