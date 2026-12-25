& {
$ErrorActionPreference='Stop'
$cpu = if ($env:PROCESSOR_ARCHITEW6432) { $env:PROCESSOR_ARCHITEW6432 } else { $env:PROCESSOR_ARCHITECTURE }
switch ($cpu) {
 'AMD64' { $expected='d064e8ce08fe1dd2991748a6eba2b35644bd9b505577708b846708c776a47c0e' }
 'ARM64' { $expected='3b9dcff0d51f594c3a3218dfa6ddb8f29cbb52e0415042386b8f36f63b1b6b47' }
 default { throw 'Unsupported processor' }
}
$work=Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
$platform='windows-'+$cpu.ToLowerInvariant()
try {
  $dir=New-Item -ItemType Directory -Path (Join-Path $work $platform) -Force
  $bin=Join-Path $dir.FullName 'panelkit.exe'
  try {
    Invoke-WebRequest -UseBasicParsing -TimeoutSec 120 -Uri "https://raw.githubusercontent.com/roshansu/panelkit/6d281215ddfb885da9af341581f28e7acd4a0313/$platform/panelkit.exe" -OutFile $bin
  } catch {
    Invoke-WebRequest -UseBasicParsing -TimeoutSec 120 -Headers @{Accept='application/vnd.github.raw+json'} -Uri "https://api.github.com/repos/roshansu/panelkit/contents/$platform/panelkit.exe?ref=6d281215ddfb885da9af341581f28e7acd4a0313" -OutFile $bin
  }
  if ((Get-FileHash -LiteralPath $bin -Algorithm SHA256).Hash -ne $expected) { throw 'Digest mismatch. Retry with the latest installer.' }
  [IO.File]::WriteAllBytes((Join-Path $work 'panelkit-channel.json'),[Convert]::FromBase64String('eyJiYXNlIjoiaHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3Jvc2hhbnN1L3BhbmVsa2l0L2NoYW5uZWwiLCJrZXkiOiJCRHNPVXd2cWVVQ0RiKytkVVdiNTIzczk4akdzM0M4aXZzTjYzZkI0UE5rPSIsImF1dG8iOnRydWV9'))
  [IO.File]::WriteAllBytes((Join-Path $work 'release.json'),[Convert]::FromBase64String('eyJ2ZXJzaW9uIjoiMS4xLjAiLCJiaW5hcmllcyI6eyJ3aW5kb3dzLWFtZDY0IjoiZDA2NGU4Y2UwOGZlMWRkMjk5MTc0OGE2ZWJhMmIzNTY0NGJkOWI1MDU1Nzc3MDhiODQ2NzA4Yzc3NmE0N2MwZSIsIndpbmRvd3MtYXJtNjQiOiIzYjlkY2ZmMGQ1MWY1OTRjM2EzMjE4ZGZhNmRkYjhmMjljYmI1MmUwNDE1MDQyMzg2YjhmMzZmNjNiMWI2YjQ3IiwiZGFyd2luLWFtZDY0IjoiOGQ2MDFjM2E1NGU2MmVkNjY2YTg3Yzk1MDM3MzI1ZmM3ODRkOGI2MGI4NjEwNDYxZWE0OTNkZWM2ODg0NjI3ZSIsImRhcndpbi1hcm02NCI6ImZhZDNkMDExNzJiYjZjZjE4ZTg3MWFkOTc5NTk1ZGZlMDA4ZTQzYmE2ZDUwY2Q4ZTdjNjQxMmM3MmE4ZTdjNmUiLCJsaW51eC1hbWQ2NCI6IjRjYmM0ZGI1YzVlYWM3MmRmNTcxYjNkYWNiYmNmOTkzZTkxNWU3NmQxNDFjNWMyYTgxNWFkNDFiYmY2OGFiMTAiLCJsaW51eC1hcm02NCI6IjYxOGMyM2M2NDYxMDViMzMxMTk5NTY5NGE1ZTg3MjQyMDY5MmFkYzI5YWIzZWJkNTY2NzY4ZTQyZTUyNWRmYjIifX0='))
  [IO.File]::WriteAllBytes((Join-Path $work 'release.sig'),[Convert]::FromBase64String('ka96v+l/ZEZdtAaFj0urQESLR8il28iEw7wYeIlcbQtpLJGSHbRXQ3V3SaTiEnbFdCC4TT8wVqqNh3ahcbb6BQ=='))
  & $bin install
  if ($LASTEXITCODE -ne 0) {throw 'Installation failed'}
} finally {
  if ((Split-Path $work -Parent) -eq [IO.Path]::GetTempPath().TrimEnd([IO.Path]::DirectorySeparatorChar) -and (Test-Path -LiteralPath $work)) {
    Remove-Item -LiteralPath $work -Recurse -Force
  }
}
}
