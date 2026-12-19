# Verifikasi M-AI HMS VP 1.0.0

Tanggal verifikasi: 19 Desember 2026.

## Repositori

- `find . -name '*.py'` tidak menemukan file di repositori.
- 28 ekstensi Cython `.so` untuk 4 addon: `mai_hms`, `mai_hms_ops`, `mai_hms_web`, `mai_mobile_api`.
- Metadata tersimpan sebagai JSON:
  - 4 `__manifest__.json`
  - 9 `__init__.json`
- Image Docker berisi 28 `.so` addon. Saat build, metadata JSON diubah menjadi
  `__manifest__.py` (metadata) dan `__init__.py` (import) yang dibutuhkan Odoo.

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
