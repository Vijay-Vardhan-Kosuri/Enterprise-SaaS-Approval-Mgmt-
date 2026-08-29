$ErrorActionPreference = 'Stop'
$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$distDirectory = Join-Path $projectRoot 'dist'
$archivePath = Join-Path $distDirectory 'enterprise-approval-console.zip'
$temporaryArchive = Join-Path ([System.IO.Path]::GetTempPath()) 'enterprise-approval-console-package.zip'
New-Item -ItemType Directory -Force -Path $distDirectory | Out-Null
if (Test-Path -LiteralPath $archivePath) { Remove-Item -LiteralPath $archivePath -Force }
if (Test-Path -LiteralPath $temporaryArchive) { Remove-Item -LiteralPath $temporaryArchive -Force }
tar.exe -a -c -f $temporaryArchive --exclude=dist --exclude=node_modules --exclude=src/generated -C $projectRoot .
Move-Item -LiteralPath $temporaryArchive -Destination $archivePath -Force
Write-Output "Package created: $archivePath"
