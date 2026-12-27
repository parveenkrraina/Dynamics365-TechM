$ErrorActionPreference = 'Stop'
$project = Join-Path $PSScriptRoot 'Onboarding.Day3'
if (!(Test-Path (Join-Path $project 'Onboarding.Day3.csproj'))) { throw 'Extract the complete project first.' }
$file = Join-Path $project 'Onboarding.Day3.snk'
if (Test-Path -LiteralPath $file) { Write-Host 'Existing key retained.'; return }
$key = [System.Security.Cryptography.RSACryptoServiceProvider]::new(2048)
$key.PersistKeyInCsp = $false
try {
    $bytes = $key.ExportCspBlob($true)
    $output = [System.IO.File]::Open($file,[System.IO.FileMode]::CreateNew)
    try { $output.Write($bytes,0,$bytes.Length) } finally { $output.Dispose() }
    Write-Host 'Created the local strong-name key.'
} finally { $key.Dispose() }
