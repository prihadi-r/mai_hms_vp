# M-AI HMS VP v1.3.2

Rilis terkompilasi Cython untuk Odoo 18 dengan **55 extension `.so`** dan
**0 file `.py`** di `/mnt/extra-addons`.

## Isi

- Website publik `/mai-hms/site` dapat dibuka tanpa login.
- Check-in/check-out memakai kalender tanggal native.
- Tamu dapat memilih jumlah dewasa (1–6) dan kamar (1–4).
- Quote/book website memakai API publik nyata; multi-kamar membuat beberapa reservasi.
- Contacts/Products click-through, forward/backward Tata Graha, title tiket membuka detail.
- Manifest JSON + loader Odoo yang dipatch; metadata kompatibel.

## Image Docker

- `ghcr.io/prihadi-r/mai_hms_vp:1.3.2`
- alias `v1.3.2` dan `latest`
- Digest: `sha256:05f6b15335d76e347c8db3af3244e850b01804c0df70a89e7d684df997c19559`
- Workflow: https://github.com/prihadi-r/mai_hms_vp/actions/runs/50618576814

## Verifikasi

- Local image build: 55 `.so`, 0 `.py`, 4 manifest JSON; boot Odoo exit 0; site anonim HTTP 200.
- Smoke API 23/23; guard 0 Selection / 0 toast.
- Tag `v1.3.2` dan GitHub Release dibuat.
