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
 darwin-amd64) expected=7bae01d31c930a6c2f4ad29b035634201b355b0a864d4ab1859a247f013d137b ;;
 darwin-arm64) expected=5afbe083b9142c9c1a64c9dd971fdb6ae24c977284cdf2cd52475009f8af8048 ;;
 linux-amd64) expected=63c663d25232ac6acb7d6bbadbbb82495c08728c6cb21032aa237b82eaebd5a3 ;;
 linux-arm64) expected=bb935e6f564c762669d16ecd8a02313ec3f64f6951634e05bc2b9561715069c4 ;;
 *) exit 1 ;;
esac
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir "$work/$platform"
bin="$work/$platform/panelkit"
curl -fsSL --proto '=https' --retry 3 "https://raw.githubusercontent.com/roshansu/panelkit/channel/$platform/panelkit" -o "$bin"
if command -v sha256sum >/dev/null; then actual=$(sha256sum "$bin"); else actual=$(shasum -a 256 "$bin"); fi
[ "${actual%% *}" = "$expected" ] || { echo 'Digest mismatch. Retry with the latest installer.' >&2; exit 1; }
decode() { if [ "$os" = darwin ]; then base64 -D; else base64 -d; fi; }
printf %s 'eyJiYXNlIjoiaHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3Jvc2hhbnN1L3BhbmVsa2l0L2NoYW5uZWwiLCJrZXkiOiJCRHNPVXd2cWVVQ0RiKytkVVdiNTIzczk4akdzM0M4aXZzTjYzZkI0UE5rPSIsImF1dG8iOnRydWV9' | decode > "$work/panelkit-channel.json"
printf %s 'eyJ2ZXJzaW9uIjoiMC44LjAiLCJiaW5hcmllcyI6eyJ3aW5kb3dzLWFtZDY0IjoiOTYxNDViZTJlMGU3NDZiYjQ3MWFkYmIyY2VkYTU2MjNhN2Y0MWVjMWMzMmM2YzBjMmNhOWFmNDA5MDI4YWQxNyIsIndpbmRvd3MtYXJtNjQiOiIxM2NhMTE5OTBlMWNmOTZjM2E1ODFhMjMwZmY0MjY4ZTMwOWQ2ZGFjMTFlYzBjODJiN2NkZjhhYmMyM2JmN2EzIiwiZGFyd2luLWFtZDY0IjoiN2JhZTAxZDMxYzkzMGE2YzJmNGFkMjliMDM1NjM0MjAxYjM1NWIwYTg2NGQ0YWIxODU5YTI0N2YwMTNkMTM3YiIsImRhcndpbi1hcm02NCI6IjVhZmJlMDgzYjkxNDJjOWMxYTY0YzlkZDk3MWZkYjZhZTI0Yzk3NzI4NGNkZjJjZDUyNDc1MDA5ZjhhZjgwNDgiLCJsaW51eC1hbWQ2NCI6IjYzYzY2M2QyNTIzMmFjNmFjYjdkNmJiYWRiYmI4MjQ5NWMwODcyOGM2Y2IyMTAzMmFhMjM3YjgyZWFlYmQ1YTMiLCJsaW51eC1hcm02NCI6ImJiOTM1ZTZmNTY0Yzc2MjY2OWQxNmVjZDhhMDIzMTNlYzNmNjRmNjk1MTYzNGUwNWJjMmI5NTYxNzE1MDY5YzQifX0=' | decode > "$work/release.json"
printf %s 'rqkQ5FDtuHWQZ33t3jIEkPzx06SJovdU+v/MxHf1gtjriS2X6Gf24UywYVzQ79XpGXwsqwsgKLkC9ya+JDEcDg==' | decode > "$work/release.sig"
chmod 700 "$bin"
"$bin" install
)
