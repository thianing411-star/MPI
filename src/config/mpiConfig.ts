/**
 * KONFIGURASI TERPUSAT MEDIA PEMBELAJARAN INTERAKTIF (MPI) STEM + LAB MAYA
 * Guru dapat mengubah identitas sekolah, tujuan pembelajaran, materi, soal,
 * dan parameter simulasi Lab Maya langsung pada file konfigurasi ini.
 */

export interface EvaluationQuestion {
  id: string;
  question: string;
  options: { id: string; label: string }[];
  correctId: string;
  hint1: string;
  hint2: string;
  explanation: string;
}

export interface MatchingItem {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  hint1: string;
  hint2: string;
  feedback: string;
}

export const MPI_CONFIG = {
  schoolName: 'SMPN 2 Panti',
  subject: 'Prakarya',
  gradePhase: 'SMP Kelas VIII / Fase D',
  topicTitle: 'Budidaya Tanaman Obat Berkhasiat',
  durationLabel: '2 JP (± 45 menit)',
  storyTheme: 'Penjelajahan Penjaga Alam',
  mascotName: 'Toga (Penjaga Alam)',
  learningObjectives: [
    'Mengenal pengertian tanaman obat berkhasiat dan perannya bagi kesehatan keluarga.',
    'Mengidentifikasi berbagai jenis tanaman obat berkhasiat yang umum digunakan beserta bagian organ dan senyawa aktifnya.',
    'Menjelaskan tahapan penanaman tanaman obat berkhasiat dari persiapan media tanam, menanam, merawat, memanen, hingga pengaplikasiannya.',
  ],
  misconceptions: [
    'Menganggap semua tanaman hijau berdaun lebar otomatis termasuk tanaman obat tanpa memperhatikan senyawa bioaktif yang terkandung.',
    'Mengira tanaman obat rimpang (seperti jahe dan kunyit) membutuhkan penyiraman berlebihan dan tanah liat padat.',
    'Menganggap pengeringan simplisia di bawah terik matahari langsung (>60°C) selalu paling baik, padahal dapat menguapkan minyak atsiri dan merusak zat aktif.',
  ],
  labAssumptions: [
    'Suhu udara lingkungan sekolah diasumsikan berada pada kisaran tropis dataran rendah–menengah (26°C–30°C).',
    'Intensitas cahaya matahari diasumsikan sesuai kebutuhan naungan masing-masing jenis tanaman (50%–100%).',
    'Media tanam diasumsikan bebas kontaminan kimia berbahaya dan menggunakan wadah berlubang drainase.',
    'Angka hasil panen & skor mutu yang tampil merupakan DATA SIMULASI berbasis model agronomi sederhana untuk latihan inkuiri.',
  ],
  scientificReferences: [
    'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI — Buku Panduan Guru & Siswa Prakarya SMP/MTs Kelas VIII (Budidaya Tanaman Obat).',
    'Kementerian Pertanian RI (Balai Penelitian Tanaman Rempah dan Obat / Balittro) — Pedoman Umum Budidaya Tanaman Obat Keluarga (TOGA).',
    'Badan Pengawas Obat dan Makanan (BPOM) RI — Pedoman Pengolahan Simplisia dan Obat Bahan Alam yang Aman.',
  ],
  labParameters: {
    plants: [
      {
        id: 'jahe',
        name: 'Jahe Merah (Zingiber officinale)',
        part: 'Rimpang',
        idealWaterMl: 320,
        idealHuskPct: 30,
        idealDepthCm: 6,
        maxYieldGram: 480,
        application: 'Wedang jahe hangat & serbuk jahe instan',
      },
      {
        id: 'kunyit',
        name: 'Kunyit (Curcuma longa)',
        part: 'Rimpang',
        idealWaterMl: 300,
        idealHuskPct: 30,
        idealDepthCm: 6,
        maxYieldGram: 520,
        application: 'Minuman kunyit asam & simplisia kering',
      },
      {
        id: 'lidah_buaya',
        name: 'Lidah Buaya (Aloe vera)',
        part: 'Daun Sukulen',
        idealWaterMl: 180,
        idealHuskPct: 40,
        idealDepthCm: 5,
        maxYieldGram: 650,
        application: 'Gel pelembap luka bakar ringan & minuman lidah buaya',
      },
      {
        id: 'sirih',
        name: 'Daun Sirih Hijau (Piper betle)',
        part: 'Daun',
        idealWaterMl: 380,
        idealHuskPct: 25,
        idealDepthCm: 8,
        maxYieldGram: 280,
        application: 'Rebusan antiseptik alami & obat kumur herbal',
      },
    ],
    sliders: {
      waterMl: { min: 100, max: 600, step: 20, unit: 'mL/hari' },
      huskPct: { min: 0, max: 50, step: 5, unit: '%' },
      depthCm: { min: 2, max: 14, step: 1, unit: 'cm' },
    },
  },
  matchingConcepts: [
    {
      id: 'm1',
      prompt: 'Pengertian Tanaman Obat Keluarga (TOGA)',
      options: [
        'Tanaman hasil budidaya pekarangan yang mengandung senyawa berkhasiat untuk pencegahan dan pertolongan pertama kesehatan.',
        'Tanaman hias berbatang keras yang hanya digunakan untuk peneduh halaman sekolah.',
        'Semua rumput liar yang tumbuh di saluran air tanpa pengolahan.',
      ],
      correctAnswer:
        'Tanaman hasil budidaya pekarangan yang mengandung senyawa berkhasiat untuk pencegahan dan pertolongan pertama kesehatan.',
      hint1: 'Fokus pada kata kunci "budidaya pekarangan" dan "senyawa berkhasiat bagi kesehatan".',
      hint2: 'TOGA bukan sekadar tanaman hias atau gulma liar, melainkan tanaman yang sengaja dibudidayakan karena manfaat medisnya.',
      feedback: 'Benar! Tanaman obat mengandung senyawa bioaktif (seperti gingerol, kurkumin, atau aloin) yang bermanfaat bagi kesehatan.',
    },
    {
      id: 'm2',
      prompt: 'Bagian yang dimanfaatkan & senyawa aktif pada Kunyit (Curcuma longa)',
      options: [
        'Rimpang berwarna jingga yang kaya senyawa kurkumin sebagai antiinflamasi alami.',
        'Bunga berwarna ungu yang kaya kafein sebagai stimulan.',
        'Kulit batang keras yang mengandung getah lateks.',
      ],
      correctAnswer:
        'Rimpang berwarna jingga yang kaya senyawa kurkumin sebagai antiinflamasi alami.',
      hint1: 'Ingat bagian kunyit yang tumbuh di dalam tanah dan berwarna jingga cerah.',
      hint2: 'Nama senyawa aktif kunyit berasal dari nama Latinnya, Curcuma longa → kurkumin.',
      feedback: 'Tepat! Rimpang kunyit mengandung kurkumin dan minyak atsiri yang membantu meredakan peradangan.',
    },
    {
      id: 'm3',
      prompt: 'Fungsi penambahan sekam bakar pada media tanam tanaman obat rimpang',
      options: [
        'Meningkatkan porositas dan aerasi akar sehingga air tidak menggenang dan rimpang tidak membusuk.',
        'Membuat tanah menjadi kedap air seperti tanah liat murni.',
        'Menggantikan seluruh kebutuhan cahaya matahari untuk fotosintesis.',
      ],
      correctAnswer:
        'Meningkatkan porositas dan aerasi akar sehingga air tidak menggenang dan rimpang tidak membusuk.',
      hint1: 'Rimpang jahe dan kunyit mudah busuk jika terendam air terlalu lama.',
      hint2: 'Arang sekam berpori membantu mengalirkan kelebihan air dan menjaga pertukaran oksigen di tanah.',
      feedback: 'Betul! Media berpori dengan sekam bakar menjaga drainase dan memberi ruang bagi rimpang untuk membesar.',
    },
  ] as MatchingItem[],
  evaluationQuestions: [
    {
      id: 'q1',
      question:
        'Apa yang dimaksud dengan tanaman obat berkhasiat dalam mata pelajaran Prakarya?',
      options: [
        {
          id: 'a',
          label:
            'Jenis tanaman yang sebagian atau seluruh bagiannya (daun, batang, akar, rimpang) mengandung zat aktif untuk menjaga kesehatan atau mengobati penyakit.',
        },
        {
          id: 'b',
          label:
            'Semua jenis tanaman yang ditanam di pot plastik tanpa perlu memperhatikan manfaatnya.',
        },
        {
          id: 'c',
          label:
            'Tanaman yang hanya dapat hidup di laboratorium dengan pupuk kimia dosis tinggi.',
        },
        {
          id: 'd',
          label:
            'Tanaman berbunga indah yang khusus dijual sebagai hiasan meja kelas.',
        },
      ],
      correctId: 'a',
      hint1: 'Perhatikan kaitan antara bagian tanaman dan kandungan zat aktif di dalamnya.',
      hint2: 'Tanaman obat bisa dimanfaatkan rimpang, daun, batang, buah, maupun seluruh herba karena zat bioaktifnya.',
      explanation:
        'Tanaman obat berkhasiat adalah tanaman yang bagian organ tertentu atau seluruhnya mengandung senyawa bioaktif alami yang bermanfaat untuk pencegahan maupun pengobatan.',
    },
    {
      id: 'q2',
      question:
        'Di kebun SMPN 2 Panti, siswa ingin menanam tanaman yang daunnya berdaging tebal berisi gel untuk pertolongan pertama luka bakar ringan serta tahan terhadap kondisi agak kering. Tanaman manakah yang tepat?',
      options: [
        { id: 'a', label: 'Daun Sirih Hijau (Piper betle)' },
        { id: 'b', label: 'Lidah Buaya (Aloe vera)' },
        { id: 'c', label: 'Jahe Merah (Zingiber officinale)' },
        { id: 'd', label: 'Lengkuas (Alpinia galanga)' },
      ],
      correctId: 'b',
      hint1: 'Cari tanaman sukulen yang menyimpan cadangan air dalam pelepah daunnya.',
      hint2: 'Senyawa aloin dan polisakarida pada gel daunnya efektif menenangkan kulit akibat luka bakar ringan.',
      explanation:
        'Lidah Buaya (Aloe vera) memiliki daun sukulen penyimpan air, tahan kondisi agak kering, dan gelnya kaya aloin serta polisakarida untuk meredakan luka bakar ringan.',
    },
    {
      id: 'q3',
      question:
        'Mengapa saat menanam rimpang jahe atau kunyit, posisi mata tunas harus diarahkan ke atas dengan kedalaman tanam sekitar 5–8 cm pada media berpori?',
      options: [
        {
          id: 'a',
          label: 'Agar tunas cepat menembus permukaan tanah ke arah cahaya dan rimpang tidak busuk oleh genangan air.',
        },
        {
          id: 'b',
          label: 'Agar akar tumbuh ke atas permukaan udara dan daun tumbuh di dalam tanah.',
        },
        {
          id: 'c',
          label: 'Supaya rimpang langsung terkena sinar terik matahari sepanjang hari tanpa tertutup tanah.',
        },
        {
          id: 'd',
          label: 'Karena mata tunas tidak bisa tumbuh jika media tanam mengandung kompos.',
        },
      ],
      correctId: 'a',
      hint1: 'Pikirkan arah gerak pertumbuhan tunas batang menuju cahaya (fototropisme) dan kebutuhan oksigen akar.',
      hint2: 'Kedalaman 5–8 cm menjaga kelembapan bibit tanpa membuat tunas kehabisan energi untuk muncul ke permukaan.',
      explanation:
        'Menghadapkan mata tunas ke atas pada kedalaman 5–8 cm di media berpori memudahkan tunas tumbuh ke permukaan sementara sistem akar berkembang ke bawah tanpa risiko pembusukan.',
    },
    {
      id: 'q4',
      question:
        'Jika hasil panen kunyit basah di kebun sekolah memiliki bobot 2.000 gram, lalu dikeringkan menggunakan oven suhu terkontrol 45°C hingga menghasilkan simplisia kering seberat 440 gram, berapakah persentase rendemennya?',
      options: [
        { id: 'a', label: '12%' },
        { id: 'b', label: '22%' },
        { id: 'c', label: '44%' },
        { id: 'd', label: '50%' },
      ],
      correctId: 'b',
      hint1: 'Gunakan rumus matematika: Rendemen = (Bobot Kering / Bobot Basah) × 100%.',
      hint2: 'Hitung (440 / 2.000) × 100% = 0,22 × 100%.',
      explanation:
        'Rendemen = (440 g / 2.000 g) × 100% = 22%. Penghitungan rendemen membantu menilai efisiensi pengeringan simplisia.',
    },
    {
      id: 'q5',
      question:
        'Bagaimana cara pengolahan pascapanen dan pengaplikasian daun sirih atau jahe yang paling higienis dan menjaga senyawa aktifnya?',
      options: [
        {
          id: 'a',
          label: 'Mencuci dengan air bersih mengalir, menyortir bagian rusak, mengeringkan di tempat teduh/suhu ≤45°C, lalu mengolah menjadi rebusan/simplisia bersih.',
        },
        {
          id: 'b',
          label: 'Menjemur langsung di aspal panas suhu >65°C tanpa dicuci agar lebih cepat kering.',
        },
        {
          id: 'c',
          label: 'Menyimpan hasil panen basah di kantong plastik tertutup rapat selama dua minggu.',
        },
        {
          id: 'd',
          label: 'Menyemprotkan pestisida kimia sintetis sesaat sebelum tanaman direbus.',
        },
      ],
      correctId: 'a',
      hint1: 'Ingat risiko jamur pada bahan basah tertutup dan kerusakan minyak atsiri pada suhu sangat tinggi.',
      hint2: 'Alur higienis meliputi pencucian bersih, pengeringan teduh atau suhu terkontrol ≤45°C, dan pengolahan bersih.',
      explanation:
        'Pencucian air mengalir menghilangkan kotoran, sementara pengeringan teduh atau suhu terkontrol (≤45°C) mencegah tumbuhnya jamur tanpa menguapkan senyawa aktif tanaman obat.',
    },
  ] as EvaluationQuestion[],
};
