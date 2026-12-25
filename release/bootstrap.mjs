// Build the two installer entry points from the signed channel artifacts.
import {readFileSync,writeFileSync} from 'node:fs';
const read=name=>readFileSync('dist/'+name);
const manifest=JSON.parse(read('release.json'));
const base=JSON.parse(read('panelkit-channel.json')).base;
if(!/^https:\/\/raw\.githubusercontent\.com\/roshansu\/panelkit\/channel$/.test(base)) throw Error('unexpected channel');
const commit=process.argv[2];
if(!/^[0-9a-f]{40}$/.test(commit||""))throw Error("Pass the channel commit SHA after publishing the signed binaries");
const pinned=base.slice(0,-"channel".length)+commit;
const hashes=manifest.binaries;
const metadata=['panelkit-channel.json','release.json','release.sig'];
const encode=name=>read(name).toString('base64');
writeFileSync('install.sh',`#!/bin/sh
(
set -eu
case "$(uname -s)" in
 Linux) os=linux ;;
 Darwin) os=darwin ;;
 *) echo "Use install.ps1 for Windows" >&2; exit 1 ;;
esac
case "$(uname -m)" in
 arm64|aarch64) cpu=arm64 ;;
 amd64|x86_64) cpu=amd64 ;;
 *) echo "Unsupported processor" >&2; exit 1 ;;
esac
platform="$os-$cpu"
case "$platform" in
${Object.entries(hashes).filter(([id])=>!id.startsWith("windows")).map(([id,h])=>" "+id+") expected="+h+" ;;").join("\n")}
 *) exit 1 ;;
esac
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir "$work/$platform"
bin="$work/$platform/panelkit"
if ! curl -fsSL --proto '=https' --connect-timeout 12 --max-time 120 --retry 2 "${pinned}/$platform/panelkit" -o "$bin"; then
  curl -fsSL --proto '=https' --connect-timeout 12 --max-time 120 --retry 2 -H 'Accept: application/vnd.github.raw+json' "https://api.github.com/repos/roshansu/panelkit/contents/$platform/panelkit?ref=${commit}" -o "$bin"
fi
if command -v sha256sum >/dev/null; then actual=$(sha256sum "$bin"); else actual=$(shasum -a 256 "$bin"); fi
[ "\${actual%% *}" = "$expected" ] || { echo 'Digest mismatch. Retry with the latest installer.' >&2; exit 1; }
decode() { if [ "$os" = darwin ]; then base64 -D; else base64 -d; fi; }
${metadata.map(n=>"printf %s '"+encode(n)+"' | decode > \"$work/"+n+"\"").join("\n")}
chmod 700 "$bin"
"$bin" install
)
`);
writeFileSync('install.ps1',`& {
$ErrorActionPreference='Stop'
$cpu = if ($env:PROCESSOR_ARCHITEW6432) { $env:PROCESSOR_ARCHITEW6432 } else { $env:PROCESSOR_ARCHITECTURE }
switch ($cpu) {
 'AMD64' { $expected='${hashes['windows-amd64']}' }
 'ARM64' { $expected='${hashes['windows-arm64']}' }
 default { throw 'Unsupported processor' }
}
$work=Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
$platform='windows-'+$cpu.ToLowerInvariant()
try {
  $dir=New-Item -ItemType Directory -Path (Join-Path $work $platform) -Force
  $bin=Join-Path $dir.FullName 'panelkit.exe'
  try {
    Invoke-WebRequest -UseBasicParsing -TimeoutSec 120 -Uri "${pinned}/$platform/panelkit.exe" -OutFile $bin
  } catch {
    Invoke-WebRequest -UseBasicParsing -TimeoutSec 120 -Headers @{Accept='application/vnd.github.raw+json'} -Uri "https://api.github.com/repos/roshansu/panelkit/contents/$platform/panelkit.exe?ref=${commit}" -OutFile $bin
  }
  if ((Get-FileHash -LiteralPath $bin -Algorithm SHA256).Hash -ne $expected) { throw 'Digest mismatch. Retry with the latest installer.' }
${metadata.map(n=>"  [IO.File]::WriteAllBytes((Join-Path $work '"+n+"'),[Convert]::FromBase64String('"+encode(n)+"'))").join("\n")}
  & $bin install
  if ($LASTEXITCODE -ne 0) {throw 'Installation failed'}
} finally {
  if ((Split-Path $work -Parent) -eq [IO.Path]::GetTempPath().TrimEnd([IO.Path]::DirectorySeparatorChar) -and (Test-Path -LiteralPath $work)) {
    Remove-Item -LiteralPath $work -Recurse -Force
  }
}
}
`);
