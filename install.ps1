& {
$ErrorActionPreference='Stop'
$cpu = if ($env:PROCESSOR_ARCHITEW6432) { $env:PROCESSOR_ARCHITEW6432 } else { $env:PROCESSOR_ARCHITECTURE }
switch ($cpu) {
 'AMD64' { $expected='7fe42354041a1bb5cdfc70ac43a8a8360c2e738f46b28dc3fc7a8befe3ec10d9' }
 'ARM64' { $expected='dce7978a514e6a2e09a6ecda29713f9ce2b7b8885a5b104a064974e34ef2d7bd' }
 default { throw 'Unsupported processor' }
}
$work=Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
$platform='windows-'+$cpu.ToLowerInvariant()
try {
  $dir=New-Item -ItemType Directory -Path (Join-Path $work $platform) -Force
  $bin=Join-Path $dir.FullName 'panelkit.exe'
  Invoke-WebRequest -UseBasicParsing -Uri "https://raw.githubusercontent.com/roshansu/panelkit/f2c777b938084d6cf02799be13771976fa8092a0/$platform/panelkit.exe" -OutFile $bin
  if ((Get-FileHash -LiteralPath $bin -Algorithm SHA256).Hash -ne $expected) { throw 'Digest mismatch. Retry with the latest installer.' }
  [IO.File]::WriteAllBytes((Join-Path $work 'panelkit-channel.json'),[Convert]::FromBase64String('eyJiYXNlIjoiaHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3Jvc2hhbnN1L3BhbmVsa2l0L2NoYW5uZWwiLCJrZXkiOiJCRHNPVXd2cWVVQ0RiKytkVVdiNTIzczk4akdzM0M4aXZzTjYzZkI0UE5rPSIsImF1dG8iOnRydWV9'))
  [IO.File]::WriteAllBytes((Join-Path $work 'release.json'),[Convert]::FromBase64String('eyJ2ZXJzaW9uIjoiMC45LjAiLCJiaW5hcmllcyI6eyJ3aW5kb3dzLWFtZDY0IjoiN2ZlNDIzNTQwNDFhMWJiNWNkZmM3MGFjNDNhOGE4MzYwYzJlNzM4ZjQ2YjI4ZGMzZmM3YThiZWZlM2VjMTBkOSIsIndpbmRvd3MtYXJtNjQiOiJkY2U3OTc4YTUxNGU2YTJlMDlhNmVjZGEyOTcxM2Y5Y2UyYjdiODg4NWE1YjEwNGEwNjQ5NzRlMzRlZjJkN2JkIiwiZGFyd2luLWFtZDY0IjoiNTJhMzQ0YmFlYTVkYjllYjhkMzg3MTI2OWM3ZWFhMGQ2ZDEyOWRlNGJhMWJlMTQwMGFjNDZjOWYwZTI2YzY2MSIsImRhcndpbi1hcm02NCI6IjNhYzRiYTNiNmFiNDgwYjQyMDUxYjVmZDYyYzNmNWEyMWQ0Yjg4MGY0OGVlZTE4YzgzNmRjN2Y0NDkxMjA2NWMiLCJsaW51eC1hbWQ2NCI6IjRiMzVlMTdjMGJiZjFmNzExMmFkYzhhYzk3YjAyOTdlNjQ0MWYzMmZjZTQ2ODY5MDZhODU3YmEzODg4YWZjYzAiLCJsaW51eC1hcm02NCI6IjM1ZjZhM2VkYTBkZTQ2M2I1ZWQwZGM4MzEzZjlhM2RjYjFmNzg2MDQ1ODY0NDI3MGYwYzIxNzM1ZTMwMjc0N2UifX0='))
  [IO.File]::WriteAllBytes((Join-Path $work 'release.sig'),[Convert]::FromBase64String('zFBoMJu7SaDde9XvCFmw0s4vPHDNjde4M3G4y+F/d+ehlvZEoJB22becWWMsWKTJAerrMs8C1hul1KgW/DFvCw=='))
  & $bin install
  if ($LASTEXITCODE -ne 0) {throw 'Installation failed'}
} finally {
  if ((Split-Path $work -Parent) -eq [IO.Path]::GetTempPath().TrimEnd([IO.Path]::DirectorySeparatorChar) -and (Test-Path -LiteralPath $work)) {
    Remove-Item -LiteralPath $work -Recurse -Force
  }
}
}
