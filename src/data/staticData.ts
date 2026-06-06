/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Service, Testimonial, FAQItem, Article } from "../types";
import { IMAGES } from "../constants/images";

export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-1",
    title: "Rumah Minimalis Modern Pamulang",
    category: "Bangun Rumah Baru",
    beforeUrl: IMAGES.project1.before,
    afterUrl: IMAGES.project1.after,
    gallery: IMAGES.project1.gallery,
    challenge: "Lahan miring di pojok persimpangan jalan dengan struktur tanah lunak, membutuhkan pengerjaan pondasi cakar ayam yang dipadatkan secara khusus agar aman dari penurunan.",
    solution: "Kami melakukan re-engineering struktur beton bertulang dengan footplat K-250 kedalaman 2 meter serta sistem drainase terintegrasi di sekeliling pondasi untuk stabilitas permanen.",
    duration: "6 Bulan",
    location: "Pamulang, Tangerang Selatan"
  },
  {
    id: "proj-2",
    title: "Luxury Modern Villa Bambu Apus",
    category: "Renovasi Total",
    beforeUrl: IMAGES.project2.before,
    afterUrl: IMAGES.project2.after,
    gallery: IMAGES.project2.gallery,
    challenge: "Bangunan kolonial tua dengan kelembaban tinggi yang merusak dinding utama serta atap yang sudah keropos sepenuhnya, memerlukan perombakan total tanpa merusak struktur inti tetangga sekitar.",
    solution: "Pembongkaran atap secara manual demi keamanan, aplikasi chemical waterproofing tiga lapis bergaransi, dan pemasangan atap rangka baja ringan flat modern.",
    duration: "5 Bulan",
    location: "Bambu Apus, Pamulang"
  },
  {
    id: "proj-3",
    title: "Scandi Chic Home BSD Serpong",
    category: "Arsitektur & Interior",
    beforeUrl: IMAGES.project3.before,
    afterUrl: IMAGES.project3.after,
    gallery: IMAGES.project3.gallery,
    challenge: "Keterbatasan sirkulasi udara dan minimnya pencahayaan alami di area pemukiman padat penduduk, membuat area lantai dasar terasa pengap dan gelap.",
    solution: "Penerapan desain ruang tengah void terbuka yang tinggi dikombinasikan dengan atap kaca tempered skylight untuk membiarkan cahaya melimpah masuk ke seluruh rumah di siang hari.",
    duration: "4.5 Bulan",
    location: "BSD City, Tangerang Selatan"
  }
];

export const SERVICES_DATA: Service[] = [
  {
    id: "srv-1",
    title: "Bangun Rumah Baru",
    description: "Wujudkan hunian impian Anda dari lahan kosong sampai kunci diserahterimakan. Kami menangani seluruh perencanaan arsitektur, perhitungan sipil, pengerjaan struktur, arsitektural hingga serah terima kunci.",
    imageUrl: IMAGES.services.bangunRumahBaru,
    iconName: "Home",
    features: [
      "Perencanaan Arsitektur & Denah 2D/3D lengkap",
      "Pengerjaan struktur beton bertulang standar SNI (Mutu K-250 ke atas)",
      "Penyusunan Rencana Anggaran Biaya (RAB) transparan tanpa biaya siluman",
      "Garansi pemeliharaan kebocoran dan keretakan struktur hingga 1 tahun"
    ]
  },
  {
    id: "srv-2",
    title: "Renovasi Rumah Total / Parsial",
    description: "Transformasikan hunian lama Anda menjadi lebih fungsional, modern, dan segar. Mulai dari penambahan lantai (dak), perluasan bangunan, ganti atap baja ringan, hingga perbaikan cat eksterior anti-bocor.",
    imageUrl: IMAGES.services.renovasiRumah,
    iconName: "HardHat",
    features: [
      "Peningkatan lantai (dak tingkat) berbasis beton pracetak atau cor konvensional",
      "Peremajaan instalasi pipa air kotor/bersih dan jalur elektrikal kelistrikan",
      "Waterproofing dinding basah terlindung kelembaban",
      "Bongkar pasang atap kayu keropos diganti rangka baja ringan lapis galvalum"
    ]
  },
  {
    id: "srv-3",
    title: "Desain Arsitektur & Interior",
    description: "Perpaduan estetika, sirkulasi udara sehat, dan ergonomi ruang. Tim desainer kami merancang layout layout yang maksimal, pencahayaan alami melimpah, dan visualisasi 3D rendering photorealistic sebelum pembangunan dimulai.",
    imageUrl: IMAGES.services.arsitekturInterior,
    iconName: "Paintbrush",
    features: [
      "Pembuatan render 3D tampak depan, belakang, dan potongan perspektif",
      "Desain custom wardrobe, kabinet dapur (kitchen set), dan backdrop TV premium",
      "Penyusunan gambar kerja teknis (DED) lengkap untuk perizinan IMB / PBG",
      "Skema mood board pilihan material finish yang elegan"
    ]
  },
  {
    id: "srv-4",
    title: "Manajemen Konstruksi & Pengawasan",
    description: "Bagi Anda yang sudah memiliki desain sendiri tetapi membutuhkan pelaksana kontraktor tepercaya yang profesional untuk mengawasi ketat kualitas pengerjaan tukang dan kesesuaian material di lapangan.",
    imageUrl: IMAGES.services.manajemenPengawasan,
    iconName: "ShieldCheck",
    features: [
      "Laporan progres mingguan mendetail dilengkapi foto dan video udara (drone)",
      "Pengawasan ketat kesesuaian besi ulir, campuran semen, dan presisi siku dinding",
      "Manajemen risiko keterlambatan pengerjaan melalui kurva-S terkomputerisasi",
      "Manajerial material agar efisien tanpa ada bahan bangunan yang terbuang sia-sia"
    ]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    name: "Bapak Rian Sanjaya",
    role: "Pemilik Rumah Minimalis Pamulang",
    text: "Membangun rumah dari nol bersama Umais Construction sangat memuaskan. Estimasi RAB yang diberikan di awal sangat akurat, tidak ada pembengkakan biaya di belakang. Komunikasi dengan tim lapangan sangat profesional dan progres selalu dilaporkan setiap minggu.",
    rating: 5
  },
  {
    id: "test-2",
    name: "Ibu Citra Lestari",
    role: "Pemilik Villa Bambu Apus",
    text: "Ketika merenovasi bagian atap dan interior rumah lama kami, kami takut struktur tetangga terganggu. Tapi Ir. Hendra dan tim menanganinya dengan sangat hati-hati. Aplikasi waterproofing mereka fantastis, sekarang rumah kami bebas dari bocor tahunan.",
    rating: 5
  },
  {
    id: "test-3",
    name: "Bapak dr. Hermawan",
    role: "Pemilik Rumah Modern BSD",
    text: "Desain arsitektur dan eksekusi konstruksinya luar biasa. Rumah kami mendapat pencahayaan alami yang sangat melimpah dari void tengah sesuai solusi yang mereka tawarkan saat design interview. Sangat direkomendasikan untuk kontraktor andal bertenaga ahli resmi.",
    rating: 5
  }
];

export const FAQS_DATA: FAQItem[] = [
  // Layanan
  {
    id: "faq-1",
    question: "Apakah Umais Construction melayani pengerjaan di luar Tangerang Selatan?",
    answer: "Ya. Meskipun kantor operasional kami berada di Bambu Apus, Pamulang, Tangerang Selatan, kami juga melayani proyek pembangunan baru dan renovasi besar untuk seluruh area JABODETABEK (Jakarta, Bogor, Depok, Tangerang, Bekasi).",
    category: "Layanan"
  },
  {
    id: "faq-2",
    question: "Apakah saya bisa menggunakan desain arsitek buatan sendiri?",
    answer: "Tentu bisa. Kami menyediakan layanan jasa Kontraktor Pelaksana/Manajemen Konstruksi. Kami akan mempelajari dokumen Gambar Kerja (DED) Anda, melakukan perhitungan kekuatan silinder besi, dan membuat RAB penawaran harga pengerjaan konstruksinya.",
    category: "Layanan"
  },
  // Biaya
  {
    id: "faq-3",
    question: "Bagaimana sistem pembayaran pembangunan di Umais Construction?",
    answer: "Sistem pembayaran kami menggunakan termin pengerjaan berbasis persentase progres fisik di lapangan yang disepakati resmi di depan notaris. Biasanya terbagi atas DP (20-30%), termin pembangunan struktur pondasi, termin pemasangan atap, termin finishing, hingga pelunasan retensi setelah masa pemeliharaan selesai.",
    category: "Biaya"
  },
  {
    id: "faq-4",
    question: "Apakah estimasi biaya dari Kalkulator RAB Kasar sudah mengikat?",
    answer: "Kalkulator RAB Kasar kami dirancang untuk memberikan estimasi anggaran awal berbasis area meter persegi. Biaya final mengikat akan tercantum secara resmi di Surat Perjanjian Kontrak Kerja (SPKK) setelah kami melakukan observasi kontur tanah asli, gambar desain arsitektur final, dan spesifikasi material pilihan Anda.",
    category: "Biaya"
  },
  // Waktu
  {
    id: "faq-5",
    question: "Berapa lama rata-rata waktu pembangunan satu unit rumah tinggal?",
    answer: "Untuk rumah sederhana/menengah 1 lantai (luas < 100m²), waktu pengerjaan berkisar antara 3-4 bulan. Untuk rumah 2 lantai atau villa mewah (luas 150m² - 300m²), pengerjaan memakan waktu berkisar antara 5-7 bulan, sangat dipengaruhi oleh cuaca dan kerumitan desain finishing.",
    category: "Waktu"
  },
  {
    id: "faq-6",
    question: "Apakah ada jaminan garansi jika proyek terlambat selesai?",
    answer: "Ya. Setiap Surat Perjanjian Kontrak Kerja (SPKK) kami mencantumkan tanggal batas akhir pengerjaan (deadline) beserta sanksi denda keterlambatan per mil per hari sebagai bentuk komitmen jaminan profesionalisme ketepatan waktu Umais Construction.",
    category: "Waktu"
  }
];

export const ARTICLES_DATA: Article[] = [
  {
    id: "art-1",
    title: "Tips Memilih Material Terbaik Untuk Pondasi Rumah Kokoh",
    slug: "tips-pondasi-kokoh",
    excerpt: "Pondasi adalah penopang seluruh beban bangunan. Temukan cara memilih beton murni, besi ulir standar SNI, hingga kekuatan cakar ayam terbaik untuk struktur rumah tinggal.",
    content: `### Pendahuluan tentang Pentingnya Pondasi

Pondasi rumah mendarat di atas tanah dan mendistribusikan beban seluruh bangunan ke lapisan tanah keras di bawahnya. Pemilihan pondasi dan material beton bertulang yang tidak memadai sering kali memicu keretakan dinding yang parah atau bahkan kegagalan struktur fatal. 

Berikut adalah panduan lengkap dari ahli sipil Umais Construction untuk merancang pondasi kokoh tahan gempa bumi:

---

### 1. Kenali Jenis Tanah Lapangan Anda
Sebelum menuang beton, pastikan jenis karakteristik tanah sudah terpantau:
* **Tanah Keras / Merah**: Sangat stabil, cukup pondasi batu kali dikombinasikan footplat standar.
* **Tanah Lunak / Bekas Sawah**: Berisiko terjadi penurunan merata. Wajib menggunakan pengerjaan pondasi tiang pancang (mini pile) atau footplat cakar ayam yang lebar dan dalam teratur.

### 2. Gunakan Mutu Beton Standar SNI
Jangan berkompromi dengan kualitas cor-coran semen pasir. Gunakan minimal **Mutu Beton K-225** (mampu menahan beban mekanik 225 kg/cm² setelah 28 hari pengeringan). Untuk pencampuran manual di lokasi, pastikan takaran abu batu, kerikil pecah, semen portland, dan air bersih diawasi ketat tanpa sisa air berlebih yang melemahkan semen.

### 3. Ketebalan Besi Tulangan (Besi Beton)
Gunakan selalu besi ulir berdiameter standar **SNI (Standar Nasional Indonesia)**:
* Utamakan diameter minimal **12mm atau 13mm Ulir** untuk tiang kolom utama.
* Gunakan diameter **8mm polos** untuk begel (sengkang) pengikat besi agar aman dari gaya geser lateral gempa bumi.

### 4. Pelapisan Sistem Anti Leakage (Waterproofing)
Pondasi bersentuhan langsung dengan kelembaban tanah. Lakukan coating semen waterproofing pada beton struktur pondasi sebelum diurug tanah timbunan kembali, guna mencegah naiknya air tanah (kapilaritas) yang merusak cat dinding dasar rumah di kemudian hari.`,
    publishedAt: "2 Juni 2026",
    author: "Ir. Hendra Wijaya",
    readTime: "5 Menit Baca",
    imageUrl: IMAGES.hero1,
    category: "Sipil & Konstruksi"
  },
  {
    id: "art-2",
    title: "Tahapan Renovasi Rumah Bertahap Agar Hemat RAB",
    slug: "tahapan-renovasi-hemat",
    excerpt: "Ingin melakukan renovasi rumah tapi anggaran terbatas? Simak susunan urutan prioritas kerja renovasi bertahap agar kantong tidak jebol di tengah jalan.",
    content: `### Mengapa Renovasi Bertahap Merupakan Solusi Terbaik?

Melakukan renovasi menyeluruh sering kali menakutkan bagi pemilik rumah karena tingginya pengeluaran awal dan risiko pembengkakan biaya tak terduga. Solusinya adalah membagi tahapan renovasi secara modular berdasarkan skala prioritas kepentingan fungsional bangunan.

Ikuti panduan penyusunan Masterplan pembangunan bertahap di bawah ini:

---

### Tahap 1: Utamakan Bagian Atap (Puncak Perlindungan)
Jangan pernah mendahulukan renovasi interior jika atap rumah Anda masih sering bocor. 
* Lakukan pembongkaran kaso kayu rapuh, ganti dengan rangka **baja ringan berlapis alumunium galvalum**.
* Pastikan talang air terbuat dari pipa cor atau logam tebal agar tidak rapuh digerus cuaca tropis basah.

### Tahap 2: Pembobokan Dinding & Penyekatan Ruang Baru
Setelah jaminan atap bebas kebocoran selesai, Anda bisa memulai pengerjaan partisi arsitektural:
* Manfaatkan bata ringan (**hebel**) karena proses pemasangannya yang jauh lebih cepat, presisi, ringan, serta hemat kuantitas adukan semen perekat.
* Geser instalasi pipa air kotor toilet lama selagi lantai masih dalam proses pembobokan agar tidak merusak ubin baru nantinya.

### Tahap 3: Lantai, Plafon, dan Sanitair Toilet
Pasang penutup langit-langit (plafon gypsum rapi) setelah seluruh kelistrikan kelar ditarik. 
* Lanjutkan dengan pemasangan keramik atau granit tile dari area dalam ke arah pintu luar.
* Lindungi granit tile yang baru terpasang menggunakan lapisan karton bergelombang agar terlindung dari goresan kaki tangga tukang cat.

### Tahap 4: Sentuhan Akhir Pengecatan & Kosmetik Interior
Tahap ini bisa ditunda 1-2 bulan jika budget Anda menipis. Gunakan cat interior bermutu tinggi yang mudah dibersihkan (scrubbable) agar dinding dasar rumah Anda mudah dibersihkan dari coretan anak kecil atau debu ruangan.`,
    publishedAt: "29 Mei 2026",
    author: "Ir. Hendra Wijaya",
    readTime: "4 Menit Baca",
    imageUrl: IMAGES.services.renovasiRumah,
    category: "Tips & Panduan"
  },
  {
    id: "art-3",
    title: "Tren Desain Interior Minimalis Modern Tahun 2026",
    slug: "tren-interior-minimalis-2026",
    excerpt: "Tahun 2026 membawa konsep interior baru: fungsionalitas murni berkelanjutan (sustainability), pencahayaan alami melimpah, dan aplikasi palette warna bumi (earthy-tones).",
    content: `### Pergeseran Konsep Desain di Tahun 2026

Desain interior di tahun 2026 tidak lagi kaku seperti industrial metal minimalis yang terasa dingin. Tren saat ini berfokus pada **Warm Minimalism (Minimalis Hangat)** yang mengintegrasikan kedamaian batin, fungsionalitas perabot multifungsi, dan material ramah lingkungan.

Mari kita bedah pilar utama apa saja yang mendominasi tren interior tahun ini:

---

### 1. Palette Warna Earth Tone yang Menenangkan
Sentuhan abu-abu monokrom digantikan oleh gradasi warna bumi alami:
* **Terracotta**: Memberi kesan hangat, berenergi namun bersahaja.
* **Sage Green**: Menghadirkan keteduhan dedaunan segar di dalam rumah.
* **Soft Beige & Warm Clay**: Sebagai dasar pengganti warna putih polos agar dinding berasa homey.

### 2. Furnitur Fleksibel & Multiguna (Smart Space Saving)
Lahan perkotaan semakin terbatas, menuntut perabot pintar:
* Meja makan lipat tersembunyi di dalam panel semen kitchen set.
* Sofa modular dengan laci penyimpanan selimut/buku tersembunyi di bawah dudukan busa lipat.
* Lemari pakaian custom setinggi plafon (full-height) berkamuflase menyerupai tekstur kayu dinding penutup.

### 3. Biophilic Design (Koneksi Alamiah)
Menyatukan keselarasan elemen organik ke dalam ruangan tertutup:
* Void tengah rumah dengan taman kering mini berisi tanaman pembersih udara alami seperti Sansevieria atau Monstera.
* Jendela kaca tempered display ekstra besar untuk membiarkan cahaya sehat matahari pagi menyinari ruang keluarga secara optimal tanpa harus menyalakan lampu listrik.

### 4. Kombinasi Tekstur Kasar Alami
Perpaduan visual serasi antara kehalusan kaca bening dengan kekasaran dinding acian semen ekspos, tekstur serat kayu jati mentah bermotif garis lurus, serta anyaman rotan lokal berseni tinggi pada tudung lampu gantung ruang makan.`,
    publishedAt: "15 Mei 2026",
    author: "Team Desain Umais",
    readTime: "6 Menit Baca",
    imageUrl: IMAGES.services.arsitekturInterior,
    category: "Arsitektur & Desain"
  }
];
