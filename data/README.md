# Database Portal Siborong-borong

Folder `data/` menyimpan seluruh data terstruktur portal **Siborong-borong Information Center** agar terpisah rapi dari kode tampilan di `index.html` dan `js/app.js`.

## Struktur File

1. `categories.json` — Daftar kategori informasi (`id`, `name`, `icon`, `colorFrom`, `colorTo`, `description`, `showInNav`, `sortOrder`).
2. `items.json` — Daftar entri informasi terverifikasi (wisata, kuliner, penginapan, transportasi, pendidikan, kesehatan, pemerintahan & layanan, UMKM, budaya, dan berita/event).
3. `about.json` — Profil singkat wilayah Kecamatan Siborongborong, fakta wilayah, daftar 21 desa/kelurahan, dan sumber rujukan.
4. `events.json` — Kalender kegiatan daerah Siborongborong (jadwal mingguan, tahunan, serta agenda budaya & adat).
5. `db.js` — Cadangan data offline (`window.SBB_DB`) agar aplikasi tetap dapat dibuka langsung lewat `file://` tanpa server lokal (saat dijalankan lewat HTTP/Vercel/GitHub Pages, aplikasi memprioritaskan pembacaan file `.json`).

## Skema Item (`items.json`)

- `id` *(string)*: ID unik item (misal `k1`, `w1`, `t1`).
- `categoryId` *(string)*: Merujuk ke `id` di `categories.json`.
- `title` *(string)*: Nama tempat, kuliner, layanan, atau informasi.
- `summary` *(string)*: Ringkasan deskripsi singkat.
- `status` *(string)*: Status data — `"verified"`, `"needs_verification"`, atau `"example"`.
- `isExample` *(boolean)*: `true` jika entri merupakan data contoh/dummy.
- `location` *(object)*: `address`, `mapQuery`, `geo` (`{ lat, lng, accuracy }`), dan `schematic` (`{ x, y }` atau `null`).
- `details` *(object)*: `info`, `hours`, `facilities`, dan `contact`.
- `images` *(array)*: Daftar objek `{ url, alt, caption, credit, isPrimary }`.
- `tags` *(array)*: Kata kunci pencarian.
- `featured` *(boolean)*: Penanda item unggulan.
- `updatedAt` *(string)*: Tanggal pembaruan format `YYYY-MM-DD`.
