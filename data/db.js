// Cadangan data offline untuk mode file:// (otomatis disinkronkan dengan file JSON di folder data/)
window.SBB_DB = {
  categories: [
  {
    "id": "wisata",
    "name": "Wisata",
    "icon": "ðŸž",
    "colorFrom": "#0f5c46",
    "colorTo": "#0e7490",
    "description": "Wisata religi, landmark ikonik, dan pacuan kuda tradisional di Siborongborong.",
    "showInNav": true,
    "sortOrder": 1
  },
  {
    "id": "kuliner",
    "name": "Kuliner",
    "icon": "ðŸ²",
    "colorFrom": "#b45309",
    "colorTo": "#d97706",
    "description": "Ombus-ombus legendaris, Mi Gomak, Kopi Arabika, Arsik, Lappet, dan rumah makan lokal.",
    "showInNav": true,
    "sortOrder": 2
  },
  {
    "id": "penginapan",
    "name": "Penginapan",
    "icon": "ðŸ¨",
    "colorFrom": "#0369a1",
    "colorTo": "#0ea5e9",
    "description": "Hotel dan homestay di pusat kota Siborongborong dan kawasan Bandara Silangit.",
    "showInNav": false,
    "sortOrder": 3
  },
  {
    "id": "transportasi",
    "name": "Transportasi",
    "icon": "âœˆ",
    "colorFrom": "#334155",
    "colorTo": "#64748b",
    "description": "Bandara Internasional Sisingamangaraja XII (Silangit / DTB) dan Jalur Lintas Sumatera.",
    "showInNav": false,
    "sortOrder": 4
  },
  {
    "id": "pendidikan",
    "name": "Pendidikan",
    "icon": "ðŸŽ“",
    "colorFrom": "#4338ca",
    "colorTo": "#6366f1",
    "description": "Sekolah dasar dan menengah negeri rujukan di Kecamatan Siborongborong.",
    "showInNav": false,
    "sortOrder": 5
  },
  {
    "id": "kesehatan",
    "name": "Kesehatan",
    "icon": "ðŸ¥",
    "colorFrom": "#be123c",
    "colorTo": "#e11d48",
    "description": "UPT Puskesmas Siborongborong, RSU Sint Lucia, dan layanan apotek setempat.",
    "showInNav": false,
    "sortOrder": 6
  },
  {
    "id": "layanan",
    "name": "Pemerintahan & Layanan",
    "icon": "ðŸ›",
    "colorFrom": "#1e293b",
    "colorTo": "#475569",
    "description": "Kantor Camat Siborongborong, Polsek Siborongborong, dan layanan darurat.",
    "showInNav": false,
    "sortOrder": 7
  },
  {
    "id": "umkm",
    "name": "UMKM & Produk Lokal",
    "icon": "ðŸ›",
    "colorFrom": "#15803d",
    "colorTo": "#22c55e",
    "description": "Pasar Onan Siborongborong, tenun Ulos, kopi Arabika, dan sentra oleh-oleh daerah.",
    "showInNav": true,
    "sortOrder": 8
  },
  {
    "id": "budaya",
    "name": "Budaya",
    "icon": "ðŸŽ¶",
    "colorFrom": "#881337",
    "colorTo": "#be123c",
    "description": "Warisan budaya Batak Toba: Tari Tor-tor, tenun Ulos, dan falsafah Dalihan Na Tolu.",
    "showInNav": false,
    "sortOrder": 9
  },
  {
    "id": "berita",
    "name": "Berita & Event",
    "icon": "ðŸ“°",
    "colorFrom": "#0f766e",
    "colorTo": "#14b8a6",
    "description": "Agenda budaya, tradisi masyarakat, dan kegiatan daerah di Siborongborong.",
    "showInNav": false,
    "sortOrder": 10
  }
],
  items: [
  {
    "id": "w1",
    "categoryId": "wisata",
    "title": "Gereja HKBP Sabungan Siborongborong",
    "summary": "Gereja bersejarah dan landmark rohani utama di Siborongborong di bawah Distrik XVI Humbang Habinsaran dengan arsitektur megah yang menjadi kebanggaan warga setempat.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Kel. Pasar Siborongborong, Kec. Siborongborong, Kab. Tapanuli Utara",
      "mapQuery": "HKBP Sabungan Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.200, "lng": 98.967, "accuracy": "verified" },
      "schematic": { "x": 335, "y": 235 }
    },
    "details": {
      "info": "Wisata religi & cagar sejarah kekristenan di Tanah Batak",
      "hours": "Setiap hari (jadwal ibadah utama hari Minggu)",
      "facilities": "Area ibadah, halaman parkir luas",
      "contact": null
    },
    "images": [
      {
        "url": "images/hkbp-sabungan-siborongborong.jpg",
        "alt": "Gereja HKBP Sabungan Siborongborong, Tapanuli Utara",
        "caption": "Bangunan bersejarah Gereja HKBP Sabungan Siborongborong",
        "credit": "Wikimedia Commons / Christian Advs Sltg (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["wisata", "religi", "sejarah", "hkbp", "siborongborong"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "w2",
    "categoryId": "wisata",
    "title": "Tugu Opsus Terpadu Maduma (Tugu Ombus-ombus)",
    "summary": "Monumen ikonik di pusat Kota Siborongborong berbentuk figur penjual kue ombus-ombus dengan sepeda tua, sebagai penghormatan terhadap ikon kuliner khas daerah ini.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Pusat Kota, Kel. Pasar Siborongborong, Kec. Siborongborong, Kab. Tapanuli Utara",
      "mapQuery": "Tugu Ombus-ombus Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2142, "lng": 98.9742, "accuracy": "area" },
      "schematic": { "x": 365, "y": 255 }
    },
    "details": {
      "info": "Landmark kota & spot foto wisata transit",
      "hours": "Buka 24 jam (area publik)",
      "facilities": "Akses jalan utama & deretan penjual oleh-oleh di sekitar lokasi",
      "contact": null
    },
    "images": [
      {
        "url": "images/panorama-siborongborong.jpg",
        "alt": "Suasana wilayah Kecamatan Siborongborong, Tapanuli Utara",
        "caption": "Lanskap kawasan Kecamatan Siborongborong, Tapanuli Utara",
        "credit": "Wikimedia Commons (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["wisata", "landmark", "tugu", "ombus-ombus"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "w3",
    "categoryId": "wisata",
    "title": "Arena Pacuan Kuda Tradisional Silait-lait",
    "summary": "Arena pacuan kuda tradisional (Hoda Marsiadu) di Desa Silait-lait yang sudah ada sejak era kolonial Belanda dan kerap menjadi pusat keramaian perayaan 17 Agustus.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Desa Silait-lait, Kec. Siborongborong, Kab. Tapanuli Utara",
      "mapQuery": "Pacuan Kuda Silait-lait Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2085, "lng": 98.9585, "accuracy": "area" },
      "schematic": { "x": 250, "y": 290 }
    },
    "details": {
      "info": "Pacuan kuda tradisional tanpa pelana khas Tapanuli Utara",
      "hours": "Area terbuka (lomba digelar pada momen tertentu seperti HUT RI)",
      "facilities": "Lapangan pacuan, area penonton terbuka",
      "contact": null
    },
    "images": [
      {
        "url": "images/situs-sejarah.jpg",
        "alt": "Kawasan tugu dan sejarah lokal di Tapanuli Utara",
        "caption": "Ilustrasi wisata budaya dan sejarah di dataran tinggi Tapanuli Utara",
        "credit": "Wikimedia Commons / Christian Advs Sltg (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["wisata", "sejarah", "pacuan kuda", "silait-lait", "budaya"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "k1",
    "categoryId": "kuliner",
    "title": "Ombus-ombus Siborongborong",
    "summary": "Kue legendaris ikon Siborongborong sejak tahun 1940-an/1970-an berbahan tepung beras, kelapa parut, dan gula merah dalam bungkus daun pisang. Nikmat disantap hangat dengan cara ditiup ('ombus').",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Sepanjang Jl. Sisingamangaraja (Ombus-Ombus No. 1) & Pasar Siborongborong",
      "mapQuery": "Ombus-ombus No 1 Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2156, "lng": 98.9756, "accuracy": "area" },
      "schematic": { "x": 380, "y": 210 }
    },
    "details": {
      "info": "Oleh-oleh khas utama Siborongborong (Â±10â€“15 menit dari Bandara Silangit)",
      "hours": "Umumnya pagi hingga sore/malam setiap hari",
      "facilities": "Kemasan kotak oleh-oleh",
      "contact": null
    },
    "images": [
      {
        "url": "images/ombus-ombus.jpg",
        "alt": "Kue tradisional Ombus-ombus khas Siborongborong",
        "caption": "Kue Ombus-ombus tradisional berbungkus daun pisang khas Siborongborong",
        "credit": "Wikimedia Commons / Astari28 (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["kuliner", "ombus-ombus", "oleh-oleh", "khas siborongborong"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "k2",
    "categoryId": "kuliner",
    "title": "Mi Gomak & Kopi Arabika Siborongborong",
    "summary": "Mi lidi berbumbu andaliman khas Batak yang kini juga hadir di kafe modern seperti Piltik Coffee & Resto bersama sajian kopi Arabika single origin Siborongborong.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Pasar Siborongborong & Piltik Coffee (kawasan Silangit, Siborongborong)",
      "mapQuery": "Piltik Coffee Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2485, "lng": 98.9815, "accuracy": "area" },
      "schematic": { "x": 430, "y": 165 }
    },
    "details": {
      "info": "Kuliner sarapan & kafe modern bernuansa persawahan dataran tinggi",
      "hours": "Pagi hingga malam (bervariasi per kedai/kafe)",
      "facilities": "Area makan, seduhan kopi lokal",
      "contact": null
    },
    "images": [
      {
        "url": "images/mi-gomak.jpg",
        "alt": "Mi Gomak khas Batak",
        "caption": "Hidangan Mi Gomak khas Batak dengan kuah rempah",
        "credit": "Dokumentasi lokal",
        "isPrimary": true
      }
    ],
    "tags": ["kuliner", "mi gomak", "kopi siborongborong", "piltik coffee", "andaliman"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "k3",
    "categoryId": "kuliner",
    "title": "Arsik Ikan Mas Khas Batak",
    "summary": "Hidangan ikan mas berbumbu kuning kunyit, andaliman, serai, asam cikala, dan bawang Batak yang dimasak hingga meresap. Tersedia di rumah makan khas Batak sekitar Siborongborong.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Rumah makan khas Batak sekitar Pasar Siborongborong & Jl. Lintas",
      "mapQuery": "Rumah Makan Batak Arsik Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2128, "lng": 98.9725, "accuracy": "area" },
      "schematic": { "x": 310, "y": 240 }
    },
    "details": {
      "info": "Masakan tradisional & sajian upacara adat Batak",
      "hours": "Umumnya pukul 09.00â€“20.00 WIB (bervariasi per rumah makan)",
      "facilities": "Makan di tempat & bungkus",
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
    "tags": ["kuliner", "arsik", "ikan mas", "batak", "andaliman"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "k4",
    "categoryId": "kuliner",
    "title": "Lappet & Rumah Makan di Siborongborong",
    "summary": "Selain Lappet berbentuk limas kukus, tersedia pula ragam rumah makan di jalur lintas Siborongborong seperti RM Muslim Sipirok Dolok Hole (Jl. Balige KM 1) serta rumah makan khas Batak lokal.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Jl. Balige KM 1 & Kawasan Pasar Siborongborong, Kab. Tapanuli Utara",
      "mapQuery": "Rumah Makan Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2215, "lng": 98.9772, "accuracy": "area" },
      "schematic": { "x": 330, "y": 320 }
    },
    "details": {
      "info": "Tersedia pilihan rumah makan halal (Muslim/Minang) dan masakan khas Batak",
      "hours": "Umumnya pagi hingga malam hari",
      "facilities": "Area parkir di jalur lintas",
      "contact": null
    },
    "images": [
      {
        "url": "images/lappet.jpg",
        "alt": "Kue tradisional Lappet khas Batak",
        "caption": "Kue Lappet berbungkus daun pisang berbentuk kerucut/limas",
        "credit": "Wikimedia Commons / Francisca elicabeth (CC BY-SA 4.0)",
        "isPrimary": true
      },
      {
        "url": "images/rumah-makan-batak.jpg",
        "alt": "Sajian masakan khas Batak",
        "caption": "Ragam sajian hidangan tradisional khas Batak",
        "credit": "Wikimedia Commons (CC BY 2.0)",
        "isPrimary": false
      }
    ],
    "tags": ["kuliner", "lappet", "rumah makan", "halal", "batak"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "p1",
    "categoryId": "penginapan",
    "title": "Noah Hotel Silangit",
    "summary": "Hotel yang berlokasi strategis di jalur utama Silangit, tidak jauh dari Bandara Internasional Sisingamangaraja XII, memudahkan pelancong bisnis maupun wisatawan Danau Toba.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Jl. Raya Baligeâ€“Tarutung No. 77, Silangit, Kec. Siborongborong, Kab. Tapanuli Utara 22474",
      "mapQuery": "Noah Hotel Silangit Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2565, "lng": 98.9830, "accuracy": "area" },
      "schematic": { "x": 455, "y": 135 }
    },
    "details": {
      "info": "Akomodasi hotel dekat Bandara Silangit",
      "hours": "Resepsionis 24 jam (cek jadwal check-in di platform pemesanan)",
      "facilities": "Kamar hotel, area parkir, akses dekat bandara",
      "contact": null
    },
    "images": [
      {
        "url": "images/hotel-bandara.jpg",
        "alt": "Ilustrasi akomodasi hotel",
        "caption": "Ilustrasi akomodasi hotel dekat kawasan bandara",
        "credit": "Wikimedia Commons (CC BY 3.0)",
        "isPrimary": true
      }
    ],
    "tags": ["penginapan", "hotel", "noah hotel", "silangit"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "p2",
    "categoryId": "penginapan",
    "title": "Queen Parrona Hotel & Piltik Homestay",
    "summary": "Pilihan akomodasi di jantung Kota Siborongborong dan kawasan Silangit, termasuk Queen Parrona Hotel by Sativa, Cikom Hotel, serta penginapan asri Piltik Homestay & Mantha Homestay.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Area Pasar Siborongborong & kawasan Silangit, Kec. Siborongborong",
      "mapQuery": "Queen Parrona Hotel Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2165, "lng": 98.9735, "accuracy": "area" },
      "schematic": { "x": 285, "y": 165 }
    },
    "details": {
      "info": "Tersedia pilihan hotel kota maupun homestay bernuansa pedesaan",
      "hours": "Sesuai kebijakan masing-masing penginapan",
      "facilities": "Akses mudah ke Pasar Siborongborong & Bandara Silangit",
      "contact": null
    },
    "images": [
      {
        "url": "images/homestay-batak.jpg",
        "alt": "Ilustrasi penginapan bernuansa arsitektur Batak Toba",
        "caption": "Ilustrasi penginapan/homestay bernuansa arsitektur tradisional Batak Toba",
        "credit": "Wikimedia Commons (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["penginapan", "homestay", "queen parrona", "piltik", "cikom"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "t1",
    "categoryId": "transportasi",
    "title": "Bandara Internasional Sisingamangaraja XII (Silangit / DTB)",
    "summary": "Bandar udara utama kawasan Danau Toba yang berlokasi di Desa Parik Sabungan, Kecamatan Siborongborong (Â±7â€“8 km dari pusat kota). Melayani rute penerbangan ke Jakarta, Medan, dan Batam.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Desa Parik Sabungan (Silangit), Kec. Siborongborong, Kab. Tapanuli Utara",
      "mapQuery": "Bandara Sisingamangaraja XII Silangit Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.26070, "lng": 98.97855, "accuracy": "verified" },
      "schematic": { "x": 475, "y": 95 }
    },
    "details": {
      "info": "Kode IATA: DTB Â· Gerbang udara utama menuju Danau Toba",
      "hours": "Mengikuti jadwal operasional penerbangan maskapai",
      "facilities": "Terminal penumpang, area parkir, taksi & angkutan bandara",
      "contact": null
    },
    "images": [
      {
        "url": "images/bandara-silangit.jpg",
        "alt": "Bandara Sisingamangaraja XII Silangit",
        "caption": "Papan nama dan area Bandara Internasional Sisingamangaraja XII (Silangit)",
        "credit": "Wikimedia Commons / SunDawn (CC BY-SA 4.0)",
        "isPrimary": true
      },
      {
        "url": "images/bandara-silangit-apron.jpg",
        "alt": "Pesawat di apron Bandara Silangit",
        "caption": "Pesawat komersial di area apron Bandara Silangit, Siborongborong",
        "credit": "Wikimedia Commons / SunDawn (CC BY-SA 4.0)",
        "isPrimary": false
      }
    ],
    "tags": ["transportasi", "bandara", "silangit", "dtb", "parik sabungan"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "t2",
    "categoryId": "transportasi",
    "title": "Jalur Lintas Sumatera (Medanâ€“Siborongborongâ€“Tarutungâ€“Sibolga)",
    "summary": "Kecamatan Siborongborong merupakan simpul jalur darat antar kota yang menghubungkan kawasan Toba/Balige di utara dengan Tarutung dan Sibolga di selatan serta Doloksanggul di barat.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Jl. Sisingamangaraja & Jl. Balige, Kec. Siborongborong, Kab. Tapanuli Utara",
      "mapQuery": "Jalan Sisingamangaraja Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2178, "lng": 98.9761, "accuracy": "area" },
      "schematic": { "x": 350, "y": 230 }
    },
    "details": {
      "info": "Dilalui bus AKDP/AKAP, travel, dan angkutan antar kecamatan",
      "hours": "Beroperasi 24 jam (jalur nasional)",
      "facilities": "SPBU, pos istirahat, dan pusat kuliner di sepanjang jalan lintas",
      "contact": null
    },
    "images": [
      {
        "url": "images/jalur-lintas.jpg",
        "alt": "Ilustrasi jalan raya jalur lintas antar kota",
        "caption": "Ilustrasi kondisi jalur lintas penghubung antar wilayah",
        "credit": "Wikimedia Commons / Taufik (CC0)",
        "isPrimary": true
      }
    ],
    "tags": ["transportasi", "jalur lintas", "darat", "bus", "travel"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "e1",
    "categoryId": "pendidikan",
    "title": "SD Negeri 173270 & 173271 Siborongborong",
    "summary": "Sekolah dasar negeri di pusat Kecamatan Siborongborong (terdaftar di Dapodik Kemendikdasmen dengan NPSN 10220451 dan 10220452), bersama SD negeri lainnya di Silait-lait dan Sitabotabo.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Kel. Pasar Siborongborong & Jl. Siswa, Kec. Siborongborong, Kab. Tapanuli Utara",
      "mapQuery": "SD Negeri 173271 Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2135, "lng": 98.9768, "accuracy": "area" },
      "schematic": { "x": 225, "y": 195 }
    },
    "details": {
      "info": "SDN 173270 (NPSN 10220451) Â· SDN 173271 (NPSN 10220452)",
      "hours": "Seninâ€“Sabtu (jam belajar pagi)",
      "facilities": "Ruang kelas, lapangan upacara",
      "contact": null
    },
    "images": [
      {
        "url": "images/sd-negeri.jpg",
        "alt": "Ilustrasi kegiatan belajar siswa Sekolah Dasar",
        "caption": "Ilustrasi kegiatan pembelajaran siswa Sekolah Dasar",
        "credit": "Wikimedia Commons (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["pendidikan", "sd negeri", "173270", "173271", "dapodik"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "e2",
    "categoryId": "pendidikan",
    "title": "SMA Negeri 1 & SMK Negeri 1 Siborongborong",
    "summary": "Dua sekolah menengah negeri rujukan di Kecamatan Siborongborong: SMA Negeri 1 Siborongborong di Desa Sitabotabo dan SMK Negeri 1 Siborongborong di Desa Pohan Tonga.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "SMAN 1: Jl. Sisingamangaraja No. 153, Sitabotabo Â· SMKN 1: Jl. Balige KM 2,2, Pohan Tonga",
      "mapQuery": "SMA Negeri 1 Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.18470, "lng": 98.95403, "accuracy": "verified" },
      "schematic": { "x": 405, "y": 300 }
    },
    "details": {
      "info": "Pendidikan menengah atas (SMA) dan kejuruan (SMK) negeri",
      "hours": "Seninâ€“Sabtu (jam belajar sekolah)",
      "facilities": "Ruang kelas, laboratorium, lapangan sekolah",
      "contact": null
    },
    "images": [
      {
        "url": "images/sma-smk.jpg",
        "alt": "Ilustrasi gedung sekolah menengah atas di Sumatera Utara",
        "caption": "Ilustrasi lingkungan gedung sekolah menengah negeri di Sumatera Utara",
        "credit": "Wikimedia Commons (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["pendidikan", "sman 1", "smkn 1", "sitabotabo", "pohan tonga"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "s1",
    "categoryId": "kesehatan",
    "title": "UPT Puskesmas Siborongborong & RSU Sint Lucia",
    "summary": "Fasilitas kesehatan utama di Siborongborong mencakup UPT Puskesmas Siborongborong (Rawat Inap / PONED) di Jl. Pintu Air serta Rumah Sakit Umum Sint Lucia (Kelas D) di Jl. Sisingamangaraja.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Puskesmas: Jl. Pintu Air No. 1 Â· RSU Sint Lucia: Jl. Sisingamangaraja No. 171/173, Pasar Siborongborong",
      "mapQuery": "RSU Sint Lucia Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2112, "lng": 98.9722, "accuracy": "area" },
      "schematic": { "x": 320, "y": 270 }
    },
    "details": {
      "info": "Layanan kesehatan tingkat pertama (Puskesmas) & rujukan rumah sakit (RSU Kelas D)",
      "hours": "IGD & rawat inap 24 jam; poli rawat jalan sesuai jadwal",
      "facilities": "UGD/IGD, rawat inap, layanan KIA/PONED, poliklinik",
      "contact": "119 / 112 (Darurat Medis Nasional)"
    },
    "images": [
      {
        "url": "images/puskesmas.jpg",
        "alt": "Ilustrasi gedung layanan kesehatan Puskesmas",
        "caption": "Ilustrasi fasilitas layanan kesehatan masyarakat",
        "credit": "Wikimedia Commons (CC BY 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["kesehatan", "puskesmas", "rsu sint lucia", "rumah sakit"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "s2",
    "categoryId": "kesehatan",
    "title": "Apotik Marpahala & Apotek Ronatio Siborongborong",
    "summary": "Layanan penyediaan obat-obatan dan alat kesehatan di pusat Kota Siborongborong, di antaranya Apotik Marpahala di Jl. Sisingamangaraja No. 108 dan Apotek Ronatio di kawasan Pasar.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Jl. Sisingamangaraja No. 108 & Kawasan Pasar Siborongborong, Kab. Tapanuli Utara 22474",
      "mapQuery": "Apotek Marpahala Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2148, "lng": 98.9752, "accuracy": "area" },
      "schematic": { "x": 425, "y": 225 }
    },
    "details": {
      "info": "Penyedia obat resep, obat bebas, dan perlengkapan kesehatan",
      "hours": "Umumnya pagi hingga malam hari",
      "facilities": "Konsultasi obat apoteker",
      "contact": null
    },
    "images": [
      {
        "url": "images/apotek.jpg",
        "alt": "Ilustrasi layanan apotek",
        "caption": "Ilustrasi gerai pelayanan apotek",
        "credit": "Wikimedia Commons / Kiaryabagusadiwardana (CC BY 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["kesehatan", "apotek", "marpahala", "ronatio", "obat"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "g1",
    "categoryId": "layanan",
    "title": "Kantor Camat Siborongborong",
    "summary": "Pusat pelayanan administrasi kependudukan, surat keterangan, dan koordinasi pemerintahan tingkat Kecamatan Siborongborong, Kabupaten Tapanuli Utara.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Jl. Siliwangi No. 10, Kec. Siborongborong, Kab. Tapanuli Utara 22474",
      "mapQuery": "Kantor Camat Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2162, "lng": 98.9740, "accuracy": "area" },
      "schematic": { "x": 345, "y": 200 }
    },
    "details": {
      "info": "Pelayanan administrasi kecamatan & koordinasi 21 desa/kelurahan",
      "hours": "Seninâ€“Jumat (jam kerja pemerintahan)",
      "facilities": "Loket pelayanan masyarakat, aula pertemuan",
      "contact": null
    },
    "images": [
      {
        "url": "images/kantor-camat.jpg",
        "alt": "Ilustrasi gedung Kantor Camat",
        "caption": "Ilustrasi gedung pelayanan Kantor Camat",
        "credit": "Wikimedia Commons / Casiyem (CC BY 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["layanan", "kantor camat", "pemerintahan", "administrasi"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "g2",
    "categoryId": "layanan",
    "title": "Polsek Siborongborong",
    "summary": "Kepolisian Sektor Siborongborong di bawah Polres Tapanuli Utara yang melayani keamanan wilayah, pengaduan masyarakat, serta pengurusan surat kepolisian tingkat sektor.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Jl. Sisingamangaraja, Desa Lobu Siregar I, Kec. Siborongborong, Kab. Tapanuli Utara 22474",
      "mapQuery": "Polsek Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2075, "lng": 98.9710, "accuracy": "area" },
      "schematic": { "x": 290, "y": 240 }
    },
    "details": {
      "info": "Layanan keamanan, laporan masyarakat, dan keadaan darurat kepolisian",
      "hours": "Pelayanan SPKT 24 jam",
      "facilities": "Sentra Pelayanan Kepolisian Terpadu (SPKT)",
      "contact": "110 (Polisi) / 112 (Darurat Umum)"
    },
    "images": [
      {
        "url": "images/polsek.jpg",
        "alt": "Ilustrasi kantor Kepolisian Sektor",
        "caption": "Ilustrasi kantor pelayanan Kepolisian Sektor (Polsek)",
        "credit": "Wikimedia Commons / Zhilal Darma (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["layanan", "polsek", "keamanan", "darurat", "lobu siregar"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "u1",
    "categoryId": "umkm",
    "title": "Pasar Tradisional (Onan) Siborongborong",
    "summary": "Pusat perniagaan rakyat utama di Kelurahan Pasar Siborongborong. Hari pekan besar (Onan) secara tradisional jatuh setiap hari Selasa (disertai aktivitas perdagangan hari Sabtu).",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Jl. S.M. Raja, Kel. Pasar Siborongborong, Kec. Siborongborong, Kab. Tapanuli Utara 22474",
      "mapQuery": "Pasar Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.21504, "lng": 98.97482, "accuracy": "verified" },
      "schematic": { "x": 360, "y": 285 }
    },
    "details": {
      "info": "Jual beli hasil bumi dataran tinggi, rempah, ternak, dan pakaian",
      "hours": "Setiap hari (puncak keramaian Hari Pekan / Onan setiap Selasa)",
      "facilities": "Los pasar, kios oleh-oleh, akses angkutan pedesaan",
      "contact": null
    },
    "images": [
      {
        "url": "images/pasar-tradisional.jpg",
        "alt": "Kawasan Kelurahan Pasar Siborongborong, Tapanuli Utara",
        "caption": "Kawasan Kelurahan Pasar Siborongborong, Tapanuli Utara",
        "credit": "Wikimedia Commons (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["umkm", "pasar", "onan", "selasa", "perdagangan"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "u2",
    "categoryId": "umkm",
    "title": "Kerajinan Ulos, Kopi Arabika & Oleh-oleh Lokal",
    "summary": "Produk unggulan UMKM dan pengrajin dataran tinggi sekitar Siborongborong meliputi tenun Ulos tradisional, biji kopi Arabika Siborongborong, Dodol Durian Tapanuli, dan Kacang Sihobuk.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Sentra oleh-oleh Jl. Sisingamangaraja & Pasar Siborongborong",
      "mapQuery": "Oleh-oleh Siborongborong Tapanuli Utara",
      "geo": { "lat": 2.2138, "lng": 98.9760, "accuracy": "area" },
      "schematic": { "x": 255, "y": 335 }
    },
    "details": {
      "info": "Produk kerajinan tenun & pangan olahan unggulan Tapanuli Utara",
      "hours": "Mengikuti jam buka kios/gerai oleh-oleh",
      "facilities": "Pembelian eceran dan kemasan buah tangan perjalanan",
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
    "tags": ["umkm", "ulos", "kopi arabika", "kacang sihobuk", "dodol durian"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "b1",
    "categoryId": "budaya",
    "title": "Tor-tor",
    "summary": "Tarian tradisional masyarakat Batak Toba yang digerakkan serempak mengikuti tabuhan Gondang Sabangunan, sebagai ungkapan syukur, hormat, dan doa dalam berbagai acara adat.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Masyarakat adat Batak Toba di Kec. Siborongborong & sekitarnya",
      "mapQuery": "Siborongborong Tapanuli Utara",
      "schematic": null
    },
    "details": {
      "info": "Seni tari tradisional & ritual adat Batak",
      "hours": "Ditampilkan pada upacara adat (ulaon) dan perayaan budaya",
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
    "tags": ["budaya", "tari", "tor-tor", "gondang", "batak"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "b2",
    "categoryId": "budaya",
    "title": "Ulos",
    "summary": "Kain tenun tradisional Batak yang memiliki beragam motif (seperti Ragidup, Sibolang, Mangiring) dan melambangkan kehangatan, kasih sayang, serta doa restu dalam prosesi Mangulosi.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Wilayah adat Batak & sentra tenun Tapanuli Utara",
      "mapQuery": "Kain Ulos Siborongborong Tapanuli Utara",
      "schematic": null
    },
    "details": {
      "info": "Warisan budaya tenun tradisional Batak",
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
    "tags": ["budaya", "tenun", "ulos", "mangulosi", "batak"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "b3",
    "categoryId": "budaya",
    "title": "Dalihan Na Tolu",
    "summary": "Falsafah dan sistem kekerabatan masyarakat Batak yang terdiri atas tiga unsur utama: Somba Marhula-hula, Elek Marboru, dan Manat Mardongan Tubu.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Masyarakat adat Batak di Kec. Siborongborong & Tanah Batak",
      "mapQuery": "Siborongborong Tapanuli Utara",
      "schematic": null
    },
    "details": {
      "info": "Falsafah sosial & tata krama kekerabatan masyarakat Batak",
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
    "tags": ["budaya", "dalihan na tolu", "adat", "kekerabatan", "batak"],
    "featured": false,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "n1",
    "categoryId": "berita",
    "title": "Tradisi Pacuan Kuda Silait-lait (Peringatan 17 Agustus)",
    "summary": "Salah satu tradisi budaya dan olahraga berkuda tertua di Tapanuli Utara (Hoda Marsiadu) yang dihidupkan kembali pada perayaan Hari Kemerdekaan RI setiap bulan Agustus di Desa Silait-lait.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Arena Pacuan Kuda Desa Silait-lait, Kec. Siborongborong",
      "mapQuery": "Desa Silait-lait Siborongborong Tapanuli Utara",
      "schematic": null
    },
    "details": {
      "info": "Perlombaan pacuan kuda tradisional khas Tapanuli Utara",
      "hours": "Digelar berkala pada agenda peringatan HUT RI (Agustus)",
      "facilities": "Area lapangan pacuan terbuka",
      "contact": null
    },
    "images": [
      {
        "url": "images/festival-budaya.jpg",
        "alt": "Dokumentasi festival budaya kawasan Danau Toba",
        "caption": "Ilustrasi suasana kemeriahan festival budaya masyarakat Batak",
        "credit": "Wikimedia Commons (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["berita", "event", "pacuan kuda", "17 agustus", "silait-lait"],
    "featured": true,
    "updatedAt": "2026-12-22"
  },
  {
    "id": "n2",
    "categoryId": "berita",
    "title": "Pekan Onan Selasa & Aktivitas Warga Siborongborong",
    "summary": "Aktivitas pekanan terbesar di Siborongborong berlangsung setiap hari Selasa di Pasar Siborongborong, menjadi pusat pertemuan warga dari 21 desa/kelurahan untuk hasil bumi dan kebutuhan harian.",
    "status": "verified",
    "isExample": false,
    "location": {
      "address": "Kel. Pasar Siborongborong, Kec. Siborongborong, Kab. Tapanuli Utara",
      "mapQuery": "Pasar Siborongborong Tapanuli Utara",
      "schematic": null
    },
    "details": {
      "info": "Agenda mingguan perdagangan & interaksi sosial warga kecamatan",
      "hours": "Puncak keramaian setiap hari Selasa sejak pagi",
      "facilities": "Kawasan pasar kecamatan & jalur angkot pedesaan",
      "contact": null
    },
    "images": [
      {
        "url": "images/gotong-royong.jpg",
        "alt": "Ilustrasi kegiatan sosial dan gotong royong warga",
        "caption": "Ilustrasi kebersamaan dan kegiatan sosial kemasyarakatan warga",
        "credit": "Wikimedia Commons / Andesta Saputra (CC BY-SA 4.0)",
        "isPrimary": true
      }
    ],
    "tags": ["berita", "onan", "pasar selasa", "warga", "siborongborong"],
    "featured": true,
    "updatedAt": "2026-12-22"
  }
],
  about: {
  "region": {
    "name": "Siborongborong",
    "level": "Kecamatan",
    "regency": "Kabupaten Tapanuli Utara",
    "province": "Sumatera Utara",
    "country": "Indonesia"
  },
  "title": "Tentang Kecamatan Siborongborong",
  "overview": "Siborongborong (sering juga ditulis Siborong-borong) adalah sebuah kecamatan sekaligus pusat pertumbuhan ekonomi dan gerbang udara di Kabupaten Tapanuli Utara, Provinsi Sumatera Utara. Wilayah ini berada di dataran tinggi Bukit Barisan, dilalui Jalur Lintas Sumatera, serta menjadi lokasi Bandar Udara Internasional Sisingamangaraja XII (Silangit).",
  "facts": [
    {
      "id": "sejarah",
      "label": "Sejarah",
      "value": "Bermula dari perkampungan (huta) yang berkembang menjadi pusat perdagangan (onan). Nama Siborongborong berasal dari kebiasaan warga memborong dagangan saat hari pekan. Pada masa Hindia Belanda, wilayah ini menjadi pusat pemerintahan Onder Afdeling Hoovlakte Van Toba (Wilayah Humbang) di bawah Afdeling Batak Landen.",
      "status": "verified"
    },
    {
      "id": "letak-geografis",
      "label": "Letak & Batas Wilayah",
      "value": "Sebelah utara berbatasan dengan Kabupaten Humbang Hasundutan, selatan dengan Kecamatan Sipoholon, timur dengan Kecamatan Sipahutar, dan barat dengan Kecamatan Pagaran.",
      "status": "verified"
    },
    {
      "id": "kondisi-wilayah",
      "label": "Kondisi & Luas Wilayah",
      "value": "Dataran tinggi berhawa sejuk pada ketinggian sekitar 1.233â€“1.333 mdpl dengan luas wilayah sekitar 246,81 kmÂ² (sumber instansi lain mencatat 279,91 kmÂ²).",
      "status": "verified"
    },
    {
      "id": "desa-kelurahan",
      "label": "Desa & Kelurahan (21 Wilayah)",
      "value": "Terdiri atas 1 kelurahan (Pasar Siborongborong sebagai ibu kota kecamatan) dan 20 desa: Bahal Batu I, Bahal Batu II, Bahal Batu III, Hutabulu, Lobu Siregar I, Lobu Siregar II, Lumban Tongatonga, Paniaran, Parik Sabungan, Pohan Jae, Pohan Julu, Pohan Tonga, Siaro, Siborongborong I, Siborongborong II, Sigumbang, Silaitlait, Sitabotabo, Sitabotabo Toruan, dan Sitampurung.",
      "status": "verified"
    },
    {
      "id": "demografi",
      "label": "Demografi",
      "value": "Jumlah penduduk Kecamatan Siborongborong tercatat sebanyak 53.943 jiwa berdasarkan data tahun 2024.",
      "status": "verified"
    },
    {
      "id": "potensi-daerah",
      "label": "Potensi Daerah",
      "value": "Gerbang udara Danau Toba melalui Bandara Silangit (DTB), perdagangan pekanan Onan Siborongborong, kopi Arabika dataran tinggi Siborongborong, kuliner legendaris kue Ombus-ombus, serta pertanian dan kerajinan Ulos.",
      "status": "verified"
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
},
  events: [
  {
    "id": "ev-onan-selasa",
    "title": "Hari Pekan Utama (Onan Selasa) Siborongborong",
    "category": "Mingguan",
    "recurrence": "Setiap Hari Selasa",
    "month": "Sepanjang Tahun",
    "time": "06.00 â€“ 16.00 WIB",
    "location": "Pasar Siborongborong, Jl. S.M. Raja, Kel. Pasar Siborongborong",
    "description": "Puncak aktivitas perdagangan mingguan masyarakat dari 21 desa/kelurahan di Siborongborong dan sekitarnya. Ramai dengan hasil bumi dataran tinggi, rempah, ternak, ulos, dan kuliner tradisional.",
    "relatedItemId": "u1"
  },
  {
    "id": "ev-onan-sabtu",
    "title": "Aktivitas Pasar Pendukung Hari Sabtu",
    "category": "Mingguan",
    "recurrence": "Setiap Hari Sabtu",
    "month": "Sepanjang Tahun",
    "time": "06.30 â€“ 15.00 WIB",
    "location": "Pasar Siborongborong, Kel. Pasar Siborongborong",
    "description": "Aktivitas pasar pekanan pendukung di akhir pekan untuk kebutuhan rumah tangga, hasil pertanian segar, serta oleh-oleh khas Siborongborong.",
    "relatedItemId": "u1"
  },
  {
    "id": "ev-ibadah-minggu",
    "title": "Ibadah Minggu & Kebaktian Jemaat HKBP Sabungan",
    "category": "Mingguan",
    "recurrence": "Setiap Hari Minggu",
    "month": "Sepanjang Tahun",
    "time": "Pagi â€“ Siang WIB",
    "location": "Gereja HKBP Sabungan Siborongborong, Kel. Pasar Siborongborong",
    "description": "Ibadah rutin mingguan di salah satu gereja bersejarah dan landmark rohani utama di Distrik XVI Humbang Habinsaran, Kecamatan Siborongborong.",
    "relatedItemId": "w1"
  },
  {
    "id": "ev-pacuan-kuda",
    "title": "Pacuan Kuda Tradisional Silait-lait (Hoda Marsiadu)",
    "category": "Tahunan",
    "recurrence": "Setiap Bulan Agustus (Momen HUT RI)",
    "month": "Agustus",
    "time": "Siang â€“ Sore WIB",
    "location": "Arena Pacuan Kuda Desa Silait-lait, Kec. Siborongborong",
    "description": "Tradisi berkuda tradisional tanpa pelana warisan era sejarah Siborongborong yang rutin dihidupkan kembali pada perayaan Hari Kemerdekaan RI ke-17 Agustus.",
    "relatedItemId": "w3"
  },
  {
    "id": "ev-hut-taput",
    "title": "Hari Jadi Kabupaten Tapanuli Utara",
    "category": "Tahunan",
    "recurrence": "Setiap Tanggal 5 Oktober",
    "month": "Oktober",
    "time": "Rangkaian Acara Daerah",
    "location": "Kabupaten Tapanuli Utara (Tarutung & Kecamatan Siborongborong)",
    "description": "Peringatan berdirinya daerah Tapanuli (berdasarkan Besluit No. 1 tanggal 5 Oktober 1945) yang dirayakan dengan pameran pembangunan, pasar rakyat, dan pagelaran seni budaya Batak.",
    "relatedItemId": "n1"
  },
  {
    "id": "ev-adat-budaya",
    "title": "Perhelatan Adat Batak (Tor-tor & Mangulosi)",
    "category": "Budaya & Adat",
    "recurrence": "Berkala Sepanjang Tahun",
    "month": "Menyesuaikan Agenda Adat",
    "time": "Siang WIB",
    "location": "Balai Pertemuan / Huta di Kecamatan Siborongborong",
    "description": "Pelaksanaan upacara adat masyarakat Batak Toba di Siborongborong yang menampilkan Gondang Sabangunan, tarian Tor-tor, pemberian kain Ulos, dan sajian Arsik Ikan Mas.",
    "relatedItemId": "b1"
  }
]
};
