# Database Portal Siborong-borong

Folder `data/` menyimpan seluruh data terstruktur portal **Siborong-borong Information Center** agar terpisah rapi dari kode tampilan di `index.html`.

## Struktur File

1. `categories.json` — Daftar kategori informasi (`id`, `name`, `icon`, `colorFrom`, `colorTo`, `description`, `showInNav`, `sortOrder`).
2. `items.json` — Daftar entri informasi (wisata, kuliner, penginapan, transportasi, pendidikan, kesehatan, pemerintahan & layanan, UMKM, budaya, dan berita/event).
3. `about.json` — Profil singkat wilayah Kecamatan Siborong-borong, fakta wilayah, serta daftar sumber rujukan.
4. `db.js` — Cadangan data offline (`window.SBB_DB`) agar `index.html` tetap dapat dibuka langsung lewat `file://` tanpa server lokal (saat dijalankan lewat HTTP/GitHub Pages, aplikasi memprioritaskan pembacaan file `.json`).

## Skema Item (`items.json`)

- `id` *(string)*: ID unik item (misal `k1`, `w1`).
- `categoryId` *(string)*: Merujuk ke `id` di `categories.json`.
- `title` *(string)*: Nama tempat, kuliner, layanan, atau informasi.
- `summary` *(string)*: Ringkasan deskripsi singkat.
- `status` *(string)*: Status data — `"verified"`, `"needs_verification"`, atau `"example"`.
- `isExample` *(boolean)*: `true` jika entri merupakan data contoh/dummy.
- `location` *(object)*: `address`, `mapQuery`, dan `schematic` (`{ x, y }` atau `null`).
- `details` *(object)*: `info`, `hours`, `facilities`, dan `contact`.
- `images` *(array)*: Daftar objek `{ url, alt, caption, isPrimary }`.
- `tags` *(array)*: Kata kunci pencarian.
- `featured` *(boolean)*: Penanda item unggulan.
- `updatedAt` *(string)*: Tanggal pembaruan format `YYYY-MM-DD`.

## Cara Memperbarui Data

- Untuk penggunaan lewat **GitHub Pages** atau server web (`http://`/`https://`), cukup edit `categories.json`, `items.json`, atau `about.json`.
- Jika ingin `index.html` juga menampilkan data terbaru saat dibuka langsung via `file://`, perbarui isi `window.SBB_DB` di `db.js` agar tetap sinkron dengan file `.json`.
