# M-AI HMS VP v1.4.1

## Perubahan

- Menu **Kasir (POS)** di sidebar backoffice `/mai-hms`:
  - POS Hotel Restaurant → `/pos/ui?config_id=4`
  - POS Small Mart → `/pos/ui?config_id=6`
  - POS Spa → `/pos/ui?config_id=5`
- Link hanya tampil untuk user dengan akses POS (User/Manager/System Admin).
- Perbaikan session POS tertutup (`start_at`/`stop_at`) agar POS UI tidak error.
- Addon identik dengan `ghcr.io/prihadi-r/mai_hms:1.4.1`: 55 `.so`, 0 `.py`, 4 manifest JSON.
- Bundle Windows diperbarui ke v1.4.1.

## Image

- `ghcr.io/prihadi-r/mai_hms_vp:1.4.1`, alias `v1.4.1`, `latest`
- Digest: `sha256:3410c836cadf2a94f6f72165595f9799b1fbba0b3dedf33e661c1a4f6c8782a6`
- Workflow: `51075454460`
