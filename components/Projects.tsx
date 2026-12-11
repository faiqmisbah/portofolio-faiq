import React, { useState, useEffect } from 'react';
import { FaFigma } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

export interface MetricItem {
  label: string;
  value: string;
}

export interface HighlightItem {
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  title: string;
  image: string;
  caption?: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string; // Used on dashboard card summary
  fullDescription: string; // Used inside popup modal
  tags: string[];
  metrics: MetricItem[];
  businessQuestions: string[];
  keyInsights: HighlightItem[];
  methodology: ProcessStep[];
  tools: string[];
  gallery?: GalleryItem[];
  size: 'normal' | 'large';
  link?: string;
  github?: string;
  figma?: string;
  targetWeb?: string;
}

const projectTranslationsId: Record<
  number,
  {
    title?: string;
    description?: string;
    fullDescription?: string;
    businessQuestions?: string[];
    keyInsights?: HighlightItem[];
    methodology?: ProcessStep[];
  }
> = {
  1: {
    title: 'Website Portofolio Pribadi',
    description:
      'Website portofolio modern yang responsif dan interaktif untuk menampilkan rekam jejak, keahlian teknis, dan proyek kreatif saya sebagai pengembang.',
    fullDescription:
      'Untuk membangun representasi digital yang kuat, saya merancang dan mengembangkan website portofolio pribadi dengan estetika modern dark/emerald. Platform ini menjadi pusat utama bagi perekrut dan klien untuk melihat keahlian teknis, studi kasus terperinci, dan hasil proyek nyata secara langsung tanpa hambatan.',
    businessQuestions: [
      'Bagaimana menampilkan keahlian lintas disiplin (Web Dev, UI/UX, Data Science, QA) secara terpadu dan profesional?',
      'Bagaimana menyajikan pratinjau proyek instan dan studi kasus mendalam tanpa perlu memuat ulang halaman?',
      'Bagaimana memastikan aksesibilitas maksimal dan kecepatan memuat yang sangat cepat di semua perangkat?'
    ],
    keyInsights: [
      {
        title: 'Estetika Glassmorphism & Emerald Modern',
        description: 'Merancang visual kelas atas dengan gradien halus, kontras gelap/terang yang elegan, dan mikro-interaksi responsif.'
      },
      {
        title: 'Modal Studi Kasus Interaktif',
        description: 'Membangun popup interaktif komprehensif yang memungkinkan perekrut melihat metrik, metodologi, dan tautan live secara instan.'
      },
      {
        title: 'Arsitektur Performa Tinggi',
        description: 'Memanfaatkan Vite dan pustaka ringan untuk bundling cepat dan waktu rendering awal mendekati nol milidetik.'
      },
      {
        title: 'Konversi Klien & Rekruter Langsung',
        description: 'Mengintegrasikan formulir kontak langsung, tautan CV, dan WhatsApp untuk mempermudah komunikasi penawaran kerja.'
      }
    ],
    methodology: [
      { step: '01', title: 'Wireframing UI', description: 'Merancang struktur tata letak dan token warna sistem desain di Figma.' },
      { step: '02', title: 'Frontend Modular', description: 'Mengimplementasikan komponen React modular dengan keamanan tipe TypeScript.' },
      { step: '03', title: 'Styling Responsif', description: 'Menerapkan sistem flexbox dan grid Tailwind CSS untuk kompatibilitas lintas layar.' },
      { step: '04', title: 'Optimasi & Deploy', description: 'Mengoptimalkan ukuran berkas produksi dan mendeploy ke GitHub Pages & Vercel.' }
    ]
  },
  2: {
    title: 'Quote Generator Interaktif',
    description:
      'Aplikasi web interaktif yang menyajikan kutipan inspiratif harian berdasarkan kategori suasana hati (mood), dilengkapi fitur salin dan berbagi ke media sosial.',
    fullDescription:
      'Saya mengembangkan aplikasi web interaktif untuk menghadirkan inspirasi harian bagi pengguna. Dengan mengintegrasikan REST API, aplikasi ini memungkinkan pengguna menyaring kutipan sesuai suasana hati dan langsung membagikannya ke media sosial, memadukan fungsi teknis dengan desain yang ramah pengguna.',
    businessQuestions: [
      'Bagaimana menghadirkan inspirasi harian dengan penyaringan konten berbasis suasana hati (mood)?',
      'Bagaimana mempermudah proses membagikan kutipan ke media sosial dan papan klip di ponsel maupun desktop?',
      'Bagaimana menangani latensi API secara anggun dengan indikator pemuatan (loading state)?'
    ],
    keyInsights: [
      {
        title: 'Pengambilan Data REST API Dinamis',
        description: 'Integrasi REST API asinkron untuk mengambil kutipan inspiratif terkini secara dinamis.'
      },
      {
        title: 'Fitur Berbagi & Salin Instan',
        description: 'Mengintegrasikan Web Share API dan tombol salin satu-klik untuk meningkatkan interaksi pengguna.'
      },
      {
        title: 'Sistem Filter Suasana Hati',
        description: 'Mengelompokkan kutipan berdasarkan kondisi emosional untuk refleksi diri yang lebih relevan.'
      }
    ],
    methodology: [
      { step: '01', title: 'Integrasi API', description: 'Menghubungkan REST API kutipan dengan penanganan cadangan data JSON.' },
      { step: '02', title: 'Manajemen State', description: 'Mengelola filter suasana hati aktif dan status pemuatan kerangka antarmuka.' },
      { step: '03', title: 'Fitur Sosial', description: 'Mengimplementasikan pemicu Web Share API dan Clipboard API.' },
      { step: '04', title: 'Penyempurnaan UI', description: 'Menerapkan gaya glassmorphism dan transisi animasi yang halus.' }
    ]
  },
  3: {
    title: 'Sistem Desain JAKI',
    description:
      'Panduan dan sistem desain komprehensif untuk memastikan konsistensi visual serta efisiensi kolaborasi antara tim desainer dan pengembang.',
    fullDescription:
      'Untuk ekosistem Jakarta Smart City (JAKI), saya mengembangkan sistem desain komprehensif guna menjaga keselarasan pada berbagai produk digital. Saya membuat dan mendokumentasikan pustaka komponen UI terstandarisasi mulai dari tipografi hingga sistem grid, yang menyatukan bahasa visual dan mempercepat alur kerja antara tim desain dan engineer hingga 40%.',
    businessQuestions: [
      'Bagaimana menstandarisasi komponen antarmuka pengguna pada berbagai layanan publik digital pemerintah?',
      'Bagaimana merampingkan alur serah terima (handoff) antara desainer UI dan tim pengembang frontend?',
      'Bagaimana menegakkan kontras warna yang mudah diakses dan skala tipografi yang nyaman dibaca?'
    ],
    keyInsights: [
      {
        title: 'Pustaka Komponen Komprehensif',
        description: 'Membangun komponen Figma modular dengan Auto-Layout penuh, varian status interaktif, dan token yang dapat digunakan kembali.'
      },
      {
        title: 'Identitas Merek Terpadu',
        description: 'Menetapkan skala tipografi, sistem palet warna, dan panduan mikro-interaksi standar untuk ekosistem JAKI.'
      },
      {
        title: 'Standarisasi Token Desain',
        description: 'Memetakan nilai warna, jarak (spacing), dan bayangan ke token kode untuk implementasi rekayasa langsung.'
      }
    ],
    methodology: [
      { step: '01', title: 'Riset & Audit', description: 'Mengaudit komponen antarmuka JAKI yang ada untuk menemukan inkonsistensi UX.' },
      { step: '02', title: 'Fondasi Token', description: 'Menentukan skala tipografi, palet warna, dan variabel jarak modular.' },
      { step: '03', title: 'Pembuatan Komponen', description: 'Membangun pustaka komponen fleksibel dengan varian Figma dan status interaktif.' },
      { step: '04', title: 'Dokumentasi', description: 'Menerbitkan panduan penggunaan terperinci untuk tim desainer dan engineer.' }
    ]
  },
  4: {
    title: 'Sakuin - Landing Page Fintech',
    description:
      'Landing page profesional untuk aplikasi manajemen keuangan pribadi, dirancang untuk membangun kepercayaan pengguna dan menonjolkan fitur pencatatan aset.',
    fullDescription:
      'Saya merancang landing page profesional untuk Sakuin, sebuah aplikasi manajemen keuangan pribadi. Melalui pemilihan palet warna yang terpercaya dan tata letak terstruktur, saya menonjolkan fitur pengelolaan aset utama guna menumbuhkan rasa percaya pengguna serta meningkatkan literasi finansial dengan komunikasi visual yang jelas.',
    businessQuestions: [
      'Bagaimana merancang landing page fintech yang langsung membangun rasa percaya dan kejelasan finansial?',
      'Bagaimana menyajikan fitur pencatatan anggaran yang kompleks melalui visual hero section yang bersih?',
      'Bagaimana mengonversi pengunjung umum menjadi pengguna aktif aplikasi mobile?'
    ],
    keyInsights: [
      {
        title: 'Bahasa Visual Terpercaya',
        description: 'Memanfaatkan kombinasi warna zamrud tua dan abu-abu slate untuk mengomunikasikan stabilitas dan keamanan finansial.'
      },
      {
        title: 'Hero Section Berorientasi Konversi',
        description: 'Menempatkan tombol CTA strategis untuk mengarahkan pengguna mencoba aplikasi dan mengeksplorasi fitur.'
      },
      {
        title: 'Kartu Fitur Interaktif',
        description: 'Menonjolkan modul pelacakan pengeluaran, wawasan anggaran bulanan, dan fitur tabungan otomatis.'
      }
    ],
    methodology: [
      { step: '01', title: 'Riset Persona', description: 'Mengidentifikasi kebutuhan inti pengguna dalam pencatatan pengeluaran harian.' },
      { step: '02', title: 'Desain High-Fidelity', description: 'Merancang bagian landing page dengan menekankan keamanan data dan kemudahan pakai.' },
      { step: '03', title: 'Implementasi Web', description: 'Membangun halaman web responsif dengan efek scroll yang halus dan performa tinggi.' },
      { step: '04', title: 'Deployment', description: 'Menerbitkan build produksi di platform cloud Vercel agar dapat diakses publik seketika.' }
    ]
  },
  5: {
    title: 'Konsep Platform E-Voting (Pemilu)',
    description:
      'Konsep landing page modern untuk platform pemilihan umum digital yang berfokus pada kejelasan informasi, keamanan identitas, dan transparansi publik.',
    fullDescription:
      'Saya mengonsepkan platform pemilihan umum digital modern yang bertujuan meningkatkan transparansi dan partisipasi masyarakat. Saya merancang landing page yang bersih dan informatif untuk memecah proses pemilu yang kompleks menjadi langkah-langkah sederhana, menghadirkan pengalaman voting yang lebih mudah diakses dan terpercaya bagi publik.',
    businessQuestions: [
      'Bagaimana membuat e-voting digital mudah diakses dan dipahami oleh pemilih dari seluruh kelompok usia?',
      'Bagaimana meyakinkan pemilih secara visual terkait aspek keamanan data, verifikasi identitas, dan transparansi penghitungan suara?',
      'Bagaimana menyusun informasi pemilu yang padat menjadi alur web yang rapi dan terstruktur?'
    ],
    keyInsights: [
      {
        title: 'Panduan Pemilih Langkah-demi-Langkah',
        description: 'Membuat panduan visual terstruktur yang merinci alur pendaftaran, pemilihan surat suara, dan verifikasi akhir.'
      },
      {
        title: 'Lencana Keamanan & Verifikasi',
        description: 'Menampilkan indikator status verifikasi real-time untuk memperkuat rasa percaya masyarakat terhadap sistem.'
      },
      {
        title: 'Antarmuka Kontras Tinggi Aksesibel',
        description: 'Memastikan ukuran teks mudah dibaca dan kombinasi warna kontras memenuhi standar kenyamanan semua kalangan.'
      }
    ],
    methodology: [
      { step: '01', title: 'Pemetaan Perjalanan Pengguna', description: 'Memetakan alur onboarding pemilih, pemilihan paslon, dan konfirmasi bukti suara.' },
      { step: '02', title: 'Tata Letak Wireframe', description: 'Menyusun kerangka tata letak berkontras tinggi untuk keterbacaan optimal.' },
      { step: '03', title: 'Prototipe Interaktif', description: 'Menguji alur interaksi prototipe untuk akurasi voting dan kemudahan navigasi.' },
      { step: '04', title: 'Iterasi Umpan Balik', description: 'Menyempurnakan hierarki visual berdasarkan masukan evaluasi pengujian pengguna.' }
    ]
  },
  6: {
    title: 'Platform Web FoodGo',
    description:
      'Versi web responsif dari platform FoodGo yang menghadirkan katalog makanan terorganisir dan alur pemesanan intuitif pada layar lebar.',
    fullDescription:
      'Melengkapi ekosistem mobile, saya merancang platform web FoodGo untuk mengoptimalkan pengalaman pemesanan pengguna desktop. Saya membangun antarmuka katalog yang responsif dengan pencarian intuitif, pengelompokan menu yang jelas, dan ringkasan pesanan cepat, memastikan pengalaman merek yang selaras di semua perangkat.',
    businessQuestions: [
      'Bagaimana memperluas aplikasi makanan mobile menjadi platform web desktop berfitur lengkap?',
      'Bagaimana mengoptimalkan tata letak layar lebar untuk menjelajah menu besar dan mengelola keranjang secara langsung?',
      'Bagaimana menyederhanakan pencarian makanan dan penyaringan cepat berdasarkan kategori menu?'
    ],
    keyInsights: [
      {
        title: 'Arsitektur Kisi Tata Letak Ganda',
        description: 'Merancang kisi produk layar lebar bersandingan dengan bilah samping keranjang pesanan untuk proses pemesanan tanpa hambatan.'
      },
      {
        title: 'Sistem Filter & Pencarian Dinamis',
        description: 'Menerapkan tab kategori instan, filter rentang harga, dan respon bilah pencarian real-time.'
      },
      {
        title: 'Keselarasan Identitas Merek',
        description: 'Menyelaraskan elemen visual desktop dengan token desain versi mobile demi pengalaman lintas platform yang harmonis.'
      }
    ],
    methodology: [
      { step: '01', title: 'Perencanaan UX Desktop', description: 'Mengadaptasi alur pemesanan mobile ke lingkungan peramban layar lebar.' },
      { step: '02', title: 'Pembangunan Antarmuka', description: 'Membangun kisi menu responsif dan bilah ringkasan pesanan persisten.' },
      { step: '03', title: 'Penyempurnaan Interaksi', description: 'Menambahkan animasi penambahan item dan pengontrol kuantitas pesanan yang cepat.' },
      { step: '04', title: 'Pengujian Responsif', description: 'Memvalidasi tampilan antarmuka pada berbagai resolusi viewport monitor dan laptop.' }
    ]
  },
  7: {
    title: 'Aplikasi Mobile FoodGo',
    description:
      'Antarmuka mobile ramah pengguna yang dirancang untuk pengalaman pesan-antar makanan tanpa hambatan dari pemilihan menu hingga pembayaran.',
    fullDescription:
      'Saya merancang antarmuka mobile end-to-end untuk layanan pesan-antar makanan, mengutamakan kenyamanan pengguna dan visual makanan yang menggugah selera. Dari autentikasi aman hingga alur pembayaran cepat dalam 3 langkah, saya menghadirkan perjalanan pengguna yang intuitif dengan estetika modern.',
    businessQuestions: [
      'Bagaimana meminimalkan hambatan alur pemesanan makanan pada perangkat mobile?',
      'Bagaimana menyajikan fotografi makanan yang menggugah selera dengan opsi penyesuaian porsi yang jelas?',
      'Bagaimana menyusun checkout keranjang belanja agar transaksi dapat diselesaikan dengan cepat?'
    ],
    keyInsights: [
      {
        title: 'Estetika Visual Menggugah Selera',
        description: 'Menonjolkan visual hidangan berwarna hangat dengan tipografi kontras tinggi untuk menarik minat pemesanan.'
      },
      {
        title: 'Ergonomi Navigasi Satu Ibu Jari',
        description: 'Menempatkan elemen pencarian, keranjang, dan tombol pesan utama pada area jangkauan alami ibu jari pengguna.'
      },
      {
        title: 'Lembar Modal Kustomisasi Cepat',
        description: 'Menghadirkan bottom sheet interaktif untuk memilih ukuran porsi, level pedas, topping tambahan, dan catatan khusus.'
      }
    ],
    methodology: [
      { step: '01', title: 'Riset Kebutuhan Pengguna', description: 'Menganalisis kendala utama pada aplikasi pemesanan makanan populer dan membandingkan alur kompetitor.' },
      { step: '02', title: 'Desain Alur Layar', description: 'Merancang alur onboarding, feed beranda, modal kustomisasi hidangan, dan layar checkout pembayaran.' },
      { step: '03', title: 'Prototyping Interaktif', description: 'Membuat prototipe interaktif Figma untuk menguji kecepatan alur pemesanan secara nyata.' },
      { step: '04', title: 'Pengujian Usabilitas', description: 'Menguji mikro-interaksi dan menyempurnakan posisi tombol navigasi checkout.' }
    ]
  },
  8: {
    title: 'Sistem Rekomendasi Musik',
    description:
      'Riset Content-Based Filtering menggunakan Word Embeddings (GloVe, FastText, Word2Vec) berbobot TF-IDF, pengindeksan FAISS, dan evaluasi 5-Fold Cross Validation.',
    fullDescription:
      'Proyek riset ini mengimplementasikan sistem rekomendasi musik berbasis Content-Based Filtering dengan Word Embeddings untuk merepresentasikan lirik lagu. Mengevaluasi tiga model embedding (GloVe, FastText, Word2Vec) secara sistematis melalui 5-Fold Cross Validation (K=5, Top-K=20). GloVe unggul sebagai model terbaik dengan Hit Rate 92.65%, MRR 0.4886, dan skor NDCG 0.5792. Seluruh alur kerja—dari pembobotan TF-IDF dan pengindeksan vektor FAISS hingga UI interaktif Gradio—diterapkan langsung secara publik di Hugging Face Spaces.',
    businessQuestions: [
      'Bagaimana merepresentasikan pola semantik kompleks dalam lirik lagu menggunakan vector word embeddings?',
      'Model word embedding mana (GloVe vs FastText vs Word2Vec) yang menghasilkan presisi rekomendasi paling tinggi?',
      'Bagaimana mencapai pencarian kemiripan sub-milidetik pada vektor lirik dan audio berdimensi tinggi?',
      'Bagaimana menerapkan alur rekomendasi NLP secara interaktif kepada publik melalui Hugging Face?'
    ],
    keyInsights: [
      {
        title: 'GloVe Meraih Kinerja Terbaik (Hit Rate 92.65%)',
        description: 'GloVe mengungguli FastText (90.83%) dan Word2Vec (90.44%) pada 5-Fold Cross Validation dengan Top-K=20, MRR 0.4886, dan NDCG 0.5792.'
      },
      {
        title: 'Vektor Lirik Berbobot TF-IDF',
        description: 'Menerapkan pembobotan frekuensi kata term-frequency inverse-document-frequency pada vektor lirik untuk menonjolkan kata kunci khas genre.'
      },
      {
        title: 'Pencarian Kemiripan Sub-Milidetik FAISS',
        description: 'Memanfaatkan Facebook AI Similarity Search (FAISS) untuk pengambilan vektor jarak L2 dan Cosine super cepat pada katalog lagu besar.'
      },
      {
        title: 'Deployment Cloud Otomatis di Hugging Face',
        description: 'Mengemas modul riset ke dalam antarmuka interaktif Gradio Blocks dan mendeploynya ke Hugging Face Spaces.'
      }
    ],
    methodology: [
      { step: '01', title: 'Prapemrosesan Data', description: 'Memuat, membersihkan, dan menggabungkan fitur audio trek Spotify dengan korpus dataset lirik lagu.' },
      { step: '02', title: 'Embedding & TF-IDF', description: 'Menghasilkan representasi vektor tertimbang TF-IDF untuk model GloVe, FastText, dan Word2Vec.' },
      { step: '03', title: 'Evaluasi 5-Fold CV', description: 'Mengevaluasi kinerja rekomendasi secara ketat menggunakan metrik Hit Rate, MRR, dan NDCG.' },
      { step: '04', title: 'Pengindeksan FAISS & Deploy', description: 'Mengindeks vektor embedding dengan FAISS dan mempublikasikan aplikasi web Gradio di Hugging Face.' }
    ]
  },
  9: {
    title: 'Sistem Rekomendasi Film',
    description:
      'Sistem rekomendasi film hybrid yang transparan menggabungkan Matrix Factorization (40%) dan Content-Based Filtering (60%) dengan evaluasi temporal.',
    fullDescription:
      'Beyond Ratings adalah riset analisis data mendalam yang mengembangkan sistem rekomendasi film dengan penjelasan yang transparan. Solusi ini menerapkan Model Hybrid Berbobot menggabungkan Collaborative Filtering via Matrix Factorization (40%) dan Content-Based Filtering (60%) dengan alpha optimal (α = 0.4). Dirancang dengan pembagian data temporal ketat dan evaluasi uji terkunci (locked test), sistem menghasilkan 10 rekomendasi film teratas disertai alasan yang mudah dipahami manusia—merinci genre yang cocok, film referensi sebelumnya, dan skor kontribusi tiap model melalui aplikasi web Streamlit.',
    businessQuestions: [
      'Bagaimana mengatasi masalah cold-start dan kelangkaan data pada collaborative filtering tanpa mengorbankan akurasi?',
      'Berapa bobot perpaduan optimal (α) antara Matrix Factorization dan Content-Based Filtering?',
      'Bagaimana mengevaluasi sistem rekomendasi secara realistis menggunakan pemisahan data temporal dibanding pemisahan acak?',
      'Bagaimana menghasilkan alasan rekomendasi yang transparan dan mudah dimengerti manusia untuk tiap film?'
    ],
    keyInsights: [
      {
        title: 'Arsitektur Hybrid Berbobot Optimal (α = 0.4)',
        description: 'Menemukan bahwa kombinasi 40% Matrix Factorization dengan 60% Content-Based menghasilkan presisi peringkat tertinggi sekaligus menjaga cakupan katalog yang luas.'
      },
      {
        title: 'Pemisahan Data Temporal & Pengujian Terkunci',
        description: 'Mencegah kebocoran data (data leakage) dengan memisahkan riwayat pengembangan historis dari set pengujian akhir berbasis waktu.'
      },
      {
        title: 'Mesin Rekomendasi Terjelaskan (Explainable AI)',
        description: 'Menghitung rincian skor kontribusi masing-masing model, kesesuaian genre, dan film referensi kesukaan pengguna untuk transparansi penuh.'
      },
      {
        title: 'Lapisan Antarmuka Interaktif Streamlit',
        description: 'Membangun dashboard web responsif untuk menjelajahi profil pengguna, preferensi genre, dan penjelasan alasan di balik setiap rekomendasi.'
      }
    ],
    methodology: [
      { step: '01', title: 'Persiapan Dataset Temporal', description: 'Membuat partisi data pelatihan dan pengujian terkunci berdasarkan urutan stempel waktu riwayat rating.' },
      { step: '02', title: 'Pemodelan Mesin Ganda', description: 'Melatih Matrix Factorization untuk pola rating pengguna dan TF-IDF Content-Based untuk metadata genre film.' },
      { step: '03', title: 'Optimasi Bobot Alpha & Evaluasi', description: 'Mengoptimalkan bobot hybrid (α = 0.4) menggunakan metrik Precision@K, Recall@K, NDCG@K, dan Catalog Coverage.' },
      { step: '04', title: 'Transparansi Alasan & Streamlit', description: 'Mengintegrasikan rincian skor komponen dan mendeploy aplikasi demo profil pengguna di Streamlit.' }
    ]
  },
  10: {
    title: 'Sistem Rekomendasi Novel',
    description:
      'Sistem rekomendasi novel hybrid yang transparan menggabungkan Collaborative Filtering (90%) dan Content-Based Filtering (10%) dengan evaluasi cold-start dan analisis bias.',
    fullDescription:
      'Novel Recommender adalah riset analitika data untuk sistem rekomendasi novel Fantasy & Paranormal. Solusi ini menggabungkan Collaborative Filtering (90%) berbasis pola interaksi pembaca dan Content-Based Filtering (10%) representasi TF-IDF metadata buku, dengan alpha hybrid optimal (α = 0.90). Dievaluasi dengan Precision@K, Recall@K, NDCG@K, cakupan katalog, kebaruan (novelty), dan uji skenario cold-start. Model akhir menyajikan rekomendasi 10 novel teratas melalui web Streamlit dengan rincian skor hibrida yang transparan.',
    businessQuestions: [
      'Bagaimana menyeimbangkan Collaborative Filtering dan Content-Based Filtering untuk mengoptimalkan presisi peringkat rekomendasi?',
      'Bagaimana performa kualitas rekomendasi (NDCG@K, Recall@K) pada kondisi cold-start dengan riwayat interaksi terbatas (1, 3, 5 buku)?',
      'Apa saja trade-off antara relevansi, cakupan katalog, kebaruan (novelty), dan bias popularitas pada sistem rekomendasi novel?',
      'Bagaimana menyajikan rincian skor rekomendasi Top-10 secara transparan dan mudah dipahami dalam aplikasi web interaktif?'
    ],
    keyInsights: [
      {
        title: 'Pembobotan Hybrid Optimal (α = 0.90)',
        description: 'Menggabungkan 90% Collaborative Filtering dengan 10% Content-Based menghasilkan performa peringkat tertinggi (NDCG@10 = 13.0%, Recall@10 = 12.8%).'
      },
      {
        title: 'Keunggulan Collaborative Filtering dalam Relevansi',
        description: 'Collaborative filtering berbasis pengguna memberikan sinyal relevansi terkuat, mengungguli baseline Content-Based dan Popularity lebih dari 3 kali lipat dalam skor NDCG@10.'
      },
      {
        title: 'Sinergi Content-Based untuk Cakupan & Kebaruan',
        description: 'Representasi TF-IDF metadata buku memperluas cakupan katalog (44.9% CB vs 35.7% CF) dan kebaruan (12.4 CB vs 5.2 CF), membantu memunculkan novel long-tail.'
      },
      {
        title: 'Ketahanan Cold-Start & Tren Peningkatan Skor',
        description: 'Evaluasi pada profil interaksi minim menunjukkan perbaikan peringkat yang stabil seiring bertambahnya data riwayat (NDCG@10 meningkat dari 2.85% pada 1 interaksi menjadi 3.93% pada 5 interaksi).'
      },
      {
        title: 'Transparansi Analisis Bias Popularitas',
        description: 'Pengujian mendalam mengungkap bahwa 93.41% rekomendasi model hybrid berasal dari 20% novel terpopuler, memaparkan trade-off penting terkait kepadatan interaksi.'
      }
    ],
    methodology: [
      { step: '01', title: 'Ingesti & Pembersihan Data', description: 'Memproses dan menyaring 62.168 buku, 49.980 pengguna, dan 3.070.371 interaksi dalam domain novel Fantasy & Paranormal.' },
      { step: '02', title: 'Pemodelan Mesin Ganda', description: 'Membangun matriks User-Item Cosine Similarity untuk CF dan matriks vektor TF-IDF (62.168 x 80.000) untuk metadata buku.' },
      { step: '03', title: 'Optimasi Hybrid (α=0.90)', description: 'Menormalisasi skor komponen dan mengevaluasi kombinasi alpha terhadap metrik Precision@K, Recall@K, NDCG@K, Cakupan, dan Kebaruan.' },
      { step: '04', title: 'Analisis Cold-Start & Bias', description: 'Menguji degradasi rekomendasi pada 1, 3, dan 5 interaksi serta mengukur konsentrasi bias popularitas 20% item teratas.' },
      { step: '05', title: 'Deployment Streamlit', description: 'Membangun aplikasi web interaktif yang menampilkan Top-10 rekomendasi novel dengan rincian skor transparan (CF vs Content).' }
    ]
  },
  11: {
    title: 'faiq-kun - Platform Streaming Anime',
    description:
      'Antarmuka web streaming anime modern tanpa iklan mengganggu, dilengkapi pemutaran instan tanpa login, penyimpanan progres lokal di peramban, jadwal tayang, dan pemilihan multi-server.',
    fullDescription:
      'faiq-kun adalah desain UI/UX web fidelitas tinggi yang diciptakan untuk penggemar anime yang menginginkan pengalaman menonton yang bersih dan bebas gangguan. Mengatasi masalah iklan pop-up agresif, waktu muat lambat, dan keharusan registrasi akun, platform ini mengusung ekosistem "100% Gratis & Tanpa Login". Pengalaman diperkuat oleh penyimpanan lokal peramban (local storage) yang secara otomatis mencatat waktu tonton dan riwayat tontonan langsung di peramban pengguna, didukung perutean multi-server (CDN Lokal Cepat, 1080p Ultra HD, dan mode hemat kuota), jadwal rilis mingguan (WIB), serta navigasi pintasan keyboard.',
    businessQuestions: [
      'Bagaimana menghilangkan hambatan pengguna saat menonton video streaming tanpa mewajibkan registrasi akun?',
      'Bagaimana menyimpan riwayat tontonan dan penanda stempel waktu episode murni melalui penyimpanan lokal peramban (local storage)?',
      'Bagaimana merancang jadwal rilis mingguan dan pemilih multi-server yang dioptimalkan untuk jalur ISP lokal Indonesia?',
      'Bagaimana menstrukturkan penjelajahan konten melalui filter genre, sorotan tren, dan kontrol navigasi keyboard?'
    ],
    keyInsights: [
      {
        title: 'Pemutaran Instan Bebas Hambatan',
        description: "Merancang model onboarding transparan 'Tanpa Perlu Login' di mana pengguna dapat langsung menonton episode tanpa terhalang gerbang registrasi atau iklan pop-up invasif."
      },
      {
        title: 'Penyimpanan Progres Tontonan di Peramban',
        description: "Menerapkan modul 'Lanjutkan Menonton' yang secara otomatis menyimpan progres episode, menit pemutaran, dan status penyelesaian langsung ke local storage peramban."
      },
      {
        title: 'Jadwal Rilis Anime Terlokalisasi',
        description: 'Menyusun kalender jadwal tayang terorganisir per hari dalam zona waktu WIB, memudahkan penggemar memantau rilis episode terbaru.'
      },
      {
        title: 'Pemilihan Multi-Server & Kualitas Fleksibel',
        description: 'Menyediakan pemilih server CDN lokal cepat, opsi aliran 1080p jernih, dan mode hemat kuota dengan indikator latensi yang jelas.'
      }
    ],
    methodology: [
      { step: '01', title: 'Riset Kendala Pengguna', description: 'Mengaudit platform streaming anime yang ada untuk memetakan keluhan seputar iklan pop-up, server lambat, dan kewajiban login.' },
      { step: '02', title: 'Arsitektur Informasi', description: 'Menyusun alur pengguna utama: pemutaran instan, lanjut menonton, eksplorasi jadwal rilis, dan penyaringan genre.' },
      { step: '03', title: 'Wireframing & UX Pemutar', description: 'Merancang tata letak desktop yang bersih dengan banner kontras tinggi, kartu episode rapi, dan tombol pintasan keyboard.' },
      { step: '04', title: 'Sistem Desain & Tema Gelap', description: 'Menciptakan token UI yang kohesif, skala tipografi terbaca, indikator status aktif, serta lencana resolusi video.' },
      { step: '05', title: 'Prototipe Interaktif Fidelitas Tinggi', description: 'Mengembangkan komponen Figma responsif dan status interaktif untuk pemilihan episode, pergantian server, dan filter pencarian.' }
    ]
  },
  12: {
    title: 'Kopi & Flour - Artisan Roastery & Bakehouse',
    description:
      'Antarmuka web roastery kopi artisan dan toko roti sourdough yang memadukan kehangatan fungsional Nordik dengan estetika wabi-sabi Jepang, menghadirkan fitur pesan lebih awal dan eksplorasi lokasi fisik.',
    fullDescription:
      'Kopi & Flour adalah desain UI/UX web editorial e-commerce dan pengalaman merek untuk roastery kopi spesialti dan bakery sourdough. Berakar pada perpaduan kehangatan Skandinavia (hygge) dan ketenangan wabi-sabi Jepang, antarmuka ini menciptakan suasana digital yang tenang dan penuh kesadaran. Mengharmoniskan penceritaan artisan—menyoroti biji kopi single-origin beretika dan fermentasi dingin 72 jam—dengan kepraktisan komersial, menghadirkan sistem "Pesan Lebih Awal", katalog produksi harian, langganan biji kopi, dan panduan lokasi santai untuk gerai Senopati.',
    businessQuestions: [
      'Bagaimana menerjemahkan suasana sensorik gerai fisik artisan (aroma sourdough segar & seduhan kopi) ke dalam pengalaman merek digital?',
      "Bagaimana menyeimbangkan penceritaan merek bertema slow-living dengan perjalanan pengguna 'Pesan Lebih Awal' yang efisien dan ramah konversi?",
      'Bagaimana mengomunikasikan transparansi biji kopi single-origin, kemitraan petani beretika, dan jadwal produksi bakery batch kecil secara efektif?',
      'Bagaimana merancang panduan lokasi gerai fisik yang tenang lengkap dengan jam operasional, ketersediaan tempat duduk, dan peta petunjuk arah?'
    ],
    keyInsights: [
      {
        title: 'Identitas Visual Harmonis Wabi-Sabi & Nordik',
        description: 'Menciptakan palet warna organik, tipografi serif editorial elegan, dan ruang negatif lega yang mencerminkan ketenangan pagi dan keahlian artisan.'
      },
      {
        title: 'Katalog Hidangan Batch Kecil Harian',
        description: 'Menyusun menu dinamis dengan filter kategori (Filter Coffee, Artisan Bakes, Signatures) yang menampilkan waktu ekstraksi, durasi fermentasi, dan harga.'
      },
      {
        title: 'Penceritaan Etika & Transparansi Asal Biji',
        description: 'Mengintegrasikan modul nilai inti yang menonjolkan kemitraan perdagangan langsung di Aceh, Toraja, dan Sidama serta komitmen fermentasi 72 jam.'
      },
      {
        title: 'Panduan Suaka Gerai Senopati',
        description: 'Merancang penjelajah gerai khusus untuk gerai utama Senopati dengan status kapasitas tempat duduk real-time, jadwal restock roti, fasilitas, dan peta navigasi.'
      }
    ],
    methodology: [
      { step: '01', title: 'Eksplorasi Filosofi & Identitas Merek', description: 'Mendefinisikan gaya komunikasi merek seputar slow living, tekstur alami wabi-sabi, dan kehangatan fungsional Skandinavia.' },
      { step: '02', title: 'Pemetaan Alur E-Commerce', description: 'Merampingkan alur pemesanan dari penjelajahan menu dan profil sangrai biji kopi hingga koordinasi pengambilan di gerai.' },
      { step: '03', title: 'Tata Letak Editorial & Tipografi', description: 'Memadukan judul serif editorial yang anggun dengan sans-serif utilitarian bersih untuk harga, lencana status, dan spesifikasi rasa.' },
      { step: '04', title: 'Sistem Desain & Pustaka Komponen', description: 'Membangun kartu auto-layout Figma, lencana chip (\'Musiman\', \'Terlaris\', \'Baru Dipanggang\'), dan varian status tombol.' },
      { step: '05', title: 'Prototyping Interaktif Responsif', description: 'Membuat prototipe desktop dan mobile dengan fidelitas tinggi yang mendemonstrasikan filter menu, drawer keranjang, dan peta interaktif.' }
    ]
  },
  13: {
    title: 'Pengujian QA & Test Case Web Sakuin',
    description:
      'Dokumentasi pengujian manual Software Quality Assurance dan perancangan matriks test case komprehensif untuk aplikasi web manajemen keuangan Sakuin.',
    fullDescription:
      'Proyek Software Quality Assurance terstruktur yang melaksanakan pengujian manual menyeluruh (end-to-end manual testing) pada platform manajemen keuangan Sakuin. Proyek ini mencakup perancangan skenario pengujian, pembuatan test case positif dan negatif, audit konsistensi UI/UX, verifikasi fungsional fitur, serta pelaporan defect yang terdokumentasi rapi dalam lembar kerja spreadsheet untuk memastikan keandalan sistem dan pengalaman pengguna yang optimal.',
    businessQuestions: [
      'Bagaimana merancang skenario pengujian terstruktur yang mencakup alur standar (positif) maupun kondisi batas tak terduga (negatif)?',
      'Bagaimana memverifikasi responsivitas antarmuka, konsistensi gaya komponen, dan validasi input data di seluruh perjalanan pengguna?',
      'Bagaimana mendokumentasikan test case secara terperinci dengan prasyarat, langkah pengujian, hasil yang diharapkan vs aktual, dan tingkat keparahan bug?'
    ],
    keyInsights: [
      {
        title: 'Arsitektur Matriks Test Case Terstruktur',
        description: 'Merancang matriks pengujian komprehensif yang dikelompokkan berdasarkan modul, ID skenario pengujian, prasyarat, langkah uji, data uji, dan hasil yang diharapkan.'
      },
      {
        title: 'Rangkaian Validasi Positif & Negatif',
        description: 'Melaksanakan pengujian nilai batas (boundary value), batasan numerik transaksi, dan validasi formulir input untuk mendeteksi error aplikasi sejak dini.'
      },
      {
        title: 'Audit Usabilitas Antarmuka & Lintas Perangkat',
        description: 'Mengaudit responsivitas tata letak antarmuka, hierarki tipografi, dan konsistensi visual terhadap standar desain modern.'
      },
      {
        title: 'Pelaporan Defect yang Dapat Ditindaklanjuti',
        description: 'Mencatat tingkat keparahan defect (severity), langkah reproduksi bug, dan indikator pass/fail untuk mempermudah komunikasi dan perbaikan oleh pengembang.'
      }
    ],
    methodology: [
      { step: '01', title: 'Analisis Kebutuhan', description: 'Menganalisis fitur web Sakuin, alur perjalanan pengguna, dan logika bisnis transaksi keuangan inti.' },
      { step: '02', title: 'Rencana & Desain Skenario Uji', description: 'Menyusun skenario pengujian yang mencakup onboarding, navigasi menu, pencatatan transaksi, dan pelacakan anggaran.' },
      { step: '03', title: 'Eksekusi Test Case', description: 'Melaksanakan pengujian manual fungsional dan antarmuka secara sistematis, mencocokkan hasil aktual dengan spesifikasi.' },
      { step: '04', title: 'Dokumentasi & Pelaporan', description: 'Menyusun matriks spreadsheet terstruktur lengkap dengan status kelulusan, catatan temuan, dan rekomendasi perbaikan.' }
    ]
  },
  14: {
    title: 'Manual QA Testing — SauceDemo (Swag Labs)',
    description:
      'Pengujian fungsional manual end-to-end pada aplikasi e-commerce SauceDemo dengan 16 skenario test case (93,8% Pass Rate) dan laporan bug terstruktur.',
    fullDescription:
      'Dokumentasi pengujian fungsional manual (Manual Functional Testing) pada aplikasi web e-commerce SauceDemo (Swag Labs). Proyek ini mencakup perancangan 16 skenario positive dan negative testing menggunakan teknik Equivalence Partitioning dan Boundary Testing pada alur Authentication, Product Sorting, Cart Management, Checkout Flow, dan Session Management, dengan Pass Rate 93,8% serta temuan 1 bug kritis (BUG-001: empty cart checkout).',
    businessQuestions: [
      'Bagaimana merancang 16 skenario positive dan negative testing pada alur login, sorting produk, keranjang, checkout, dan manajemen sesi?',
      'Bagaimana memvalidasi kontrol akses keamanan terhadap halaman internal (/inventory.html) tanpa autentikasi?',
      'Bagaimana mendeteksi celah validasi bisnis pada alur checkout dengan keranjang kosong (BUG-001) beserta langkah reproduksinya?'
    ],
    keyInsights: [
      {
        title: 'Cakupan Uji 100% & Pass Rate 93,8%',
        description: 'Mengeksekusi seluruh 16 test case (9 Positive, 7 Negative) dengan hasil 15 Pass dan 1 Fail tanpa ada skenario yang terlewat.'
      },
      {
        title: 'Temuan Bug Kritis (BUG-001 — High Severity)',
        description: 'Mengidentifikasi celah di mana user tetap dapat menyelesaikan checkout hingga halaman konfirmasi meskipun keranjang belanja kosong ($0.00).'
      },
      {
        title: 'Validasi Keamanan Sesi & Anomali UI',
        description: 'Menguji akses langsung URL tanpa login (TC-015) serta mendeteksi anomali gambar produk pada akun problem_user (TC-016).'
      },
      {
        title: 'Pelaporan Defect Standar Industri',
        description: 'Mendokumentasikan laporan bug lengkap dengan Steps to Reproduce, Expected vs Actual Result, dampak bisnis, serta Severity & Priority.'
      }
    ],
    methodology: [
      { step: '01', title: 'Analisis Alur E-Commerce', description: 'Memetakan modul inti: Login, Products, Cart, Checkout, dan Session Management pada SauceDemo.' },
      { step: '02', title: 'Desain Test Case', description: 'Merancang 16 skenario menggunakan Equivalence Partitioning & Negative Testing di Google Sheets.' },
      { step: '03', title: 'Eksekusi Pengujian Manual', description: 'Menjalankan seluruh test case pada Chrome Desktop dengan berbagai akun uji (standard_user, locked_out_user, problem_user).' },
      { step: '04', title: 'Laporan Bug & Metrik QA', description: 'Menyusun dokumentasi spreadsheet lengkap dengan status Pass/Fail dan laporan BUG-001.' }
    ]
  },
  15: {
    title: 'REST API Testing — JSONPlaceholder',
    description:
      'Pengujian fungsional dan validasi error handling REST API menggunakan Postman pada 14 skenario CRUD, nested endpoint, query params, dengan rata-rata response time 370 ms.',
    fullDescription:
      'Dokumentasi pengujian fungsional dan validasi penanganan error (error handling) pada REST API menggunakan Postman terhadap layanan publik JSONPlaceholder. Mencakup 14 skenario pengujian (10 Positive, 4 Negative) pada endpoint /posts, /comments, /users, dan /todos dengan Pass Rate 85,7%, rata-rata response time 370 ms (SLA < 1000 ms), Saved Examples di Postman Collection v2.1, serta temuan 2 bug validasi dan keamanan.',
    businessQuestions: [
      'Bagaimana menguji operasi CRUD lengkap (GET, POST, PUT, PATCH, DELETE), query parameters, dan nested endpoints menggunakan Postman?',
      'Bagaimana memverifikasi kepatuhan waktu respons API terhadap batas SLA (< 1000 ms)?',
      'Bagaimana mendeteksi kelemahan validasi input (empty body) dan kebocoran stack trace (Information Disclosure) melalui negative testing?'
    ],
    keyInsights: [
      {
        title: '14 Skenario API & Rata-rata Response Time 370 ms',
        description: 'Mengeksekusi 10 skenario Positive dan 4 Negative dengan Pass Rate 85,7% dan seluruh respons berada di bawah batas SLA 1000 ms.'
      },
      {
        title: 'Temuan BUG-001 — Validasi Body Kosong',
        description: 'Endpoint POST /posts menerima body kosong {} dan mengembalikan 201 Created alih-alih menolak dengan 400 Bad Request.'
      },
      {
        title: 'Temuan BUG-002 — Kebocoran Stack Trace (High Severity)',
        description: 'Payload JSON rusak memicu 500 Internal Server Error beserta eksposur stack trace direktori internal server dalam format HTML.'
      },
      {
        title: 'Koleksi Postman v2.1 & Saved Examples',
        description: 'Menyertakan file koleksi Postman siap pakai lengkap dengan konfigurasi endpoint, body, dan contoh respons tersimpan.'
      }
    ],
    methodology: [
      { step: '01', title: 'Pemetaan Endpoint', description: 'Mengidentifikasi modul target /posts, /comments, /users, dan /todos pada JSONPlaceholder.' },
      { step: '02', title: 'Konfigurasi Koleksi Postman', description: 'Menyusun 14 request pengujian CRUD, nested endpoint, dan skenario negatif di Postman.' },
      { step: '03', title: 'Eksekusi & Pengukuran SLA', description: 'Menjalankan pengujian, mencatat status HTTP aktual, waktu respons (ms), serta menyimpan Saved Examples.' },
      { step: '04', title: 'Defect & Dokumentasi', description: 'Mendokumentasikan BUG-001 & BUG-002 beserta metrik QA pada spreadsheet dan repositori GitHub.' }
    ]
  },
};

const Projects: React.FC = () => {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      setActiveGalleryIndex(0);
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const categories = ['All', 'UI/UX', 'Web Dev', 'Mobile', 'Machine Learning', 'QA Test'];

  const categoryLabels: Record<string, { en: string; id: string }> = {
    All: { en: 'All', id: 'Semua' },
    'UI/UX': { en: 'UI/UX', id: 'UI/UX' },
    'Web Dev': { en: 'Web Dev', id: 'Web Dev' },
    Mobile: { en: 'Mobile', id: 'Mobile' },
    'Machine Learning': { en: 'Machine Learning', id: 'Machine Learning' },
    'QA Test': { en: 'QA Test', id: 'QA Test' },
  };

  const projects: Project[] = [
    {
      id: 1,
      title: "Personal Portfolio Website",
      category: "Web Dev",
      year: "2026",
      image: "./projects/Porto.png",
      description: "A sleek, modern portfolio website built to showcase my journey, technical skills, and creative projects as a developer.",
      fullDescription: "To establish a strong digital presence, I designed and built a personal portfolio website with a sleek dark-mode aesthetic. This platform serves as a central hub to showcase my technical skills and creative projects, structured to provide recruiters and clients with immediate access to my professional journey.",
      tags: ["React", "TypeScript", "Tailwind CSS", "Vite", "Responsive Design"],
      metrics: [
        { label: "Lighthouse Score", value: "100/100" },
        { label: "Load Time", value: "< 0.8s" },
        { label: "Responsive", value: "100%" },
        { label: "Components", value: "Custom" }
      ],
      businessQuestions: [
        "How to showcase cross-disciplinary skills (Web Dev, UI/UX, Data Science) cohesively?",
        "How to deliver instant project previews and detailed case studies without page reloads?",
        "How to ensure maximum accessibility and lightning-fast loading speeds across devices?"
      ],
      keyInsights: [
        {
          title: "Modern Glassmorphism & Emerald Aesthetic",
          description: "Crafted a high-end visual aesthetic with smooth gradients, dark/light contrast, and subtle micro-interactions."
        },
        {
          title: "Interactive Deep-Dive Case Study Modals",
          description: "Built comprehensive popups allowing recruiters to dive deep into metrics, methodology, and live links."
        },
        {
          title: "High Performance Architecture",
          description: "Utilized Vite and lightweight dependencies for fast bundling and zero initial render lag."
        },
        {
          title: "Direct Client Conversion",
          description: "Integrated email service and direct contact buttons for quick inquiry submission."
        }
      ],
      methodology: [
        { step: "01", title: "UI Wireframing", description: "Designed layout structure and color tokens in Figma." },
        { step: "02", title: "Frontend Build", description: "Implemented modular React components with TypeScript type safety." },
        { step: "03", title: "Responsive Styling", description: "Applied Tailwind CSS flex/grid utility layout systems." },
        { step: "04", title: "Optimization & Deploy", description: "Optimized bundle size and deployed to GitHub Pages & Vercel." }
      ],
      tools: ["React", "TypeScript", "Tailwind CSS", "Vite", "Figma", "GitHub Pages"],
      size: 'normal',
      link: "https://faiqmisbah.github.io/portofolio-faiq/",
      github: "https://github.com/faiqmisbah/portofolio-faiq"
    },
    {
      id: 2,
      title: "Quote Generator",
      category: "Web Dev",
      year: "2025",
      image: "./projects/QuoteGenerator.png",
      description: "An interactive web app that generates inspiring quotes based on mood categories, featuring copy & social sharing options.",
      fullDescription: "I developed an interactive web application designed to deliver daily inspiration. Integrating a custom API, I implemented features that allow users to filter quotes by mood and instantly share them on social media, combining technical functionality with a simple, user-centric design.",
      tags: ["JavaScript", "HTML5", "CSS3", "REST API", "Web Share API"],
      metrics: [
        { label: "Curated Quotes", value: "500+" },
        { label: "Social Sharing", value: "1-Click" },
        { label: "API Latency", value: "< 100ms" },
        { label: "Categories", value: "5+ Moods" }
      ],
      businessQuestions: [
        "How to deliver daily inspiration with mood-based content filtering?",
        "How to make sharing quotes effortless across mobile and desktop platforms?",
        "How to handle API latency gracefully with loading states?"
      ],
      keyInsights: [
        {
          title: "Dynamic REST API Fetching",
          description: "Asynchronous REST API integration fetching fresh inspirational content dynamically."
        },
        {
          title: "Instant Social & Clipboard Sharing",
          description: "Integrated Web Share API and one-click clipboard copying for quick user engagement."
        },
        {
          title: "Mood Filtering System",
          description: "Categorized quotes by emotional state allowing tailored daily reflections."
        }
      ],
      methodology: [
        { step: "01", title: "API Integration", description: "Connected quotes REST API with fallback JSON handling." },
        { step: "02", title: "State Management", description: "Managed active mood filters and loading skeleton UI states." },
        { step: "03", title: "Social Features", description: "Implemented Web Share API & Clipboard API triggers." },
        { step: "04", title: "UI Polish", description: "Added glassmorphism styling and smooth state transitions." }
      ],
      tools: ["JavaScript (ES6+)", "HTML5", "CSS3", "Fetch API", "GitHub Pages"],
      size: 'normal',
      link: "https://faiqmisbah.github.io/quote-generator/",
      github: "https://github.com/faiqmisbah/quote-generator"
    },
    {
      id: 3,
      title: "JAKI Design System",
      category: "UI/UX",
      year: "2025",
      image: "./projects/DesignSystemJAKI.png",
      description: "A comprehensive design guideline created to ensure visual consistency across design and development teams.",
      fullDescription: "For the Jakarta Smart City (JAKI) ecosystem, I developed a comprehensive design system to ensure consistency across digital products. I created and documented a library of standardized UI components from typography to grid systems, which unified the visual language and significantly accelerated the workflow between design and development teams.",
      tags: ["Figma", "Design System", "UI/UX Design", "Design Tokens", "Accessibility"],
      metrics: [
        { label: "UI Components", value: "50+ Kits" },
        { label: "Workflow Speed", value: "+40%" },
        { label: "Accessibility", value: "WCAG AA" },
        { label: "Design Sync", value: "100%" }
      ],
      businessQuestions: [
        "How to standardize UI components across multiple government public service apps?",
        "How to streamline handoff between UI designers and frontend developers?",
        "How to enforce accessible color contrast and readable typography scales?"
      ],
      keyInsights: [
        {
          title: "Comprehensive Component Library",
          description: "Built modular Figma components with full Auto-Layout, variant sets, and reusable tokens."
        },
        {
          title: "Unified Brand Identity",
          description: "Established typography scale, color system, and micro-interaction guidelines for JAKI."
        },
        {
          title: "Design Tokens Standardization",
          description: "Mapped colors, spacing, and shadows to code tokens for direct engineering translation."
        }
      ],
      methodology: [
        { step: "01", title: "Research & Audit", description: "Audited existing JAKI interface components to find UX inconsistencies." },
        { step: "02", title: "Foundation Tokens", description: "Defined typography scales, color palettes, and spacing variables." },
        { step: "03", title: "Component Creation", description: "Built flexible component library with Figma variants and interactive states." },
        { step: "04", title: "Documentation", description: "Published usage guidelines for design and engineering teams." }
      ],
      tools: ["Figma", "Design Tokens", "Auto Layout", "Variants", "WCAG Guidelines"],
      size: 'normal',
      link: "https://bit.ly/DesignSystemJAKI",
      figma: "https://bit.ly/DesignSystemJAKI"
    },
    {
      id: 4,
      title: "Sakuin",
      category: "Web Dev",
      year: "2025",
      image: "./projects/Sakuin.png",
      description: "A professional landing page for a fintech app, designed to build trust and highlight financial management features.",
      fullDescription: "I designed a professional landing page for 'Sakuin' a personal finance management application. Utilizing a trustworthy color palette and structured layout, I highlighted key asset management features to instill confidence in users and promote financial literacy through clear visual communication.",
      tags: ["React", "Vite", "Tailwind CSS", "Fintech UI", "Landing Page"],
      metrics: [
        { label: "Core Modules", value: "3+ Features" },
        { label: "Mobile Sync", value: "100%" },
        { label: "Design Conversion", value: "High" },
        { label: "Framework", value: "React Vite" }
      ],
      businessQuestions: [
        "How to design a fintech landing page that builds immediate trust and financial clarity?",
        "How to present complex budgeting features through clean visual hero sections?",
        "How to convert casual visitors into registered mobile app users?"
      ],
      keyInsights: [
        {
          title: "Trustworthy Visual Language",
          description: "Utilized deep emerald & slate tones to communicate stability and financial security."
        },
        {
          title: "Conversion-Focused Hero Section",
          description: "Structured CTA placements to guide users toward app signup and feature exploration."
        },
        {
          title: "Interactive Feature Cards",
          description: "Highlighted expense tracking, budget insights, and automatic savings."
        }
      ],
      methodology: [
        { step: "01", title: "Persona Research", description: "Identified key user needs in personal expense tracking." },
        { step: "02", title: "High-Fidelity Design", description: "Designed landing page sections highlighting security and ease of use." },
        { step: "03", title: "Web Implementation", description: "Built clean, responsive web page with smooth scroll effects." },
        { step: "04", title: "Deployment", description: "Hosted production build on Vercel for instant availability." }
      ],
      tools: ["React", "Tailwind CSS", "Vite", "Figma", "Vercel"],
      size: 'normal',
      link: "https://sakuin-zeta.vercel.app/",
      github: "https://github.com/faiqmisbah/sakuin"
    },
    {
      id: 5,
      title: "E-Voting Platform Concept (Pemilu)",
      category: "Web Dev",
      year: "2024",
      image: "./projects/Pemilu.png",
      description: "A modern landing page concept for a digital election platform, focusing on clarity, security, and transparency.",
      fullDescription: "I conceptualized a modern e-voting platform aimed at enhancing transparency and civic engagement. I designed a clean, informative landing page that simplifies complex election information into digestible steps, fostering a more accessible and trustworthy voting experience for the public.",
      tags: ["UI/UX Design", "Web Architecture", "Public Tech", "Prototyping"],
      metrics: [
        { label: "Voting Steps", value: "3 Steps" },
        { label: "Verification", value: "Transparent" },
        { label: "Accessibility", value: "High" },
        { label: "Target", value: "Public Citizens" }
      ],
      businessQuestions: [
        "How to make digital e-voting accessible and easily understood by citizens of all ages?",
        "How to visually reassure voters regarding security, identity verification, and vote counting?",
        "How to structure public election information cleanly on web interfaces?"
      ],
      keyInsights: [
        {
          title: "Step-by-Step Voter Guidance",
          description: "Created visual walkthroughs breaking down registration, ballot selection, and verification."
        },
        {
          title: "Security & Verification Badges",
          description: "Highlighted real-time verification indicators to reinforce public trust."
        },
        {
          title: "Accessible High-Contrast UI",
          description: "Ensured readable font sizes and accessible color combinations for all demographics."
        }
      ],
      methodology: [
        { step: "01", title: "User Journey Mapping", description: "Mapped out voter onboarding, ballot selection, and verification steps." },
        { step: "02", title: "Wireframing Layout", description: "Constructed high-contrast layouts for maximum readability." },
        { step: "03", title: "Interactive Prototype", description: "Tested prototype flows for voting accuracy and ease of navigation." },
        { step: "04", title: "Feedback Iteration", description: "Refined visual hierarchy based on usability testing feedback." }
      ],
      tools: ["Figma", "Web Design", "UI Prototyping", "User Research"],
      size: 'normal',
      github: "https://github.com/faiqmisbah/PemiluApp"
    },
    {
      id: 6,
      title: "FoodGo Web Platform",
      category: "Web Dev",
      year: "2025",
      image: "./projects/FoodGoWeb.png",
      description: "A responsive website version of the FoodGo platform, offering an organized catalog and intuitive ordering system.",
      fullDescription: "Complementing the mobile ecosystem, I designed the FoodGo web platform to optimize the ordering experience for desktop users. I crafted a responsive and expansive catalog interface that features intuitive search functionality, clear food categorization, and a streamlined dashboard, ensuring a consistent and seamless brand experience across all devices.",
      tags: ["React", "Tailwind CSS", "E-Commerce", "Web Platform"],
      metrics: [
        { label: "Catalog Items", value: "100+" },
        { label: "Cart Summary", value: "Instant" },
        { label: "Layout Sync", value: "Responsive" },
        { label: "Ordering", value: "Seamless" }
      ],
      businessQuestions: [
        "How to extend a mobile food app into a full-featured desktop web ordering platform?",
        "How to optimize wide-screen layout for browsing large menus and instant cart management?",
        "How to streamline product search and filtering across food categories?"
      ],
      keyInsights: [
        {
          title: "Dual Layout Grid Architecture",
          description: "Designed wide-screen product grid alongside persistent order sidebar for zero-friction ordering."
        },
        {
          title: "Dynamic Filter & Search System",
          description: "Implemented instant category tabs, price filters, and live search bar response."
        },
        {
          title: "Consistent Brand Identity",
          description: "Aligned desktop interface styling with mobile app design tokens for cross-platform harmony."
        }
      ],
      methodology: [
        { step: "01", title: "Desktop UX Planning", description: "Adapted mobile order flows to wide-screen browser environments." },
        { step: "02", title: "Interface Building", description: "Constructed responsive grids and sidebar order summaries." },
        { step: "03", title: "Interaction Polish", description: "Added smooth item add animations and quick quantity controls." },
        { step: "04", title: "Testing", description: "Validated multi-screen responsiveness across browser viewports." }
      ],
      tools: ["React", "Tailwind CSS", "JavaScript", "Figma"],
      size: 'normal',
      github: "https://github.com/faiqmisbah/foodgo-mobile"
    },
    {
      id: 7,
      title: "FoodGo Mobile App",
      category: "Mobile",
      year: "2024",
      image: "./projects/AppFoodGo.png",
      description: "A user-friendly mobile interface designed for a seamless food delivery experience from browsing to checkout.",
      fullDescription: "I designed an end-to-end mobile interface for a food delivery service, prioritizing user convenience and visual appetite. From secure authentication to a seamless checkout flow, I crafted an intuitive user journey that simplifies the ordering process while maintaining a modern and vibrant aesthetic.",
      tags: ["Figma", "Mobile UI/UX", "iOS / Android Design", "User Experience"],
      metrics: [
        { label: "Screens", value: "15+ UI" },
        { label: "Checkout Flow", value: "3 Clicks" },
        { label: "Visual Style", value: "Modern" },
        { label: "Navigation", value: "One-Thumb" }
      ],
      businessQuestions: [
        "How to minimize food ordering friction on mobile devices?",
        "How to present appetizing food photography with clear customization options?",
        "How to structure mobile cart checkout for fast payment completion?"
      ],
      keyInsights: [
        {
          title: "Appetite-Driven Visual Aesthetic",
          description: "Highlighted vibrant food visuals with high contrast typography and warm accents."
        },
        {
          title: "One-Thumb Mobile Ergonomics",
          description: "Placed primary search, cart, and order CTA elements within natural thumb reach."
        },
        {
          title: "Customization Modal Sheet",
          description: "Built quick bottom sheet overlay for choosing portion sizes, toppings, and notes."
        }
      ],
      methodology: [
        { step: "01", title: "User Research", description: "Analyzed mobile food ordering pain points and competitor apps." },
        { step: "02", title: "User Flow Design", description: "Designed onboarding, home feed, food customization modal, and checkout screens." },
        { step: "03", title: "Prototyping", description: "Created interactive Figma prototype to validate ordering speed." },
        { step: "04", title: "Usability Testing", description: "Tested micro-interactions and refined checkout button placements." }
      ],
      tools: ["Figma", "Mobile UI", "Interactive Prototype", "UI Design"],
      size: 'normal',
      github: "https://github.com/faiqmisbah/foodgo-mobile"
    },
    {
      id: 8,
      title: "Music Recommender System",
      category: "Machine Learning",
      year: "2026",
      image: "./projects/SisRekMusik.png",
      description: "A 5-Fold Cross Validation study implementing a Content-Based Filtering music recommendation system powered by Word Embeddings and FAISS indexing.",
      fullDescription: "This research project implements a music recommendation system using a Content-Based Filtering approach powered by Word Embeddings to represent song lyrics. It systematically evaluates three distinct word embedding models (GloVe, FastText, Word2Vec) using a 5-Fold Cross Validation evaluation (K=5, Top-K=20). GloVe emerged as the best-performing model with a 92.65% Hit Rate, 0.4886 MRR, and 0.5792 NDCG score. The entire pipeline—from TF-IDF weighted embeddings and FAISS vector indexing to an interactive Gradio UI—is deployed live on Hugging Face Spaces.",
      tags: ["Python 3.10+", "NLP", "GloVe (92.65%)", "FastText", "Word2Vec", "FAISS", "5-Fold CV", "Hugging Face"],
      metrics: [
        { label: "GloVe Hit Rate", value: "92.65%" },
        { label: "GloVe MRR", value: "0.4886" },
        { label: "GloVe NDCG", value: "0.5792" },
        { label: "Validation Method", value: "5-Fold CV" }
      ],
      businessQuestions: [
        "How to represent complex semantic patterns in song lyrics using vector word embeddings?",
        "Which word embedding model (GloVe vs FastText vs Word2Vec) yields the highest recommendation precision?",
        "How to achieve sub-millisecond similarity search over high-dimensional audio & lyric vectors?",
        "How to deploy NLP recommendation pipelines interactively to web users via Hugging Face?"
      ],
      keyInsights: [
        {
          title: "GloVe Achieves Superior Performance (92.65% Hit Rate)",
          description: "GloVe outperformed FastText (90.83%) and Word2Vec (90.44%) across 5-fold cross validation with Top-K=20, MRR 0.4886, and NDCG 0.5792."
        },
        {
          title: "TF-IDF Weighted Lyrics Embeddings",
          description: "Applied term frequency-inverse document frequency weighting to lyric embeddings to emphasize unique genre-defining keywords."
        },
        {
          title: "Sub-Millisecond FAISS Similarity Search",
          description: "Utilized Facebook AI Similarity Search (FAISS) for ultra-fast L2 and Cosine vector retrieval over large song catalogs."
        },
        {
          title: "Automated Cloud Deployment to Hugging Face",
          description: "Packaged research modules into a interactive Gradio Blocks interface and deployed seamlessly to Hugging Face Spaces."
        }
      ],
      methodology: [
        { step: "01", title: "Data Preprocessing", description: "Loaded, cleaned, and merged Spotify track features with lyric datasets." },
        { step: "02", title: "Embedding & TF-IDF", description: "Generated TF-IDF weighted vector representations for GloVe, FastText, and Word2Vec." },
        { step: "03", title: "5-Fold CV Evaluation", description: "Evaluated models using Hit Rate, Mean Reciprocal Rank (MRR), and NDCG metrics." },
        { step: "04", title: "FAISS & Deployment", description: "Indexed vector embeddings with FAISS and published interactive Gradio app to Hugging Face." }
      ],
      gallery: [
        {
          title: "System Architecture & Pipeline",
          image: "./projects/music/arsitektur_sistem.png",
          caption: "End-to-end data pipeline from Spotify & lyrics datasets to TF-IDF embeddings, FAISS indexing, 5-Fold evaluation, and Gradio UI."
        },
        {
          title: "5-Fold CV Performance Comparison",
          image: "./projects/music/per_fold_comparison.png",
          caption: "Detailed per-fold evaluation line charts showing GloVe consistently outperforming FastText and Word2Vec in Hit Rate, MRR, and NDCG."
        },
        {
          title: "Interactive Application Interface",
          image: "./projects/music/app_demo.png",
          caption: "Live Gradio web interface deployed on Hugging Face Spaces allowing real-time track recommendations and genre filtering."
        }
      ],
      tools: ["Python 3.10+", "GloVe", "FastText", "Word2Vec", "FAISS", "NLTK", "Scikit-Learn", "Gradio", "Hugging Face"],
      size: 'normal',
      link: "https://huggingface.co/spaces/faiqmisbah/musik-rekomendasi",
      github: "https://github.com/faiqmisbah/music-recommendersystem-cbf"
    },
    {
      id: 9,
      title: "Movie Recommender System",
      category: "Machine Learning",
      year: "2026",
      image: "./projects/SisRekMovie.png",
      description: "An explainable hybrid movie recommendation system combining Matrix Factorization (40%) and Content-Based Filtering (60%) with temporal evaluation and transparent reasoning.",
      fullDescription: "Beyond Ratings is a rigorous data analysis research project developing an explainable movie recommendation system. The solution implements a Weighted Hybrid Model combining Collaborative Filtering via Matrix Factorization (40%) and Content-Based Recommendation (60%) with an optimal hybrid alpha (α = 0.4). Designed with strict temporal development splits and locked final-test evaluations, the system generates Top-10 movie recommendations accompanied by human-readable explanations—detailing matching genres, previously liked reference movies, and component contribution scores via a Streamlit web app.",
      tags: ["Python", "Hybrid Model (α=0.4)", "Matrix Factorization", "Content-Based", "Temporal Split", "Streamlit"],
      metrics: [
        { label: "Hybrid Alpha (α)", value: "0.4 (Optimal)" },
        { label: "Model Weighting", value: "40% MF / 60% CB" },
        { label: "Evaluation Design", value: "Temporal Split" },
        { label: "Recommendation", value: "Top-10 List" }
      ],
      businessQuestions: [
        "How to solve cold-start and data sparsity in collaborative filtering without sacrificing accuracy?",
        "What is the optimal weighting (α) between Matrix Factorization and Content-Based Filtering?",
        "How to evaluate recommender systems realistically using temporal data splits instead of random splits?",
        "How to generate transparent, explainable reasons for why each movie is recommended?"
      ],
      keyInsights: [
        {
          title: "Optimal Weighted Hybrid Architecture (α = 0.4)",
          description: "Determined that combining 40% Matrix Factorization with 60% Content-Based filtering produces the highest ranking precision while maintaining high catalog coverage."
        },
        {
          title: "Strict Temporal Development & Locked Test Sets",
          description: "Prevented data leakage by separating historical development data from a locked temporal final-test set."
        },
        {
          title: "Human-Explainable Recommendation Engine",
          description: "Calculated individual contribution scores, matching genres, and reference liked movies for complete transparency."
        },
        {
          title: "Interactive Streamlit Demo Layer",
          description: "Built a responsive web dashboard to explore user profiles, genre preferences, and recommendation explanations."
        }
      ],
      methodology: [
        { step: "01", title: "Temporal Dataset Preparation", description: "Created temporal development and locked final-test splits from raw rating histories." },
        { step: "02", title: "Dual Engine Modeling", description: "Trained Matrix Factorization for rating behavior and Content-Based TF-IDF for genre metadata." },
        { step: "03", title: "Alpha Selection & Evaluation", description: "Optimized hybrid alpha (α = 0.4) using Precision@K, Recall@K, NDCG@K, and Catalog Coverage." },
        { step: "04", title: "Explainability & Streamlit", description: "Integrated component score breakdowns and deployed interactive user profile demo." }
      ],
      gallery: [
        {
          title: "System Architecture & Pipeline",
          image: "./projects/movie/system_pipeline.png",
          caption: "End-to-end temporal evaluation pipeline separating Matrix Factorization and Content-Based modeling into a locked final-test evaluation."
        },
        {
          title: "Alpha Weight Selection (α = 0.4)",
          image: "./projects/movie/alpha_selection.png",
          caption: "Grid search evaluation across hybrid alpha weights identifying α = 0.4 (40% MF / 60% CB) as the sweet spot for ranking precision."
        },
        {
          title: "Final Ranking Metrics by K",
          image: "./projects/movie/metrics_by_k.png",
          caption: "Precision@K, Recall@K, NDCG@K, and MAP performance curves across different recommendation cutoffs."
        },
        {
          title: "Validation vs Locked Final Test",
          image: "./projects/movie/validation_vs_test.png",
          caption: "Comparative metric distribution confirming model stability between the validation phase and locked final test evaluation."
        },
        {
          title: "Catalog Coverage Analysis",
          image: "./projects/movie/catalog_coverage.png",
          caption: "Evaluating catalog coverage and item diversity across recommendation list sizes."
        }
      ],
      tools: ["Python", "Pandas", "Scikit-Learn", "Matrix Factorization", "TF-IDF", "Streamlit", "Matplotlib / Seaborn"],
      size: 'normal',
      link: "https://movie-recommendationsystemm.streamlit.app/",
      github: "https://github.com/faiqmisbah/movie-recommendation"
    },
    {
      id: 10,
      title: "Novel Recommender System",
      category: "Machine Learning",
      year: "2026",
      image: "./projects/SisRekNovel.png",
      description: "An explainable hybrid novel recommendation system combining Collaborative Filtering (90%) and Content-Based Filtering (10%) with cold-start evaluation, diversity analysis, and transparent recommendation scores.",
      fullDescription: "Novel Recommender is a rigorous data analysis research project developing a hybrid recommendation system for Fantasy & Paranormal novels. The solution combines Collaborative Filtering (90%) based on user–book interaction patterns and Content-Based Filtering (10%) using TF-IDF representations of book metadata, with an optimal hybrid alpha (α = 0.90). The system is evaluated using Precision@K, Recall@K, NDCG@K, catalog coverage, novelty, hit rate, popularity bias, and cold-start performance across different levels of known user interactions. The final model generates personalized Top-10 novel recommendations through a Streamlit web application, displaying hybrid, collaborative, and content-based scores to provide transparent insight into how each recommendation is ranked.",
      tags: ["Python", "Hybrid Model (α=0.90)", "User-Based CF", "TF-IDF & Content-Based", "Cold-Start Evaluation", "Streamlit"],
      metrics: [
        { label: "Hybrid Alpha (α)", value: "0.90 (90% CF / 10% CB)" },
        { label: "NDCG@10 Score", value: "13.0%" },
        { label: "Recall@10 Score", value: "12.8%" },
        { label: "Catalog Coverage", value: "36.1%" }
      ],
      businessQuestions: [
        "How to balance Collaborative Filtering and Content-Based Filtering to optimize recommendation precision?",
        "How does recommendation quality (NDCG@K, Recall@K) perform under cold-start conditions with limited user history (1, 3, 5 interactions)?",
        "What are the trade-offs between relevance, catalog coverage, novelty, and popularity bias in hybrid novel recommendation?",
        "How to deliver transparent and explainable Top-10 recommendation score breakdowns in an interactive web app?"
      ],
      keyInsights: [
        {
          title: "Optimal Hybrid Weighting (α = 0.90)",
          description: "Combining 90% Collaborative Filtering with 10% Content-Based Filtering produced the highest overall ranking performance (NDCG@10 = 13.0%, Recall@10 = 12.8%)."
        },
        {
          title: "Collaborative Filtering Dominance in Relevance",
          description: "User-based collaborative filtering provided the strongest relevance signals, outperforming Content-Based and Popularity baselines by over 3x in NDCG@10."
        },
        {
          title: "Content-Based Synergy for Coverage & Novelty",
          description: "TF-IDF book metadata representations expanded catalog coverage (44.9% CB vs 35.7% CF) and novelty (12.4 CB vs 5.2 CF), helping surface long-tail titles."
        },
        {
          title: "Cold-Start Resiliency & Interaction Trajectory",
          description: "Evaluation across sparse interaction levels showed steady ranking improvements as known items increased (NDCG@10 grew from 2.85% at 1 interaction to 3.93% at 5 interactions)."
        },
        {
          title: "Popularity Bias Transparency",
          description: "Rigorous evaluation highlighted that 93.41% of hybrid recommendations originate from the top 20% most popular titles, exposing key trade-offs in user interaction density."
        }
      ],
      methodology: [
        { step: "01", title: "Data Ingestion & Cleaning", description: "Processed and filtered 62,168 books, 49,980 users, and 3,070,371 interactions in the Fantasy & Paranormal domain." },
        { step: "02", title: "Dual Engine Modeling", description: "Constructed User-Item Cosine Similarity matrix for CF and TF-IDF vector matrix (62,168 x 80,000) for book metadata." },
        { step: "03", title: "Hybrid Optimization (α=0.90)", description: "Normalized component scores and evaluated hybrid alpha combinations across Precision@K, Recall@K, NDCG@K, Coverage, and Novelty." },
        { step: "04", title: "Cold-Start & Bias Analysis", description: "Tested recommendation degradation at 1, 3, and 5 known interactions and measured top-20% popularity bias concentration." },
        { step: "05", title: "Streamlit Deployment", description: "Built an interactive web app displaying Top-10 novel recommendations with transparent score breakdowns (CF vs Content)." }
      ],
      gallery: [
        {
          title: "Top-10 Model Performance Comparison",
          image: "./projects/novel/01_model_performance_at10.png",
          caption: "Evaluating Precision@10, Recall@10, and NDCG@10 across Popularity, Content-Based, Item-CF, and Hybrid (α=0.90) models."
        },
        {
          title: "Top-5 Model Performance Comparison",
          image: "./projects/novel/02_model_performance_at5.png",
          caption: "Performance metrics at K=5 cutoff demonstrating top-rank precision and early recall characteristics."
        },
        {
          title: "Catalog Coverage vs NDCG Trade-Off",
          image: "./projects/novel/03b_coverage_vs_ndcg_fixed.png",
          caption: "Analyzing catalog coverage percentage against ranking accuracy (NDCG@10) for all evaluated recommendation algorithms."
        },
        {
          title: "Novelty vs Hit Rate Analysis",
          image: "./projects/novel/04b_novelty_vs_hit_rate_fixed.png",
          caption: "Trade-off analysis comparing recommendation novelty (serendipity of long-tail items) with overall Hit Rate@10."
        },
        {
          title: "Popularity Bias Concentration",
          image: "./projects/novel/05_popularity_bias.png",
          caption: "Measuring the percentage of recommendations derived from the top 20% most popular items across models."
        },
        {
          title: "Cold-Start Performance Summary",
          image: "./projects/novel/06c_cold_start_summary.png",
          caption: "Evaluation of NDCG@K and Recall@K trajectory across sparse user profiles with 1, 3, and 5 known interactions."
        },
        {
          title: "Cold-Start NDCG@K Evaluation",
          image: "./projects/novel/06b_cold_start_ndcg_fixed.png",
          caption: "Detailed NDCG progression curves showing ranking improvement as user interaction context expands."
        },
        {
          title: "Cold-Start Recall@K Evaluation",
          image: "./projects/novel/07b_cold_start_recall_fixed.png",
          caption: "Recall progression curves under extreme cold-start constraints across different item cutoff thresholds."
        }
      ],
      tools: ["Python", "Pandas", "Scikit-Learn", "TF-IDF", "Collaborative Filtering", "Streamlit", "Matplotlib / Seaborn"],
      size: 'normal',
      link: "https://novel-recommendation.streamlit.app/",
      github: "https://github.com/faiqmisbah/novel-recommendation"
    },
    {
      id: 11,
      title: "faiq-kun - Anime Streaming Platform",
      category: "UI/UX",
      year: "2026",
      image: "./projects/faiqkun.png",
      description: "A modern, ad-free anime streaming web interface featuring friction-free instant viewing, local browser progress persistence, broadcast schedules, and multi-server routing.",
      fullDescription: "faiq-kun is a high-fidelity web UI/UX design crafted for anime enthusiasts who value clean, distraction-free viewing. Addressing common frustrations with aggressive pop-up advertisements, slow load times, and forced account creation, the interface introduces an intuitive '100% Free & No-Login' ecosystem. The experience is powered by client-side local storage that automatically preserves playback timestamps and watch history directly in the browser, complemented by multi-server routing (Indonesian Fast CDN, 1080p Ultra HD, and data-saver modes), weekly airing schedules (WIB), and quick keyboard shortcuts for an effortless streaming flow.",
      tags: ["Figma", "UI/UX Design", "Streaming Platform", "Web App UI", "Local Storage UX", "Design System"],
      metrics: [
        { label: "Platform Type", value: "Web Streaming UI" },
        { label: "User Friction", value: "0% Login Required" },
        { label: "Storage Architecture", value: "Local Browser Memory" },
        { label: "Ad Experience", value: "Zero Aggressive Pop-ups" }
      ],
      businessQuestions: [
        "How to eliminate user friction during video streaming without requiring mandatory account registration?",
        "How to maintain user watch history and episode playback timestamps purely through client-side local storage?",
        "How to design an intuitive anime release schedule and multi-server selector tailored for local Indonesian ISP routing?",
        "How to structure content discovery across genre filters, trending spotlights, and keyboard-driven player controls?"
      ],
      keyInsights: [
        {
          title: "Frictionless Instant Playback",
          description: "Designed a transparent 'No Login Required' onboarding model where users can immediately stream episodes without registration gates or intrusive pop-up redirects."
        },
        {
          title: "Browser-Based Local Progress Storage",
          description: "Implemented a 'Continue Watching' module that silently saves episode progress, minute timestamps, and completion rates directly to browser local storage."
        },
        {
          title: "Localized Broadcasting Schedule",
          description: "Structured an airing timetable calendar organized by day of the week and WIB timezone, allowing fans to track upcoming episode drops effortlessly."
        },
        {
          title: "Multi-Server & Quality Switching",
          description: "Created intuitive selectors for Indonesian fast CDN servers, alternative 1080p streams, and data-saving mobile profiles with visible latency indicators."
        }
      ],
      methodology: [
        { step: "01", title: "User Pain Point Research", description: "Audited existing anime streaming platforms to identify frustrations around invasive ads, complicated servers, and forced logins." },
        { step: "02", title: "Information Architecture", description: "Structured core user journeys: instant episode playback, resume watching, timetable exploration, and genre filtering." },
        { step: "03", title: "Wireframing & Player UX", description: "Designed clean desktop layouts with high-contrast banners, episode cards, and dedicated keyboard navigation shortcuts." },
        { step: "04", title: "Design System & Dark Theme", description: "Created cohesive UI tokens, typography scales, active status indicators, and badges for resolution & sub status." },
        { step: "05", title: "High-Fidelity Interactive Prototype", description: "Developed responsive Figma components and interactive states for episode selection, server toggles, and filters." }
      ],
      tools: ["Figma", "UI/UX Design", "Streaming UI", "Wireframing", "Prototyping", "Design System"],
      size: 'normal',
      link: "http://tiny.cc/designfaiq",
      figma: "http://tiny.cc/designfaiq"
    },
    {
      id: 12,
      title: "Kopi & Flour - Artisan Roastery & Bakehouse",
      category: "UI/UX",
      year: "2026",
      image: "./projects/KopiFlour.png",
      description: "An artisanal roastery and sourdough bakehouse website interface blending Nordic functional warmth with Japanese wabi-sabi aesthetics, featuring order-ahead flows and sanctuary exploration.",
      fullDescription: "Kopi & Flour is an editorial e-commerce and brand experience web UI/UX design for a specialty coffee roastery and sourdough bakery. Grounded in the intersection of Scandinavian warmth (hygge) and Japanese wabi-sabi reverence for natural textures, the design crafts an unhurried, mindful digital atmosphere. The interface seamlessly balances artisanal storytelling—celebrating single-origin ethical bean sourcing and 72-hour cold-fermented bakes—with commercial utility, offering a streamlined 'Order Ahead' system, daily small-batch provisions catalog, whole bean subscriptions, and a serene physical store locator for the Senopati sanctuary.",
      tags: ["Figma", "UI/UX Design", "Artisan Brand UI", "E-Commerce", "Wabi-Sabi Aesthetics", "Design System"],
      metrics: [
        { label: "Design Philosophy", value: "Nordic-Japanese Wabi-Sabi" },
        { label: "Core Experience", value: "Bakehouse & Roastery E-Commerce" },
        { label: "Ordering Feature", value: "Order Ahead & Bean Catalog" },
        { label: "Customer Rating", value: "4.9 / 5.0 (1.2k+ Patrons)" }
      ],
      businessQuestions: [
        "How to translate an artisan in-store sensory atmosphere (freshly baked sourdough & hand-poured coffee) into a digital brand experience?",
        "How to balance mindful, slow-living brand storytelling with an efficient, conversion-friendly 'Order Ahead' user journey?",
        "How to communicate single-origin bean transparency, ethical farm partnerships, and small-batch bakery schedules effectively?",
        "How to design a peaceful physical storefront locator with operating hours, seating availability, and neighborhood directions?"
      ],
      keyInsights: [
        {
          title: "Harmonious Wabi-Sabi & Nordic Visual Identity",
          description: "Created an organic color palette, editorial serif typography, and generous negative space reflecting mindful mornings and artisan craftsmanship."
        },
        {
          title: "Daily Small-Batch Provisions Showcase",
          description: "Structured a dynamic menu section with category filters (Filter Coffee, Artisan Bakes, Signatures) highlighting extraction times, fermentation hours, and pricing."
        },
        {
          title: "Transparent Ethical Storytelling",
          description: "Integrated core principle modules highlighting direct trade partnerships across Aceh, Toraja, and Sidama alongside 72-hour fermentation commitments."
        },
        {
          title: "Sensory Neighborhood Sanctuary Guide",
          description: "Designed a dedicated storefront explorer for the Senopati flagship with live seating status, bake restock schedules, amenities, and directional maps."
        }
      ],
      methodology: [
        { step: "01", title: "Brand Identity & Philosophy Discovery", description: "Defined the brand voice around slow living, wabi-sabi natural textures, and Scandinavian functional warmth." },
        { step: "02", title: "E-Commerce User Flow Mapping", description: "Streamlined the ordering journey from menu discovery and bean roast selection to in-store pickup coordination." },
        { step: "03", title: "Editorial Layout & Typography", description: "Paired elegant editorial serif headlines with clean utilitarian sans-serif for prices, badges, and nutritional specs." },
        { step: "04", title: "Design System & Component Library", description: "Engineered Figma auto-layout cards, badge chips ('Seasonal', 'Best Seller', 'Freshly Baked'), and button states." },
        { step: "05", title: "Responsive Interactive Prototyping", description: "Created high-fidelity desktop and mobile prototypes showcasing menu filtering, cart drawer, and interactive maps." }
      ],
      tools: ["Figma", "UI/UX Design", "Brand Experience", "E-Commerce UI", "Design System", "Prototyping"],
      size: 'normal',
      link: "http://tiny.cc/designfaiq",
      figma: "http://tiny.cc/designfaiq"
    },
    {
      id: 13,
      title: "Sakuin Web QA Testing & Test Case",
      category: "QA Test",
      year: "2026",
      image: "./projects/QASakuin.png",
      description: "A comprehensive Software Quality Assurance manual test suite and test case matrix documentation for the Sakuin personal finance web application.",
      fullDescription: "A structured Software Quality Assurance project conducting end-to-end manual testing on the Sakuin personal finance platform. This project encompasses test scenario design, positive and negative test case creation, UI/UX consistency auditing, functional verification, and defect reporting documented in a detailed test matrix spreadsheet to ensure high software reliability and seamless user flows.",
      tags: ["Manual Testing", "Test Case Design", "Test Scenarios", "Bug Tracking", "Black Box Testing", "Google Sheets", "SDLC"],
      metrics: [
        { label: "Test Scope", value: "Functional & UI" },
        { label: "Methodology", value: "Black Box" },
        { label: "Execution", value: "Manual Testing" },
        { label: "Documentation", value: "Spreadsheet Matrix" }
      ],
      businessQuestions: [
        "How to design structured test scenarios covering both standard flows and edge-case negative inputs?",
        "How to verify UI responsiveness, component styling, and data input validation across user journeys?",
        "How to document test cases clearly with preconditions, reproducible steps, expected vs actual results, and severity ratings?"
      ],
      keyInsights: [
        {
          title: "Structured Test Case Architecture",
          description: "Engineered comprehensive test matrices categorized by module, test scenario ID, preconditions, steps, test data, and expected outcomes."
        },
        {
          title: "Positive & Negative Validation Suite",
          description: "Executed thorough boundary value tests, numeric constraints, and form input validations to catch unexpected errors early."
        },
        {
          title: "Cross-Device & UI Usability Auditing",
          description: "Audited interface layout responsiveness, typography hierarchy, and visual consistency against modern design standards."
        },
        {
          title: "Actionable Defect Reporting",
          description: "Recorded defect severity levels, reproduction steps, and pass/fail indicators to support smooth developer collaboration and quick resolution."
        }
      ],
      methodology: [
        { step: "01", title: "Requirement Analysis", description: "Analyzed Sakuin web features, user journeys, and core financial transaction logic." },
        { step: "02", title: "Test Plan & Scenario Design", description: "Drafted test scenarios covering onboarding, navigation, transaction logging, and budget tracking." },
        { step: "03", title: "Test Case Execution", description: "Conducted systematic manual test passes, comparing actual outcomes against requirements." },
        { step: "04", title: "Documentation & Reporting", description: "Compiled structured spreadsheet matrix with status flags, observations, and recommendations." }
      ],
      tools: ["Google Sheets", "Manual Testing", "Black Box Testing", "Chrome DevTools", "Test Scenarios", "Bug Lifecycle"],
      size: 'normal',
      link: "http://tiny.cc/qatestSakuin",
      targetWeb: "https://sakuin-zeta.vercel.app/"
    },
    {
      id: 14,
      title: "Manual QA Testing — SauceDemo (Swag Labs)",
      category: "QA Test",
      year: "2026",
      image: "./projects/QASaucedemo.png",
      description: "End-to-end manual functional testing on the SauceDemo e-commerce web app featuring 16 test cases (93.8% Pass Rate) and structured defect reporting.",
      fullDescription: "Comprehensive Manual Functional Testing documentation for the SauceDemo (Swag Labs) e-commerce web application. This project covers 16 positive and negative test scenarios designed with Equivalence Partitioning and Boundary Testing across Authentication, Product Sorting, Cart Management, Checkout Flow, and Session Management—achieving a 93.8% Pass Rate and uncovering 1 high-severity functional defect (BUG-001: empty cart checkout).",
      tags: ["Manual Testing", "Equivalence Partitioning", "Negative Testing", "Bug Reporting", "Google Sheets", "E-Commerce QA"],
      metrics: [
        { label: "Total Test Cases", value: "16 Scenarios" },
        { label: "Pass Rate", value: "93.8% (15/16)" },
        { label: "Bugs Found", value: "1 High Severity" },
        { label: "Test Coverage", value: "100% Executed" }
      ],
      businessQuestions: [
        "How to design 16 positive and negative test scenarios across login, product sorting, cart, checkout, and session management?",
        "How to validate security access control against direct URL access (/inventory.html) without authentication?",
        "How to identify and document business logic flaws in empty-cart checkout (BUG-001) with clear reproduction steps?"
      ],
      keyInsights: [
        {
          title: "100% Execution & 93.8% Pass Rate",
          description: "Executed all 16 test cases (9 Positive, 7 Negative) with 15 Passed, 1 Failed, and zero blocked scenarios."
        },
        {
          title: "Critical Defect Found (BUG-001 — High Severity)",
          description: "Discovered that users can complete the checkout flow up to order confirmation even with an empty cart ($0.00)."
        },
        {
          title: "Session Security & UI Anomaly Validation",
          description: "Verified unauthorized URL redirect behavior (TC-015) and detected broken/duplicate product images on problem_user (TC-016)."
        },
        {
          title: "Industry-Standard Defect Reporting",
          description: "Documented full bug reports with Steps to Reproduce, Expected vs Actual Result, business impact, and Severity/Priority."
        }
      ],
      methodology: [
        { step: "01", title: "E-Commerce Flow Analysis", description: "Mapped core modules: Login, Products, Cart, Checkout, and Session Management on SauceDemo." },
        { step: "02", title: "Test Case Design", description: "Designed 16 scenarios using Equivalence Partitioning & Negative Testing in Google Sheets." },
        { step: "03", title: "Manual Test Execution", description: "Executed all test cases on Chrome Desktop across multiple test accounts (standard_user, locked_out_user, problem_user)." },
        { step: "04", title: "Bug Report & QA Metrics", description: "Compiled complete spreadsheet documentation with Pass/Fail status and BUG-001 report." }
      ],
      tools: ["Google Sheets", "Manual Testing", "Chrome DevTools", "Equivalence Partitioning", "Bug Tracking"],
      size: 'normal',
      link: "http://tiny.cc/qatestSaucedemo",
      targetWeb: "https://www.saucedemo.com/"
    },
    {
      id: 15,
      title: "REST API Testing — JSONPlaceholder",
      category: "QA Test",
      year: "2026",
      image: "./projects/QAAPIJSON.png",
      description: "Functional REST API testing and error-handling validation using Postman across 14 CRUD, nested endpoint, and query param scenarios with 370 ms avg response time.",
      fullDescription: "Functional and error-handling REST API testing documentation using Postman against JSONPlaceholder. Covers 14 test scenarios (10 Positive, 4 Negative) across /posts, /comments, /users, and /todos endpoints with an 85.7% Pass Rate, 370 ms average response time (SLA < 1000 ms), Saved Examples in Postman Collection v2.1, and 2 documented validation and security defects.",
      tags: ["Postman", "REST API Testing", "CRUD", "Negative Testing", "SLA Validation", "JSON", "Bug Reporting"],
      metrics: [
        { label: "Total Test Cases", value: "14 Scenarios" },
        { label: "Pass Rate", value: "85.7% (12/14)" },
        { label: "Avg Response Time", value: "370 ms (<1s SLA)" },
        { label: "Bugs Found", value: "2 Defects" }
      ],
      businessQuestions: [
        "How to test full CRUD operations (GET, POST, PUT, PATCH, DELETE), query parameters, and nested endpoints in Postman?",
        "How to verify API response time compliance against the < 1000 ms SLA threshold?",
        "How to uncover input validation gaps (empty body) and stack trace leaks (Information Disclosure) via negative testing?"
      ],
      keyInsights: [
        {
          title: "14 API Scenarios & 370 ms Avg Response Time",
          description: "Executed 10 Positive and 4 Negative scenarios with an 85.7% Pass Rate and all responses within the < 1000 ms SLA."
        },
        {
          title: "BUG-001 — Empty Request Body Accepted",
          description: "POST /posts accepted an empty {} body and returned 201 Created instead of rejecting with 400 Bad Request."
        },
        {
          title: "BUG-002 — Stack Trace Leak (High Severity)",
          description: "Malformed JSON payload triggered a 500 Internal Server Error exposing internal server directory stack traces in HTML."
        },
        {
          title: "Postman Collection v2.1 & Saved Examples",
          description: "Delivered a ready-to-run Postman collection complete with endpoint configurations, payloads, and saved response examples."
        }
      ],
      methodology: [
        { step: "01", title: "Endpoint Mapping", description: "Identified target modules /posts, /comments, /users, and /todos on JSONPlaceholder." },
        { step: "02", title: "Postman Collection Setup", description: "Built 14 CRUD, nested endpoint, and negative test requests in Postman." },
        { step: "03", title: "Execution & SLA Tracking", description: "Ran requests, recorded actual HTTP status codes and response times (ms), and saved response examples." },
        { step: "04", title: "Defect & GitHub Docs", description: "Documented BUG-001 & BUG-002 with QA metrics in Google Sheets and GitHub repository." }
      ],
      tools: ["Postman", "REST API", "Google Sheets", "JSON", "HTTP Methods", "GitHub"],
      size: 'normal',
      link: "http://tiny.cc/qatestAPIJSON",
      targetWeb: "https://jsonplaceholder.typicode.com/",
      github: "https://github.com/faiqmisbah/QATestAPIJSON"
    }
  ];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(project => project.category === filter);

  const selectedTitle = selectedProject
    ? language === 'id' && projectTranslationsId[selectedProject.id]?.title
      ? projectTranslationsId[selectedProject.id].title!
      : selectedProject.title
    : '';

  const selectedFullDesc = selectedProject
    ? language === 'id' && projectTranslationsId[selectedProject.id]?.fullDescription
      ? projectTranslationsId[selectedProject.id].fullDescription!
      : (selectedProject.fullDescription || selectedProject.description)
    : '';

  const selectedBusinessQuestions = selectedProject
    ? language === 'id' && projectTranslationsId[selectedProject.id]?.businessQuestions
      ? projectTranslationsId[selectedProject.id].businessQuestions!
      : selectedProject.businessQuestions
    : [];

  const selectedKeyInsights = selectedProject
    ? language === 'id' && projectTranslationsId[selectedProject.id]?.keyInsights
      ? projectTranslationsId[selectedProject.id].keyInsights!
      : selectedProject.keyInsights
    : [];

  const selectedMethodology = selectedProject
    ? language === 'id' && projectTranslationsId[selectedProject.id]?.methodology
      ? projectTranslationsId[selectedProject.id].methodology!
      : selectedProject.methodology
    : [];

  return (
    <section id="projects" className="w-full max-w-7xl px-4 md:px-10 lg:px-20 py-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-6">
        <div>
          <span className="text-emerald-700 font-bold tracking-wider uppercase text-xs mb-2 block">
            {t('projects.badge')}
          </span>
          <h2 className="text-slate-900 text-3xl md:text-4xl font-black leading-tight">
            {t('projects.title')}
          </h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${filter === cat
                ? 'bg-[#0c3836] text-white shadow-md shadow-[#0c3836]/20'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-emerald-400 hover:text-slate-900 hover:bg-slate-50'
                }`}
            >
              {categoryLabels[cat] ? categoryLabels[cat][language] : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => {
          const cardTitle =
            language === 'id' && projectTranslationsId[project.id]?.title
              ? projectTranslationsId[project.id].title!
              : project.title;
          const cardDesc =
            language === 'id' && projectTranslationsId[project.id]?.description
              ? projectTranslationsId[project.id].description!
              : project.description;

          return (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`group cursor-pointer flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:shadow-emerald-900/10 hover:border-emerald-400 transition-all transform hover:-translate-y-1 ${project.size === 'large' ? 'md:col-span-2 lg:col-span-2' : ''}`}
            >
              {/* Image Section - Top Half */}
              <div className="w-full overflow-hidden bg-slate-100 relative aspect-video group/img">
                <img
                  src={project.image}
                  alt={cardTitle}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                  <span className="px-4 py-2 rounded-full bg-white/95 backdrop-blur text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <span className="material-symbols-outlined text-base text-emerald-700">visibility</span>
                    {t('projects.quickView')}
                  </span>
                </div>
              </div>

              {/* Text Section - Bottom Half */}
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#0c3836] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    {categoryLabels[project.category] ? categoryLabels[project.category][language] : project.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    {project.year}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {cardTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed flex-1 line-clamp-3">
                  {cardDesc}
                </p>

                {/* Action Link */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="inline-flex items-center text-sm font-bold text-emerald-700 hover:text-emerald-800 gap-2 group/link mt-2 text-left"
                >
                  {t('projects.viewDetails')}
                  <span className="material-symbols-outlined text-lg transition-transform group-hover/link:translate-x-1">arrow_forward</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* FIXED & BALANCED CASE STUDY MODAL POPUP */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-md overflow-hidden animate-in fade-in duration-200"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative bg-white border border-emerald-100 rounded-3xl max-w-4xl sm:max-w-5xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden transform transition-all animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header & Fixed Navigation Bar */}
            <div className="shrink-0 bg-white border-b border-slate-100 px-6 sm:px-8 py-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#0c3836] font-bold text-xs uppercase tracking-wider shadow-sm">
                  {categoryLabels[selectedProject.category] ? categoryLabels[selectedProject.category][language] : selectedProject.category} • {selectedProject.year}
                </span>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="w-10 h-10 rounded-full bg-slate-100 hover:bg-emerald-100 text-slate-600 hover:text-[#0c3836] flex items-center justify-center transition-all cursor-pointer shadow-sm hover:scale-105"
                aria-label="Close modal"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            {/* Modal Scrollable Inner Body Container */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 bg-gradient-to-b from-white via-[#f7fbf9] to-white">

              {/* 1. HERO HEADER SECTION */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-700 font-bold uppercase tracking-widest text-xs">
                    {categoryLabels[selectedProject.category] ? categoryLabels[selectedProject.category][language] : selectedProject.category} — {selectedProject.year}
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight tracking-tight">
                  {selectedTitle}
                </h2>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-4xl">
                  {selectedFullDesc}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-2 pb-4 border-b border-slate-100">
                  {selectedProject.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-full bg-emerald-50/80 border border-emerald-200 text-emerald-800 text-xs font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* 2. PROJECT SNAPSHOT */}
              {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                <div className="flex flex-col gap-4">
                  <span className="text-emerald-700 font-bold uppercase tracking-widest text-xs">
                    {language === 'id' ? 'RINGKASAN PROYEK & HASIL RISET' : 'PROJECT SNAPSHOT & RESEARCH RESULTS'}
                  </span>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {selectedProject.metrics.map((metric, idx) => (
                      <div
                        key={idx}
                        className="bg-emerald-50/70 border border-emerald-200/90 p-4 sm:p-5 rounded-2xl flex flex-col justify-between gap-2 shadow-sm min-w-0 overflow-hidden"
                      >
                        <p className="text-xl sm:text-2xl font-black text-[#0c3836] tracking-tight break-words line-clamp-2 min-w-0">
                          {metric.value}
                        </p>
                        <p className="text-[11px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider truncate">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. BUSINESS QUESTIONS / CORE OBJECTIVES */}
              {selectedBusinessQuestions && selectedBusinessQuestions.length > 0 && (
                <div className="bg-[#0c3836] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row gap-6 lg:gap-12 items-start shadow-lg">
                  <div className="lg:w-1/3 flex flex-col gap-2 shrink-0">
                    <span className="text-emerald-300 font-bold uppercase tracking-widest text-xs">
                      {language === 'id' ? 'TUJUAN UTAMA' : 'CORE OBJECTIVES'}
                    </span>
                    <h3 className="text-2xl font-black text-white leading-tight">
                      {language === 'id' ? 'Masalah apa yang dipecahkan oleh proyek ini?' : 'What research problem does this project solve?'}
                    </h3>
                  </div>
                  <div className="lg:w-2/3 flex flex-col gap-3 w-full">
                    {selectedBusinessQuestions.map((q, idx) => (
                      <div key={idx} className="flex items-start gap-3.5 p-3 sm:p-4 rounded-xl bg-white/10 backdrop-blur border border-white/10">
                        <span className="font-mono text-emerald-300 font-bold text-sm shrink-0 mt-0.5">
                          0{idx + 1}
                        </span>
                        <p className="text-emerald-50 text-sm sm:text-base font-medium leading-snug">
                          {q}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. INTERACTIVE SHOWCASE / RESEARCH FIGURES GALLERY */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-emerald-700 font-bold uppercase tracking-widest text-xs">
                    {language === 'id' ? 'GALERI GAMBAR RISET & SISTEM' : 'RESEARCH FIGURES & SYSTEM SHOWCASE'}
                  </span>
                </div>

                {selectedProject.gallery && selectedProject.gallery.length > 0 ? (
                  <div className="flex flex-col gap-4">
                    {/* Main Active Figure View */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 sm:p-4 flex flex-col gap-3 shadow-xl overflow-hidden">
                      <div className="w-full max-h-[480px] bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center">
                        <img
                          src={selectedProject.gallery[activeGalleryIndex]?.image}
                          alt={selectedProject.gallery[activeGalleryIndex]?.title}
                          className="w-full h-full max-h-[460px] object-contain rounded-lg"
                        />
                      </div>
                      <div className="flex flex-col gap-1 px-2 py-1 bg-slate-900 text-slate-200">
                        <h4 className="text-base font-bold text-emerald-400">
                          {selectedProject.gallery[activeGalleryIndex]?.title}
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {selectedProject.gallery[activeGalleryIndex]?.caption}
                        </p>
                      </div>
                    </div>

                    {/* Gallery Thumbnails Selector Bar */}
                    <div className="flex items-center gap-3 overflow-x-auto pb-2 pt-1">
                      {selectedProject.gallery.map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveGalleryIndex(idx)}
                          className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border text-left shrink-0 transition-all cursor-pointer ${activeGalleryIndex === idx
                            ? 'bg-[#0c3836] border-[#0c3836] text-white shadow-md'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:bg-slate-50'
                            }`}
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-10 h-10 object-cover rounded-lg border border-slate-300"
                          />
                          <div className="flex flex-col">
                            <span className="text-xs font-bold leading-snug max-w-[140px] truncate">
                              {item.title}
                            </span>
                            <span className={`text-[10px] font-semibold ${activeGalleryIndex === idx ? 'text-emerald-300' : 'text-slate-400'}`}>
                              {language === 'id' ? `Gambar 0${idx + 1}` : `Figure 0${idx + 1}`}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-100 border border-slate-200 rounded-2xl p-3 sm:p-4 overflow-hidden flex items-center justify-center shadow-inner">
                    <img
                      src={selectedProject.image}
                      alt={selectedTitle}
                      className="w-full max-h-[460px] object-contain rounded-xl shadow-md"
                    />
                  </div>
                )}
              </div>

              {/* 5. KEY INSIGHTS / FEATURE HIGHLIGHTS */}
              {selectedKeyInsights && selectedKeyInsights.length > 0 && (
                <div className="flex flex-col gap-4">
                  <span className="text-emerald-700 font-bold uppercase tracking-widest text-xs">
                    {language === 'id' ? 'WAWASAN UTAMA & TEMUAN RISET' : 'KEY INSIGHTS & RESEARCH FINDINGS'}
                  </span>
                  <h3 className="text-2xl font-black text-slate-900">
                    {language === 'id' ? 'Hal menarik yang dihasilkan dari proyek riset ini.' : 'What stands out from this research work.'}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedKeyInsights.map((insight, idx) => (
                      <div
                        key={idx}
                        className="bg-white border border-slate-200/90 p-6 rounded-2xl flex flex-col gap-2.5 shadow-sm hover:border-emerald-400 hover:shadow-md transition-all"
                      >
                        <span className="text-emerald-700 font-mono text-xs font-extrabold uppercase tracking-wider">
                          0{idx + 1}
                        </span>
                        <h4 className="text-lg font-bold text-slate-900 leading-snug">
                          {insight.title}
                        </h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                          {insight.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 6. METHODOLOGY & PROCESS STEPS */}
              {selectedMethodology && selectedMethodology.length > 0 && (
                <div className="flex flex-col gap-4 border-t border-slate-200 pt-8">
                  <span className="text-emerald-700 font-bold uppercase tracking-widest text-xs">
                    {language === 'id' ? 'METODOLOGI RISET & ALUR KERJA' : 'RESEARCH METHODOLOGY & PIPELINE'}
                  </span>
                  <h3 className="text-2xl font-black text-slate-900">
                    {language === 'id' ? 'Dari data mentah hingga rekomendasi teruji.' : 'From raw data to validated recommendations.'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {selectedMethodology.map((m, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-50 border border-slate-200/90 p-5 rounded-2xl flex flex-col gap-2 relative overflow-hidden"
                      >
                        <span className="text-emerald-700 font-mono text-xs font-extrabold">
                          {m.step}
                        </span>
                        <h4 className="text-base font-bold text-slate-900">
                          {m.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {m.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 7. TOOLS & TECHNOLOGIES USED */}
              {selectedProject.tools && selectedProject.tools.length > 0 && (
                <div className="flex flex-col gap-3 border-t border-slate-200 pt-6">
                  <span className="text-emerald-700 font-bold uppercase tracking-widest text-xs">
                    {language === 'id' ? 'ALAT & TEKNOLOGI' : 'TOOLS & TECHNOLOGIES'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tools.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 rounded-xl bg-emerald-50 text-[#0c3836] border border-emerald-200 text-xs font-bold shadow-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer Fixed Bar */}
            <div className="shrink-0 bg-slate-50 border-t border-slate-200 px-6 sm:px-8 py-4 flex items-center justify-between flex-wrap gap-3 z-10">
              <div className="flex flex-wrap items-center gap-2">
                {selectedProject.category === 'UI/UX' ? (
                  (selectedProject.figma || selectedProject.link) && (
                    <a
                      href={selectedProject.figma || selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0c3836] hover:bg-[#072725] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                    >
                      <FaFigma className="text-sm" />
                      <span>{t('projects.openFigma')}</span>
                      <span className="material-symbols-outlined text-base">open_in_new</span>
                    </a>
                  )
                ) : selectedProject.category === 'QA Test' ? (
                  <>
                    {selectedProject.link && (
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0c3836] hover:bg-[#072725] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                      >
                        <span className="material-symbols-outlined text-base">table_view</span>
                        <span>{language === 'id' ? 'Buka Spreadsheet Test Case' : 'Open Test Case Spreadsheet'}</span>
                        <span className="material-symbols-outlined text-base">open_in_new</span>
                      </a>
                    )}
                    {selectedProject.targetWeb && (
                      <a
                        href={selectedProject.targetWeb}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                      >
                        <span>{language === 'id' ? 'Kunjungi Web Target' : 'Visit Target Web'}</span>
                        <span className="material-symbols-outlined text-base">open_in_new</span>
                      </a>
                    )}
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                      >
                        <span className="material-symbols-outlined text-base">code</span>
                        <span>{t('projects.githubRepo')}</span>
                      </a>
                    )}
                  </>
                ) : (
                  <>
                    {selectedProject.link && (
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0c3836] hover:bg-[#072725] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                      >
                        <span>{t('projects.openLive')}</span>
                        <span className="material-symbols-outlined text-base">open_in_new</span>
                      </a>
                    )}

                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                      >
                        <span className="material-symbols-outlined text-base">code</span>
                        <span>{t('projects.githubRepo')}</span>
                      </a>
                    )}
                  </>
                )}
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-slate-700 hover:text-slate-900 font-bold text-xs sm:text-sm transition-all shadow-sm cursor-pointer"
              >
                {t('projects.closeModal')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
