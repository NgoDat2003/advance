<#
.SYNOPSIS
  Khôi phục toàn bộ dữ liệu cá nhân của tool job (career-ops: FB Group Radar, CV PDF/HTML, JDs, Interview Prep) từ repo advance về máy laptop.

.EXAMPLE
  # Trường hợp 1: Đã clone repo career-ops gốc về D:\study\career-ops trên laptop:
  powershell -ExecutionPolicy Bypass -File .\restore-career-ops-on-laptop.ps1 -TargetDir "D:\study\career-ops"
#>
param(
  [Parameter(Mandatory = $false)]
  [string]$TargetDir = "D:\study\career-ops"
)

$ErrorActionPreference = "Stop"
$PackRoot = Split-Path -Parent $MyInvocation.MyCommand.Path

if (-not (Test-Path $TargetDir)) {
  New-Item -ItemType Directory -Path $TargetDir -Force | Out-Null
}

Write-Host "==> Dang khoi phuc du lieu career-ops tu [$PackRoot] sang [$TargetDir]..." -ForegroundColor Cyan

# 1. Các thư mục cấu trúc giữ nguyên vị trí
$MirrorDirs = @("interview-prep", "local", "reports", "plans", "config", "data", "jds")
foreach ($dir in $MirrorDirs) {
  $src = Join-Path $PackRoot $dir
  $dst = Join-Path $TargetDir $dir
  if (Test-Path $src) {
    if (-not (Test-Path $dst)) { New-Item -ItemType Directory -Path $dst -Force | Out-Null }
    Copy-Item -Path (Join-Path $src "*") -Destination $dst -Recurse -Force
    Write-Host "  [OK] Da chep thu muc: $dir" -ForegroundColor Green
  }
}

# 2. Khôi phục CV PDF & scripts chỉnh layout ở thư mục gốc + thư mục output/
$CvToolsDir = Join-Path $PackRoot "cv-tools"
if (Test-Path $CvToolsDir) {
  Get-ChildItem -File $CvToolsDir | ForEach-Object {
    Copy-Item -Path $_.FullName -Destination (Join-Path $TargetDir $_.Name) -Force
  }
  $CvOutputSrc = Join-Path $CvToolsDir "output"
  $CvOutputDst = Join-Path $TargetDir "output"
  if (Test-Path $CvOutputSrc) {
    if (-not (Test-Path $CvOutputDst)) { New-Item -ItemType Directory -Path $CvOutputDst -Force | Out-Null }
    Copy-Item -Path (Join-Path $CvOutputSrc "*") -Destination $CvOutputDst -Recurse -Force
  }
  Write-Host "  [OK] Da chep cv-tools (CV PDF + layout scripts + output/)" -ForegroundColor Green
}

# 3. Tự động cập nhật đường dẫn tuyệt đối trong start-fb-radar.cmd theo TargetDir mới
$StartCmd = Join-Path $TargetDir "local\fb-groups\start-fb-radar.cmd"
if (Test-Path $StartCmd) {
  $resolvedTarget = (Resolve-Path $TargetDir).Path
  $cmdBody = Get-Content -Raw -Encoding UTF8 $StartCmd
  $updated = $cmdBody -replace 'cd /d "[^"]+"', ('cd /d "' + $resolvedTarget + '"')
  Set-Content -Path $StartCmd -Value $updated -Encoding UTF8 -NoNewline
  Write-Host "  [OK] Da cap nhat start-fb-radar.cmd -> cd /d `"$resolvedTarget`"" -ForegroundColor Green
}

Write-Host ""
Write-Host "HOAN TAT! Luu y tren laptop:" -ForegroundColor Yellow
Write-Host "  1. Neu chua co node_modules trong $TargetDir, chay: npm install (hoac pnpm install)."
Write-Host "  2. FB Browser Profile (.fb-browser-profile) khong day len Git vi chua cookie/session ca nhan — lan dau quet FB tren laptop se mo trinh duyet cho ban dang nhap lai 1 lan."
Write-Host "  3. Mo dashboard & chay tool radar bang: cd `"$TargetDir`" && node local\fb-groups\fb-tracker.mjs serve --port 4321"
