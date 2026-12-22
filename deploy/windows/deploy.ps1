param(
    [int]$Port = 18069,
    [string]$Image = ""
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

function Stop-WithMessage([string]$Message) {
    Write-Host $Message -ForegroundColor Red
    exit 1
}

if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Stop-WithMessage "Docker CLI tidak ditemukan. Install Docker Desktop for Windows terlebih dahulu."
}

docker info *> $null
if ($LASTEXITCODE -ne 0) {
    Stop-WithMessage "Docker Desktop belum berjalan. Buka Docker Desktop dan tunggu status Engine running."
}

docker compose version *> $null
if ($LASTEXITCODE -ne 0) {
    Stop-WithMessage "Docker Compose v2 tidak tersedia. Update Docker Desktop."
}

$env:MAI_HMS_PORT = "$Port"
if ($Image -ne "") {
    $env:MAI_HMS_IMAGE = $Image
}

if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "File .env dibuat dari .env.example"
}

Write-Host "[1/5] Menarik image Docker..."
docker compose pull
if ($LASTEXITCODE -ne 0) { Stop-WithMessage "Gagal menarik image. Periksa koneksi internet / Docker Hub." }

Write-Host "[2/5] Menyalakan PostgreSQL..."
docker compose up -d db
if ($LASTEXITCODE -ne 0) { Stop-WithMessage "Gagal menyalakan database." }

$dbReady = $false
for ($i = 0; $i -lt 60; $i++) {
    docker compose exec -T db pg_isready -U odoo -d postgres *> $null
    if ($LASTEXITCODE -eq 0) { $dbReady = $true; break }
    Start-Sleep -Seconds 2
}
if (-not $dbReady) { Stop-WithMessage "PostgreSQL belum siap. Cek: docker compose logs db" }

Write-Host "[3/5] Memeriksa database mai_hms..."
$dbExists = (docker compose exec -T db psql -U odoo -d postgres -tAc "SELECT 1 FROM pg_database WHERE datname='mai_hms'" 2>$null)
$dbExists = "$dbExists".Trim()
$moduleReady = "0"
if ($dbExists -eq "1") {
    $moduleReady = (docker compose exec -T db psql -U odoo -d mai_hms -tAc "SELECT count(*) FROM ir_module_module WHERE name='mai_hms_ops' AND state='installed'" 2>$null)
    $moduleReady = "$moduleReady".Trim()
}

if ($dbExists -ne "1" -or $moduleReady -ne "1") {
    Write-Host "Database belum terpasang. Menjalankan instalasi modul + seed POS (pertama kali saja)..."
    docker compose --profile init run --rm init
    if ($LASTEXITCODE -ne 0) { Stop-WithMessage "Instalasi database gagal. Cek log di atas." }
    Write-Host "Menjalankan seed POS, pembayaran, loyalty, dan 200 transaksi contoh..."
    docker compose --profile init run --rm seed
    if ($LASTEXITCODE -ne 0) { Stop-WithMessage "Seed data gagal. Cek log di atas." }
} else {
    Write-Host "Database mai_hms sudah ada; instalasi awal dilewati."
}

Write-Host "[4/5] Menjalankan Odoo..."
docker compose up -d odoo
if ($LASTEXITCODE -ne 0) { Stop-WithMessage "Gagal menjalankan Odoo." }

Write-Host "[5/5] Menunggu API lokal..."
$healthUrl = "http://localhost:$Port/api/v1/health"
$healthy = $false
for ($i = 0; $i -lt 60; $i++) {
    try {
        $health = Invoke-RestMethod -Uri $healthUrl -TimeoutSec 3
        if ($health.ok) { $healthy = $true; break }
    } catch { }
    Start-Sleep -Seconds 2
}
if (-not $healthy) {
    Write-Host "API belum merespons. Periksa log: docker compose logs -f odoo" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "M-AI HMS siap dipakai." -ForegroundColor Green
Write-Host "Backoffice : http://localhost:$Port/mai-hms"
Write-Host "Website    : http://localhost:$Port/mai-hms/site"
Write-Host "Booking    : http://localhost:$Port/mai-hms/book"
Write-Host "Login awal : admin / MaiHms2026! (ganti password setelah login)"
Write-Host ""
Write-Host "Stop: docker compose down (jangan pakai -v jika ingin data tetap tersimpan)."
