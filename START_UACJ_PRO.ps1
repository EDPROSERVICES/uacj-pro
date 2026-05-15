$ErrorActionPreference = "Stop"

$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ProjectRoot

Write-Host "UACJ Smart Campus"
Write-Host "Servidor local: http://127.0.0.1:4173/index.html"
Write-Host "Presiona Ctrl+C para detenerlo."

python -m http.server 4173
