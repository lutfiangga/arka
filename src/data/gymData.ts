export type Discipline = 'Strength' | 'Conditioning' | 'Recovery';
export type DayOfWeek = 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu';
export type BillingCycle = 'monthly' | 'annual';
export type PlanId = 'foundation' | 'performance' | 'apex';

export interface PillarItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  protocol: string;
}

export interface TrainingZone {
  id: string;
  index: string;
  name: string;
  category: string;
  specs: string;
  description: string;
  imagePath: string | null;
  spanClass: string;
}

export interface GymSession {
  id: string;
  title: string;
  discipline: Discipline;
  day: DayOfWeek;
  time: string;
  durationMin: number;
  coach: string;
  zone: string;
  capacity: number;
  booked: number;
  intensity: string;
}

export interface MembershipPlan {
  id: PlanId;
  name: string;
  tagline: string;
  monthlyPriceIdr: number;
  featured: boolean;
  accessScope: string;
  features: string[];
}

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export interface AthleteTestimonial {
  name: string;
  role: string;
  organization: string;
  outcome: string;
  quote: string;
}

export const HERO_MEDIA = {
  imagePath: 'hero_arena_empty_1796370177436.jpg',
  alt: 'Interior arena utama ARKA tanpa penghuni dengan pencahayaan linear arsitektural, dinding beton ekspos, dan jajaran rak squat kompetisi.',
};

export const LAB_HARDWARE_MEDIA = {
  imagePath: 'hardware_force_plate_1796370179360.jpg',
  alt: 'Platform dual force-plate baja tertanam rata pada lantai beton bersama barbel kalibrasi hitam matte di ARKA.',
};

export const STUDIO_SPECS = [
  { label: 'Luas Arena', value: '2.400 m²' },
  { label: 'Stasiun Rak', value: '18 Rak Eleiko' },
  { label: 'Terapi Kontras', value: '4°C & 92°C' },
  { label: 'Kapasitas Klub', value: 'Maks. 450' },
];

export const TRAINING_PILLARS: PillarItem[] = [
  {
    index: '01',
    title: 'Kekuatan Terukur',
    subtitle: 'Beban Presisi & Force-Plate',
    description:
      'Setiap pengangkatan dipetakan dengan pelat beban terkalibrasi dan sensor kecepatan barbel agar progres kekuatan terjadi tanpa menebak-nebak.',
    metricLabel: 'Akurasi Beban',
    metricValue: '±10 Gram',
    protocol: 'Kecepatan Barbel · Simetri Kiri-Kanan · Periodisasi 12 Minggu',
  },
  {
    index: '02',
    title: 'Kapasitas Metabolik',
    subtitle: 'Lintasan Sprint & Ergometer',
    description:
      'Kombinasi lari interval di rumput sintetis 40 meter, sled push, dan ergometer terintegrasi untuk menaikkan ambang laktat secara terstruktur.',
    metricLabel: 'Panjang Lintasan',
    metricValue: '40 Meter',
    protocol: 'Zona Detak Jantung 2–5 · Pemantauan Pemulihan HRR 60 Detik',
  },
  {
    index: '03',
    title: 'Mobilitas Struktural',
    subtitle: 'Rentang Gerak Aktif Sendi',
    description:
      'Stabilitas tulang belakang, bahu, dan pinggul dilatih di bawah beban terkendali agar tubuh tahan terhadap volume latihan berat jangka panjang.',
    metricLabel: 'Evaluasi Gerak',
    metricValue: 'Setiap 6 Minggu',
    protocol: 'Kontrol Eksentrik · Stabilitas Skapula · Kekuatan Tendon',
  },
  {
    index: '04',
    title: 'Pemulihan Termal',
    subtitle: 'Basalt Cold Plunge & Sauna Inframerah',
    description:
      'Siklus kontras suhu dingin 4°C dan sauna cedar 92°C menurunkan inflamasi sistemik serta mempercepat kesiapan sistem saraf pusat.',
    metricLabel: 'Gradien Suhu',
    metricValue: '4°C — 92°C',
    protocol: 'Protokol Pernapasan · 11 Menit Dingin / Minggu · Tidur Optimal',
  },
];

export const TRAINING_ZONES: TrainingZone[] = [
  {
    id: 'strength-vault',
    index: '01',
    name: 'The Strength Vault',
    category: 'Angkat Berat & Powerlifting',
    specs: '18 Rak Kustom · Pelat Kalibrasi · Lantai Peredam 40mm',
    description:
      'Ruang bebas distraksi dengan pencahayaan terarah, barbel kompetisi, dan pelat kalibrasi baja matte untuk fokus penuh pada teknik angkatan.',
    imagePath: 'zone_strength_vault_1796369537261.jpg',
    spanClass: 'lg:col-span-2',
  },
  {
    id: 'conditioning-turf',
    index: '02',
    name: 'Conditioning Turf',
    category: 'Kecepatan & Daya Tahan',
    specs: '4 Jalur Sprint · Treadmill Lengkung · Concept2 Ergometer',
    description:
      'Zona metabolik bermandikan cahaya langit alami untuk sesi HYROX, sprint akselerasi, dan kerja kapasitas paru.',
    imagePath: 'zone_turf_empty_1796370178271.jpg',
    spanClass: 'lg:col-span-1',
  },
  {
    id: 'recovery-suite',
    index: '03',
    name: 'Thermal Recovery Suite',
    category: 'Pemulihan Kontras',
    specs: 'Kolam Basalt 4°C · Sauna Cedar 92°C · Bilas Tekanan',
    description:
      'Arsitektur batu basalt gelap dan kayu cedar hangat untuk mengembalikan keseimbangan sistem saraf pasca-sesi intensitas tinggi.',
    imagePath: 'zone_recovery_empty_1796370178030.jpg',
    spanClass: 'lg:col-span-1',
  },
  {
    id: 'biomechanics-lab',
    index: '04',
    name: 'Biomechanics & VO2 Lab',
    category: 'Diagnostik Performa',
    specs: 'Dual Force-Plate · Analisis Gas VO2 Max · Komposisi Tubuh DEXA',
    description:
      'Laboratorium evaluasi fisik tertutup tempat setiap anggota menjalani pemetaan daya ledak, asimetri otot, dan profil aerobik setiap kuartal.',
    imagePath: null,
    spanClass: 'lg:col-span-2',
  },
];

export const INITIAL_SESSIONS: GymSession[] = [
  {
    id: 'mon-str-0630',
    title: 'Foundational Barbell & Force',
    discipline: 'Strength',
    day: 'Senin',
    time: '06:30',
    durationMin: 60,
    coach: 'Raka Pratama',
    zone: 'Strength Vault',
    capacity: 14,
    booked: 11,
    intensity: 'Tinggi',
  },
  {
    id: 'mon-cnd-1830',
    title: 'Metabolic Engine 40M',
    discipline: 'Conditioning',
    day: 'Senin',
    time: '18:30',
    durationMin: 50,
    coach: 'Dira Maheswari',
    zone: 'Conditioning Turf',
    capacity: 16,
    booked: 14,
    intensity: 'Sangat Tinggi',
  },
  {
    id: 'tue-rec-0730',
    title: 'Contrast Plunge & Breathwork',
    discipline: 'Recovery',
    day: 'Selasa',
    time: '07:30',
    durationMin: 45,
    coach: 'Nadia Kusuma',
    zone: 'Thermal Suite',
    capacity: 10,
    booked: 7,
    intensity: 'Pemulihan',
  },
  {
    id: 'wed-str-1900',
    title: 'Posterior Chain & Deadlift Lab',
    discipline: 'Strength',
    day: 'Rabu',
    time: '19:00',
    durationMin: 60,
    coach: 'Raka Pratama',
    zone: 'Strength Vault',
    capacity: 14,
    booked: 14,
    intensity: 'Tinggi',
  },
  {
    id: 'thu-cnd-0630',
    title: 'HYROX Simulation & Sled',
    discipline: 'Conditioning',
    day: 'Kamis',
    time: '06:30',
    durationMin: 55,
    coach: 'Bima Santoso',
    zone: 'Conditioning Turf',
    capacity: 16,
    booked: 12,
    intensity: 'Sangat Tinggi',
  },
  {
    id: 'fri-str-1730',
    title: 'Upper Velocity & Structural',
    discipline: 'Strength',
    day: 'Jumat',
    time: '17:30',
    durationMin: 60,
    coach: 'Dira Maheswari',
    zone: 'Strength Vault',
    capacity: 14,
    booked: 9,
    intensity: 'Menengah–Tinggi',
  },
  {
    id: 'sat-rec-0900',
    title: 'Mobility Flow & Cold Reset',
    discipline: 'Recovery',
    day: 'Sabtu',
    time: '09:00',
    durationMin: 50,
    coach: 'Nadia Kusuma',
    zone: 'Thermal Suite',
    capacity: 12,
    booked: 8,
    intensity: 'Pemulihan',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'foundation',
    name: 'Foundation',
    tagline: 'Akses penuh arena kekuatan dan lintasan pengondisian.',
    monthlyPriceIdr: 2200000,
    featured: false,
    accessScope: '05:00 – 22:30 WIB · 7 Hari',
    features: [
      'Akses tak terbatas Strength Vault & Conditioning Turf',
      'Evaluasi biomekanik awal saat bergabung (60 menit)',
      'Aplikasi pelacak beban dan jadwal sesi mandiri',
      'Loker pribadi, handuk dingin, dan fasilitas mandi premium',
    ],
  },
  {
    id: 'performance',
    name: 'Performance',
    tagline: 'Program terarah dengan kelas kelompok kecil dan terapi termal.',
    monthlyPriceIdr: 3400000,
    featured: true,
    accessScope: 'Akses Semua Zona + Thermal Suite',
    features: [
      'Semua manfaat paket Foundation tanpa batas waktu',
      '12 sesi kelas terpandu per bulan (Strength & HYROX)',
      'Akses harian Thermal Recovery Suite (4°C Plunge & 92°C Sauna)',
      'Pembaruan program periodisasi latihan setiap 6 minggu',
    ],
  },
  {
    id: 'apex',
    name: 'Apex Lab',
    tagline: 'Pendampingan 1-on-1 dan diagnostik laboratorium penuh.',
    monthlyPriceIdr: 5800000,
    featured: false,
    accessScope: 'Prioritas Penuh + Lab Diagnostik',
    features: [
      'Akses tak terbatas semua zona, kelas, dan Thermal Suite',
      '4 sesi privat 1-on-1 bersama Direktur atau Pelatih Senior',
      'Tes VO2 Max, Dual Force-Plate, dan pemindaian tubuh kuartalan',
      'Loker permanen pribadi dan layanan laundry perlengkapan latihan',
    ],
  },
];

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '+24%',
    label: 'Peningkatan Kekuatan Relatif',
    context: 'Rata-rata kenaikan 1RM anggota aktif dalam 16 minggu periodisasi.',
  },
  {
    value: '-38 dtk',
    label: 'Pemulihan Detak Jantung',
    context: 'Penurunan waktu pemulihan HRR pasca-interval setelah 8 minggu protokol termal.',
  },
  {
    value: '94%',
    label: 'Retensi Konsistensi Latihan',
    context: 'Anggota mempertahankan minimal 3 sesi per minggu sepanjang tahun 2026.',
  },
];

export const ATHLETE_TESTIMONIALS: AthleteTestimonial[] = [
  {
    name: 'Hendrawan Putra',
    role: 'Arsitek Prinsipal',
    organization: 'Studio Ruang Jakarta',
    outcome: 'Deadlift 120 kg ke 185 kg · Nyeri punggung bawah hilang dalam 4 bulan',
    quote:
      'Sebelumnya saya sering cedera di gym konvensional karena latihan tanpa struktur. Di ARKA, evaluasi force-plate langsung mengungkap ketimpangan pinggul saya dan programnya mengubah postur kerja saya sepenuhnya.',
  },
  {
    name: 'Clarissa Tanuwijaya',
    role: 'Finisher HYROX Pro & Eksekutif Teknologi',
    organization: 'Komunitas Lari Senayan',
    outcome: 'Waktu lari 10K turun 6 menit 15 detik dalam satu siklus 12 minggu',
    quote:
      'Perpaduan lintasan sprint 40 meter dan ruang pemulihan basalt 4°C membuat sesi latihan pagi sebelum jam kantor terasa efisien dan terukur.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const CLUB_INFO = {
  name: 'ARKA Performance Club',
  streetAddress: 'District 8, Lot 28 SCBD',
  locality: 'Jakarta Selatan',
  region: 'DKI Jakarta',
  postalCode: '12190',
  country: 'ID',
  // Approximate SCBD District 8 coordinates; replace with the exact pin before launch.
  latitude: -6.2262,
  longitude: 106.8083,
  opens: '05:00',
  closes: '22:30',
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Di mana lokasi ARKA Performance Club?',
    answer:
      'ARKA berada di District 8, Lot 28 SCBD, Jakarta Selatan 12190, dengan arena latihan seluas 2.400 m².',
  },
  {
    question: 'Jam berapa ARKA buka?',
    answer: 'ARKA buka setiap hari, Senin sampai Minggu, pukul 05:00 – 22:30 WIB.',
  },
  {
    question: 'Berapa biaya keanggotaan ARKA?',
    answer:
      'Paket Foundation mulai Rp2.200.000 per bulan, Performance Rp3.400.000 per bulan, dan Apex Lab Rp5.800.000 per bulan. Pembayaran tahunan hemat 20%.',
  },
  {
    question: 'Apakah ada uji coba gratis sebelum menjadi anggota?',
    answer:
      'Ya. Uji coba gratis berupa satu hari akses arena lengkap, orientasi 45 menit, dan pemetaan kekuatan awal bersama pelatih, tanpa kewajiban kontrak.',
  },
  {
    question: 'Fasilitas apa saja yang tersedia di ARKA?',
    answer:
      'Strength Vault dengan 18 rak Eleiko, Conditioning Turf dengan lintasan sprint 40 meter, Thermal Recovery Suite dengan cold plunge 4°C dan sauna 92°C, serta Biomechanics & VO2 Lab dengan dual force-plate.',
  },
];
