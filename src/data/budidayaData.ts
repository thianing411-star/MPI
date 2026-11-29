import { DiagnosticCase, MedicinalPlant, ProblemModuleInfo } from '../types/mpi';
import heroTaman from '../assets/images/hero_taman_toga_1795852538403.jpg';
import herbJaheKunyit from '../assets/images/herb_jahe_kunyit_1795852539513.jpg';
import herbLidahBuaya from '../assets/images/herb_lidah_buaya_1795852539226.jpg';
import soilLayers from '../assets/images/soil_media_layers_1795852540769.jpg';
import harvestTray from '../assets/images/harvest_drying_herbs_1795852541161.jpg';

export const ASSETS = {
  heroTaman,
  herbJaheKunyit,
  herbLidahBuaya,
  soilLayers,
  harvestTray,
} as const;

export const PROBLEM_MODULES: ProblemModuleInfo[] = [
  {
    id: 1,
    title: '1. Mengenal Tanaman Obat',
    shortTitle: 'Mengenal Tanaman Obat',
    problemQuestion:
      'Lahan pekarangan sekolah memiliki zona teduh dan terik yang berbeda. Tanaman obat apa yang paling tepat dipilih berdasarkan organ pemanfaatan dan senyawa aktifnya?',
    summary:
      'Identifikasi morfologi, organ yang dimanfaatkan (rimpang, daun, batang), senyawa bioaktif, dan kecocokan mikroklimat lahan.',
    estimatedMinutes: 10,
    stemFocus: 'Botani & Senyawa Bioaktif',
    learningObjectives: [
      'Mengidentifikasi jenis tanaman obat beserta bagian organ yang dimanfaatkan (rimpang, daun, dan batang).',
      'Menghubungkan senyawa bioaktif tanaman obat dengan manfaat kesehatannya secara ilmiah.',
      'Menentukan pilihan tanaman obat yang sesuai dengan kondisi cahaya dan luas lahan sekolah.',
    ],
    stem: {
      science: 'Klasifikasi famili tanaman obat dan senyawa aktif (gingerol, kurkumin, aloin, minyak atsiri).',
      technology: 'Penggunaan kunci determinasi digital dan alat pengukur intensitas cahaya (lux meter).',
      engineering: 'Pemetaan zonasi tanaman berdasarkan kebutuhan naungan dan drainase lahan sekolah.',
      mathematics: 'Menghitung kebutuhan jumlah bibit awal sesuai luas zonasi lahan yang tersedia.',
    },
  },
  {
    id: 2,
    title: '2. Persiapan Media Tanam',
    shortTitle: 'Persiapan Media Tanam',
    problemQuestion:
      'Tanah pekarangan sekolah terlalu padat dan mudah tergenang saat hujan, berisiko membusukkan rimpang. Bagaimana meracik media tanam berpori dengan pH ideal?',
    summary:
      'Simulasi komposisi tanah gembur, kompos organik, dan sekam bakar serta perhitungan volume silinder polybag.',
    estimatedMinutes: 12,
    stemFocus: 'Porositas, pH Tanah & Volume',
    learningObjectives: [
      'Merancang komposisi campuran tanah gembur, kompos, dan sekam bakar agar porositas serta pH tanah optimal.',
      'Menjelaskan fungsi lapisan drainase di dasar polybag untuk mencegah pembusukan akar.',
      'Menghitung volume media tanam dalam liter menggunakan rumus tabung (V = π × r² × t).',
    ],
    stem: {
      science: 'Sifat fisika-kimia tanah: porositas, aerasi akar, pH netral (6,0–7,0), dan unsur hara organik.',
      technology: 'Pemanfaatan sensor pH tanah dan proses pirolisis sederhana untuk membuat sekam bakar.',
      engineering: 'Perancangan struktur lapisan drainase di dasar wadah/polybag untuk mencegah genangan.',
      mathematics: 'Menghitung rasio campuran (1:1:1 atau 2:1:1) serta volume wadah silinder (V = π × r² × t).',
    },
  },
  {
    id: 3,
    title: '3. Menanam Tanaman Obat',
    shortTitle: 'Menanam Tanaman Obat',
    problemQuestion:
      'Bagaimana menentukan teknik perbanyakan, kedalaman lubang, dan jarak tanam yang efisien pada bedengan sekolah agar tanaman tidak berebut nutrisi?',
    summary:
      'Perancangan tata letak bedengan, orientasi mata tunas rimpang dan setek batang, serta kalkulasi populasi tanaman.',
    estimatedMinutes: 12,
    stemFocus: 'Geometri Jarak Tanam & Vegetatif',
    learningObjectives: [
      'Memilih teknik perbanyakan vegetatif (rimpang, setek batang, atau anakan) sesuai jenis tanaman.',
      'Mengatur jarak tanam dan kedalaman lubang tanam yang tepat serta posisi mata tunas menghadap atas.',
      'Menghitung jumlah populasi bibit maksimal yang dapat ditanam pada luas bedengan tertentu.',
    ],
    stem: {
      science: 'Pertumbuhan vegetatif tunas apikal dan lateral pada rimpang, setek batang, serta anakan.',
      technology: 'Pembuatan alat ukur jarak tanam sederhana (ajir/mal tanam) dan label identifikasi tanaman.',
      engineering: 'Desain tata letak bedengan dan kedalaman tanam optimal sesuai ukuran organ bibit.',
      mathematics: 'Perhitungan jumlah populasi tanaman per m² berdasarkan jarak baris dan antar tanaman.',
    },
  },
  {
    id: 4,
    title: '4. Merawat Tanaman Obat',
    shortTitle: 'Merawat Tanaman Obat',
    problemQuestion:
      'Selama 12 minggu budidaya, tanaman menghadapi fluktuasi kelembapan dan serangan kutu daun. Bagaimana menjaga pertumbuhan tetap sehat tanpa pestisida kimia sintetis?',
    summary:
      'Simulasi penyiraman presisi, pemupukan organik cair, mulsa penahan penguapan, dan pestisida nabati ramah lingkungan.',
    estimatedMinutes: 15,
    stemFocus: 'Fisiologi Tumbuhan & Pengendalian Hayati',
    learningObjectives: [
      'Mengatur volume penyiraman dan dosis pupuk organik cair sesuai kebutuhan fase pertumbuhan.',
      'Menerapkan rekayasa mulsa dan penyiangan gulma untuk menjaga kelembapan tanah tetap stabil.',
      'Mengendalikan serangan hama kutu daun secara aman menggunakan pestisida nabati ramah lingkungan.',
    ],
    stem: {
      science: 'Proses fotosintesis, transpirasi daun, kebutuhan air tanah, dan interaksi hama-predator alami.',
      technology: 'Pemanfaatan sensor kelembapan tanah serta pembuatan ekstrak pestisida nabati bawang putih/nimba.',
      engineering: 'Pemasangan mulsa jerami dan naungan paranet untuk menstabilkan suhu mikro tanah.',
      mathematics: 'Penjadwalan dosis air (mL/tanaman) dan pengenceran larutan pupuk organik (rasio mL/L).',
    },
  },
  {
    id: 5,
    title: '5. Memanen Tanaman Obat',
    shortTitle: 'Memanen Tanaman Obat',
    problemQuestion:
      'Kapan waktu panen paling optimal agar kadar zat aktif tidak menurun, dan bagaimana mengolahnya menjadi simplisia kering higienis dengan penyusutan terukur?',
    summary:
      'Penentuan umur panen fisiologis, pemilihan metode pengeringan suhu terkontrol, dan kalkulasi rendemen bobot.',
    estimatedMinutes: 12,
    stemFocus: 'Pascapanen, Suhu Pengeringan & Rendemen',
    learningObjectives: [
      'Mengenali ciri morfologi dan umur panen optimal agar kadar senyawa aktif rimpang maksimal.',
      'Memilih metode pengeringan suhu terkontrol yang higienis tanpa merusak zat aktif tanaman.',
      'Menghitung persentase rendemen simplisia dan estimasi nilai ekonomi hasil panen.',
    ],
    stem: {
      science: 'Akumulasi metabolit sekunder menjelang panen dan stabilitas senyawa aktif terhadap panas.',
      technology: 'Pengeringan terkontrol (angin-angin vs oven 45°C) dan pengemasan kedap kelembapan.',
      engineering: 'Alur higienitas pascapanen: sortasi, pencucian air mengalir, perajangan tipis, dan penirisan.',
      mathematics: 'Menghitung persentase rendemen simplisia ((Bobot Kering / Bobot Basah) × 100%) dan nilai ekonomi.',
    },
  },
];

export const MEDICINAL_PLANTS: MedicinalPlant[] = [
  {
    id: 'jahe',
    name: 'Jahe Merah / Emprit',
    latinName: 'Zingiber officinale',
    usedPart: 'Rimpang',
    propagation: 'Rimpang',
    activeCompound: 'Gingerol & Shogaol',
    benefit: 'Menghangatkan tubuh, meredakan mual, batuk, dan pegal-pegal.',
    sunlightNeed: 'Ternaungi sebagian (50%–70% cahaya)',
    moistureNeed: 'Lembap gembur, tidak tergenang',
    harvestMonths: '8–10 bulan setelah tanam',
    stemNote: 'Membutuhkan media sangat gembur agar rimpang leluasa membesar di dalam tanah.',
    imageKey: 'jahe',
    accentColor: '#D97706',
  },
  {
    id: 'kunyit',
    name: 'Kunyit',
    latinName: 'Curcuma longa',
    usedPart: 'Rimpang',
    propagation: 'Rimpang',
    activeCompound: 'Kurkumin & Minyak Atsiri',
    benefit: 'Antiinflamasi alami, menjaga kesehatan pencernaan dan daya tahan tubuh.',
    sunlightNeed: 'Cahaya penuh hingga teduh ringan',
    moistureNeed: 'Sedang, drainase lancar',
    harvestMonths: '8–9 bulan (daun menguning alami)',
    stemNote: 'Kadar kurkumin mencapai puncak saat daun mulai mengering pada akhir siklus vegetatif.',
    imageKey: 'jahe',
    accentColor: '#CA8A04',
  },
  {
    id: 'lidah_buaya',
    name: 'Lidah Buaya',
    latinName: 'Aloe vera',
    usedPart: 'Daun',
    propagation: 'Anakan / Tunas',
    activeCompound: 'Aloin, Polisakarida & Vitamin E',
    benefit: 'Menyembuhkan luka bakar ringan, melembapkan kulit, dan menyuburkan rambut.',
    sunlightNeed: 'Cahaya penuh / terang',
    moistureNeed: 'Rendah–Sedang (tahan kering, rentan busuk bila terlalu basah)',
    harvestMonths: '6–8 bulan (pelepah terluar)',
    stemNote: 'Struktur daun sukulen menyimpan cadangan air tinggi sehingga penyiraman harus hemat.',
    imageKey: 'lidah_buaya',
    accentColor: '#15803D',
  },
  {
    id: 'sirih',
    name: 'Daun Sirih Hijau',
    latinName: 'Piper betle',
    usedPart: 'Daun',
    propagation: 'Setek Batang',
    activeCompound: 'Kavikol & Eugenol (Antiseptik)',
    benefit: 'Antiseptik alami, meredakan radang tenggorokan dan bau mulut.',
    sunlightNeed: 'Teduh parsial (dibawah naungan pohon/paranet)',
    moistureNeed: 'Tinggi (lembap stabil)',
    harvestMonths: '4–5 bulan (petik daun dewasa)',
    stemNote: 'Tanaman merambat yang membutuhkan rekayasa ajir/rambatan vertikal untuk menghemat lahan.',
    imageKey: 'lidah_buaya',
    accentColor: '#047857',
  },
  {
    id: 'serai',
    name: 'Serai Dapur / Wangi',
    latinName: 'Cymbopogon citratus',
    usedPart: 'Batang & Daun',
    propagation: 'Anakan / Tunas',
    activeCompound: 'Sitronelal & Geraniol',
    benefit: 'Pengusir nyamuk alami, relaksasi aroma terapi, dan meredakan masuk angin.',
    sunlightNeed: 'Cahaya matahari penuh (minimal 6 jam)',
    moistureNeed: 'Sedang, toleran terhadap tanah agak kering',
    harvestMonths: '5–6 bulan setelah tanam',
    stemNote: 'Akar serabut rapatnya efektif berfungsi sebagai rekayasa konservasi pencegah erosi tanah miring.',
    imageKey: 'lidah_buaya',
    accentColor: '#0D9488',
  },
  {
    id: 'lengkuas',
    name: 'Lengkuas',
    latinName: 'Alpinia galanga',
    usedPart: 'Rimpang',
    propagation: 'Rimpang',
    activeCompound: 'Galangin & Minyak Atsiri',
    benefit: 'Antijamur alami untuk kulit, menghangatkan tubuh, dan melancarkan pencernaan.',
    sunlightNeed: 'Cahaya penuh hingga ternaungi ringan',
    moistureNeed: 'Lembap cukup dengan drainase baik',
    harvestMonths: '9–11 bulan setelah tanam',
    stemNote: 'Batang semunya dapat tumbuh hingga 1,5–2 meter sehingga perlu jarak tanam lebih lebar.',
    imageKey: 'jahe',
    accentColor: '#B45309',
  },
];

export const DIAGNOSTIC_CASES: DiagnosticCase[] = [
  {
    id: 'case-1',
    scenario:
      'Sudut kebun sekolah berada di bawah naungan pohon mangga dengan kelembapan udara tinggi dan lahan sempit secara horizontal.',
    conditionHint: 'Cahaya teduh · Lembap · Perlu rambatan vertikal',
    correctPlantId: 'sirih',
    options: [
      { id: 'sirih', label: 'Daun Sirih Hijau (Piper betle)' },
      { id: 'lidah_buaya', label: 'Lidah Buaya (Aloe vera)' },
      { id: 'serai', label: 'Serai Wangi (Cymbopogon citratus)' },
    ],
    explanation:
      'Daun sirih sangat cocok di area teduh lembap dan dapat dirambatkan secara vertikal pada tiang/ajir sehingga hemat luas tanah.',
  },
  {
    id: 'case-2',
    scenario:
      'Siswa ingin memproduksi gel antiseptik alami untuk luka bakar ringan pada lahan pot yang terkena sinar matahari terik dan jarang disiram saat libur.',
    conditionHint: 'Terik matahari · Hemat air · Organ daun sukulen',
    correctPlantId: 'lidah_buaya',
    options: [
      { id: 'jahe', label: 'Jahe Merah (Zingiber officinale)' },
      { id: 'lidah_buaya', label: 'Lidah Buaya (Aloe vera)' },
      { id: 'sirih', label: 'Daun Sirih Hijau (Piper betle)' },
    ],
    explanation:
      'Lidah buaya memiliki jaringan penyimpan air (sukulen) yang tahan kekeringan dan kaya aloin serta polisakarida untuk penyembuhan kulit.',
  },
  {
    id: 'case-3',
    scenario:
      'Tim Prakarya diminta menanam tanaman obat penghasil senyawa kurkumin sebagai bahan jamu antiinflamasi di bedengan dengan media sangat gembur.',
    conditionHint: 'Organ rimpang · Senyawa kurkumin · Media gembur',
    correctPlantId: 'kunyit',
    options: [
      { id: 'serai', label: 'Serai Wangi (Cymbopogon citratus)' },
      { id: 'lengkuas', label: 'Lengkuas (Alpinia galanga)' },
      { id: 'kunyit', label: 'Kunyit (Curcuma longa)' },
    ],
    explanation:
      'Kunyit (Curcuma longa) menghasilkan rimpang berwarna jingga cerah yang kaya senyawa kurkumin sebagai agen antiinflamasi alami.',
  },
];
