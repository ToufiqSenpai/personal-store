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
    image: '/sr12-assets/facial-wash-green-tea.png',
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
    image: '/sr12-assets/gomilku.png',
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
    image: '/sr12-assets/acne-cream.png',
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
    question: 'Apakah produk SR12 sudah terdaftar BPOM?',
    answer:
      'Nomor izin edar berbeda untuk setiap produk. Pada pencarian BPOM 24 November 2026, nomor Acne Cream dan tiga nomor Gomilku ditemukan berstatus berlaku; nomor Massage Oil Bulus dari lembar fakta tidak ditemukan, sehingga pendaftaran aktifnya belum terkonfirmasi. Jenis pendaftaran kosmetik dan pangan tidak sama; cocokkan nama serta nomor produk di database BPOM. Nomor terdaftar bukan klaim khasiat; hasil perawatan berbeda pada setiap orang.',
  },
  {
    id: 'halal',
    question: 'Apakah produk SR12 bersertifikat halal?',
    answer:
      'Tidak setiap produk SR12 memiliki sertifikat halal. Nomor dari lembar fakta dicantumkan per produk. Pada pencarian BPJPH 24 November 2026, Acne Cream ditemukan dengan nomor sertifikat yang tercantum; nomor Massage Oil Bulus dan Gomilku tidak ditemukan dan perlu dikonfirmasi. Ini bukan klaim halal untuk seluruh produk SR12. Cocokkan produk dan sertifikatnya di database BPJPH; sertifikasi halal bukan klaim khasiat.',
  },
  {
    id: 'order',
    question: 'Bagaimana cara order SR12?',
    answer: `Pilih produk, lalu chat kami sebagai reseller melalui WhatsApp +6285111047670. Pesan awal yang tersedia: “${whatsappMessage}” Kami akan membantu memberi info harga dan cara order sebelum Anda memutuskan memesan.`,
  },
] as const

export const trust = [
  {
    label: 'Terdaftar di BPOM',
    image: '/sr12-assets/bpom-logo.png',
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
