<#
.SYNOPSIS
  1-Command Full Laptop Bootstrap cho 3 ngay ve que:
  - Clone / pull 2 repo: advance (roadmap + 260Q SRS + career-ops-laptop-pack) va nest (NestJS + Prisma + BullMQ)
  - Tu dong tao D:\study\hoc\nest\.env tu .env.example voi random local dev secrets
  - Bung du lieu career-ops (FB Radar, JDs, CV PDF, debriefs) va copy .env neu co .env.example
  - Cai node_modules, sinh Prisma Client, va bat Docker Postgres (:5436) + Redis (:6380) neu Docker dang chay.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File D:\study\advance-be\setup-laptop-all.ps1
#>
param(
  [string]$RootDir = "D:\study",
  [switch]$SkipInstall,
  [switch]$SkipDocker
)

$ErrorActionPreference = "Stop"

function New-RandomHex {
  param([int]$NumBytes = 32)
  $bytes = New-Object byte[] $NumBytes
  $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
  $rng.GetBytes($bytes)
  $rng.Dispose()
  return ([System.BitConverter]::ToString($bytes) -replace '-', '').ToLowerInvariant()
}

function Sync-GitRepo {
  param([string]$Url, [string]$DestDir)
  $parent = Split-Path -Parent $DestDir
  if (-not (Test-Path $parent)) { New-Item -ItemType Directory -Path $parent -Force | Out-Null }
  if (Test-Path (Join-Path $DestDir ".git")) {
    Write-Host "==> Cap nhat repo [$DestDir]..." -ForegroundColor Cyan
    git -C $DestDir pull --rebase
  } else {
    Write-Host "==> Clone [$Url] -> [$DestDir]..." -ForegroundColor Cyan
    git clone $Url $DestDir
  }
}

$AdvanceDir = Join-Path $RootDir "advance-be"
$NestDir    = Join-Path $RootDir "hoc\nest"
$CareerDir  = Join-Path $RootDir "career-ops"

Write-Host "=== LAPTOP FULL BOOTSTRAP (3-DAY SPRINT + CAREER-OPS) ===" -ForegroundColor Yellow

# 1. Sync 2 repos chinh
Sync-GitRepo -Url "https://github.com/NgoDat2003/advance.git" -DestDir $AdvanceDir
Sync-GitRepo -Url "https://github.com/NgoDat2003/nest.git" -DestDir $NestDir

# 2. Tu dong tao .env cho NestJS neu chua co
$NestEnv        = Join-Path $NestDir ".env"
$NestEnvExample = Join-Path $NestDir ".env.example"
if (-not (Test-Path $NestEnv)) {
  if (-not (Test-Path $NestEnvExample)) {
    throw "Khong tim thay $NestEnvExample"
  }
  $raw = Get-Content -Raw -Encoding UTF8 $NestEnvExample
  $raw = $raw.Replace("dev_local_access_token_secret_change_me_2026", (New-RandomHex 24))
  $raw = $raw.Replace("dev_local_refresh_token_secret_change_me_2026", (New-RandomHex 24))
  $raw = $raw.Replace("dev_local_secret_api_key_2026", (New-RandomHex 16))
  Set-Content -Path $NestEnv -Value $raw -Encoding UTF8 -NoNewline
  Write-Host "[OK] Da tu dong tao $NestEnv tu .env.example voi random dev secrets." -ForegroundColor Green
} else {
  Write-Host "[SKIP] $NestEnv da ton tai, giu nguyen." -ForegroundColor DarkGray
}

# 3. Khoi phuc career-ops + FB Radar + JDs + CV PDFs
if (-not (Test-Path (Join-Path $CareerDir ".git"))) {
  Write-Host "==> Clone career-ops goc -> [$CareerDir]..." -ForegroundColor Cyan
  try {
    git clone https://github.com/career-ops-hq/career-ops.git $CareerDir
  } catch {
    Write-Host "[WARN] Khong clone duoc career-ops-hq (van tiep tuc bung pack du lieu ca nhan)." -ForegroundColor Yellow
  }
}
$RestoreScript = Join-Path $AdvanceDir "career-ops-laptop-pack\restore-career-ops-on-laptop.ps1"
if (Test-Path $RestoreScript) {
  & powershell -ExecutionPolicy Bypass -File $RestoreScript -TargetDir $CareerDir
}
$CareerEnv        = Join-Path $CareerDir ".env"
$CareerEnvExample = Join-Path $CareerDir ".env.example"
if ((Test-Path $CareerEnvExample) -and (-not (Test-Path $CareerEnv))) {
  Copy-Item -Path $CareerEnvExample -Destination $CareerEnv -Force
  Write-Host "[OK] Da tao $CareerEnv tu .env.example (bo sung AI API key/FB token sau neu can)." -ForegroundColor Green
}

# 4. Cai dependencies + Prisma Generate
$HasPnpm = [bool](Get-Command pnpm -ErrorAction SilentlyContinue)
if (-not $SkipInstall) {
  if (Test-Path (Join-Path $NestDir "package.json")) {
    Write-Host "==> Cai dat dependencies & npx prisma generate trong [$NestDir]..." -ForegroundColor Cyan
    Push-Location $NestDir
    try {
      if (-not (Test-Path "node_modules")) {
        if ($HasPnpm) { pnpm install } else { npm install }
      }
      npx prisma generate
    } finally {
      Pop-Location
    }
  }
  if ((Test-Path (Join-Path $CareerDir "package.json")) -and (-not (Test-Path (Join-Path $CareerDir "node_modules")))) {
    Write-Host "==> Cai dat dependencies trong [$CareerDir]..." -ForegroundColor Cyan
    Push-Location $CareerDir
    try {
      if ($HasPnpm) { pnpm install } else { npm install }
    } finally {
      Pop-Location
    }
  }
}

# 5. Bat Docker Compose Postgres (:5436) & Redis (:6380) neu Docker dang mo
if (-not $SkipDocker) {
  $HasDocker = [bool](Get-Command docker -ErrorAction SilentlyContinue)
  if ($HasDocker -and (Test-Path (Join-Path $NestDir "docker-compose.yml"))) {
    Push-Location $NestDir
    try {
      docker info *> $null
      if ($LASTEXITCODE -eq 0) {
        Write-Host "==> Khoi dong Docker Postgres (:5436) & Redis (:6380)..." -ForegroundColor Cyan
        docker compose up -d
      } else {
        Write-Host "[WARN] Docker Desktop chua mo. Hay mo Docker Desktop roi chay: cd `"$NestDir`"; docker compose up -d" -ForegroundColor Yellow
      }
    } finally {
      Pop-Location
    }
  }
}

Write-Host ""
Write-Host "=== HOAN TAT BOOTSTRAP ===" -ForegroundColor Green
Write-Host "1) Mo Cockpit 140 cau: $AdvanceDir\plans\reports\brainstorm-261127-fulltime-7day-sprint-ultra.html"
Write-Host "2) Kiem tra NestJS: cd `"$NestDir`"; pnpm test; pnpm build"
Write-Host "3) Chay FB Radar: cd `"$CareerDir`"; node local\fb-groups\fb-tracker.mjs serve --port 4321"
Write-Host "   (Luu y: FB token/login trinh duyet .fb-browser-profile setup thu cong ngay mai)"
