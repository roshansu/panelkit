& {
$ErrorActionPreference='Stop'
$cpu = if ($env:PROCESSOR_ARCHITEW6432) { $env:PROCESSOR_ARCHITEW6432 } else { $env:PROCESSOR_ARCHITECTURE }
switch ($cpu) {
 'AMD64' { $expected='96145be2e0e746bb471adbb2ceda5623a7f41ec1c32c6c0c2ca9af409028ad17' }
 'ARM64' { $expected='13ca11990e1cf96c3a581a230ff4268e309d6dac11ec0c82b7cdf8abc23bf7a3' }
 default { throw 'Unsupported processor' }
}
$work=Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
$platform='windows-'+$cpu.ToLowerInvariant()
try {
  $dir=New-Item -ItemType Directory -Path (Join-Path $work $platform) -Force
  $bin=Join-Path $dir.FullName 'panelkit.exe'
  Invoke-WebRequest -UseBasicParsing -Uri "https://raw.githubusercontent.com/roshansu/panelkit/channel/$platform/panelkit.exe" -OutFile $bin
  if ((Get-FileHash -LiteralPath $bin -Algorithm SHA256).Hash -ne $expected) { throw 'Digest mismatch. Retry with the latest installer.' }
  [IO.File]::WriteAllBytes((Join-Path $work 'panelkit-channel.json'),[Convert]::FromBase64String('eyJiYXNlIjoiaHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3Jvc2hhbnN1L3BhbmVsa2l0L2NoYW5uZWwiLCJrZXkiOiJCRHNPVXd2cWVVQ0RiKytkVVdiNTIzczk4akdzM0M4aXZzTjYzZkI0UE5rPSIsImF1dG8iOnRydWV9'))
  [IO.File]::WriteAllBytes((Join-Path $work 'release.json'),[Convert]::FromBase64String('eyJ2ZXJzaW9uIjoiMC44LjAiLCJiaW5hcmllcyI6eyJ3aW5kb3dzLWFtZDY0IjoiOTYxNDViZTJlMGU3NDZiYjQ3MWFkYmIyY2VkYTU2MjNhN2Y0MWVjMWMzMmM2YzBjMmNhOWFmNDA5MDI4YWQxNyIsIndpbmRvd3MtYXJtNjQiOiIxM2NhMTE5OTBlMWNmOTZjM2E1ODFhMjMwZmY0MjY4ZTMwOWQ2ZGFjMTFlYzBjODJiN2NkZjhhYmMyM2JmN2EzIiwiZGFyd2luLWFtZDY0IjoiN2JhZTAxZDMxYzkzMGE2YzJmNGFkMjliMDM1NjM0MjAxYjM1NWIwYTg2NGQ0YWIxODU5YTI0N2YwMTNkMTM3YiIsImRhcndpbi1hcm02NCI6IjVhZmJlMDgzYjkxNDJjOWMxYTY0YzlkZDk3MWZkYjZhZTI0Yzk3NzI4NGNkZjJjZDUyNDc1MDA5ZjhhZjgwNDgiLCJsaW51eC1hbWQ2NCI6IjYzYzY2M2QyNTIzMmFjNmFjYjdkNmJiYWRiYmI4MjQ5NWMwODcyOGM2Y2IyMTAzMmFhMjM3YjgyZWFlYmQ1YTMiLCJsaW51eC1hcm02NCI6ImJiOTM1ZTZmNTY0Yzc2MjY2OWQxNmVjZDhhMDIzMTNlYzNmNjRmNjk1MTYzNGUwNWJjMmI5NTYxNzE1MDY5YzQifX0='))
  [IO.File]::WriteAllBytes((Join-Path $work 'release.sig'),[Convert]::FromBase64String('rqkQ5FDtuHWQZ33t3jIEkPzx06SJovdU+v/MxHf1gtjriS2X6Gf24UywYVzQ79XpGXwsqwsgKLkC9ya+JDEcDg=='))
  & $bin install
  if ($LASTEXITCODE -ne 0) {throw 'Installation failed'}
} finally {
  if ((Split-Path $work -Parent) -eq [IO.Path]::GetTempPath().TrimEnd([IO.Path]::DirectorySeparatorChar) -and (Test-Path -LiteralPath $work)) {
    Remove-Item -LiteralPath $work -Recurse -Force
  }
}
}
