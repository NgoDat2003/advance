param(
  [ValidateSet('install', 'uninstall', 'status')]
  [string]$Action = 'status'
)

$ErrorActionPreference = 'Stop'
$startupDir = [Environment]::GetFolderPath('Startup')
if ([string]::IsNullOrWhiteSpace($startupDir) -and -not [string]::IsNullOrWhiteSpace($env:APPDATA)) {
  $startupDir = Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs\Startup'
}
$startupFile = if ([string]::IsNullOrWhiteSpace($startupDir)) { '' } else { Join-Path $startupDir 'career-ops-fb-radar.vbs' }
$sourceVbs = Join-Path $PSScriptRoot 'start-fb-radar-hidden.vbs'
$regPath = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
$regName = 'CareerOpsFbRadar'

function Get-RegInstalled {
  if (-not (Test-Path $regPath)) { return $false }
  $prop = Get-ItemProperty -Path $regPath -Name $regName -ErrorAction SilentlyContinue
  return ($null -ne $prop)
}

if ($Action -eq 'install') {
  if (-not (Test-Path $sourceVbs)) {
    throw "Missing source launcher: $sourceVbs"
  }
  $mode = 'startup_folder'
  try {
    if (-not (Test-Path $startupDir)) {
      New-Item -ItemType Directory -Path $startupDir -Force | Out-Null
    }
    Copy-Item -Path $sourceVbs -Destination $startupFile -Force
  } catch {
    $mode = 'hkcu_run_registry'
    Set-ItemProperty -Path $regPath -Name $regName -Value "wscript.exe `"$sourceVbs`""
  }
  $result = [ordered]@{
    status = 'ok'
    action = 'install'
    mode = $mode
    startupFile = $startupFile
    installed = ((Test-Path $startupFile) -or (Get-RegInstalled))
  }
  $result | ConvertTo-Json -Compress
  exit 0
}

if ($Action -eq 'uninstall') {
  if (Test-Path $startupFile) { Remove-Item -Path $startupFile -Force }
  if (Get-RegInstalled) { Remove-ItemProperty -Path $regPath -Name $regName -ErrorAction SilentlyContinue }
  [ordered]@{
    status = 'ok'
    action = 'uninstall'
    startupFile = $startupFile
    installed = $false
  } | ConvertTo-Json -Compress
  exit 0
}

[ordered]@{
  status = 'ok'
  action = 'status'
  startupFile = $startupFile
  startupFolderExists = (Test-Path $startupFile)
  registryFallbackExists = (Get-RegInstalled)
  installed = ((Test-Path $startupFile) -or (Get-RegInstalled))
} | ConvertTo-Json -Compress
