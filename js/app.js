(function () {
  "use strict";

  var data = window.OSIS_DATA;
  var konten = document.getElementById("konten");
  var navbar = document.getElementById("navbar");
  var menu = document.getElementById("menu");
  var burger = document.getElementById("burger");
  var tombolKeAtas = document.getElementById("keatas");
  var splash = document.getElementById("splash");
  var tombolMasuk = document.getElementById("tombol-masuk");
  var situs = document.getElementById("situs");

  var svgIkon = {
    igKecil:
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="2" y="2" width="20" height="20" rx="5"></rect>' +
      '<circle cx="12" cy="12" r="4.2"></circle>' +
      '<circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none"></circle>' +
      "</svg>",
    ig:
      '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="2" y="2" width="20" height="20" rx="5"></rect>' +
      '<circle cx="12" cy="12" r="4.2"></circle>' +
      '<circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none"></circle>' +
      "</svg>",
    tt:
      '<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M16.5 3h-2.6v12.4a2.6 2.6 0 1 1-2.2-2.57V10.2a5.5 5.5 0 1 0 4.8 5.45V8.9a6.4 6.4 0 0 0 3.7 1.2V7.5a3.9 3.9 0 0 1-3.7-4.5z"></path>' +
      "</svg>",
    web:
      '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"></circle>' +
      '<path d="M3 12h18M12 3c2.6 3 2.6 15 0 18M12 3c-2.6 3-2.6 15 0 18"></path>' +
      "</svg>",
    wa:
      '<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.2 14.8l-.35-.2-2.5.66.67-2.44-.22-.36A8 8 0 0 1 12 4zm-3.3 4.2c-.17 0-.45.06-.68.32-.23.26-.9.87-.9 2.12s.92 2.46 1.05 2.63c.13.17 1.8 2.86 4.44 3.9 2.2.87 2.65.7 3.13.65.48-.04 1.54-.62 1.76-1.23.22-.6.22-1.13.15-1.24-.06-.1-.23-.17-.48-.3-.26-.13-1.54-.76-1.78-.85-.24-.09-.4-.13-.58.13-.17.26-.66.85-.8 1.02-.16.18-.3.2-.56.07-.26-.13-1.1-.4-2.1-1.29-.77-.69-1.3-1.54-1.45-1.8-.13-.26-.01-.4.12-.53.12-.12.26-.3.39-.46.13-.17.17-.29.26-.48.09-.17.04-.33-.02-.46-.07-.13-.58-1.4-.8-1.92-.2-.5-.4-.43-.55-.44h-.47z"></path>' +
      "</svg>",
    mail:
      '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"></rect>' +
      '<path d="m3 7 9 6 9-6"></path>' +
      "</svg>"
  };

  function esc(teks) {
    return String(teks)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function inisial(nama) {
    var bersih = String(nama).split(",")[0].trim().split(/\s+/);
    if (bersih.length >= 2) {
      return (bersih[0].charAt(0) + bersih[1].charAt(0)).toUpperCase();
    }
    return bersih[0] ? bersih[0].charAt(0).toUpperCase() : "?";
  }

  function kartuAnggota(orang, opsi) {
    var utama = opsi && opsi.utama ? " utama" : "";
    var simpul = opsi && opsi.simpul ? " simpul" : "";
    var igHtml = "";
    if (orang.ig) {
      var handleBersih = orang.ig.replace(/^@/, "");
      igHtml =
        '<a class="ig" href="https://instagram.com/' +
        encodeURIComponent(handleBersih) +
        '" target="_blank" rel="noopener noreferrer">' +
        svgIkon.igKecil +
        "<span>" +
        esc(orang.ig) +
        "</span></a>";
    }
    return (
      '<article class="anggota' +
      utama +
      simpul +
      ' reveal">' +
      '<div class="foto" aria-hidden="true">' +
      esc(inisial(orang.nama)) +
      "</div>" +
      "<h4>" +
      esc(orang.nama) +
      "</h4>" +
      '<div class="jab">' +
      esc(orang.jabatan) +
      "</div>" +
      igHtml +
      "</article>"
    );
  }

  function kepalaHalaman(judul, deskripsi) {
    return (
      '<section class="hal-kepala">' +
      '<div class="wrap">' +
      '<nav class="remah" aria-label="Breadcrumb">' +
      '<a href="#/beranda">Beranda</a>' +
      '<span aria-hidden="true">›</span>' +
      '<span aria-current="page">' +
      esc(judul) +
      "</span>" +
      "</nav>" +
      '<div style="padding:20px 0 28px">' +
      '<span class="label">OSIS SMP Tamansiswa Batam</span>' +
      '<h1 class="judul-seksi">' +
      esc(judul) +
      "</h1>" +
      '<p class="sub-seksi" style="margin-inline:0">' +
      esc(deskripsi) +
      "</p>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderBeranda() {
    var statHtml = data.statistikBeranda
      .map(function (s) {
        return (
          '<div class="stat reveal">' +
          "<b>" +
          esc(s.angka) +
          "</b>" +
          "<small>" +
          esc(s.label) +
          "</small>" +
          "</div>"
        );
      })
      .join("");

    var menuHtml = data.menuUtama
      .map(function (m) {
        return (
          '<a href="' +
          esc(m.rute) +
          '" class="kartu kartu-tautan reveal">' +
          '<div class="ikon-kotak" aria-hidden="true">' +
          m.ikon +
          "</div>" +
          "<h3>" +
          esc(m.judul) +
          "</h3>" +
          '<p style="color:var(--teks-lembut);font-size:.92rem">' +
          esc(m.deskripsi) +
          "</p>" +
          '<span class="selengkapnya">Selengkapnya →</span>' +
          "</a>"
        );
      })
      .join("");

    var tentangHtml = data.tentangOsis
      .map(function (t) {
        return (
          '<article class="kartu reveal">' +
          '<div class="ikon-kotak" aria-hidden="true">' +
          t.ikon +
          "</div>" +
          "<h3>" +
          esc(t.judul) +
          "</h3>" +
          '<p style="color:var(--teks-lembut);font-size:.92rem;margin-bottom:0">' +
          esc(t.deskripsi) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="hero">' +
      '<div class="hero-bg" aria-hidden="true">' +
      '<img src="assets/hero-bg.webp" alt="" loading="eager" decoding="async">' +
      "</div>" +
      '<div class="wrap">' +
      '<div class="hero-isi">' +
      '<span class="label reveal">Organisasi Siswa Intra Sekolah</span>' +
      '<h1 class="reveal">OSIS SMP TAMANSISWA BATAM</h1>' +
      '<p class="sub reveal">Organisasi Siswa Intra Sekolah SMP Tamansiswa Batam</p>' +
      '<p class="desk reveal">OSIS SMP Tamansiswa Batam merupakan wadah bagi siswa untuk mengembangkan kepemimpinan, kreativitas, tanggung jawab, kebersamaan, dan berbagai kegiatan positif di lingkungan sekolah.</p>' +
      '<div class="baris-tbl reveal">' +
      '<a href="#/profil" class="tbl tbl-utama">Lihat Profil</a>' +
      '<a href="#/struktur" class="tbl tbl-lain">Struktur Organisasi</a>' +
      "</div>" +
      "</div>" +
      '<div class="statistik">' +
      statHtml +
      "</div>" +
      "</div>" +
      "</section>" +
      '<section class="seksi alt">' +
      '<div class="wrap">' +
      '<div class="tengah reveal" style="margin-bottom:28px">' +
      '<span class="label">Jelajahi</span>' +
      '<h2 class="judul-seksi">Menu Utama Website</h2>' +
      '<p class="sub-seksi">Semua informasi resmi OSIS SMP Tamansiswa Batam dalam satu tempat.</p>' +
      "</div>" +
      '<div class="grid g3">' +
      menuHtml +
      "</div>" +
      "</div>" +
      "</section>" +
      '<section class="seksi">' +
      '<div class="wrap">' +
      '<div class="tengah reveal" style="margin-bottom:28px">' +
      '<span class="label">Tentang OSIS</span>' +
      '<h2 class="judul-seksi">Wadah Siswa Berkarya di Sekolah</h2>' +
      '<p class="sub-seksi">OSIS adalah satu-satunya organisasi resmi siswa di dalam sekolah yang menjadi tempat berlatih berorganisasi, menjalankan kegiatan sekolah, serta menyalurkan minat dan bakat siswa secara positif.</p>' +
      "</div>" +
      '<div class="grid g4">' +
      tentangHtml +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderProfil() {
    var prinsipHtml = data.prinsipTamanSiswa
      .map(function (p) {
        return (
          '<article class="prinsip reveal">' +
          '<p class="jawa" lang="jv">' +
          esc(p.jawa) +
          "</p>" +
          "<h3>" +
          esc(p.judul) +
          "</h3>" +
          "<p>" +
          esc(p.arti) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      kepalaHalaman(
        "Profil SMP Tamansiswa Batam",
        "Sejarah, prinsip dasar, dan informasi resmi Perguruan Tamansiswa Cabang Batam."
      ) +
      '<section class="seksi">' +
      '<div class="wrap">' +
      '<article class="kartu reveal">' +
      '<div class="ikon-kotak" aria-hidden="true">📜</div>' +
      "<h2>Sejarah Sekolah</h2>" +
      '<p style="color:var(--teks-lembut);margin-bottom:0">Taman Siswa adalah institusi pendidikan yang didirikan oleh Ki Hadjar Dewantara pada tanggal 3 Juli tahun 1922 di Yogyakarta. Sekolah Taman Siswa ini sekarang berpusat di Balai Ibu Pawiyatan (Majelis Luhur) di Jalan Taman Siswa, Yogyakarta, dan mempunyai 129 sekolah cabang di berbagai kota di seluruh Indonesia.</p>' +
      "</article>" +
      "</div>" +
      "</section>" +
      '<section class="seksi alt">' +
      '<div class="wrap">' +
      '<div class="tengah reveal" style="margin-bottom:26px">' +
      '<span class="label">Semboyan</span>' +
      '<h2 class="judul-seksi">Prinsip Dasar Taman Siswa</h2>' +
      "</div>" +
      '<div class="grid g3">' +
      prinsipHtml +
      "</div>" +
      "</div>" +
      "</section>" +
      '<section class="seksi">' +
      '<div class="wrap">' +
      '<div class="grid g2">' +
      '<article class="kartu reveal">' +
      '<div class="ikon-kotak" aria-hidden="true">🎨</div>' +
      "<h3>Arti Warna Lambang Taman Siswa</h3>" +
      '<p style="color:var(--teks-lembut)">Warna kuning keemasan melambangkan cahaya, cemerlang, cita-cita luhur. Sedangkan hijau melambangkan harapan, selalu berkembang di dalam bidang pendidikan.</p>' +
      '<p style="color:var(--teks-lembut);margin-bottom:0">Secara keseluruhan, lambang Taman Siswa berarti perjuangan Taman Siswa membina anak didik dan masyarakat secara kreatif dan dinamis dalam mewujudkan masyarakat tertib, damai, dan salam bahagia.</p>' +
      '<div class="daftar-warna">' +
      '<span class="pil-warna"><span class="contoh-warna warna-emas" aria-hidden="true"></span>Kuning keemasan</span>' +
      '<span class="pil-warna"><span class="contoh-warna warna-hijau" aria-hidden="true"></span>Hijau</span>' +
      "</div>" +
      "</article>" +
      '<article class="kartu reveal">' +
      '<div class="ikon-kotak" aria-hidden="true">🏫</div>' +
      "<h3>Profil Taman Siswa Batam</h3>" +
      '<p style="color:var(--teks-lembut);margin-bottom:0">Taman Siswa telah menyebar ke seluruh kota di Indonesia, termasuk Kota Batam yang didirikan pada tahun 1997. Perguruan Taman Siswa Cabang Batam didirikan oleh Ki Titus Wahyu Diatmiko, S.T., yang dimulai dari tingkat Taman Indria (Taman Kanak-kanak), Taman Muda (Sekolah Dasar), dan Taman Dewasa (Sekolah Menengah Pertama).</p>' +
      "</article>" +
      "</div>" +
      "</div>" +
      "</section>" +
      '<section class="seksi alt">' +
      '<div class="wrap">' +
      '<div class="tengah reveal" style="margin-bottom:26px">' +
      '<span class="label">Informasi</span>' +
      '<h2 class="judul-seksi">Informasi Sekolah</h2>' +
      "</div>" +
      '<div class="kolom-info">' +
      '<article class="kartu reveal">' +
      '<div class="info">' +
      '<div class="ikon-kotak" aria-hidden="true">📍</div>' +
      "<div><b>Lokasi</b><span>Komp. Naga Jaya, Buliang, Kec. Batu Aji, Kota Batam, Kepulauan Riau 29424</span></div>" +
      "</div>" +
      '<div class="info">' +
      '<div class="ikon-kotak" aria-hidden="true">🕗</div>' +
      "<div><b>Jam Operasional</b><span>Senin – Jumat, 07.00 – 16.00 WIB</span></div>" +
      "</div>" +
      '<div class="info">' +
      '<div class="ikon-kotak" aria-hidden="true">🌐</div>' +
      "<div><b>Website Sekolah</b><span>Tamansiswabatam.com</span></div>" +
      "</div>" +
      '<div style="margin-top:18px">' +
      '<a href="https://tamansiswabatam.com" target="_blank" rel="noopener noreferrer" class="tbl tbl-utama">Kunjungi Website Sekolah ↗</a>' +
      "</div>" +
      "</article>" +
      '<article class="kartu reveal">' +
      '<div class="peta-bungkus">' +
      '<iframe title="Peta lokasi SMP Tamansiswa Batam" src="https://www.google.com/maps?q=1.0513056,103.9797583&hl=id&z=17&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
      "</div>" +
      '<a href="https://www.google.com/maps/search/?api=1&query=1.0513056,103.9797583" target="_blank" rel="noopener noreferrer" class="tbl tbl-lain">Buka di Google Maps ↗</a>' +
      "</article>" +
      '<article class="kartu tengah reveal">' +
      '<div class="ikon-kotak tengah-ikon" aria-hidden="true">📰</div>' +
      "<h3>Pengumuman dan Blog</h3>" +
      '<p style="color:var(--teks-lembut)">Yuk mampir <strong>tamvesta.web.id</strong> untuk info pengumuman dan blog terbaru.</p>' +
      '<a href="https://tamvesta.web.id" target="_blank" rel="noopener noreferrer" class="tbl tbl-lain">Kunjungi tamvesta.web.id ↗</a>' +
      "</article>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderStruktur() {
    var divisiHtml = data.divisi
      .map(function (div) {
        var isi;
        if (div.anggota.length > 0) {
          isi =
            '<div class="grid g4">' +
            div.anggota
              .map(function (a) {
                return kartuAnggota(a);
              })
              .join("") +
            "</div>";
        } else {
          isi = '<div class="kosong">' + esc(div.pesanKosong) + "</div>";
        }

        return (
          '<section class="divisi reveal">' +
          '<div class="divisi-kepala">' +
          '<div class="ikon-kotak" aria-hidden="true">' +
          div.ikon +
          "</div>" +
          "<h3>" +
          esc(div.nama) +
          "</h3>" +
          '<span class="chip">' +
          div.anggota.length +
          " anggota</span>" +
          "</div>" +
          isi +
          "</section>"
        );
      })
      .join("");

    var subOrgHtml = data.subOrganisasi
      .map(function (sub, idx) {
        var pimpinanCards = sub.pimpinan
          .map(function (p) {
            return kartuAnggota(p, { utama: true });
          })
          .join("");

        var anggotaCards = sub.anggota
          .map(function (a) {
            return kartuAnggota(a);
          })
          .join("");

        var blok =
          '<div class="reveal">' +
          '<div class="divisi-kepala">' +
          '<div class="ikon-kotak" aria-hidden="true">' +
          sub.ikon +
          "</div>" +
          "<h3>" +
          esc(sub.nama) +
          "</h3>" +
          '<span class="chip">' +
          sub.pengurusCount +
          " pengurus</span>" +
          "</div>" +
          '<p style="color:var(--teks-lembut);margin-bottom:18px">' +
          esc(sub.deskripsi) +
          "</p>" +
          '<div class="grid g3" style="margin-bottom:18px">' +
          pimpinanCards +
          "</div>" +
          '<div class="grid g4">' +
          anggotaCards +
          "</div>" +
          "</div>";

        if (idx === 0) {
          blok += '<div><hr class="pemisah-sub"></div>';
        }
        return blok;
      })
      .join("");

    return (
      kepalaHalaman(
        "Struktur Organisasi",
        "Susunan pengurus OSIS SMP Tamansiswa Batam beserta bidang KSP dan BSP."
      ) +
      '<section class="seksi">' +
      '<div class="wrap">' +
      '<div class="tengah reveal" style="margin-bottom:26px">' +
      '<span class="label">Pimpinan</span>' +
      '<h2 class="judul-seksi">Bagan Kepengurusan</h2>' +
      "</div>" +
      '<div class="bagan-scroll reveal">' +
      '<div class="bagan">' +
      kartuAnggota(data.pimpinan.pembina, { utama: true, simpul: true }) +
      '<div class="garis-v" aria-hidden="true"></div>' +
      '<div class="garis-h" aria-hidden="true"></div>' +
      '<div class="garis-v" aria-hidden="true"></div>' +
      '<div class="pasangan">' +
      kartuAnggota(data.pimpinan.ketua, { utama: true, simpul: true }) +
      kartuAnggota(data.pimpinan.wakil, { utama: true, simpul: true }) +
      "</div>" +
      "</div>" +
      "</div>" +
      '<p class="petunjuk-geser">← geser untuk melihat bagan →</p>' +
      "</div>" +
      "</section>" +
      '<section class="seksi alt">' +
      '<div class="wrap">' +
      '<div class="tengah reveal" style="margin-bottom:18px">' +
      '<span class="label">Bidang</span>' +
      '<h2 class="judul-seksi">Divisi & Anggota OSIS</h2>' +
      "</div>" +
      divisiHtml +
      "</div>" +
      "</section>" +
      '<section class="seksi">' +
      '<div class="wrap">' +
      '<div class="tengah reveal" style="margin-bottom:28px">' +
      '<span class="label">Sub Organisasi</span>' +
      '<h2 class="judul-seksi">KSP & BSP</h2>' +
      '<p class="sub-seksi">Dua bidang khusus di bawah naungan OSIS SMP Tamansiswa Batam.</p>' +
      "</div>" +
      subOrgHtml +
      "</div>" +
      "</section>"
    );
  }

  function renderSosial() {
    var daftar = [
      {
        kelas: "sos-ig",
        ikon: svgIkon.ig,
        nama: "Instagram",
        handle: "@osistamsisbatam",
        tautan: "https://instagram.com/osistamsisbatam",
        tombol: "Kunjungi Instagram ↗"
      },
      {
        kelas: "sos-tt",
        ikon: svgIkon.tt,
        nama: "TikTok",
        handle: "@osistmsbatam",
        tautan: "https://tiktok.com/@osistmsbatam",
        tombol: "Kunjungi TikTok ↗"
      },
      {
        kelas: "sos-web",
        ikon: svgIkon.web,
        nama: "Website Sekolah",
        handle: "Tamansiswabatam.com",
        tautan: "https://tamansiswabatam.com",
        tombol: "Kunjungi Website ↗"
      }
    ];

    var cards = daftar
      .map(function (s) {
        return (
          '<article class="kartu sosial ' +
          s.kelas +
          ' reveal">' +
          '<div class="lingkar" aria-hidden="true">' +
          s.ikon +
          "</div>" +
          "<h3>" +
          esc(s.nama) +
          "</h3>" +
          '<div class="handle">' +
          esc(s.handle) +
          "</div>" +
          '<a href="' +
          esc(s.tautan) +
          '" target="_blank" rel="noopener noreferrer" class="tbl tbl-utama">' +
          esc(s.tombol) +
          "</a>" +
          "</article>"
        );
      })
      .join("");

    return (
      kepalaHalaman(
        "Sosial Media OSIS SMP Tamansiswa Batam",
        "Ikuti akun resmi kami untuk informasi kegiatan, dokumentasi, dan pengumuman terbaru."
      ) +
      '<section class="seksi">' +
      '<div class="wrap">' +
      '<div class="grid g3">' +
      cards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderComingSoon(judul, deskripsi, pesan) {
    return (
      kepalaHalaman(judul, deskripsi) +
      '<section class="seksi">' +
      '<div class="wrap">' +
      '<div class="segera reveal">' +
      '<div class="segera-isi">' +
      '<span class="ikon" aria-hidden="true">🚧</span>' +
      "<h2>COMING SOON</h2>" +
      '<p style="color:var(--teks-lembut);max-width:48ch;margin:10px auto 0">' +
      esc(pesan) +
      "</p>" +
      '<div class="titik" aria-hidden="true"><i></i><i></i><i></i></div>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderHubungi() {
    return (
      kepalaHalaman(
        "Hubungi OSIS SMP Tamansiswa Batam",
        "Silakan hubungi kami melalui WhatsApp atau email resmi OSIS."
      ) +
      '<section class="seksi">' +
      '<div class="wrap">' +
      '<div class="grid g2" style="max-width:820px;margin-inline:auto">' +
      '<article class="kartu kontak-kartu wa reveal">' +
      '<div class="lingkar" aria-hidden="true">' +
      svgIkon.wa +
      "</div>" +
      "<h3>WhatsApp</h3>" +
      '<div class="nilai">+62 851-8573-9546</div>' +
      '<a href="https://wa.me/6285185739546?text=Hallo!" target="_blank" rel="noopener noreferrer" class="tbl tbl-utama">Chat WhatsApp ↗</a>' +
      '<p class="kontak-catatan">Pesan otomatis: “Hallo!”</p>' +
      "</article>" +
      '<article class="kartu kontak-kartu mail reveal">' +
      '<div class="lingkar" aria-hidden="true">' +
      svgIkon.mail +
      "</div>" +
      "<h3>Gmail</h3>" +
      '<div class="nilai">osistamsisbatam@gmail.com</div>' +
      '<a id="foot-mail" href="mailto:osistamsisbatam@gmail.com" class="tbl tbl-utama">Kirim Email ↗</a>' +
      '<p class="kontak-catatan">Akan membuka aplikasi email Anda.</p>' +
      "</article>" +
      "</div>" +
      '<article class="kartu reveal" style="max-width:820px;margin:22px auto 0">' +
      '<div class="info">' +
      '<div class="ikon-kotak" aria-hidden="true">📍</div>' +
      "<div><b>Alamat Sekolah</b><span>Komp. Naga Jaya, Buliang, Kec. Batu Aji, Kota Batam, Kepulauan Riau 29424</span></div>" +
      "</div>" +
      '<div class="info">' +
      '<div class="ikon-kotak" aria-hidden="true">🕗</div>' +
      "<div><b>Jam Operasional</b><span>Senin – Jumat, 07.00 – 16.00 WIB</span></div>" +
      "</div>" +
      "</article>" +
      "</div>" +
      "</section>"
    );
  }

  var daftarRute = {
    beranda: {
      judul: data.judulDasar,
      render: renderBeranda
    },
    profil: {
      judul: "Profil — OSIS SMP Tamansiswa Batam",
      render: renderProfil
    },
    struktur: {
      judul: "Struktur Organisasi — OSIS SMP Tamansiswa Batam",
      render: renderStruktur
    },
    sosial: {
      judul: "Sosial Media — OSIS SMP Tamansiswa Batam",
      render: renderSosial
    },
    mpls: {
      judul: "MPLS — OSIS SMP Tamansiswa Batam",
      render: function () {
        return renderComingSoon(
          "MPLS SMP TAMANSISWA BATAM",
          "Masa Pengenalan Lingkungan Sekolah — informasi, jadwal, kegiatan, tata tertib, dokumentasi, dan pengumuman.",
          "Informasi MPLS akan segera diperbarui."
        );
      }
    },
    event: {
      judul: "Event — OSIS SMP Tamansiswa Batam",
      render: function () {
        return renderComingSoon(
          "Event & Kegiatan OSIS",
          "Agenda, dokumentasi, dan informasi kegiatan OSIS SMP Tamansiswa Batam.",
          "Berbagai kegiatan dan event OSIS SMP Tamansiswa Batam akan segera hadir."
        );
      }
    },
    hubungi: {
      judul: "Hubungi — OSIS SMP Tamansiswa Batam",
      render: renderHubungi
    }
  };

  var pengamatReveal = null;

  function ungkapTerlihat() {
    var belum = konten.querySelectorAll(".reveal:not(.masuk)");
    belum.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.98) {
        el.classList.add("masuk");
        if (pengamatReveal) {
          pengamatReveal.unobserve(el);
        }
      }
    });
  }

  function aktifkanReveal() {
    var semua = konten.querySelectorAll(".reveal");
    if (pengamatReveal) {
      pengamatReveal.disconnect();
    }

    semua.forEach(function (el, i) {
      el.style.transitionDelay = (i % 6) * 45 + "ms";
    });

    if (!("IntersectionObserver" in window)) {
      semua.forEach(function (el) {
        el.classList.add("masuk");
      });
      return;
    }

    pengamatReveal = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("masuk");
            pengamatReveal.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    semua.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.98) {
        el.classList.add("masuk");
      } else {
        pengamatReveal.observe(el);
      }
    });
  }

  function ambilRuteAktif() {
    var hash = window.location.hash || "#/beranda";
    var nama = hash.replace(/^#\/?/, "").split("/")[0].toLowerCase();
    return daftarRute[nama] ? nama : "beranda";
  }

  function perbaruiNavAktif(rute) {
    var links = menu.querySelectorAll("a[data-rute]");
    links.forEach(function (a) {
      if (a.getAttribute("data-rute") === rute) {
        a.classList.add("aktif");
        a.setAttribute("aria-current", "page");
      } else {
        a.classList.remove("aktif");
        a.removeAttribute("aria-current");
      }
    });
  }

  function tutupMenu() {
    menu.classList.remove("buka");
    burger.classList.remove("buka");
    burger.setAttribute("aria-expanded", "false");
  }

  function renderRute() {
    var rute = ambilRuteAktif();
    var halaman = daftarRute[rute];

    document.title = halaman.judul;
    perbaruiNavAktif(rute);
    tutupMenu();

    konten.innerHTML = halaman.render();
    konten.style.animation = "none";
    void konten.offsetWidth;
    konten.style.animation = "";

    window.scrollTo({ top: 0, behavior: "auto" });
    aktifkanReveal();
  }

  // Navigasi mobile drawer
  burger.addEventListener("click", function () {
    var terbuka = menu.classList.toggle("buka");
    burger.classList.toggle("buka", terbuka);
    burger.setAttribute("aria-expanded", terbuka ? "true" : "false");
  });

  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) {
      tutupMenu();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      tutupMenu();
    }
  });

  // Navbar shadow & back-to-top visibility
  function cekScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    navbar.classList.toggle("turun", y > 12);
    tombolKeAtas.classList.toggle("tampil", y > 360);
    ungkapTerlihat();
  }

  window.addEventListener("scroll", cekScroll, { passive: true });
  tombolKeAtas.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Partikel Splash Canvas
  var animPartikelId = null;

  function jalankanPartikel() {
    var canvas = document.getElementById("partikel");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var daftarPartikel = [];
    var jumlah = 42;

    function aturUkuran() {
      canvas.width = canvas.offsetWidth || window.innerWidth;
      canvas.height = canvas.offsetHeight || window.innerHeight;
    }

    function buatPartikel() {
      daftarPartikel = [];
      for (var i = 0; i < jumlah; i++) {
        daftarPartikel.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: 1.2 + Math.random() * 2.8,
          vx: (Math.random() - 0.5) * 0.45,
          vy: -0.15 - Math.random() * 0.45,
          alpha: 0.25 + Math.random() * 0.5,
          warna: i % 3 === 0 ? "255,255,255" : "47,131,242"
        });
      }
    }

    function gambar() {
      if (!document.getElementById("splash")) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < daftarPartikel.length; i++) {
        var p = daftarPartikel[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + p.warna + "," + p.alpha + ")";
        ctx.fill();
      }
      animPartikelId = window.requestAnimationFrame(gambar);
    }

    aturUkuran();
    buatPartikel();
    window.addEventListener("resize", aturUkuran);
    gambar();
  }

  function tutupSplash() {
    if (!splash || splash.classList.contains("keluar")) return;
    splash.classList.add("keluar");
    situs.classList.add("tampil");
    aktifkanReveal();

    window.setTimeout(function () {
      if (animPartikelId) {
        window.cancelAnimationFrame(animPartikelId);
      }
      if (splash && splash.parentNode) {
        splash.parentNode.removeChild(splash);
      }
      splash = null;
    }, 650);
  }

  if (tombolMasuk) {
    tombolMasuk.addEventListener("click", tutupSplash);
  }

  window.addEventListener("hashchange", renderRute);

  // Inisialisasi
  jalankanPartikel();
  renderRute();
  cekScroll();
})();
