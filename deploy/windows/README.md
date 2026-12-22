# M-AI HMS — Deploy di Windows

Paket ini siap dipakai di **Windows 10/11 64-bit** dengan **Docker Desktop**
(mode Linux containers). Image yang dipakai adalah distribusi compiled Cython
`ghcr.io/prihadi-r/mai_hms_vp:1.4.2`; isi addon-nya identik dengan
`ghcr.io/prihadi-r/mai_hms:1.4.2`.

## Prasyarat

1. Install [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop/).
2. Jalankan Docker Desktop dan pastikan **Engine running** serta container mode
   adalah **Linux containers**.
3. Pastikan virtualisasi (WSL2 atau Hyper-V) aktif.

## Deploy pertama kali

Buka PowerShell di folder ini:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\deploy.ps1
```

Script akan:

1. Menarik image Docker.
2. Menyalakan PostgreSQL 15.
3. Membuat database `mai_hms`, memasang modul `mai_mobile_api`, `mai_hms_ops`,
   `mai_hms_web`, lalu menjalankan seed POS (Hotel Restaurant + Small Mart,
   200 transaksi contoh), pembayaran, loyalty, dan data operasional lain.
4. Menyalakan Odoo.
5. Menunggu `/api/v1/health` siap.

Jika port 18069 dipakai program lain:

```powershell
.\deploy.ps1 -Port 18070
```

Jika memakai image privat `mai_hms`:

```powershell
docker login ghcr.io
.\deploy.ps1 -Image ghcr.io/prihadi-r/mai_hms:1.4.2
```

## URL

| Tujuan | URL |
|---|---|
| Backoffice | http://localhost:18069/mai-hms |
| Website publik | http://localhost:18069/mai-hms/site |
| Booking | http://localhost:18069/mai-hms/book |
| Health API | http://localhost:18069/api/v1/health |

Login demo awal: `admin` / `MaiHms2026!`. Ganti password setelah login pertama.

## Menggunakan POS

Setelah login backoffice `/mai-hms`, buka sidebar **Kasir (POS)**:

- **POS Hotel Restaurant** → `/pos/ui?config_id=4`
- **POS Small Mart** → `/pos/ui?config_id=6`
- **POS Spa** → `/pos/ui?config_id=5` (bila tersedia)

Klik salah satu; di layar POS klik **Open Register** untuk membuka sesi kasir.
POS sudah berisi katalog 12 menu restoran, 12 produk mart, 200 transaksi contoh, dan floor plan restoran:

- **Main Dining** — 15 meja (1–15) + area Kitchen/Bar/Entrance
- **Terrace** — 6 meja (21–26) dengan view laut

Pilih meja di floor plan untuk membuat pesanan dine-in, atau gunakan tombol **Table** untuk memilih meja.

## Operasional harian

Dari folder ini:

```powershell
docker compose ps
docker compose logs -f odoo
docker compose down
docker compose up -d
```

`docker compose down` biasa **tidak menghapus data**; data tersimpan di volume
`mai-hms-windows_db-data` dan `mai-hms-windows_odoo-data`. Jangan pakai
`docker compose down -v` kecuali ingin reset total database.

## Update image

Edit `MAI_HMS_IMAGE` di `.env`, lalu:

```powershell
docker compose pull
docker compose up -d --no-deps odoo
```

## Test cepat

```powershell
Invoke-RestMethod http://localhost:18069/api/v1/health
(Invoke-WebRequest http://localhost:18069/mai-hms/site -UseBasicParsing).StatusCode
```

Website harus mengembalikan status `200` tanpa login.

## Catatan

- Data disimpan di Docker named volumes, bukan di folder Windows.
- Firewall Windows dapat meminta izin saat Docker membuka port 18069.
- Untuk produksi, ganti password database dan `admin` sebelum membuka akses jaringan.
