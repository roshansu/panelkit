& {
$ErrorActionPreference='Stop'
$cpu = if ($env:PROCESSOR_ARCHITEW6432) { $env:PROCESSOR_ARCHITEW6432 } else { $env:PROCESSOR_ARCHITECTURE }
switch ($cpu) {
 'AMD64' { $expected='967efda3e0b305ddb40fcc6201eebad169c73660b436641d2213560601f6db3c' }
 'ARM64' { $expected='797238feba156e671bb8c16005ea3dc8b5a9e1a21a43a18dec384640c3f4af19' }
 default { throw 'Unsupported processor' }
}
$work=Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
$platform='windows-'+$cpu.ToLowerInvariant()
try {
  $dir=New-Item -ItemType Directory -Path (Join-Path $work $platform) -Force
  $bin=Join-Path $dir.FullName 'panelkit.exe'
  try {
    Invoke-WebRequest -UseBasicParsing -TimeoutSec 120 -Uri "https://raw.githubusercontent.com/roshansu/panelkit/d50b8fb55c864bb0574e99662ada4abc154e829b/$platform/panelkit.exe" -OutFile $bin
  } catch {
    Invoke-WebRequest -UseBasicParsing -TimeoutSec 120 -Headers @{Accept='application/vnd.github.raw+json'} -Uri "https://api.github.com/repos/roshansu/panelkit/contents/$platform/panelkit.exe?ref=d50b8fb55c864bb0574e99662ada4abc154e829b" -OutFile $bin
  }
  if ((Get-FileHash -LiteralPath $bin -Algorithm SHA256).Hash -ne $expected) { throw 'Digest mismatch. Retry with the latest installer.' }
  [IO.File]::WriteAllBytes((Join-Path $work 'panelkit-channel.json'),[Convert]::FromBase64String('eyJiYXNlIjoiaHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3Jvc2hhbnN1L3BhbmVsa2l0L2NoYW5uZWwiLCJrZXkiOiJCRHNPVXd2cWVVQ0RiKytkVVdiNTIzczk4akdzM0M4aXZzTjYzZkI0UE5rPSIsImF1dG8iOnRydWV9'))
  [IO.File]::WriteAllBytes((Join-Path $work 'release.json'),[Convert]::FromBase64String('eyJ2ZXJzaW9uIjoiMS4wLjAiLCJiaW5hcmllcyI6eyJ3aW5kb3dzLWFtZDY0IjoiOTY3ZWZkYTNlMGIzMDVkZGI0MGZjYzYyMDFlZWJhZDE2OWM3MzY2MGI0MzY2NDFkMjIxMzU2MDYwMWY2ZGIzYyIsIndpbmRvd3MtYXJtNjQiOiI3OTcyMzhmZWJhMTU2ZTY3MWJiOGMxNjAwNWVhM2RjOGI1YTllMWEyMWE0M2ExOGRlYzM4NDY0MGMzZjRhZjE5IiwiZGFyd2luLWFtZDY0IjoiYjJhNTE2YjIwMzFiMmIwN2M3ODQxNzNjYzMzNmI3MmEzNWM1ZjM0ODkxMzY0Y2UwY2EyYTRkOTJkZmU3NmRiYSIsImRhcndpbi1hcm02NCI6Ijg4NGEzODFjYTUxYzRmZjZhNjE0NjdkN2M3YzdhOWQyODUyNWQ2NjJhNWIwY2M4ZjEyZWJiYzkxNTc1MzRjNzgiLCJsaW51eC1hbWQ2NCI6ImU4ZDYwMjM0MDQwNmY1ZmI1NjM5Y2QwNGQyOWFkODc3NTM4Mzk3NzFhMDk0ZmE4ZTYwMTI2YWMxZWUwZWUwZjkiLCJsaW51eC1hcm02NCI6IjEwZTJmZDI2MjRlMGM1NTZmOWIzMjdmOWNiYTNlMzZkN2FkOGJiZWMzNjFjNWM4NmUyMjk4Mjk1ZDE2ZjJjZWYifX0='))
  [IO.File]::WriteAllBytes((Join-Path $work 'release.sig'),[Convert]::FromBase64String('vFCPd+MihEF2zct7mq4IvoEYuREisuL72lKnV7XZeevya/TwEJjDIY8XU/pgGF8ykMpyA/MpB5zX01l1eMPwAg=='))
  & $bin install
  if ($LASTEXITCODE -ne 0) {throw 'Installation failed'}
} finally {
  if ((Split-Path $work -Parent) -eq [IO.Path]::GetTempPath().TrimEnd([IO.Path]::DirectorySeparatorChar) -and (Test-Path -LiteralPath $work)) {
    Remove-Item -LiteralPath $work -Recurse -Force
  }
}
}
