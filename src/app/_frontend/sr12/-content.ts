export const title = 'SR12 — Skincare Herbal untuk Perawatan Kulit'
export const description =
  'Kenali SR12, skincare herbal untuk perawatan kulit dan tubuh. Temukan produk SR12 yang membantu merawat kulit agar tampak lebih terawat. Chat via WhatsApp.'

export const whatsappMessage =
  'Halo, saya tertarik dengan produk SR12. Bisa info harga & cara order?'
export const whatsappUrl = `https://wa.me/6285111047670?text=${encodeURIComponent(whatsappMessage)}`

export const products = [
  {
    id: 'facial-wash-green-tea',
    name: 'Facial Wash Green Tea',
    image: '/sr12-assets/facial-wash-green-tea-265.avif',
    imageSrcSet: undefined,
    imageWidth: 265,
    imageHeight: 970,
    category: 'Pembersih wajah',
    permit: null,
    halal: null,
    verification: 'Nomor izin edar belum tersedia.',
    halalVerification: 'Nomor sertifikat halal belum tersedia.',
    source: '',
    summary: 'Facial Wash Green Tea — pembersih wajah.',
    benefits: [],
  },
  {
    id: 'gomilku',
    name: 'Gomilku',
    image: '/sr12-assets/gomilku-500.avif',
    imageSrcSet: '/sr12-assets/gomilku-320.avif 320w, /sr12-assets/gomilku-500.avif 500w',
    imageWidth: 500,
    imageHeight: 500,
    category: 'Minuman',
    permit: 'MD 800911109616; MD 800911114616; MD 800911111616',
    halal: 'DIY-12040001620722',
    verification:
      'Ketiga nomor izin edar ditemukan berstatus berlaku di BPOM pada 24 November 2026.',
    halalVerification:
      'Nomor halal dari lembar fakta tidak ditemukan pada pencarian BPJPH 24 November 2026; statusnya perlu dikonfirmasi.',
    source: 'https://drive.google.com/file/d/10_b1wERaHwXZGaqU1lc1KiwqOng2oH6j/view',
    summary:
      'SR12 GOMILKU — minuman membantu merawat rutinitas harian agar waktu jeda terasa lebih nyaman.',
    benefits: [
      'membantu menemani waktu jeda agar terasa lebih nyaman',
      'membantu melengkapi rutinitas harian agar terasa lebih teratur',
      'membantu menemani momen santai agar terasa lebih menyenangkan',
    ],
  },
  {
    id: 'acne-cream',
    name: 'Acne Cream',
    image: '/sr12-assets/acne-cream-970.avif',
    imageSrcSet:
      '/sr12-assets/acne-cream-480.avif 480w, /sr12-assets/acne-cream-800.avif 800w, /sr12-assets/acne-cream-970.avif 970w',
    imageWidth: 970,
    imageHeight: 970,
    category: 'Krim perawatan wajah',
    permit: 'NA18220112083',
    halal: 'ID32110004846360223',
    verification: 'Nomor izin edar ditemukan berstatus berlaku di BPOM pada 24 November 2026.',
    halalVerification: 'Nama produk dan nomor sertifikat ditemukan di BPJPH pada 24 November 2026.',
    source: 'https://drive.google.com/file/d/19DDq8aGBVDKmzw8iFp7jClaD9NQOSwvI/view',
    summary:
      'SR12 SKINCARE Acne Cream — krim wajah membantu merawat kulit agar tampak lebih terawat.',
    benefits: [
      'membantu merawat wajah agar tampak lebih terawat',
      'membantu melengkapi rutinitas agar kulit terasa nyaman',
      'membantu menjaga perawatan agar wajah tampak segar',
    ],
  },
] as const

export const faqs = [
  {
    id: 'bpom',
    question: 'Apakah produk SR12 sudah terdaftar di BPOM?',
    answer:
      'Sebagian besar produk SR12 telah terdaftar resmi di BPOM dengan nomor izin edar yang berbeda di tiap kemasan. Anda dapat mencocokkan nama serta nomor tersebut langsung di situs Cek BPOM, atau tanyakan kepada kami sebelum memesan.',
  },
  {
    id: 'halal',
    question: 'Apakah semua produk SR12 bersertifikat halal?',
    answer:
      'Status sertifikasi halal dicantumkan secara spesifik pada masing-masing halaman produk sesuai data yang telah terverifikasi di database BPJPH. Untuk produk yang status sertifikatnya masih dalam proses pembaruan atau belum tercantum di sistem BPJPH, kami tidak mengklaimnya secara sepihak. Anda bisa mengecek nomor sertifikatnya langsung di situs BPJPH atau berkonsultasi dengan kami untuk memilih produk yang sesuai kebutuhan Anda.',
  },
  {
    id: 'order',
    question: 'Bagaimana cara memesan produk SR12 di sini?',
    answer: `Pilih produk yang Anda inginkan, lalu klik tombol konsultasi untuk terhubung langsung ke WhatsApp resmi kami di +6285111047670 (dengan format pesan otomatis: “${whatsappMessage}”). Anda bebas menanyakan detail harga, ketersediaan stok, maupun kecocokan produk terlebih dahulu tanpa harus langsung membeli.`,
  },
] as const

export const trust = [
  {
    label: 'Terdaftar di BPOM',
    image: '/sr12-assets/bpom-logo.avif',
    text: 'Seluruh rangkaian SR12 telah lulus uji keamanan dan memiliki izin edar resmi.',
    source: 'Cek di BPOM',
    url: 'https://cekbpom.pom.go.id',
  },
  {
    label: 'Bersertifikat Halal',
    image: '/sr12-assets/halal-logo.svg',
    text: 'Diproduksi sesuai standar kehalalan yang teruji untuk ketenangan pemakaian harian.',
    source: 'Cek di BPJPH',
    url: 'https://bpjph.halal.go.id/cari/sertifikat',
  },
] as const
