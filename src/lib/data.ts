import type { SkinProblem, Doctor, Article, Testimonial, BeforeAfterCase } from "@/types";

const ba = (id: string, caption: string, seed: string): BeforeAfterCase => ({
  id,
  caption,
  before: `https://picsum.photos/seed/${seed}-before/600/750`,
  after: `https://picsum.photos/seed/${seed}-after/600/750`,
});

export const skinProblems: SkinProblem[] = [
  {
    id: "anti-aging",
    title: "Anti-Aging",
    titleId: "Anti-Penuaan",
    icon: "◇",
    description: "Kerutan, garis halus, dan kulit kendur akibat penuaan atau paparan lingkungan.",
    longDescription:
      "Program anti-aging kami dirancang untuk memperlambat tanda-tanda penuaan dan mengembalikan kekencangan kulit. Kombinasi treatment non-invasif dan injeksi presisi membantu kulit tampak lebih muda, kencang, dan bercahaya.",
    beforeAfter: [
      ba("aa-1", "6 minggu pasca HIFU Lifting", "antiaging1"),
      ba("aa-2", "3 sesi Botox area glabella", "antiaging2"),
      ba("aa-3", "12 minggu Microneedling RF", "antiaging3"),
    ],
    treatments: [
      {
        id: "botox",
        name: "Botox & Filler",
        description: "Relaksasi otot wajah & volume restorasi untuk kerutan ekspresi dan kontur.",
        duration: "30 menit",
        price: 2500000,
        priceDisplay: "Mulai Rp 2.500.000",
        benefits: ["Tampak muda", "Natural look", "Efek 6–12 bulan"],
      },
      {
        id: "hifu",
        name: "HIFU Lifting",
        description: "High Intensity Focused Ultrasound untuk mengencangkan kulit tanpa operasi.",
        duration: "60 menit",
        price: 3500000,
        priceDisplay: "Rp 3.500.000",
        benefits: ["Non-surgical", "Stimulasi kolagen", "Efek tahan lama"],
      },
      {
        id: "microneedling-rf-aging",
        name: "Microneedling RF",
        description: "Kombinasi microneedling + radiofrequency untuk regenerasi dermis dalam.",
        duration: "60 menit",
        price: 1200000,
        priceDisplay: "Rp 1.200.000",
        benefits: ["Kulit kencang", "Tekstur halus", "Kolagen baru"],
      },
    ],
  },
  {
    id: "acne",
    title: "Acne",
    titleId: "Jerawat",
    icon: "✦",
    description: "Peradangan kulit akibat pori-pori tersumbat — dari ringan hingga cystic acne.",
    longDescription:
      "Ermedika menangani semua tipe jerawat: komedonal, papulopustular, nodular, hingga kistik. Pendekatan kami berbasis evidence — kombinasi medikamentosa dan prosedur untuk mengontrol peradangan serta mencegah bekas.",
    beforeAfter: [
      ba("ac-1", "8 sesi Acne Facial Therapy", "acne1"),
      ba("ac-2", "4 sesi Laser Acne", "acne2"),
      ba("ac-3", "Rangkaian Chemical Peel 6x", "acne3"),
    ],
    treatments: [
      {
        id: "acne-facial",
        name: "Acne Facial Therapy",
        description: "Deep cleansing + ekstraksi komedo + masker anti-inflamasi.",
        duration: "60 menit",
        price: 350000,
        priceDisplay: "Rp 350.000",
        benefits: ["Pori bersih", "Kurangi kemerahan", "Kontrol minyak"],
      },
      {
        id: "acne-laser",
        name: "Laser Acne Treatment",
        description: "Teknologi laser untuk membunuh bakteri & mempercepat penyembuhan.",
        duration: "45 menit",
        price: 750000,
        priceDisplay: "Rp 750.000",
        benefits: ["Hasil cepat", "Non-invasif", "Minimasi bekas"],
      },
      {
        id: "chemical-peel",
        name: "Chemical Peel",
        description: "Eksfoliasi kimiawi untuk mengangkat sel kulit mati & buka pori tersumbat.",
        duration: "30 menit",
        price: 450000,
        priceDisplay: "Rp 450.000",
        benefits: ["Tekstur halus", "Cerahkan kulit", "Kurangi bekas"],
      },
    ],
  },
  {
    id: "pockmarks",
    title: "Pockmarks",
    titleId: "Bopeng",
    icon: "◐",
    description: "Bekas jerawat dalam berupa bopeng, boxcar, dan rolling scar.",
    longDescription:
      "Bopeng terbentuk saat jaringan kulit kehilangan kolagen dan meninggalkan cekungan. Kami menggunakan kombinasi teknik resurfacing dan subcision untuk mengangkat permukaan kulit dan merangsang kolagen baru.",
    beforeAfter: [
      ba("pm-1", "6 sesi Microneedling RF", "pock1"),
      ba("pm-2", "Subcision + Filler kombinasi", "pock2"),
      ba("pm-3", "Laser Fractional CO2", "pock3"),
    ],
    treatments: [
      {
        id: "microneedling",
        name: "Microneedling RF",
        description: "Microneedling + radiofrequency untuk merangsang kolagen & memuluskan bopeng.",
        duration: "60 menit",
        price: 1200000,
        priceDisplay: "Rp 1.200.000",
        benefits: ["Minimasi bopeng", "Produksi kolagen", "Tekstur merata"],
      },
      {
        id: "subcision",
        name: "Subcision + Filler",
        description: "Pelepasan jaringan ikat di bawah bopeng untuk mengangkat permukaan kulit.",
        duration: "45 menit",
        price: 1800000,
        priceDisplay: "Rp 1.800.000",
        benefits: ["Bopeng terangkat", "Hasil signifikan", "Minimal downtime"],
      },
      {
        id: "fractional-co2",
        name: "Laser Fractional CO2",
        description: "Laser ablatif untuk resurfacing & pembentukan kolagen dalam.",
        duration: "45 menit",
        price: 2200000,
        priceDisplay: "Rp 2.200.000",
        benefits: ["Resurfacing kuat", "Tekstur baru", "Efek progresif"],
      },
    ],
  },
  {
    id: "face-reshaping",
    title: "Face Reshaping",
    titleId: "Pembentukan Wajah",
    icon: "◈",
    description: "Konturing rahang, dagu, hidung, dan pipi untuk proporsi wajah harmonis.",
    longDescription:
      "Lewat kombinasi botox, filler, dan thread lift, kami membantu membentuk ulang proporsi wajah dengan hasil natural. Konsultasi meliputi analisis simetri dan golden ratio untuk menentukan treatment paling sesuai.",
    beforeAfter: [
      ba("fr-1", "Filler hidung + dagu", "reshape1"),
      ba("fr-2", "Thread lift V-shape", "reshape2"),
      ba("fr-3", "Botox masseter 3 bulan", "reshape3"),
    ],
    treatments: [
      {
        id: "filler-contour",
        name: "Filler Kontur Wajah",
        description: "Dermal filler hyaluronic acid untuk hidung, dagu, dan definisi rahang.",
        duration: "45 menit",
        price: 3500000,
        priceDisplay: "Mulai Rp 3.500.000",
        benefits: ["Hasil instan", "Reversible", "Natural"],
      },
      {
        id: "thread-lift",
        name: "Thread Lift",
        description: "Benang PDO/PCL untuk mengangkat jaringan & merangsang kolagen.",
        duration: "60 menit",
        price: 5500000,
        priceDisplay: "Mulai Rp 5.500.000",
        benefits: ["V-shape", "Lifting instan", "Tahan 12–18 bulan"],
      },
      {
        id: "botox-masseter",
        name: "Botox Masseter",
        description: "Slimming otot rahang untuk wajah tirus dan proporsional.",
        duration: "20 menit",
        price: 2800000,
        priceDisplay: "Rp 2.800.000",
        benefits: ["Rahang tirus", "Non-invasif", "Efek 4–6 bulan"],
      },
    ],
  },
  {
    id: "hyperpigmentation",
    title: "Hyperpigmentation",
    titleId: "Hiperpigmentasi",
    icon: "◉",
    description: "Flek, melasma, noda hitam, dan warna kulit tidak merata.",
    longDescription:
      "Hiperpigmentasi muncul akibat produksi melanin berlebih, baik karena UV, hormon, maupun peradangan. Protokol kami kombinasikan terapi topikal, laser, dan infus brightening untuk hasil merata dan aman.",
    beforeAfter: [
      ba("hp-1", "5 sesi Laser Brightening", "pigment1"),
      ba("hp-2", "12 sesi Whitening Infusion", "pigment2"),
      ba("hp-3", "Kombinasi Peel + Laser", "pigment3"),
    ],
    treatments: [
      {
        id: "laser-brightening",
        name: "Laser Brightening",
        description: "Laser Q-Switch untuk memecah melanin berlebih & meratakan warna kulit.",
        duration: "30 menit",
        price: 900000,
        priceDisplay: "Rp 900.000",
        benefits: ["Kulit merata", "Cerah natural", "Aman semua jenis kulit"],
      },
      {
        id: "whitening-infusion",
        name: "Whitening Infusion",
        description: "Infus vitamin C + glutathione dosis tinggi untuk cerahkan dari dalam.",
        duration: "45 menit",
        price: 650000,
        priceDisplay: "Rp 650.000",
        benefits: ["Cerah merata", "Antioksidan", "Kesehatan kulit menyeluruh"],
      },
    ],
  },
  {
    id: "slimming",
    title: "Slimming",
    titleId: "Pelangsingan",
    icon: "◫",
    description: "Reduksi lemak lokal dan pembentukan tubuh tanpa operasi.",
    longDescription:
      "Program slimming kami menargetkan area spesifik — perut, paha, lengan, dagu ganda — menggunakan teknologi non-invasif seperti cryolipolysis, RF body contouring, dan injeksi lipolitik terukur.",
    beforeAfter: [
      ba("sl-1", "3 sesi Cryolipolysis perut", "slim1"),
      ba("sl-2", "RF Body Contouring paha", "slim2"),
      ba("sl-3", "Lipolitik double-chin", "slim3"),
    ],
    treatments: [
      {
        id: "cryolipolysis",
        name: "Cryolipolysis",
        description: "Pembekuan sel lemak lokal untuk eliminasi bertahap secara natural.",
        duration: "60 menit",
        price: 3200000,
        priceDisplay: "Mulai Rp 3.200.000",
        benefits: ["Non-invasif", "Tanpa downtime", "Target area spesifik"],
      },
      {
        id: "rf-body",
        name: "RF Body Contouring",
        description: "Radiofrequency untuk mengencangkan kulit & mengurangi lemak superfisial.",
        duration: "45 menit",
        price: 1500000,
        priceDisplay: "Rp 1.500.000",
        benefits: ["Kulit kencang", "Reduksi lingkar", "Tanpa operasi"],
      },
      {
        id: "lipolytic",
        name: "Injeksi Lipolitik",
        description: "Injeksi untuk melarutkan lemak lokal di area kecil (dagu, lengan).",
        duration: "20 menit",
        price: 1800000,
        priceDisplay: "Rp 1.800.000",
        benefits: ["Target presisi", "Hasil progresif", "Minimal downtime"],
      },
    ],
  },
  {
    id: "intimate-care",
    title: "Intimate Care",
    titleId: "Perawatan Intim",
    icon: "◯",
    description: "Perawatan area intim wanita untuk kesehatan, kekencangan, dan pencerahan.",
    longDescription:
      "Layanan intimate care ditangani dokter perempuan dalam ruang privasi penuh. Meliputi pencerahan, pengencangan, dan rejuvenasi area intim dengan teknologi laser dan RF khusus.",
    beforeAfter: [
      ba("ic-1", "3 sesi Intimate Whitening", "intim1"),
      ba("ic-2", "RF Intimate Tightening", "intim2"),
    ],
    treatments: [
      {
        id: "intimate-whitening",
        name: "Intimate Whitening",
        description: "Pencerahan area intim dengan laser & serum khusus yang aman.",
        duration: "45 menit",
        price: 1500000,
        priceDisplay: "Mulai Rp 1.500.000",
        benefits: ["Privasi terjaga", "Dokter perempuan", "Aman & higienis"],
      },
      {
        id: "intimate-tightening",
        name: "Intimate Tightening (RF)",
        description: "Radiofrequency untuk rejuvenasi & pengencangan area intim.",
        duration: "45 menit",
        price: 2800000,
        priceDisplay: "Rp 2.800.000",
        benefits: ["Non-invasif", "Tanpa downtime", "Efek berkelanjutan"],
      },
    ],
  },
  {
    id: "eyes",
    title: "Eyes",
    titleId: "Perawatan Mata",
    icon: "◎",
    description: "Mata panda, kantung mata, kerutan halus, dan kulit area mata kendur.",
    longDescription:
      "Area mata memiliki kulit paling tipis dan rentan menunjukkan tanda lelah serta penuaan. Kami menggunakan filler, laser, dan serum khusus untuk meremajakan area sensitif ini dengan aman.",
    beforeAfter: [
      ba("ey-1", "Under-eye filler 6 bulan", "eye1"),
      ba("ey-2", "Laser PICO area mata panda", "eye2"),
    ],
    treatments: [
      {
        id: "undereye-filler",
        name: "Under-eye Filler",
        description: "Filler HA ringan untuk kantung & cekungan bawah mata.",
        duration: "30 menit",
        price: 3200000,
        priceDisplay: "Mulai Rp 3.200.000",
        benefits: ["Segar alami", "Efek 9–12 bulan", "Hasil instan"],
      },
      {
        id: "pico-eye",
        name: "Laser PICO Area Mata",
        description: "Pico-laser untuk mata panda, pigmentasi, dan tekstur halus.",
        duration: "30 menit",
        price: 1100000,
        priceDisplay: "Rp 1.100.000",
        benefits: ["Cerahkan lingkar mata", "Minimal downtime", "Aman"],
      },
    ],
  },
  {
    id: "skin-surgery",
    title: "Skin Surgery",
    titleId: "Bedah Kulit",
    icon: "◆",
    description: "Pengangkatan tahi lalat, kutil, kista, dan lesi kulit minor.",
    longDescription:
      "Bedah kulit minor dilakukan dokter spesialis dalam kondisi steril. Meliputi eksisi tahi lalat, pengangkatan kutil, drainase kista, dan biopsi. Setiap prosedur didahului evaluasi dermatoskopi untuk memastikan keamanan.",
    beforeAfter: [
      ba("ss-1", "Eksisi tahi lalat pipi", "surg1"),
      ba("ss-2", "Pengangkatan kutil multipel", "surg2"),
    ],
    treatments: [
      {
        id: "mole-removal",
        name: "Eksisi Tahi Lalat",
        description: "Pengangkatan nevus dengan teknik eksisi & penjahitan estetik.",
        duration: "30 menit",
        price: 750000,
        priceDisplay: "Mulai Rp 750.000",
        benefits: ["Dokter spesialis", "Jahitan halus", "Pemeriksaan PA bila perlu"],
      },
      {
        id: "wart-removal",
        name: "Pengangkatan Kutil",
        description: "Elektrokauter atau laser CO2 untuk kutil virus & skin tag.",
        duration: "20 menit",
        price: 350000,
        priceDisplay: "Mulai Rp 350.000",
        benefits: ["Cepat", "Bekas minimal", "Aman"],
      },
      {
        id: "cyst-drainage",
        name: "Drainase & Eksisi Kista",
        description: "Penanganan kista epidermoid / sebasea yang mengganggu.",
        duration: "45 menit",
        price: 1200000,
        priceDisplay: "Mulai Rp 1.200.000",
        benefits: ["Penyembuhan tuntas", "Steril", "Follow-up lengkap"],
      },
    ],
  },
  {
    id: "skin-venereal",
    title: "Skin & Venereal Diseases",
    titleId: "Penyakit Kulit & Kelamin",
    icon: "✧",
    description: "Konsultasi & terapi medis untuk penyakit kulit dan kelamin.",
    longDescription:
      "Sebagai layanan dermatologi medis, kami menangani beragam kondisi: dermatitis, psoriasis, infeksi jamur, urtikaria, hingga konsultasi IMS. Privasi dan kerahasiaan pasien kami jaga penuh.",
    beforeAfter: [
      ba("sv-1", "Terapi dermatitis atopik 8 minggu", "venereal1"),
      ba("sv-2", "Tinea corporis pasca terapi", "venereal2"),
    ],
    treatments: [
      {
        id: "derm-consult",
        name: "Konsultasi Dermatologi Medis",
        description: "Pemeriksaan & terapi untuk kondisi kulit umum hingga kronis.",
        duration: "30 menit",
        price: 250000,
        priceDisplay: "Mulai Rp 250.000",
        benefits: ["Dokter Sp.KK", "Terapi evidence-based", "Follow-up terstruktur"],
      },
      {
        id: "venereal-consult",
        name: "Konsultasi Kelamin & IMS",
        description: "Pemeriksaan & terapi IMS dengan privasi terjaga penuh.",
        duration: "45 menit",
        price: 350000,
        priceDisplay: "Mulai Rp 350.000",
        benefits: ["Rahasia", "Dokter spesialis", "Tes laboratorium lengkap"],
      },
      {
        id: "derm-phototherapy",
        name: "Fototerapi UVB",
        description: "Terapi cahaya untuk psoriasis, vitiligo, & dermatitis kronik.",
        duration: "20 menit",
        price: 450000,
        priceDisplay: "Rp 450.000 / sesi",
        benefits: ["Terbukti klinis", "Minim efek samping", "Protokol terukur"],
      },
    ],
  },
];

export const doctors: Doctor[] = [
  {
    id: "dr-sarah",
    name: "dr. ....",
    title: "-",
    specialization: "Dermatologi & Venereologi",
    image: "/doctors/dr-sarah.jpg",
    bio: "Spesialis kulit berpengalaman 10+ tahun. Fokus pada laser therapy, anti-aging, dan manajemen jerawat kompleks.",
    schedule: [
      { day: "Monday", dayId: "Senin", slots: ["09:00", "10:00", "11:00", "14:00", "15:00"] },
      { day: "Wednesday", dayId: "Rabu", slots: ["09:00", "10:00", "13:00", "14:00"] },
      { day: "Friday", dayId: "Jumat", slots: ["10:00", "11:00", "14:00", "15:00", "16:00"] },
    ],
  },
  // {
  //   id: "dr-budi",
  //   name: "dr. Frien Refla Syarif",
  //   title: "Sp.DVE, FINSDV",
  //   specialization: "Dermatologi Estetik",
  //   image: "/doctors/dr-budi.jpg",
  //   bio: "Ahli di bidang dermatologi estetik dengan keahlian khusus botox, filler, dan prosedur bedah minor.",
  //   schedule: [
  //     { day: "Tuesday", dayId: "Selasa", slots: ["08:00", "09:00", "10:00", "13:00", "14:00"] },
  //     { day: "Thursday", dayId: "Kamis", slots: ["09:00", "10:00", "11:00", "15:00", "16:00"] },
  //     { day: "Saturday", dayId: "Sabtu", slots: ["09:00", "10:00", "11:00"] },
  //   ],
  // },
  // {
  //   id: "dr-andini",
  //   name: "dr. Herliana Widyantari",
  //   title: "-",
  //   specialization: "Dokter Umum & Estetika",
  //   image: "/doctors/dr-andini.jpg",
  //   bio: "Dokter umum dengan sertifikasi estetika medis. Melayani konsultasi kulit dasar, perawatan wajah, dan program whitening.",
  //   schedule: [
  //     { day: "Monday", dayId: "Senin", slots: ["13:00", "14:00", "15:00", "16:00"] },
  //     { day: "Tuesday", dayId: "Selasa", slots: ["11:00", "13:00", "14:00", "15:00"] },
  //     { day: "Thursday", dayId: "Kamis", slots: ["08:00", "09:00", "10:00", "11:00"] },
  //     { day: "Saturday", dayId: "Sabtu", slots: ["10:00", "11:00", "12:00"] },
  //   ],
  // },
];

export const articles: Article[] = [
  {
    id: "1",
    slug: "cara-atasi-jerawat-kistik",
    title: "Cara Efektif Mengatasi Jerawat Kistik Secara Medis",
    excerpt: "Jerawat kistik bukan sekadar masalah kosmetik — ini kondisi medis yang memerlukan penanganan tepat.",
    content: `Jerawat kistik adalah bentuk jerawat paling berat yang muncul sebagai benjolan besar, nyeri, dan dalam di bawah permukaan kulit. Berbeda dari jerawat biasa, jerawat kistik memerlukan penanganan medis untuk mencegah bekas permanen.

## Kenapa Jerawat Kistik Berbeda
Jerawat kistik terbentuk ketika pori-pori tersumbat oleh minyak, sel kulit mati, dan bakteri hingga peradangan menembus lapisan dermis. Proses inflamasi yang dalam ini membuat jerawat kistik lebih berisiko meninggalkan bopeng atau hiperpigmentasi pasca-inflamasi.

## Pendekatan Medis Berbasis Evidence
Penanganan lini pertama biasanya meliputi kombinasi topikal (retinoid, benzoyl peroxide) dan antibiotik oral pada fase akut. Untuk kasus persisten, dokter dermatologi dapat meresepkan isotretinoin oral — standar emas terapi jerawat kistik berat.

## Peran Prosedur Pendukung
Di Ermedika, kami sering mengombinasikan terapi medikamentosa dengan Laser Acne Treatment untuk mempercepat eradikasi bakteri, serta intralesi kortikosteroid untuk mengecilkan lesi aktif dengan cepat dan mengurangi risiko bekas.

## Pencegahan Bekas
Intervensi sejak dini adalah kunci. Jangan memencet jerawat kistik — ini memperdalam peradangan. Gunakan sunscreen setiap hari untuk mencegah hiperpigmentasi, dan konsultasikan bekas yang sudah terbentuk pada dokter agar terapi resurfacing seperti microneedling RF atau subcision dapat dipertimbangkan tepat waktu.

## Kapan Harus ke Dokter
Jika jerawat kistik muncul berulang, nyeri, atau mulai meninggalkan bekas — jangan tunggu. Konsultasi awal dengan dermatologis dapat mempercepat perbaikan dan melindungi kulit dari kerusakan jangka panjang.`,
    category: "Acne",
    author: "dr. Sanfri Kefrina Syarif",
    publishedAt: "2025-03-15",
    readTime: 5,
    image: "/blog/acne-cystic.jpg",
    tags: ["jerawat", "acne", "kistik", "treatment"],
  },
  {
    id: "2",
    slug: "panduan-sunscreen-untuk-indonesia",
    title: "Panduan Lengkap Memilih Sunscreen di Iklim Tropis Indonesia",
    excerpt: "SPF berapa yang cukup? Apa bedanya chemical dan physical sunscreen? Jawabannya di sini.",
    content: `Paparan UV sepanjang tahun di iklim tropis menjadikan sunscreen bukan opsional — melainkan skincare step paling penting. Namun banyaknya pilihan sering membingungkan. Panduan ini membantumu memilih sunscreen yang tepat.

## SPF Berapa yang Cukup?
Di iklim tropis, gunakan minimal SPF 30 untuk aktivitas sehari-hari dan SPF 50+ untuk aktivitas luar ruang panjang. SPF 30 memblokir ~97% sinar UVB, SPF 50 ~98%. Kenaikan setelahnya minor, yang lebih penting adalah aplikasi cukup dan reapply tiap 2–3 jam.

## Chemical vs Physical — Mana yang Cocok?
Physical (mineral) sunscreen menggunakan zinc oxide atau titanium dioxide — memantulkan UV secara fisik. Cocok untuk kulit sensitif dan rosacea. Chemical sunscreen menyerap UV lalu melepasnya sebagai panas — umumnya lebih ringan dan elegan di kulit, tapi bisa menyengat pada sebagian orang.

## UVA dan UVB: Jangan Hanya SPF
SPF hanya mengukur perlindungan UVB. Untuk UVA (penyebab penuaan & pigmentasi), cari label PA+++ hingga PA++++, atau klaim "broad spectrum".

## Berapa Banyak yang Harus Dioles?
Aturan dua jari: 2 garis sunscreen sepanjang jari telunjuk dan tengah — setara ~1.2 gram untuk wajah + leher. Ini jumlah minimum untuk mendapatkan SPF sesuai label.

## Reapply Itu Wajib
Sunscreen terdegradasi oleh sinar matahari dan terhapus oleh keringat. Reapply tiap 2–3 jam saat aktivitas outdoor. Untuk indoor, satu aplikasi pagi biasanya cukup.

## Kesalahan Umum
Menganggap sunscreen dalam makeup cukup (jumlahnya terlalu sedikit), melewatkan area leher dan tangan, serta tidak menggunakan di hari mendung — UV tetap menembus awan.`,
    category: "Skincare",
    author: "dr. Herliana Widyantari",
    publishedAt: "2025-03-28",
    readTime: 7,
    image: "/blog/sunscreen-guide.jpg",
    tags: ["sunscreen", "SPF", "skincare", "UV protection"],
  },
  {
    id: "3",
    slug: "mengenal-laser-treatment-kulit",
    title: "Mengenal Berbagai Jenis Laser Treatment untuk Kulit",
    excerpt: "Dari Q-Switch hingga Fractional CO2 — apa perbedaannya dan treatment mana yang cocok untukmu?",
    content: `Laser telah merevolusi dermatologi estetik. Namun "laser" bukan satu teknologi — melainkan spektrum panjang gelombang dan mekanisme yang berbeda untuk masalah kulit yang berbeda.

## Q-Switch Laser
Memancarkan pulsa ultra-pendek untuk memecah pigmen melanin berlebih. Digunakan untuk flek matahari, melasma superfisial, dan tato. Downtime minim, biasanya 3–5 sesi untuk hasil optimal.

## Fractional CO2
Laser ablatif yang menciptakan micro-columns pada kulit untuk merangsang regenerasi kolagen dalam. Ideal untuk bopeng, kerutan dalam, dan resurfacing agresif. Downtime 5–7 hari dengan hasil progresif selama 3–6 bulan.

## PICO Laser
Evolusi dari Q-Switch dengan pulsa picodetik — lebih efektif untuk pigmentasi sulit seperti melasma, dengan risiko post-inflammatory hyperpigmentation yang lebih rendah. Populer untuk mata panda dan pigmentasi halus.

## Laser Diode & Nd:YAG Long-Pulse
Untuk target vaskular (kemerahan, telangiektasia) dan hair removal. Menembus lebih dalam dengan selektivitas pada pigmen atau pembuluh darah.

## Mana yang Cocok untukku?
Pemilihan laser bergantung pada jenis kulit Fitzpatrick, kedalaman problem, dan toleransi downtime. Konsultasi dengan dokter dermatologi penting untuk menghindari komplikasi seperti PIH, scarring, atau hasil suboptimal.

## Apa yang Harus Diharapkan
Laser bukan solusi instan satu kali. Protokol standar 3–6 sesi dengan jarak 4–6 minggu memberikan hasil paling memuaskan. Perawatan pasca-laser (sunscreen ketat, moisturizer, hindari eksfoliasi) menentukan keberhasilan akhir.`,
    category: "Treatment",
    author: "dr. Frien Refla Syarif, Sp.DVE, FINSDV",
    publishedAt: "2025-04-05",
    readTime: 8,
    image: "/blog/laser-treatment.jpg",
    tags: ["laser", "treatment", "Q-Switch", "fractional"],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Rina Maharani",
    age: 27,
    treatment: "Acne Laser Treatment",
    rating: 5,
    comment: "Jerawat kistik saya yang sudah 3 tahun akhirnya sembuh setelah 4 sesi laser. Dokternya sangat profesional dan treatment-nya tidak terlalu sakit. Hasilnya memuaskan banget!",
  },
  {
    id: "2",
    name: "Dewi Anggraeni",
    age: 33,
    treatment: "HIFU Lifting",
    rating: 5,
    comment: "Kulit saya terasa jauh lebih kencang setelah HIFU. Awalnya skeptis karena tanpa operasi, tapi hasilnya benar-benar natural dan signifikan. Worth every penny!",
  },
  {
    id: "3",
    name: "Fajar Nugroho",
    age: 24,
    treatment: "HydraFacial",
    rating: 5,
    comment: "Baru pertama kali facial di klinik dan langsung ketagihan. Kulit langsung glowing setelah treatment. Staf-nya ramah dan tempatnya nyaman banget.",
  },
  {
    id: "4",
    name: "Sari Wulandari",
    age: 30,
    treatment: "Laser Brightening",
    rating: 5,
    comment: "Flek hitam saya berkurang drastis setelah 3 sesi. Dokter juga menjelaskan perawatan post-laser dengan detail. Hasil lebih cepat dari ekspektasi!",
  },
  {
    id: "5",
    name: "Ahmad Fauzi",
    age: 29,
    treatment: "Microneedling RF",
    rating: 5,
    comment: "Bopeng bekas jerawat saya yang dalam akhirnya membaik. Proses agak tidak nyaman tapi hasilnya sangat signifikan. Sudah rekomendasikan ke teman-teman.",
  },
];

export const whyUsPoints = [
  {
    icon: "🏥",
    title: "Dokter Spesialis Berpengalaman",
    description: "Tim dokter Sp.KK dan estetika medis bersertifikat dengan pengalaman 10+ tahun.",
  },
  {
    icon: "⚡",
    title: "Teknologi Terkini",
    description: "Peralatan laser dan estetika generasi terbaru untuk hasil optimal dan aman.",
  },
  {
    icon: "✓",
    title: "Treatment Berbasis Bukti",
    description: "Setiap prosedur berdasarkan evidence-based medicine dan protokol internasional.",
  },
  {
    icon: "🌿",
    title: "Produk Premium",
    description: "Produk skincare dan filler dari brand terpercaya dan tersertifikasi BPOM.",
  },
];
