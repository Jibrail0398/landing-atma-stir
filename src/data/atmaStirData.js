export const WHATSAPP_NUMBER = '6281574346369';
export const WHATSAPP_DISPLAY = '+62 815-7434-6369';

export const buildWhatsAppUrl = (message) => {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
};

export const NAV_LINKS = [
  { id: 'hero', label: 'Beranda', href: '#hero' },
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

export const PRICING_MANUAL = [
  {
    id: 'manual-pemula',
    category: 'Manual',
    name: 'Manual Pemula',
    sessions: '6x Pertemuan',
    duration: '60 Menit / Sesi',
    price: 'Rp 550.000',
    badge: 'Cocok untuk Melancarkan',
    popular: false,
    description: 'Ideal bagi yang sudah pernah pegang stir dan ingin lebih mantap di jalan raya Karawang.',
    features: [
      'Privat 1 siswa 1 instruktur',
      'Penguasaan kopling & setengah kopling',
      'Latihan tanjakan & parkir mundur',
      'Unit mobil Manual ber-AC & dual pedal',
    ],
  },
  {
    id: 'manual-lancar',
    category: 'Manual',
    name: 'Manual Lancar',
    sessions: '10x Pertemuan',
    duration: '60 Menit / Sesi',
    price: 'Rp 850.000',
    badge: 'Paling Diminati',
    popular: true,
    description: 'Program favorit dari nol sampai berani menyetir mandiri di jalan protokol dan area parkir ramai.',
    features: [
      'Belajar dari nol (tanpa pengalaman)',
      'Simulasi macet, tanjakan & putar balik',
      'Teknik parkir paralel & seri presisi',
      'Jadwal fleksibel pagi hingga sore',
    ],
  },
  {
    id: 'manual-mahir',
    category: 'Manual',
    name: 'Manual Mahir + SIM',
    sessions: '14x Pertemuan',
    duration: '60 Menit / Sesi',
    price: 'Rp 1.250.000',
    badge: 'Paket Lengkap',
    popular: false,
    description: 'Pendampingan menyeluruh sampai benar-benar mahir menghadapi berbagai medan dan rute padat.',
    features: [
      'Semua materi Paket Manual Lancar',
      'Latihan rute luar kota & jalan sempit',
      'Pendampingan konsultasi pengurusan SIM A',
      'Prioritas pilih jadwal & instruktur',
    ],
  },
];

export const PRICING_MATIC = [
  {
    id: 'matic-pemula',
    category: 'Matic',
    name: 'Matic Pemula',
    sessions: '6x Pertemuan',
    duration: '60 Menit / Sesi',
    price: 'Rp 650.000',
    badge: 'Cepat Adaptasi',
    popular: false,
    description: 'Fokus pada kontrol gas-rem halus, feeling bodi mobil, dan percaya diri di jalanan kota.',
    features: [
      'Privat 1 siswa 1 instruktur',
      'Pengenalan tuas P-R-N-D-L secara tepat',
      'Feeling jarak aman & belokan sempit',
      'Unit mobil Matic modern ber-AC & dual pedal',
    ],
  },
  {
    id: 'matic-lancar',
    category: 'Matic',
    name: 'Matic Lancar',
    sessions: '10x Pertemuan',
    duration: '60 Menit / Sesi',
    price: 'Rp 980.000',
    badge: 'Favorit Pemula',
    popular: true,
    description: 'Pilihan terpopuler untuk pemula total agar cepat lancar menyetir mobil Matic ke kantor atau kampus.',
    features: [
      'Belajar dari nol sampai mandiri',
      'Latihan jalan padat, perempatan & bundaran',
      'Parkir mal, parkir paralel & mundur spion',
      'Jadwal fleksibel menyesuaikan aktivitas',
    ],
  },
  {
    id: 'matic-mahir',
    category: 'Matic',
    name: 'Matic Mahir + SIM',
    sessions: '14x Pertemuan',
    duration: '60 Menit / Sesi',
    price: 'Rp 1.450.000',
    badge: 'Paling Komplit',
    popular: false,
    description: 'Latihan intensif rute padat, tanjakan curam, hingga kesiapan berkendara harian jarak jauh.',
    features: [
      'Semua materi Paket Matic Lancar',
      'Teknik defensive driving & antisipasi blindspot',
      'Pendampingan konsultasi pengurusan SIM A',
      'Prioritas pilih jadwal & unit terbaru',
    ],
  },
];

export const ALL_PACKAGES = [...PRICING_MANUAL, ...PRICING_MATIC];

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
