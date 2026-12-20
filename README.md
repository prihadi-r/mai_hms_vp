# M-AI HMS VP

![Odoo 18](https://img.shields.io/badge/Odoo-18-714B67?style=for-the-badge&logo=odoo&logoColor=white)
![Cython](https://img.shields.io/badge/Cython-compiled-F3A712?style=for-the-badge&logo=cython&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-image-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![GHCR](https://img.shields.io/badge/GHCR-mai__hms__vp-181717?style=for-the-badge&logo=github&logoColor=white)
![Version](https://img.shields.io/badge/version-1.1.0-2E7D78?style=for-the-badge)
![License](https://img.shields.io/badge/license-Commercial%20by%20agreement-C8A15D?style=for-the-badge)
![Release](https://img.shields.io/github/v/release/prihadi-r/mai_hms_vp?style=for-the-badge)

**M-AI HMS VP** adalah distribusi **compiled Cython** dari backend hotel M-AI HMS
untuk **Odoo 18**. Repositori ini merupakan rilis terkompilasi: aplikasi terdiri
dari ekstensi `.so`, data XML/CSV, aset UI statis, serta manifest/initializer
metadata. **Tidak ada file `.py` aplikasi di repositori ini.**

- 4 addon: `mai_hms`, `mai_hms_ops`, `mai_hms_web`, `mai_mobile_api`
- 45 ekstensi Cython `.so`
- Backoffice 11 layar + REST API `/api/v1`
- Klik nama orang → Contacts (`res.partner`); klik nama barang → Products (`product.product`)
- Tata Graha: tombol Mundur/Maju pada setiap kartu Papan kamar prioritas; title tiket membuka detail
- Fase 6 **79/79** dan Fase 7 **6/6** selesai; 0 field Selection kustom
- 5 role backoffice: Front Desk, Back Office, Accounting Officer, Customer Service, Manager
- Image Docker multi-stage berbasis `odoo:18.0`
- Registry: `ghcr.io/prihadi-r/mai_hms_vp`

## Social preview

![M-AI HMS VP social preview](social-preview.png)

File `social-preview.png` berukuran **1280 × 640 piksel**, dibuat dari `flyer.png`
promosi M-AI HMS dan dioptimalkan menjadi **184 KB** (di bawah batas ideal
300 KB untuk WhatsApp). Gunakan file ini di **Settings → General → Social
preview → Edit → Upload an image** pada repositori GitHub.

## Screenshot

Screenshot berikut diambil dari instance demo M-AI HMS (Odoo 18, properti
Sagara Nusantara, 120 kamar).

### Layar utama — Pusat Kendali

Ringkasan operasi hari ini: okupansi, ADR, RevPAR, pendapatan, kedatangan,
Pusat Bantuan, dan sumber pemesanan dalam satu layar.

![Pusat Kendali M-AI HMS](screenshots/01-layar-utama.png)

### Reservasi

Daftar reservasi dengan pencarian, filter status, sumber pemesanan, saldo,
status menginap, serta akses ke detail tamu dan Contacts Odoo.

![Reservasi M-AI HMS](screenshots/02-reservasi.png)

### Keanggotaan & Loyalitas

Tier Island Club, Ocean Circle, Sagara Reserve, anggota teratas, kampanye
aktif, poin, dan nilai seumur hidup anggota.

![Keanggotaan M-AI HMS](screenshots/03-keanggotaan.png)

## Docker image

```bash
docker pull ghcr.io/prihadi-r/mai_hms_vp:1.1.0
```

Tag yang tersedia:

| Tag | Keterangan |
|---|---|
| `1.1.0` | rilis ini |
| `v1.1.0` | alias dengan awalan `v` |
| `latest` | build terbaru dari branch/tag yang diterbitkan |

Image mendukung **`linux/amd64`** dan **Python 3.12** (basis `odoo:18.0`).

- Image digest `1.1.0`: `sha256:22a6dfd67d372c1cc258ca7d4bf62048bd1944013e8e11aa01eaec8d78df1163`
- Release: [v1.1.0](https://github.com/prihadi-r/mai_hms_vp/releases/tag/v1.1.0)
- Akses anonim GHCR sudah diverifikasi (`docker manifest inspect` berhasil).

## Quick start

Butuh Docker Engine dengan Compose v2. Cloning repositori:

```bash
git clone https://github.com/prihadi-r/mai_hms_vp.git
cd mai_hms_vp

# 1) instal modul ke database baru (sekali saja) dan seed data demo
docker compose --profile init run --rm init

# 2) jalankan Odoo
docker compose up -d odoo
```

Buka:

| Tujuan | URL |
|---|---|
| Backoffice | <http://localhost:18069/mai-hms> |
| Login Odoo | <http://localhost:18069/web/login?db=mai_hms> |
| Health API | <http://localhost:18069/api/v1/health> |
| Preview situs tamu | <http://localhost:18069/mai-hms/site> |

Port host dapat diubah dengan `MAI_HMS_VP_PORT`, misalnya
`MAI_HMS_VP_PORT=18070 docker compose up -d odoo`.

### Menggunakan release

Tag rilis juga menyertakan `docker-compose.yml` sebagai aset. Unduh dari halaman
[Releases](https://github.com/prihadi-r/mai_hms_vp/releases), lalu:

```bash
docker compose --profile init run --rm init
docker compose up -d odoo
```

Image yang dipakai compose dapat diganti lewat `MAI_HMS_VP_IMAGE`:

```bash
MAI_HMS_VP_IMAGE=ghcr.io/prihadi-r/mai_hms_vp:latest docker compose up -d odoo
```

## Akun demo

Semua akun memakai password **`MaiHms2026!`**. Ganti sebelum dipakai di jaringan
yang tidak tepercaya.

| Role | Login | Landing setelah login | Menu |
|---|---|---|---|
| Admin Odoo | `admin` | Backend Odoo | Semua menu jika membuka `/mai-hms` |
| Manager | `ayu@sagara-nusantara.id` | `#/command` | Semua 11 layar |
| Front Desk | `frontdesk@sagara-nusantara.id` | `#/frontdesk` | Resepsionis, Reservasi, Tata Graha, Pusat Bantuan |
| Back Office | `backoffice@sagara-nusantara.id` | `#/command` | Operasional, situs web, loyalitas, inventaris, SDM, laporan |
| Accounting Officer | `accounting@sagara-nusantara.id` | `#/finance` | Akuntansi & Keuangan, Laporan |
| Customer Service | `customerservice@sagara-nusantara.id` | `#/helpdesk` | Reservasi, Pusat Bantuan, Keanggotaan |
| Tamu | `sofia@sagara-nusantara.id` | Portal tamu | Tidak dapat membuka `/mai-hms` |

Panduan pengguna lengkap dengan screenshot tersedia di
[USER_GUIDE.pdf](USER_GUIDE.pdf).

## Cara build

```bash
docker build -t ghcr.io/prihadi-r/mai_hms_vp:1.1.0 .
```

Build menggunakan multi-stage:

1. Stage `metadata` menyalin addon terkompilasi dan menjalankan
   `docker/generate-metadata.sh`.
2. Script membuat **metadata saja**:
   - `__manifest__.json` → `__manifest__.py`
   - `__init__.json` → `__init__.py` (hanya import)
3. Stage final menyalin addon hasil stage tersebut ke `/mnt/extra-addons`.

Tidak ada logika aplikasi Python yang disertakan. File `.py` di dalam image
hanya berupa metadata manifest dan initializer import yang dibutuhkan Odoo;
Odoo sendiri tetap membawa file Python inti di image dasarnya.

## Isi repositori

```text
mai_hms_vp/
├── addons/                       # 45 ekstensi .so + XML/CSV/static + JSON metadata
├── docker/
│   └── generate-metadata.sh      # manifest/init JSON -> metadata .py saat build
├── .github/workflows/
│   └── docker-publish.yml        # build & push GHCR saat tag v*
├── Dockerfile
├── docker-compose.yml
├── odoo.conf
├── USER_GUIDE.pdf
├── VERSION
└── README.md
```

Tidak ada file `.py` di repositori. Cek sendiri:

```bash
find . -name '*.py'
# tidak ada output
```

## Verifikasi build

Build terkompilasi sudah diuji pada database Odoo 18 baru:

- **130 modul** Odoo dimuat; modul kustom terpasang.
- Seed data berjalan: reservasi, kamar, tiket, anggota, serta data operasional.
- **Smoke test API 23/23 lulus** pada image terkompilasi (rilis 1.1.0).
- Rincian pengujian ada di [docs/VERIFICATION.md](docs/VERIFICATION.md).
- Login backoffice Front Desk mendarat di `/mai-hms#/frontdesk`; menu role tampil;
  **0 console error**.
- API `/api/v1/health`, login staf/tamu, dashboard, dan alur booking/check-in/out
  berjalan dari controller terkompilasi.
- Hanya 1 pesan docutils bawaan modul `mail` (`Unexpected indentation`) yang
  muncul saat instalasi; tidak berasal dari addon M-AI HMS.

Lingkungan build:

- Cython 3.3.2
- Python 3.12 (base image `odoo:18.0`)
- Ubuntu 24.04 glibc 2.39
- Arsitektur `amd64`

## Batasan

- Image ini bergantung pada **Odoo 18.0** dan **Python 3.12**; jangan menyalin
  `.so` ke image Odoo versi lain.
- Image hanya untuk arsitektur `linux/amd64`.
- Demo memakai password tetap dan HTTP lokal. Ganti `admin_passwd`, password DB,
  dan kredensial demo sebelum produksi; pasang HTTPS di depan Odoo.
- Sesuai arsitektur M-AI HMS, beberapa tombol sekunder di backoffice masih
  berupa toast/angka ilustratif. Lihat `USER_GUIDE.pdf` untuk cakupan fitur.
- Aplikasi Flutter belum menjadi bagian repositori terkompilasi ini.
- Untuk mengubah logika aplikasi, ubah sumber privat M-AI HMS lalu compile ulang;
  repositori ini tidak menyertakan source `.py`.

## Lisensi

Addon kustom M-AI HMS — termasuk source code, compiled `.so`, UI, API, dokumentasi, dan materi terkait — adalah **proprietary dan komersial**. Penggunaan, distribusi, hosting, atau eksploitasi komersial hanya diperbolehkan berdasarkan **Commercial Agreement tertulis yang ditandatangani oleh M-AI Solution dan licensee**. Tanpa perjanjian tersebut, tidak ada lisensi yang diberikan.

- Ketentuan lengkap: [LICENSE.md](LICENSE.md)
- Metadata manifest addon: `Other proprietary`
- Odoo 18 dan komponen pihak ketiga lain tetap mengikuti lisensi masing-masing (Odoo: LGPL).
- Rilis **1.0.1** dan seterusnya memakai lisensi komersial ini; rilis historis 1.0.0 sebelumnya dipublikasikan dengan metadata LGPL-3.

## Tags

`#cython` `#odoo` `#odoo18` `#docker` `#ghcr` `#hotel-management-system` `#hms` `#python` `#compiled` `#indonesia`

---

**Pemilik:** M-AI Solution · **Versi:** 1.0.1 · **Repo:** [prihadi-r/mai_hms_vp](https://github.com/prihadi-r/mai_hms_vp)
