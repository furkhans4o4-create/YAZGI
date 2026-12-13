$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $PSScriptRoot
$dist = Join-Path $project 'dist'
$zip = Join-Path $dist 'electron-v45.7.0-win32-x64.zip'
$target = Join-Path $dist ("YAZGI-" + (Get-Date -Format 'yyyyMMdd-HHmmss'))
New-Item -ItemType Directory -Force -Path $dist | Out-Null
if (-not (Test-Path $zip)) {
  Invoke-WebRequest -UseBasicParsing -Uri 'https://github.com/electron/electron/releases/download/v45.7.0/electron-v45.7.0-win32-x64.zip' -OutFile $zip
}
if ((Get-FileHash -Algorithm SHA256 $zip).Hash -ne '911cf1d9f6f0af55971f53a3e316b5c22706eaba6c54095f976446932c3cfd82') { throw 'Invalid Electron archive' }
Expand-Archive -LiteralPath $zip -DestinationPath $target
Rename-Item (Join-Path $target 'electron.exe') 'YAZGI.exe'
$game = Join-Path $target 'resources/app'
New-Item -ItemType Directory -Path $game | Out-Null
Copy-Item "$project/*.js","$project/index.html","$project/steppe.css","$PSScriptRoot/*.cjs","$PSScriptRoot/package.json","$project/NOTICE.md" -Destination $game
Copy-Item "$project/art" -Destination $game -Recurse
Write-Output (Join-Path $target 'YAZGI.exe')
