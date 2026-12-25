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
 darwin-amd64) expected=8d601c3a54e62ed666a87c95037325fc784d8b60b8610461ea493dec6884627e ;;
 darwin-arm64) expected=fad3d01172bb6cf18e871ad979595dfe008e43ba6d50cd8e7c6412c72a8e7c6e ;;
 linux-amd64) expected=4cbc4db5c5eac72df571b3dacbbcf993e915e76d141c5c2a815ad41bbf68ab10 ;;
 linux-arm64) expected=618c23c646105b3311995694a5e872420692adc29ab3ebd566768e42e525dfb2 ;;
 *) exit 1 ;;
esac
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir "$work/$platform"
bin="$work/$platform/panelkit"
if ! curl -fsSL --proto '=https' --connect-timeout 12 --max-time 120 --retry 2 "https://raw.githubusercontent.com/roshansu/panelkit/6d281215ddfb885da9af341581f28e7acd4a0313/$platform/panelkit" -o "$bin"; then
  curl -fsSL --proto '=https' --connect-timeout 12 --max-time 120 --retry 2 -H 'Accept: application/vnd.github.raw+json' "https://api.github.com/repos/roshansu/panelkit/contents/$platform/panelkit?ref=6d281215ddfb885da9af341581f28e7acd4a0313" -o "$bin"
fi
if command -v sha256sum >/dev/null; then actual=$(sha256sum "$bin"); else actual=$(shasum -a 256 "$bin"); fi
[ "${actual%% *}" = "$expected" ] || { echo 'Digest mismatch. Retry with the latest installer.' >&2; exit 1; }
decode() { if [ "$os" = darwin ]; then base64 -D; else base64 -d; fi; }
printf %s 'eyJiYXNlIjoiaHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3Jvc2hhbnN1L3BhbmVsa2l0L2NoYW5uZWwiLCJrZXkiOiJCRHNPVXd2cWVVQ0RiKytkVVdiNTIzczk4akdzM0M4aXZzTjYzZkI0UE5rPSIsImF1dG8iOnRydWV9' | decode > "$work/panelkit-channel.json"
printf %s 'eyJ2ZXJzaW9uIjoiMS4xLjAiLCJiaW5hcmllcyI6eyJ3aW5kb3dzLWFtZDY0IjoiZDA2NGU4Y2UwOGZlMWRkMjk5MTc0OGE2ZWJhMmIzNTY0NGJkOWI1MDU1Nzc3MDhiODQ2NzA4Yzc3NmE0N2MwZSIsIndpbmRvd3MtYXJtNjQiOiIzYjlkY2ZmMGQ1MWY1OTRjM2EzMjE4ZGZhNmRkYjhmMjljYmI1MmUwNDE1MDQyMzg2YjhmMzZmNjNiMWI2YjQ3IiwiZGFyd2luLWFtZDY0IjoiOGQ2MDFjM2E1NGU2MmVkNjY2YTg3Yzk1MDM3MzI1ZmM3ODRkOGI2MGI4NjEwNDYxZWE0OTNkZWM2ODg0NjI3ZSIsImRhcndpbi1hcm02NCI6ImZhZDNkMDExNzJiYjZjZjE4ZTg3MWFkOTc5NTk1ZGZlMDA4ZTQzYmE2ZDUwY2Q4ZTdjNjQxMmM3MmE4ZTdjNmUiLCJsaW51eC1hbWQ2NCI6IjRjYmM0ZGI1YzVlYWM3MmRmNTcxYjNkYWNiYmNmOTkzZTkxNWU3NmQxNDFjNWMyYTgxNWFkNDFiYmY2OGFiMTAiLCJsaW51eC1hcm02NCI6IjYxOGMyM2M2NDYxMDViMzMxMTk5NTY5NGE1ZTg3MjQyMDY5MmFkYzI5YWIzZWJkNTY2NzY4ZTQyZTUyNWRmYjIifX0=' | decode > "$work/release.json"
printf %s 'ka96v+l/ZEZdtAaFj0urQESLR8il28iEw7wYeIlcbQtpLJGSHbRXQ3V3SaTiEnbFdCC4TT8wVqqNh3ahcbb6BQ==' | decode > "$work/release.sig"
chmod 700 "$bin"
"$bin" install
)
