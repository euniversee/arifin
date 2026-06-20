# Website Edukasi & Penjualan Produk Digital (Template Keuangan)

Website statis edukasi keuangan + penjualan template digital. Pembayaran & pengiriman produk ditangani oleh **Lynk.id** (link keluar).

## Struktur

```
.
├── index.html          # Landing page (value proposition + CTA)
├── artikel.html        # Artikel edukasi (tutorial Excel) + soft selling
├── katalog.html        # Katalog semua produk
├── produk.html         # Halaman detail produk (?id=slug)
├── data/
│   └── products.json   # Data produk (skalabel, tinggal tambah objek)
└── assets/
    ├── css/style.css
    └── js/
        ├── catalog.js  # Render katalog
        └── product.js  # Render detail produk
```

## Menambah produk baru

Edit `data/products.json`, tambahkan objek baru. Tidak perlu mengubah HTML.

```json
{
  "slug": "template-baru",
  "name": "Nama Template",
  "category": "UMKM",
  "price": 49000,
  "shortDesc": "Deskripsi singkat.",
  "description": "Deskripsi panjang produk.",
  "image": "https://placehold.co/600x400?text=Template",
  "features": ["Fitur 1", "Fitur 2"],
  "lynkUrl": "https://lynk.id/USERNAME/PRODUK"
}
```

## Ganti link Lynk.id

Semua tombol “Beli Sekarang” memakai field `lynkUrl` per produk di `data/products.json`. Saat ini masih **placeholder** (`https://lynk.id/PLACEHOLDER/...`). Ganti dengan link toko Lynk.id kamu yang asli.

## Hosting (GitLab Pages)

File `.gitlab-ci.yml` sudah disiapkan. Push ke `main` → pipeline `pages` akan deploy otomatis. URL Pages muncul di **Deploy → Pages**.
