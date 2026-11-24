export const title = 'SR12 — Skincare Herbal BPOM dari Pesisir Selatan'
export const description =
  'Kenali SR12, skincare herbal dari Pesisir Selatan. Lihat pilihan produk, info BPOM per produk, cara order, dan chat via WhatsApp.'

export const whatsappMessage =
  'Halo, saya tertarik dengan produk SR12. Bisa info harga & cara order?'
export const whatsappUrl = `https://wa.me/6285111047670?text=${encodeURIComponent(whatsappMessage)}`
export const registrationNote =
  'Nomor terdaftar bukan klaim khasiat; hasil perawatan berbeda pada setiap orang.'

export const products = [
  {
    id: 'massage-oil-bulus',
    name: 'SR12 MASSAGE OIL BULUS',
    category: 'Minyak perawatan',
    permit: 'NA18200103982',
    halal: '00150077530616',
    verification:
      'Nomor dari lembar fakta. Tidak ditemukan pada pencarian BPOM 24 November 2026; belum menjadi konfirmasi pendaftaran aktif.',
    halalVerification:
      'Nomor halal dari lembar fakta tidak ditemukan pada pencarian BPJPH 24 November 2026; statusnya perlu dikonfirmasi.',
    source: 'https://drive.google.com/file/d/1Ozy5DtrERjN3OfBIzAtUELbQ3EmX9e2C/view',
    summary:
      'SR12 MASSAGE OIL BULUS — minyak perawatan membantu merawat kulit agar terasa lebih nyaman.',
    benefits: [
      'membantu merawat kulit agar terasa lebih nyaman',
      'membantu melengkapi perawatan agar kulit tampak terawat',
      'membantu menemani rutinitas pijat agar terasa lebih nyaman',
    ],
  },
  {
    id: 'gomilku',
    name: 'SR12 GOMILKU',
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
    name: 'SR12 SKINCARE Acne Cream',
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
    answer: `Pilih produk, lalu chat kami sebagai Reseller melalui WhatsApp +6285111047670. Pesan awal yang tersedia: “${whatsappMessage}” Kami akan membantu memberi info harga dan cara order sebelum Anda memutuskan memesan.`,
  },
] as const

export const trust = [
  {
    label: 'Nomor izin edar',
    text: 'Lihat nomor per produk. Pendaftaran bukan jaminan khasiat.',
    source: 'Database BPOM',
    url: 'https://cekbpom.pom.go.id',
  },
  {
    label: 'Sertifikat halal',
    text: 'Acuan per produk, bukan klaim halal untuk seluruh pilihan SR12.',
    source: 'Database BPJPH',
    url: 'https://bpjph.halal.go.id/cari/sertifikat',
  },
  {
    label: 'Jaringan Mitra',
    text: 'Puluhan ribu Mitra disebut dalam keterangan SR12 pada 2024; bukan jumlah terkini.',
    source: 'JPNN · 23 Februari 2024',
    url: 'https://www.jpnn.com/news/ikhtiar-sr12-skincare-ajak-masyarakat-berpenghasilan-miliaran-rupiah',
  },
  {
    label: 'Perjalanan SR12',
    text: 'Didirikan 2015, produk pertama 2016. Tiga pabrik disebut dalam liputan 2019.',
    source: 'Kontan · 4 Agustus 2019',
    url: 'https://peluangusaha.kontan.co.id/news/kisah-toni-firmansyah-mewujudkan-keinginan-jadi-pengusaha-sukses-beromzet-miliaran-1',
  },
] as const
