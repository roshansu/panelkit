& {
$ErrorActionPreference='Stop'
$cpu = if ($env:PROCESSOR_ARCHITEW6432) { $env:PROCESSOR_ARCHITEW6432 } else { $env:PROCESSOR_ARCHITECTURE }
switch ($cpu) {
 'AMD64' { $expected='6bf6425da81fe1c52889cbba37b4f35cf998d233f9ae8f5f44f7314b5f668c46' }
 'ARM64' { $expected='ac3f92c6874abaad1ef47dabb87bf56adbf396e7a719c284771243146461b62b' }
 default { throw 'Unsupported processor' }
}
$work=Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
$platform='windows-'+$cpu.ToLowerInvariant()
try {
  $dir=New-Item -ItemType Directory -Path (Join-Path $work $platform) -Force
  $bin=Join-Path $dir.FullName 'panelkit.exe'
  try {
    Invoke-WebRequest -UseBasicParsing -TimeoutSec 120 -Uri "https://raw.githubusercontent.com/roshansu/panelkit/ca187776912eae0e5c74edd817e0d19e1e6bf16f/$platform/panelkit.exe" -OutFile $bin
  } catch {
    Invoke-WebRequest -UseBasicParsing -TimeoutSec 120 -Headers @{Accept='application/vnd.github.raw+json'} -Uri "https://api.github.com/repos/roshansu/panelkit/contents/$platform/panelkit.exe?ref=ca187776912eae0e5c74edd817e0d19e1e6bf16f" -OutFile $bin
  }
  if ((Get-FileHash -LiteralPath $bin -Algorithm SHA256).Hash -ne $expected) { throw 'Digest mismatch. Retry with the latest installer.' }
  [IO.File]::WriteAllBytes((Join-Path $work 'panelkit-channel.json'),[Convert]::FromBase64String('eyJiYXNlIjoiaHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3Jvc2hhbnN1L3BhbmVsa2l0L2NoYW5uZWwiLCJrZXkiOiJCRHNPVXd2cWVVQ0RiKytkVVdiNTIzczk4akdzM0M4aXZzTjYzZkI0UE5rPSIsImF1dG8iOnRydWV9'))
  [IO.File]::WriteAllBytes((Join-Path $work 'release.json'),[Convert]::FromBase64String('eyJ2ZXJzaW9uIjoiMS4yLjAiLCJiaW5hcmllcyI6eyJ3aW5kb3dzLWFtZDY0IjoiNmJmNjQyNWRhODFmZTFjNTI4ODljYmJhMzdiNGYzNWNmOTk4ZDIzM2Y5YWU4ZjVmNDRmNzMxNGI1ZjY2OGM0NiIsIndpbmRvd3MtYXJtNjQiOiJhYzNmOTJjNjg3NGFiYWFkMWVmNDdkYWJiODdiZjU2YWRiZjM5NmU3YTcxOWMyODQ3NzEyNDMxNDY0NjFiNjJiIiwiZGFyd2luLWFtZDY0IjoiMzBlNjUwZDdjNjgyY2U2NGM2YzcyMTM2Zjg5OWYyMGQzODM3NjgwN2RiMGI5NjExM2YxZWQ3NDVjNmNjMGQzZCIsImRhcndpbi1hcm02NCI6Ijk1Yjg2ZjMxNTIwMTM2NzM0MGU1YjZhNzZjNzA1YjI3YTI3NDY4ZGI1MGNlNjk1ZmM5NWI2NDY0NjYyZGIyYjUiLCJsaW51eC1hbWQ2NCI6IjAwZWIzOTI4ZTUzZGM5Y2FkZDFiN2I5Nzc0ZTcwYzNlOTQ3MjhjMzk0MDdlNGM1NmVkZWZkNTNiM2Q2MWQ5OTAiLCJsaW51eC1hcm02NCI6ImZkYTRmYmMxM2NhMGNkNzRlNzFkYTFkNDhmZjQxOWY4NWJhZDE2YjJmY2Q3NTBkZGVmMjIzMjdkOWQ2ODA2NjEifX0='))
  [IO.File]::WriteAllBytes((Join-Path $work 'release.sig'),[Convert]::FromBase64String('nas6OOpdE7YSWFlglsJwdulyvdBi7wkhs4L2wGrZSyAgvZMCeqAa94sq9a40YbfZEKSFYPeXgMqN6Ujgg3CjDA=='))
  & $bin install
  if ($LASTEXITCODE -ne 0) {throw 'Installation failed'}
} finally {
  if ((Split-Path $work -Parent) -eq [IO.Path]::GetTempPath().TrimEnd([IO.Path]::DirectorySeparatorChar) -and (Test-Path -LiteralPath $work)) {
    Remove-Item -LiteralPath $work -Recurse -Force
  }
}
}
