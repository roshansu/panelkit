#!/bin/sh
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
 darwin-amd64) expected=30e650d7c682ce64c6c72136f899f20d38376807db0b96113f1ed745c6cc0d3d ;;
 darwin-arm64) expected=95b86f315201367340e5b6a76c705b27a27468db50ce695fc95b6464662db2b5 ;;
 linux-amd64) expected=00eb3928e53dc9cadd1b7b9774e70c3e94728c39407e4c56edefd53b3d61d990 ;;
 linux-arm64) expected=fda4fbc13ca0cd74e71da1d48ff419f85bad16b2fcd750ddef22327d9d680661 ;;
 *) exit 1 ;;
esac
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir "$work/$platform"
bin="$work/$platform/panelkit"
if ! curl -fsSL --proto '=https' --connect-timeout 12 --max-time 120 --retry 2 "https://raw.githubusercontent.com/roshansu/panelkit/ca187776912eae0e5c74edd817e0d19e1e6bf16f/$platform/panelkit" -o "$bin"; then
  curl -fsSL --proto '=https' --connect-timeout 12 --max-time 120 --retry 2 -H 'Accept: application/vnd.github.raw+json' "https://api.github.com/repos/roshansu/panelkit/contents/$platform/panelkit?ref=ca187776912eae0e5c74edd817e0d19e1e6bf16f" -o "$bin"
fi
if command -v sha256sum >/dev/null; then actual=$(sha256sum "$bin"); else actual=$(shasum -a 256 "$bin"); fi
[ "${actual%% *}" = "$expected" ] || { echo 'Digest mismatch. Retry with the latest installer.' >&2; exit 1; }
decode() { if [ "$os" = darwin ]; then base64 -D; else base64 -d; fi; }
printf %s 'eyJiYXNlIjoiaHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3Jvc2hhbnN1L3BhbmVsa2l0L2NoYW5uZWwiLCJrZXkiOiJCRHNPVXd2cWVVQ0RiKytkVVdiNTIzczk4akdzM0M4aXZzTjYzZkI0UE5rPSIsImF1dG8iOnRydWV9' | decode > "$work/panelkit-channel.json"
printf %s 'eyJ2ZXJzaW9uIjoiMS4yLjAiLCJiaW5hcmllcyI6eyJ3aW5kb3dzLWFtZDY0IjoiNmJmNjQyNWRhODFmZTFjNTI4ODljYmJhMzdiNGYzNWNmOTk4ZDIzM2Y5YWU4ZjVmNDRmNzMxNGI1ZjY2OGM0NiIsIndpbmRvd3MtYXJtNjQiOiJhYzNmOTJjNjg3NGFiYWFkMWVmNDdkYWJiODdiZjU2YWRiZjM5NmU3YTcxOWMyODQ3NzEyNDMxNDY0NjFiNjJiIiwiZGFyd2luLWFtZDY0IjoiMzBlNjUwZDdjNjgyY2U2NGM2YzcyMTM2Zjg5OWYyMGQzODM3NjgwN2RiMGI5NjExM2YxZWQ3NDVjNmNjMGQzZCIsImRhcndpbi1hcm02NCI6Ijk1Yjg2ZjMxNTIwMTM2NzM0MGU1YjZhNzZjNzA1YjI3YTI3NDY4ZGI1MGNlNjk1ZmM5NWI2NDY0NjYyZGIyYjUiLCJsaW51eC1hbWQ2NCI6IjAwZWIzOTI4ZTUzZGM5Y2FkZDFiN2I5Nzc0ZTcwYzNlOTQ3MjhjMzk0MDdlNGM1NmVkZWZkNTNiM2Q2MWQ5OTAiLCJsaW51eC1hcm02NCI6ImZkYTRmYmMxM2NhMGNkNzRlNzFkYTFkNDhmZjQxOWY4NWJhZDE2YjJmY2Q3NTBkZGVmMjIzMjdkOWQ2ODA2NjEifX0=' | decode > "$work/release.json"
printf %s 'nas6OOpdE7YSWFlglsJwdulyvdBi7wkhs4L2wGrZSyAgvZMCeqAa94sq9a40YbfZEKSFYPeXgMqN6Ujgg3CjDA==' | decode > "$work/release.sig"
chmod 700 "$bin"
"$bin" install
)
