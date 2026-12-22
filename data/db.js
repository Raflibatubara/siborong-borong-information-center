// Cadangan data offline untuk mode file:// (otomatis disinkronkan dengan file JSON di folder data/)
window.SBB_DB = {
  categories: [
  {
    "id": "wisata",
    "name": "Wisata",
    "icon": "ðŸž",
    "colorFrom": "#1f7a5a",
    "colorTo": "#2b7bb9",
    "description": "Panorama dataran tinggi, ruang terbuka, dan situs sejarah lokal.",
    "showInNav": true,
    "sortOrder": 1
  },
  {
    "id": "kuliner",
    "name": "Kuliner",
    "icon": "ðŸ²",
    "colorFrom": "#b5651d",
    "colorTo": "#e0a040",
    "description": "Hidangan khas Batak dan rumah makan lokal di sekitar Siborong-borong.",
    "showInNav": true,
    "sortOrder": 2
  },
  {
    "id": "penginapan",
    "name": "Penginapan",
    "icon": "ðŸ¨",
    "colorFrom": "#2b7bb9",
    "colorTo": "#5aa0d0",
    "description": "Hotel dan homestay di wilayah kecamatan dan sekitar Bandara Silangit.",
    "showInNav": true,
    "sortOrder": 3
  },
  {
    "id": "transportasi",
    "name": "Transportasi",
    "icon": "ðŸšŒ",
    "colorFrom": "#4a6572",
    "colorTo": "#7a99a8",
    "description": "Akses transportasi udara Bandara Silangit dan jalur darat lintas Sumatera.",
    "showInNav": true,
    "sortOrder": 4
  },
  {
    "id": "pendidikan",
    "name": "Pendidikan",
    "icon": "ðŸŽ“",
    "colorFrom": "#6a4fb0",
    "colorTo": "#9a84d6",
    "description": "Informasi satuan pendidikan dasar dan menengah.",
    "showInNav": true,
    "sortOrder": 5
  },
  {
    "id": "kesehatan",
    "name": "Kesehatan",
    "icon": "ðŸ¥",
    "colorFrom": "#c0392b",
    "colorTo": "#e57368",
    "description": "Fasilitas kesehatan masyarakat dan apotek setempat.",
    "showInNav": true,
    "sortOrder": 6
  },
  {
    "id": "layanan",
    "name": "Pemerintahan & Layanan",
    "icon": "ðŸ›",
    "colorFrom": "#37474f",
    "colorTo": "#78909c",
    "description": "Layanan administrasi pemerintahan kecamatan dan layanan darurat.",
    "showInNav": false,
    "sortOrder": 7
  },
  {
    "id": "umkm",
    "name": "UMKM",
    "icon": "ðŸ›",
    "colorFrom": "#2e8b57",
    "colorTo": "#7bc99a",
    "description": "Pasar tradisional, hasil bumi, dan kerajinan lokal.",
    "showInNav": true,
    "sortOrder": 8
  },
  {
    "id": "budaya",
    "name": "Budaya",
    "icon": "ðŸŽ¶",
    "colorFrom": "#8e3b46",
    "colorTo": "#c46a74",
    "description": "Warisan budaya, seni tari, tenun ulos, dan sistem kekerabatan Batak.",
    "showInNav": true,
    "sortOrder": 9
  },
  {
    "id": "berita",
    "name": "Berita & Event",
    "icon": "ðŸ“°",
    "colorFrom": "#1f6f8b",
    "colorTo": "#4fa3c0",
    "description": "Agenda budaya, kegiatan warga, dan informasi acara lokal.",
    "showInNav": true,
    "sortOrder": 10
  }
],
  items: [
  {
    "id": "w1",
    "categoryId": "wisata",
    "title": "Contoh: Panorama Dataran Tinggi",
    "summary": "Pemandangan perbukitan dan lahan pertanian khas dataran tinggi Tapanuli Utara. Data contoh.",
    "status": "example",
    "isExample": true,
    "location": {
      "address": "Sekitar Siborong-borong",
      "mapQuery": "Panorama Dataran Tinggi Siborong-borong Tapanuli Utara",
      "schematic": { "x": 300, "y": 210 }
    },
    "details": {
      "info": "Informasi belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "Belum tersedia",
      "contact": null
    },
    "images": [
      {
        "url": "images/panorama-siborongborong.jpg",
        "alt": "Panorama Kecamatan Siborong-borong, Tapanuli Utara",
        "caption": "Lanskap dataran tinggi di Kecamatan Siborong-borong, Tapanuli Utara",
        "credit": "Wikimedia Commons (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["wisata", "alam", "dataran tinggi"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "w2",
    "categoryId": "wisata",
    "title": "Contoh: Taman Keluarga",
    "summary": "Ruang terbuka untuk bersantai bersama keluarga. Data contoh.",
    "status": "example",
    "isExample": true,
    "location": {
      "address": "Pusat kecamatan (perkiraan)",
      "mapQuery": "Taman Keluarga Siborong-borong Tapanuli Utara",
      "schematic": { "x": 380, "y": 260 }
    },
    "details": {
      "info": "Informasi belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "Belum tersedia",
      "contact": null
    },
    "images": [
      {
        "url": "images/taman-keluarga.jpg",
        "alt": "Ilustrasi foto taman bermain keluarga",
        "caption": "Contoh foto ruang bermain keluarga di ruang terbuka",
        "credit": "Wikimedia Commons / Pak.syafda (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["wisata", "taman", "keluarga"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "w3",
    "categoryId": "wisata",
    "title": "Contoh: Situs Sejarah Lokal",
    "summary": "Tempat penanda sejarah setempat. Nama dan lokasi nyata perlu diverifikasi.",
    "status": "example",
    "isExample": true,
    "location": {
      "address": "Informasi belum tersedia",
      "mapQuery": "Situs Sejarah Siborong-borong Tapanuli Utara",
      "schematic": { "x": 240, "y": 300 }
    },
    "details": {
      "info": "Informasi belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "Belum tersedia",
      "contact": null
    },
    "images": [
      {
        "url": "images/situs-sejarah.jpg",
        "alt": "Tugu bersejarah Batak di Tapanuli Utara",
        "caption": "Contoh foto situs tugu sejarah masyarakat Batak di Tapanuli Utara",
        "credit": "Wikimedia Commons / Christian Advs Sltg (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["wisata", "sejarah"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "k1",
    "categoryId": "kuliner",
    "title": "Arsik",
    "summary": "Hidangan ikan mas bumbu andaliman khas Batak. Tempat menikmatinya: belum diverifikasi.",
    "status": "needs_verification",
    "isExample": false,
    "location": {
      "address": "Informasi belum tersedia",
      "mapQuery": "Arsik Siborong-borong Tapanuli Utara",
      "schematic": { "x": 420, "y": 180 }
    },
    "details": {
      "info": "Kisaran harga: belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/arsik.jpg",
        "alt": "Hidangan Arsik Ikan Mas khas Batak",
        "caption": "Arsik ikan mas berbumbu kuning dan andaliman khas Batak",
        "credit": "Wikimedia Commons (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["kuliner", "batak", "ikan mas", "andaliman"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "k2",
    "categoryId": "kuliner",
    "title": "Mi Gomak",
    "summary": "Mi lidi dengan bumbu andaliman, khas Batak. Lokasi penjual perlu diverifikasi.",
    "status": "needs_verification",
    "isExample": false,
    "location": {
      "address": "Informasi belum tersedia",
      "mapQuery": "Mi Gomak Siborong-borong Tapanuli Utara",
      "schematic": { "x": 200, "y": 240 }
    },
    "details": {
      "info": "Informasi belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/mi-gomak.jpg",
        "alt": "Mi Gomak khas Batak",
        "caption": "Hidangan Mi Gomak khas Batak",
        "credit": null,
        "isPrimary": true
      }
    ],
    "tags": ["kuliner", "batak", "mi lidi", "andaliman"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "k3",
    "categoryId": "kuliner",
    "title": "Contoh: Rumah Makan Batak",
    "summary": "Rumah makan dummy untuk demonstrasi tampilan.",
    "status": "example",
    "isExample": true,
    "location": {
      "address": "Jalan lintas (perkiraan)",
      "mapQuery": "Rumah Makan Batak Siborong-borong Tapanuli Utara",
      "schematic": { "x": 330, "y": 320 }
    },
    "details": {
      "info": "Informasi belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/rumah-makan-batak.jpg",
        "alt": "Sajian masakan khas Batak",
        "caption": "Contoh sajian hidangan tradisional khas Batak",
        "credit": "Wikimedia Commons (CC BY 2.0)",
        "isPrimary": true
      }
    ],
    "tags": ["kuliner", "rumah makan"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "p1",
    "categoryId": "penginapan",
    "title": "Contoh: Hotel Dekat Bandara",
    "summary": "Penginapan dummy. Data nyata belum diverifikasi.",
    "status": "example",
    "isExample": true,
    "location": {
      "address": "Dekat Bandara Silangit (perkiraan)",
      "mapQuery": "Hotel Dekat Bandara Silangit Siborong-borong Tapanuli Utara",
      "schematic": { "x": 470, "y": 120 }
    },
    "details": {
      "info": "Informasi belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "Belum tersedia",
      "contact": null
    },
    "images": [
      {
        "url": "images/hotel-bandara.jpg",
        "alt": "Contoh foto gedung hotel",
        "caption": "Contoh foto penginapan hotel (ilustrasi)",
        "credit": "Wikimedia Commons (CC BY 3.0)",
        "isPrimary": true
      }
    ],
    "tags": ["penginapan", "hotel", "silangit"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "p2",
    "categoryId": "penginapan",
    "title": "Contoh: Homestay Keluarga",
    "summary": "Homestay dummy untuk demonstrasi.",
    "status": "example",
    "isExample": true,
    "location": {
      "address": "Informasi belum tersedia",
      "mapQuery": "Homestay Siborong-borong Tapanuli Utara",
      "schematic": { "x": 260, "y": 150 }
    },
    "details": {
      "info": "Informasi belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "Belum tersedia",
      "contact": null
    },
    "images": [
      {
        "url": "images/homestay-batak.jpg",
        "alt": "Rumah tradisional Batak Toba",
        "caption": "Contoh penginapan bernuansa arsitektur tradisional Batak Toba",
        "credit": "Wikimedia Commons (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["penginapan", "homestay"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "t1",
    "categoryId": "transportasi",
    "title": "Bandara Sisingamangaraja XII (Silangit)",
    "summary": "Bandara terdekat, berada di wilayah Siborong-borong dan sekitarnya. Cek rute dan jadwal penerbangan di situs maskapai.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Silangit, Siborong-borong",
      "mapQuery": "Bandara Sisingamangaraja XII Silangit Siborong-borong Tapanuli Utara",
      "schematic": { "x": 470, "y": 100 }
    },
    "details": {
      "info": "Tarif: tergantung maskapai",
      "hours": "Sesuai jadwal penerbangan",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/bandara-silangit.jpg",
        "alt": "Bandara Sisingamangaraja XII Silangit",
        "caption": "Area Bandara Sisingamangaraja XII (Silangit), Siborong-borong",
        "credit": "Wikimedia Commons / SunDawn (CC BY-SA 4.0)",
        "isPrimary": true
      },
      {
        "url": "images/bandara-silangit-apron.jpg",
        "alt": "Pesawat di apron Bandara Silangit",
        "caption": "Aktivitas penerbangan di apron Bandara Silangit",
        "credit": "Wikimedia Commons / SunDawn (CC BY-SA 4.0)",
        "isPrimary": false
      }
    ],
    "tags": ["transportasi", "bandara", "silangit", "penerbangan"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "t2",
    "categoryId": "transportasi",
    "title": "Jalur Lintas Sumatera (Medanâ€“Tarutungâ€“Sibolga)",
    "summary": "Siborong-borong dilalui jalur darat antar kota. Estimasi jarak dan waktu: belum diverifikasi.",
    "status": "needs_verification",
    "isExample": false,
    "location": {
      "address": "Jalur darat",
      "mapQuery": "Jalur Lintas Sumatera Siborong-borong Tapanuli Utara",
      "schematic": { "x": 350, "y": 230 }
    },
    "details": {
      "info": "Informasi belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/jalur-lintas.jpg",
        "alt": "Ilustrasi jalan lintas antar kota di Indonesia",
        "caption": "Contoh kondisi jalan lintas penghubung antar wilayah",
        "credit": "Wikimedia Commons / Taufik (CC0)",
        "isPrimary": true
      }
    ],
    "tags": ["transportasi", "jalur lintas", "darat"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "e1",
    "categoryId": "pendidikan",
    "title": "Contoh: SD Negeri",
    "summary": "Data sekolah dasar dummy.",
    "status": "example",
    "isExample": true,
    "location": {
      "address": "Informasi belum tersedia",
      "mapQuery": "SD Negeri Siborong-borong Tapanuli Utara",
      "schematic": { "x": 210, "y": 180 }
    },
    "details": {
      "info": "Kontak: belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/sd-negeri.png",
        "alt": "Kegiatan belajar siswa Sekolah Dasar",
        "caption": "Contoh dokumentasi kegiatan siswa Sekolah Dasar",
        "credit": "Wikimedia Commons (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["pendidikan", "sd"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "e2",
    "categoryId": "pendidikan",
    "title": "Contoh: SMA/SMK",
    "summary": "Data sekolah menengah dummy.",
    "status": "example",
    "isExample": true,
    "location": {
      "address": "Informasi belum tersedia",
      "mapQuery": "SMA SMK Siborong-borong Tapanuli Utara",
      "schematic": { "x": 400, "y": 300 }
    },
    "details": {
      "info": "Kontak: belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/sma-smk.jpg",
        "alt": "Contoh gedung sekolah menengah atas di Sumatera Utara",
        "caption": "Contoh foto lingkungan sekolah menengah di Sumatera Utara",
        "credit": "Wikimedia Commons (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["pendidikan", "sma", "smk"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "s1",
    "categoryId": "kesehatan",
    "title": "Contoh: Puskesmas Siborong-borong",
    "summary": "Nama dan alamat perlu diverifikasi melalui Dinas Kesehatan setempat.",
    "status": "example",
    "isExample": true,
    "location": {
      "address": "Informasi belum tersedia",
      "mapQuery": "Puskesmas Siborong-borong Tapanuli Utara",
      "schematic": { "x": 320, "y": 270 }
    },
    "details": {
      "info": "Kontak: belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/puskesmas.jpg",
        "alt": "Contoh gedung layanan Puskesmas",
        "caption": "Contoh foto fasilitas layanan kesehatan tingkat pertama (Puskesmas)",
        "credit": "Wikimedia Commons (CC BY 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["kesehatan", "puskesmas"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "s2",
    "categoryId": "kesehatan",
    "title": "Contoh: Apotek",
    "summary": "Apotek dummy untuk demonstrasi.",
    "status": "example",
    "isExample": true,
    "location": {
      "address": "Informasi belum tersedia",
      "mapQuery": "Apotek Siborong-borong Tapanuli Utara",
      "schematic": { "x": 430, "y": 230 }
    },
    "details": {
      "info": "Informasi belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/apotek.jpg",
        "alt": "Contoh gerai apotek",
        "caption": "Contoh foto layanan apotek",
        "credit": "Wikimedia Commons / Kiaryabagusadiwardana (CC BY 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["kesehatan", "apotek"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "g1",
    "categoryId": "layanan",
    "title": "Kantor Camat Siborong-borong",
    "summary": "Layanan administrasi tingkat kecamatan. Alamat dan jam layanan perlu diverifikasi.",
    "status": "needs_verification",
    "isExample": false,
    "location": {
      "address": "Informasi belum tersedia",
      "mapQuery": "Kantor Camat Siborong-borong Tapanuli Utara",
      "schematic": { "x": 340, "y": 200 }
    },
    "details": {
      "info": "Kontak: belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/kantor-camat.jpg",
        "alt": "Ilustrasi gedung Kantor Camat",
        "caption": "Ilustrasi gedung Kantor Camat (foto asli Siborong-borong belum tersedia)",
        "credit": "Wikimedia Commons / Casiyem (CC BY 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["layanan", "pemerintahan", "kecamatan"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "g2",
    "categoryId": "layanan",
    "title": "Contoh: Kantor Polisi Sektor",
    "summary": "Data dummy. Gunakan 110 untuk keadaan darurat polisi dan 112 untuk darurat umum.",
    "status": "example",
    "isExample": true,
    "location": {
      "address": "Informasi belum tersedia",
      "mapQuery": "Polsek Siborong-borong Tapanuli Utara",
      "schematic": { "x": 290, "y": 240 }
    },
    "details": {
      "info": "Darurat: 110 (Polisi), 112 (Umum)",
      "hours": "Informasi belum tersedia",
      "facilities": "-",
      "contact": "110 / 112"
    },
    "images": [
      {
        "url": "images/polsek.jpg",
        "alt": "Contoh gedung Kantor Polisi Sektor",
        "caption": "Contoh foto kantor pelayanan kepolisian tingkat sektor (Polsek)",
        "credit": "Wikimedia Commons / Zhilal Darma (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["layanan", "keamanan", "darurat"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "u1",
    "categoryId": "umkm",
    "title": "Pasar Tradisional",
    "summary": "Pasar tempat warga berbelanja kebutuhan harian dan hasil bumi. Hari pasar dan lokasi: belum diverifikasi.",
    "status": "needs_verification",
    "isExample": false,
    "location": {
      "address": "Informasi belum tersedia",
      "mapQuery": "Pasar Tradisional Siborong-borong Tapanuli Utara",
      "schematic": { "x": 360, "y": 290 }
    },
    "details": {
      "info": "Informasi belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/pasar-tradisional.jpg",
        "alt": "Kawasan Kelurahan Pasar Siborong-borong, Tapanuli Utara",
        "caption": "Suasana kawasan Kelurahan Pasar Siborong-borong, Tapanuli Utara",
        "credit": "Wikimedia Commons (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["umkm", "pasar", "perdagangan"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "u2",
    "categoryId": "umkm",
    "title": "Contoh: Kerajinan Ulos Lokal",
    "summary": "Produk dummy untuk demonstrasi.",
    "status": "example",
    "isExample": true,
    "location": {
      "address": "Informasi belum tersedia",
      "mapQuery": "Kerajinan Ulos Siborong-borong Tapanuli Utara",
      "schematic": { "x": 250, "y": 340 }
    },
    "details": {
      "info": "Informasi belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/kerajinan-ulos.jpg",
        "alt": "Perajin menenun kain Ulos Batak",
        "caption": "Proses menenun kain tradisional Ulos Batak",
        "credit": "Wikimedia Commons / Pratechno (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["umkm", "ulos", "kerajinan"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "b1",
    "categoryId": "budaya",
    "title": "Tor-tor",
    "summary": "Tarian tradisional Batak yang diiringi gondang. Biasa tampil pada acara adat.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Wilayah Batak",
      "mapQuery": "Tor-tor Siborong-borong Tapanuli Utara",
      "schematic": null
    },
    "details": {
      "info": "-",
      "hours": "-",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/tor-tor.jpg",
        "alt": "Penampilan Tari Tor-tor Batak Toba",
        "caption": "Tarian tradisional Tor-tor masyarakat Batak Toba",
        "credit": "Wikimedia Commons / PL 05 SIGIT (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["budaya", "tari", "adat", "batak"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "b2",
    "categoryId": "budaya",
    "title": "Ulos",
    "summary": "Kain tenun tradisional Batak yang melambangkan kasih sayang dan penghormatan dalam adat.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Wilayah Batak",
      "mapQuery": "Ulos Siborong-borong Tapanuli Utara",
      "schematic": null
    },
    "details": {
      "info": "-",
      "hours": "-",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/ulos.jpg",
        "alt": "Koleksi kain tenun Ulos Batak",
        "caption": "Kain tenun tradisional Ulos Batak",
        "credit": "Wikimedia Commons / Ning Gusti (CC0)",
        "isPrimary": true
      }
    ],
    "tags": ["budaya", "tenun", "ulos", "batak"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "b3",
    "categoryId": "budaya",
    "title": "Dalihan Na Tolu",
    "summary": "Sistem kekerabatan Batak yang mengatur hubungan antar keluarga dalam adat.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Wilayah Batak",
      "mapQuery": "Dalihan Na Tolu Siborong-borong Tapanuli Utara",
      "schematic": null
    },
    "details": {
      "info": "-",
      "hours": "-",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/dalihan-na-tolu.jpg",
        "alt": "Prosesi adat Mangulosi dalam budaya Batak",
        "caption": "Tradisi adat Mangulosi sebagai wujud kekerabatan Dalihan Na Tolu",
        "credit": "Wikimedia Commons (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["budaya", "adat", "kekerabatan", "batak"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "n1",
    "categoryId": "berita",
    "title": "Contoh: Festival Budaya Lokal",
    "summary": "Event dummy. Tanggal, lokasi, dan penyelenggara belum tersedia.",
    "status": "example",
    "isExample": true,
    "location": {
      "address": "Informasi belum tersedia",
      "mapQuery": "Festival Budaya Siborong-borong Tapanuli Utara",
      "schematic": null
    },
    "details": {
      "info": "Tanggal: belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/festival-budaya.jpg",
        "alt": "Perayaan Festival Budaya Danau Toba",
        "caption": "Contoh dokumentasi festival budaya masyarakat Batak",
        "credit": "Wikimedia Commons (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["berita", "event", "festival"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "n2",
    "categoryId": "berita",
    "title": "Contoh: Gotong Royong Warga",
    "summary": "Kegiatan dummy untuk demonstrasi tampilan berita.",
    "status": "example",
    "isExample": true,
    "location": {
      "address": "Informasi belum tersedia",
      "mapQuery": "Siborong-borong Tapanuli Utara",
      "schematic": null
    },
    "details": {
      "info": "Tanggal: belum tersedia",
      "hours": "Informasi belum tersedia",
      "facilities": "-",
      "contact": null
    },
    "images": [
      {
        "url": "images/gotong-royong.jpg",
        "alt": "Kegiatan gotong royong warga",
        "caption": "Contoh dokumentasi kegiatan gotong royong masyarakat",
        "credit": "Wikimedia Commons / Andesta Saputra (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["berita", "warga", "gotong royong"],
    "featured": true,
    "updatedAt": "2026-12-22"
  }
],
  about: {
  "region": {
    "name": "Siborong-borong",
    "level": "Kecamatan",
    "regency": "Kabupaten Tapanuli Utara",
    "province": "Sumatera Utara",
    "country": "Indonesia"
  },
  "title": "Tentang Siborong-borong",
  "overview": "Siborong-borong adalah sebuah kecamatan di Kabupaten Tapanuli Utara, Provinsi Sumatera Utara. Wilayahnya dikenal sebagai dataran tinggi di jalur lintas antar kota dan dekat Bandara Sisingamangaraja XII (Silangit).",
  "facts": [
    {
      "id": "sejarah",
      "label": "Sejarah",
      "value": "Informasi belum tersedia",
      "status": "needs_verification"
    },
    {
      "id": "letak-geografis",
      "label": "Letak geografis",
      "value": "Tapanuli Utara, Sumatera Utara (koordinat resmi: belum diverifikasi)",
      "status": "needs_verification"
    },
    {
      "id": "kondisi-wilayah",
      "label": "Kondisi wilayah",
      "value": "Dataran tinggi; detail iklim dan ketinggian belum diverifikasi",
      "status": "needs_verification"
    },
    {
      "id": "desa-kelurahan",
      "label": "Desa/kelurahan",
      "value": "Informasi belum tersedia",
      "status": "needs_verification"
    },
    {
      "id": "demografi",
      "label": "Demografi",
      "value": "Informasi belum tersedia (rujuk BPS Tapanuli Utara)",
      "status": "needs_verification"
    },
    {
      "id": "potensi-daerah",
      "label": "Potensi daerah",
      "value": "Pertanian, perdagangan, dan akses transportasi udara (perlu data pendukung)",
      "status": "needs_verification"
    }
  ],
  "sources": [
    {
      "label": "OpenStreetMap",
      "url": "https://www.openstreetmap.org/search?query=Siborong-borong"
    },
    {
      "label": "Google Maps",
      "url": "https://www.google.com/maps/search/Siborong-borong"
    },
    {
      "label": "Wikipedia",
      "url": "https://id.wikipedia.org/wiki/Siborong-borong,_Tapanuli_Utara"
    }
  ]
}
};
