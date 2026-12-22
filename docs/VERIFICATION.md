# Verifikasi M-AI HMS VP

Tanggal verifikasi: 19 Desember 2026.

## Repositori

- `find . -name '*.py'` tidak menemukan file di repositori.
- 28 ekstensi Cython `.so` untuk 4 addon: `mai_hms`, `mai_hms_ops`, `mai_hms_web`, `mai_mobile_api`.
- Metadata tersimpan sebagai JSON:
  - 4 `__manifest__.json`
  - 9 `__init__.json`
- Image Docker berisi 28 `.so` addon. Saat build, metadata JSON diubah menjadi
  `__manifest__.py` (metadata) dan `__init__.py` (import) yang dibutuhkan Odoo.

## Lisensi

- Lisensi komersial proprietary berdasarkan Commercial Agreement tertulis ditambahkan sebagai `LICENSE.md`.
- Keempat `__manifest__.json` menggunakan `"license": "Other proprietary"`.
- Manifest yang dihasilkan di dalam image memakai nilai yang sama.
- Image memuat `/opt/mai-hms/LICENSE.md` dan label `org.opencontainers.image.licenses=LicenseRef-MAI-Commercial`.
- Odoo core dan komponen pihak ketiga tetap mengikuti lisensi masing-masing.

## Build

- Base image: `odoo:18.0` (Python 3.12.3, Ubuntu 24.04, glibc 2.39)
- Tools: Cython 3.3.2, gcc 13.3.0
- Arsitektur hasil: `linux/amd64`, suffix ekstensi `cpython-312-x86_64-linux-gnu.so`
- Docker build multi-stage berhasil; ukuran image sekitar 2,96 GB.
- Di dalam image: 28 `.so`, 4 manifest, 9 initializer. Tidak ada source logic `.py`
  addon; file Python inti Odoo tetap ada di base image.

## Instalasi bersih

- Database baru `mai_hms`; perintah instalasi:
  `odoo -d mai_hms -i mai_mobile_api,mai_hms_web --without-demo=all --stop-after-init --no-http`
- **65 modul** dimuat; `mai_hms`, `mai_hms_ops`, `mai_hms_web`, `mai_mobile_api` terpasang.
- Seed data berjalan melalui hook yang terkompilasi.
- Hanya ada 1 pesan docutils bawaan modul `mail` (`Unexpected indentation`),
  bukan error addon kustom.

## Fungsional

- `docker compose --profile init run --rm init` berhasil membuat dan mengisi database.
- `docker compose up -d odoo` menjalankan image final; health API merespons.
- Login API staf berhasil (`/api/v1/auth/login`) dan dashboard staf mengembalikan data.
- Smoke test API lengkap pada image terkompilasi: **21 lulus, 0 gagal**
  (autentikasi, jalan tamu, booking, check-in/out, tiket, loyalitas, isolasi data tamu).
- Login backoffice Front Desk (Playwright) mendarat di `/mai-hms#/frontdesk`;
  menu role tampil dan **0 console error** pada image terkompilasi.
- Compose final diuji pada port host terpisah; database dan seed berjalan.

## Kompatibilitas

`.so` terikat pada Python 3.12, glibc 2.39, dan arsitektur amd64. Image dirancang
untuk dijalankan dengan basis `odoo:18.0` yang sama; jangan menyalin `.so` ke
runtime Odoo dengan versi Python/arsitektur berbeda.


## Distribusi Docker — rilis 1.0.0 (historis)

- GitHub Actions run `50473083240` selesai dengan status **success**.
- Tags image yang berhasil di-push: `1.0.0`, `v1.0.0`, `latest`.
- Image digest (tag `1.0.0`): `sha256:5f6dd28a002e0e5cc02b62e5d38e6b33237838f71964edfb6a76b41d83c3271b`.
- Akses publik diverifikasi tanpa login: `docker manifest inspect ghcr.io/prihadi-r/mai_hms_vp:1.0.0` berhasil.
- Image rilis di-pull dari GHCR dan dijalankan dengan database yang sudah ada:
  health API oke, login API Front Desk oke, dan backoffice Front Desk mendarat di
  `/mai-hms#/frontdesk` dengan menu role yang benar.
- Smoke test API pada image rilis yang di-pull: **21 lulus, 0 gagal**.
- GitHub Release `v1.0.0` dibuat dengan aset `docker-compose.yml` dan `USER_GUIDE.pdf`.


## Distribusi Docker 1.0.1 — lisensi komersial

- GitHub Actions run `50477280756` selesai dengan status **success**.
- Tags image: `1.0.1`, `v1.0.1`, `latest`.
- Image digest (tag `1.0.1`): `sha256:92b69b8d0811ade64f725bab564d788f48dab27522d98ecfcf77121514a4ef1c`.
- Manifest addon di dalam image memakai `'license': 'Other proprietary'`; metadata lisensi
  di database Odoo juga `Other proprietary` untuk keempat modul kustom.
- Image memuat `/opt/mai-hms/LICENSE.md` dan label `org.opencontainers.image.licenses=LicenseRef-MAI-Commercial`.
- Akses publik diverifikasi tanpa login; image di-pull dari GHCR.
- Instalasi bersih pada image 1.0.1: **65 modul** dimuat.
- Smoke test API pada image 1.0.1: **21 lulus, 0 gagal**.
- Health API merespons dari image 1.0.1 yang dijalankan dengan Compose.


## Distribusi Docker 1.1.0 — Contacts/Products + Tata Graha + rilis terbaru

- Sumber kompilasi: addon utama M-AI HMS (Fase 6 79/79, Fase 7 6/6) dengan
  Cython 3.0.11 di image builder `odoo:18.0`.
- Repositori: **45 ekstensi `.so`**, **4 `__manifest__.json`**, **10 `__init__.json`**,
  **0 file `.py` aplikasi**. Metadata hanya manifest/initializer.
- Image Docker lokal `ghcr.io/prihadi-r/mai_hms_vp:1.1.0` berhasil dibangun:
  **45 `.so`**, 14 metadata `.py` setelah tahap `generate-metadata`.
- Clean install database baru `mai_hms_vp_test`:
  `odoo -d mai_hms_vp_test -i mai_mobile_api,mai_hms_web --without-demo=all --stop-after-init --no-http`
  berhasil (**130 modul** Odoo terpasang).
- Seed data tersedia: 16 reservasi, 120 kamar, 6 tiket, 13 anggota; modul
  `mai_hms`, `mai_hms_ops`, `mai_hms_web`, `mai_mobile_api` termuat dari `.so`.
- Smoke API pada image kompilasi: **23 lulus, 0 gagal**.
- Health API `/api/v1/health` merespons dari image 1.1.0.
- 11 rute backoffice dapat dibuka dari image kompilasi; fungsi utama (Contacts,
  Products, Tata Graha, tiket, laporan) tersedia.
- Catatan: halaman website Odoo bawaan dapat mencatat 500 untuk aset logo/favicon
  website karena image rilis tidak membawa filestore website; bukan bagian
  backoffice M-AI HMS.


### Distribusi GHCR 1.1.0

- GitHub Actions run `50568578547` selesai **success** (40 detik).
- Tag image: `1.1.0`, `v1.1.0`, `latest`.
- Image digest (ketiganya sama): `sha256:22a6dfd67d372c1cc258ca7d4bf62048bd1944013e8e11aa01eaec8d78df1163`.
- Workflow: https://github.com/prihadi-r/mai_hms_vp/actions/runs/50568578547
- Image lokal 1.1.0 juga sudah diuji: 45 `.so`, 130 modul pada database bersih,
  seed berjalan, smoke API 23/23, health API ok.


## Distribusi Docker 1.3.2 — zero-Python Cython + website publik/mobile

- Repositori: **55 `.so`** untuk 4 addon (termasuk package `__init__`), **4 `__manifest__.json`**, **0 `.py`**.
- Build image: `ghcr.io/prihadi-r/mai_hms_vp:1.3.2`; addon di `/mnt/extra-addons` berisi 55 `.so`, 0 `.py`, 4 manifest JSON; loader manifest Odoo dipatch untuk JSON.
- Fitur: `/mai-hms/site` publik tanpa login; kalender check-in/check-out, pilihan dewasa/kamar; booking website mobile nyata (2 kamar → 2 reservasi).
- Local image boot: exit 0; health API ok; anonymous site HTTP 200.
- Smoke API 23/23; guard 0 Selection / 0 toast; Flutter analyze 0.
- GHCR workflow: 50618576814; digest: sha256:05f6b15335d76e347c8db3af3244e850b01804c0df70a89e7d684df997c19559.


## Distribusi Docker 1.3.3 — konten addon identik dengan `mai_hms`

- Addon di repo/image: **55 `.so`**, **0 `.py`**, **4 `__manifest__.json`**.
- Dibandingkan dengan `ghcr.io/prihadi-r/mai_hms:1.3.3`: `diff -qr` addon = **0 perbedaan**.
- Image publik `ghcr.io/prihadi-r/mai_hms_vp:1.3.3` dibangun dari tag `v1.3.3`.
- GHCR workflow: 50623235903; digest: sha256:c4c9c5c812258e487eb5cac83a422d009a333a26d430bd7fa6bf10d3499293f1.


## Distribusi Docker 1.4.0 — POS restoran/mart + Windows deployment

- Addon: **55 `.so`**, **0 `.py`**, 4 manifest JSON; identik dengan `mai_hms:1.4.0`.
- POS: Hotel Restaurant + Small Mart; 12 produk menu + 12 produk mart; 200 transaksi contoh (100 + 100), 200 payment, session closed.
- Windows: bundle `deploy/windows/` (Docker Compose, `deploy.ps1`, seed script, README).
- GHCR workflow: 50949575092; digest: sha256:66c62348f94d31367a3bc30e22d058fd94ec0acfa7cb4d6e555454a2669366f9.


## Distribusi Docker 1.4.1 — POS menu backoffice + POS UI fix

- Backoffice `/mai-hms`: grup **Kasir (POS)** menampilkan tautan POS Hotel Restaurant, Small Mart, Spa.
- POS UI hanya crash `last_session_closing_date` sudah diperbaiki: session tertutup punya `start_at`/`stop_at`.
- Addon tetap 55 `.so`, 0 `.py`, 4 manifest JSON; identik dengan `mai_hms:1.4.1`.
- GHCR workflow: 51075454460; digest: sha256:3410c836cadf2a94f6f72165595f9799b1fbba0b3dedf33e661c1a4f6c8782a6.


## Distribusi Docker 1.4.2 — restaurant floor plan

- Hotel Restaurant: 2 floor POS, **Main Dining** 15 meja (1–15) + **Terrace** 6 meja (21–26).
- Background PNG floor plan; posisi/bentuk/kursi/warna/identifier meja.
- POS `Plan` screen menampilkan 2 tab floor + 21 meja; 0 console error.
- Addon 55 `.so`, 0 `.py`, 4 manifest JSON; identik dengan `mai_hms:1.4.2`.
- GHCR workflow: 51078508999; digest: sha256:62da3b57a6a814058f82c1422a3a85ca187ec8e3db4921a46b2bb6ae3e5b2442.


## Distribusi Docker 1.5.0 — final POS + floor plan + Windows

- Addon 55 `.so`, 0 `.py`, 4 manifest JSON; identik dengan `mai_hms:1.5.0`.
- POS menu Kasir (POS), 200 transaksi contoh, floor plan Main Dining 15 meja + Terrace 6 meja.
- Bundle deploy Windows `deploy/windows/` v1.5.0.
- GHCR workflow: 51081098827; digest: sha256:0cb5fa3da642e382160968b2cb21cd64c4a7f0bd60d4bf583163ed82e6561df6.
