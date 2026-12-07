# Website Resmi OSIS SMP Tamansiswa Batam

Rekonstruksi kode sumber website [https://osissmptamsisbatam.my.id](https://osissmptamsisbatam.my.id) menggunakan HTML5, CSS3, dan JavaScript murni (SPA berbasis hash routing `#/...`) tanpa dependensi build tool atau framework eksternal.

## Struktur Proyek

```text
osissmptamsisbatam/
├── index.html               # Halaman utama, splash screen, navbar, dan footer
├── css/
│   └── style.css            # Desain tema biru keputihan, mode gelap otomatis, animasi, responsif
├── js/
│   ├── data.js              # Data pengurus, divisi, KSP, BSP, prinsip, dan menu utama
│   └── app.js               # Animasi partikel splash, hash router (#/...), scroll reveal, navbar drawer
├── assets/
│   ├── logo-osis.png        # Logo OSIS Perguruan Tamansiswa Batam
│   ├── favicon-64.png       # Favicon 64x64
│   ├── apple-touch-icon.png # Ikon Apple Touch 180x180
│   └── hero-bg.webp         # Foto latar halaman utama SMP Tamansiswa Batam
└── README.md
```

## Rute Halaman

- `#/beranda` — Halaman utama, statistik, menu utama, dan pengenalan OSIS
- `#/profil` — Sejarah Taman Siswa, prinsip dasar (Aksara Jawa), arti lambang, profil Batam, lokasi Google Maps, dan tautan Tamvesta
- `#/struktur` — Bagan kepengurusan, 7 divisi OSIS, serta sub-organisasi KSP & BSP
- `#/sosial` — Instagram, TikTok, dan website resmi sekolah
- `#/mpls` — Halaman Coming Soon MPLS
- `#/event` — Halaman Coming Soon Event & Kegiatan OSIS
- `#/hubungi` — Kontak resmi WhatsApp, Email, alamat, dan jam operasional

## Menjalankan Secara Lokal

Cukup buka `index.html` langsung di browser, atau jalankan server statis lokal:

```powershell
python -m http.server 8080
```

Lalu buka `http://localhost:8080` di browser.
