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
 darwin-amd64) expected=52a344baea5db9eb8d3871269c7eaa0d6d129de4ba1be1400ac46c9f0e26c661 ;;
 darwin-arm64) expected=3ac4ba3b6ab480b42051b5fd62c3f5a21d4b880f48eee18c836dc7f44912065c ;;
 linux-amd64) expected=4b35e17c0bbf1f7112adc8ac97b0297e6441f32fce4686906a857ba3888afcc0 ;;
 linux-arm64) expected=35f6a3eda0de463b5ed0dc8313f9a3dcb1f7860458644270f0c21735e302747e ;;
 *) exit 1 ;;
esac
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir "$work/$platform"
bin="$work/$platform/panelkit"
curl -fsSL --proto '=https' --retry 3 "https://raw.githubusercontent.com/roshansu/panelkit/f2c777b938084d6cf02799be13771976fa8092a0/$platform/panelkit" -o "$bin"
if command -v sha256sum >/dev/null; then actual=$(sha256sum "$bin"); else actual=$(shasum -a 256 "$bin"); fi
[ "${actual%% *}" = "$expected" ] || { echo 'Digest mismatch. Retry with the latest installer.' >&2; exit 1; }
decode() { if [ "$os" = darwin ]; then base64 -D; else base64 -d; fi; }
printf %s 'eyJiYXNlIjoiaHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3Jvc2hhbnN1L3BhbmVsa2l0L2NoYW5uZWwiLCJrZXkiOiJCRHNPVXd2cWVVQ0RiKytkVVdiNTIzczk4akdzM0M4aXZzTjYzZkI0UE5rPSIsImF1dG8iOnRydWV9' | decode > "$work/panelkit-channel.json"
printf %s 'eyJ2ZXJzaW9uIjoiMC45LjAiLCJiaW5hcmllcyI6eyJ3aW5kb3dzLWFtZDY0IjoiN2ZlNDIzNTQwNDFhMWJiNWNkZmM3MGFjNDNhOGE4MzYwYzJlNzM4ZjQ2YjI4ZGMzZmM3YThiZWZlM2VjMTBkOSIsIndpbmRvd3MtYXJtNjQiOiJkY2U3OTc4YTUxNGU2YTJlMDlhNmVjZGEyOTcxM2Y5Y2UyYjdiODg4NWE1YjEwNGEwNjQ5NzRlMzRlZjJkN2JkIiwiZGFyd2luLWFtZDY0IjoiNTJhMzQ0YmFlYTVkYjllYjhkMzg3MTI2OWM3ZWFhMGQ2ZDEyOWRlNGJhMWJlMTQwMGFjNDZjOWYwZTI2YzY2MSIsImRhcndpbi1hcm02NCI6IjNhYzRiYTNiNmFiNDgwYjQyMDUxYjVmZDYyYzNmNWEyMWQ0Yjg4MGY0OGVlZTE4YzgzNmRjN2Y0NDkxMjA2NWMiLCJsaW51eC1hbWQ2NCI6IjRiMzVlMTdjMGJiZjFmNzExMmFkYzhhYzk3YjAyOTdlNjQ0MWYzMmZjZTQ2ODY5MDZhODU3YmEzODg4YWZjYzAiLCJsaW51eC1hcm02NCI6IjM1ZjZhM2VkYTBkZTQ2M2I1ZWQwZGM4MzEzZjlhM2RjYjFmNzg2MDQ1ODY0NDI3MGYwYzIxNzM1ZTMwMjc0N2UifX0=' | decode > "$work/release.json"
printf %s 'zFBoMJu7SaDde9XvCFmw0s4vPHDNjde4M3G4y+F/d+ehlvZEoJB22becWWMsWKTJAerrMs8C1hul1KgW/DFvCw==' | decode > "$work/release.sig"
chmod 700 "$bin"
"$bin" install
)
