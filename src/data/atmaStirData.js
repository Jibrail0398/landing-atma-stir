export const WHATSAPP_NUMBER = '6281574346369';
export const WHATSAPP_DISPLAY = '+62 815-7434-6369';

export const buildWhatsAppUrl = (message) => {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
};

export const NAV_LINKS = [
  { id: 'hero', label: 'Beranda', href: '#hero' },
  { id: 'keunggulan', label: 'Keunggulan', href: '#keunggulan' },
  { id: 'harga', label: 'Harga', href: '#harga' },
  { id: 'review', label: 'Review Cabang', href: '#review' },
  { id: 'kontak', label: 'Kontak', href: '#kontak' },
];

export const HERO_HIGHLIGHTS = [
  {
    value: '3 Cabang',
    label: 'Strategis di Karawang',
  },
  {
    value: 'Dual Pedal',
    label: 'Rem pengaman di sisi instruktur',
  },
  {
    value: 'Privat 1-on-1',
    label: '1 mobil khusus 1 siswa',
  },
];

export const FALLBACK_PACKETS = [
  {
    id: 4,
    name: 'Paket Dasar 5 Jam Matic',
    training_quota: 5,
    price: 550000,
    car_type: 'matic',
    best_seller: false,
  },
  {
    id: 5,
    name: 'Paket Reguler 10 Jam Matic',
    training_quota: 10,
    price: 850000,
    car_type: 'matic',
    best_seller: true,
  },
  {
    id: 6,
    name: 'Paket Mahir 12 Jam Matic',
    training_quota: 12,
    price: 1050000,
    car_type: 'matic',
    best_seller: false,
  },
  {
    id: 1,
    name: 'Paket Dasar 5 Jam Manual',
    training_quota: 5,
    price: 450000,
    car_type: 'manual',
    best_seller: false,
  },
  {
    id: 2,
    name: 'Paket Reguler 10 Jam Manual',
    training_quota: 10,
    price: 750000,
    car_type: 'manual',
    best_seller: true,
  },
  {
    id: 3,
    name: 'Paket Mahir 12 Jam Manual',
    training_quota: 12,
    price: 900000,
    car_type: 'manual',
    best_seller: false,
  },
];

export const WHY_ATMA_FEATURES = [
  {
    id: 'modern-fleet',
    icon: 'car',
    title: 'Unit Mobil Modern & AC Dingin',
    description:
      'Semua sesi menggunakan armada terawat, bersih, dan ber-AC sejuk agar Anda fokus berlatih dengan nyaman sepanjang rute.',
  },
  {
    id: 'zero-to-confident',
    icon: 'compass',
    title: 'Belajar dari Nol Sampai Mahir Mandiri',
    description:
      'Kurikulum bertahap dari pengenalan dasar kabin hingga berani mengemudi sendiri di jalan raya dengan percaya diri penuh.',
  },
  {
    id: 'real-traffic-parking',
    icon: 'route',
    title: 'Latihan Parkir, Jalan Padat & Putar Balik',
    description:
      'Terjun langsung menguasai teknik parkir presisi, menghadapi kemacetan, tanjakan, dan manuver putar balik di medan nyata.',
  },
  {
    id: 'flexible-schedule',
    icon: 'calendar',
    title: 'Jadwal Latihan Fleksibel',
    description:
      'Atur waktu belajar sesuai rutinitas kuliah, kerja, atau aktivitas harian Anda dari pagi hingga sore setiap hari.',
  },
  {
    id: 'safety-sop',
    icon: 'shield',
    title: 'SOP Keamanan Berkendara Terjamin',
    description:
      'Setiap sesi mengikuti standar keselamatan berkendara dan pengecekan kendaraan rutin sebelum mobil melaju ke jalan raya.',
  },
  {
    id: 'dual-pedal',
    icon: 'pedals',
    title: 'Sistem Pengaman Dua Pedal',
    description:
      'Dilengkapi rem dan kontrol pengaman ganda di sisi instruktur sehingga kondisi darurat dapat langsung diantisipasi dengan tenang.',
  },
  {
    id: 'experienced-instructor',
    icon: 'instructor',
    title: 'Instruktur Sabar & Berpengalaman',
    description:
      'Pendampingan privat 1-on-1 oleh pelatih ramah yang siap membimbing tanpa tekanan hingga feeling berkendara Anda matang.',
  },
];

/**
 * Format a numeric Rupiah amount using deterministic dot thousand separators.
 * @param {number} amount
 * @returns {string}
 */
export const formatRupiah = (amount) => {
  const numeric = Number(amount);
  const safeAmount = Number.isFinite(numeric) ? Math.max(0, Math.round(numeric)) : 0;
  return `Rp ${safeAmount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
};

/**
 * Format training quota hours into an Indonesian label.
 * @param {number} hours
 * @returns {string}
 */
export const formatTrainingQuota = (hours) => {
  const numeric = Number(hours);
  const safeHours = Number.isFinite(numeric) && numeric > 0 ? Math.round(numeric) : 0;
  return `${safeHours} Jam Latihan`;
};

/**
 * Format API car_type ('manual' | 'matic') into a display label.
 * @param {string} carType
 * @returns {string}
 */
export const formatCarTypeLabel = (carType) => {
  const normalized = typeof carType === 'string' ? carType.trim().toLowerCase() : '';
  if (normalized === 'manual') return 'Manual';
  if (normalized === 'matic') return 'Matic';
  return '';
};

const toFiniteNumber = (val) => {
  if (typeof val === 'number') {
    return Number.isFinite(val) ? val : NaN;
  }
  if (typeof val === 'string' && val.trim() !== '') {
    const parsed = Number(val);
    return Number.isFinite(parsed) ? parsed : NaN;
  }
  return NaN;
};

/**
 * Validate and normalize `{ data: [...] }` from GET /api/packets.
 * Returns null if the payload is malformed or yields no valid packets.
 * @param {unknown} payload
 * @returns {Array<{id: number, name: string, training_quota: number, price: number, car_type: 'manual' | 'matic', best_seller: boolean}> | null}
 */
export const normalizePacketsResponse = (payload) => {
  if (!payload || typeof payload !== 'object' || !Array.isArray(payload.data) || payload.data.length === 0) {
    return null;
  }

  const normalized = [];

  for (const item of payload.data) {
    if (!item || typeof item !== 'object') continue;

    const id = toFiniteNumber(item.id);
    const name = typeof item.name === 'string' ? item.name.trim() : '';
    const trainingQuota = toFiniteNumber(item.training_quota);
    const price = toFiniteNumber(item.price);
    const carType =
      typeof item.car_type === 'string' ? item.car_type.trim().toLowerCase() : '';
    const bestSeller =
      item.best_seller === true ||
      item.best_seller === 1 ||
      item.best_seller === '1' ||
      item.best_seller === 'true';

    if (
      !Number.isFinite(id) ||
      !name ||
      !Number.isFinite(trainingQuota) ||
      trainingQuota <= 0 ||
      !Number.isFinite(price) ||
      price < 0 ||
      (carType !== 'manual' && carType !== 'matic')
    ) {
      continue;
    }

    normalized.push({
      id,
      name,
      training_quota: trainingQuota,
      price,
      car_type: carType,
      best_seller: bestSeller,
    });
  }

  return normalized.length > 0 ? normalized : null;
};

export const BRANCHES = [
  {
    id: 'galuh-mas',
    name: 'Cabang Galuh Mas',
    shortName: 'Galuh Mas',
    area: 'Kawasan Galuh Mas, Telukjambe Timur, Karawang',
    hours: 'Setiap Hari, 07.00 – 17.00 WIB',
    status: 'Instruktur Tersedia',
    rating: 4.9,
    reviewCount: 142,
    mapsUrl:
      'https://www.google.com/maps/search/Atma+stir/@-6.3026635,107.3400307,14z?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
    highlight: 'Akses jalan lebar & area parkir luas cocok untuk latihan pemula hari pertama.',
    reviews: [
      {
        id: 'gm-1',
        author: 'Nadia Putri',
        role: 'Paket Matic Lancar',
        rating: 5,
        date: '2 minggu lalu',
        comment:
          'Awalnya takut banget pegang stir, tapi instruktur di Galuh Mas sabar banget dan nggak pernah marah. Pertemuan ke-5 sudah berani bawa ke jalan raya sekitar Telukjambe.',
      },
      {
        id: 'gm-2',
        author: 'Rizky Pratama',
        role: 'Paket Manual Lancar',
        rating: 5,
        date: '1 bulan lalu',
        comment:
          'Mobilnya bersih, AC dingin, koplingnya empuk jadi gampang dipahami. Latihan parkir di area Galuh Mas sangat membantu buat kebiasaan parkir di mal.',
      },
      {
        id: 'gm-3',
        author: 'Dewi Anggraini',
        role: 'Paket Matic Mahir',
        rating: 5,
        date: '1 bulan lalu',
        comment:
          'Jadwal fleksibel banget bisa ambil pagi sebelum kerja. Penjelasan soal patokan spion dan jarak bodi mobil jelas dan gampang diingat.',
      },
    ],
  },
  {
    id: 'margasari',
    name: 'Cabang Margasari',
    shortName: 'Margasari',
    area: 'Jl. Raya Margasari, Karawang Timur',
    hours: 'Setiap Hari, 07.00 – 17.00 WIB',
    status: 'Slot Sore Tersedia',
    rating: 4.9,
    reviewCount: 118,
    mapsUrl:
      'https://www.google.com/maps/place/Kursus+Atma+Stir/@-6.3253958,107.2748043,14z/data=!4m10!1m2!2m1!1sAtma+stir!3m6!1s0x2e6977a8f384bbd1:0x9e99e8d3a4d49847!8m2!3d-6.3141251!4d107.3342006!15sCglBdG1hIHN0aXJaCyIJYXRtYSBzdGlykgEOZHJpdmluZ19zY2hvb2yaAURDaTlEUVVsUlFVTnZaRU5vZEhsalJqbHZUMjEwV1Zsc1dqTmxSV3hUVlRCS2MxTXdiSEpOTVdSWFZWZHdXRlJyUlJBQuABAPoBBAgAED4!16s%2Fg%2F11fxb3_yvh?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
    highlight: 'Dekat jalur Karawang Timur dengan variasi rute perkotaan dan tanjakan realistis.',
    reviews: [
      {
        id: 'mg-1',
        author: 'Hendri Gunawan',
        role: 'Paket Manual Lancar',
        rating: 5,
        date: '3 minggu lalu',
        comment:
          'Rute latihan di sekitar Margasari pas banget buat melatih mental di jalan raya. Diajarin teknik setengah kopling di tanjakan sampai benar-benar hafal.',
      },
      {
        id: 'mg-2',
        author: 'Siti Rahmawati',
        role: 'Paket Matic Pemula',
        rating: 5,
        date: '1 bulan lalu',
        comment:
          'Pelayanan admin ramah, fast response lewat WhatsApp. Instrukturnya tenang jadi saya sebagai ibu rumah tangga nggak grogi waktu latihan.',
      },
      {
        id: 'mg-3',
        author: 'Bagas Saputra',
        role: 'Paket Manual Mahir',
        rating: 5,
        date: '2 bulan lalu',
        comment:
          'Belajar dari nol sama sekali, sekarang sudah lancar bawa mobil keluarga sendiri. Recommended banget untuk warga Karawang Timur.',
      },
    ],
  },
  {
    id: 'wirasaba',
    name: 'Cabang Wirasaba',
    shortName: 'Wirasaba',
    area: 'Jl. Wirasaba, Adiarsa Timur, Karawang',
    hours: 'Setiap Hari, 07.00 – 17.00 WIB',
    status: 'Instruktur Tersedia',
    rating: 4.8,
    reviewCount: 96,
    mapsUrl:
      'https://www.google.com/maps/place/Atma+Stir/@-6.3253958,107.2748043,14z/data=!4m10!1m2!2m1!1sAtma+stir!3m6!1s0x2e697765d770ceb5:0x3cf5f79672d3e700!8m2!3d-6.3253958!4d107.3129131!15sCglBdG1hIHN0aXKSAQ5kcml2aW5nX3NjaG9vbOABAA!16s%2Fg%2F11g2wlcf6b?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
    highlight: 'Lokasi sentral dekat pusat kota Karawang, mudah dijangkau dari Adiarsa & Johar.',
    reviews: [
      {
        id: 'wr-1',
        author: 'Fajar Nugroho',
        role: 'Paket Manual Lancar',
        rating: 5,
        date: '1 minggu lalu',
        comment:
          'Lokasi gampang dicari, instruktur tepat waktu dan materinya terstruktur dari hari pertama sampai hari terakhir. Tidak asal jalan doang.',
      },
      {
        id: 'wr-2',
        author: 'Lestari Wulandari',
        role: 'Paket Matic Lancar',
        rating: 5,
        date: '3 minggu lalu',
        comment:
          'Suka banget karena 1 mobil cuma 1 siswa, jadi fokus penuh. Setelah lulus kursus di Wirasaba langsung percaya diri nyetir ke tempat kerja.',
      },
      {
        id: 'wr-3',
        author: 'Dimas Kurniawan',
        role: 'Paket Manual Pemula',
        rating: 4.5,
        date: '2 bulan lalu',
        comment:
          'Cocok buat yang butuh pemantapan parkir dan jalan sempit. Instrukturnya detail kasih koreksi posisi tangan di stir dan sudut belok.',
      },
    ],
  },
];
