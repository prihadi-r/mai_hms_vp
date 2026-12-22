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
- Digest: `PENDING_DIGEST`
- Workflow: `PENDING_RUN`
