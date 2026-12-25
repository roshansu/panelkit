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
 darwin-amd64) expected=b2a516b2031b2b07c784173cc336b72a35c5f34891364ce0ca2a4d92dfe76dba ;;
 darwin-arm64) expected=884a381ca51c4ff6a61467d7c7c7a9d28525d662a5b0cc8f12ebbc9157534c78 ;;
 linux-amd64) expected=e8d602340406f5fb5639cd04d29ad87753839771a094fa8e60126ac1ee0ee0f9 ;;
 linux-arm64) expected=10e2fd2624e0c556f9b327f9cba3e36d7ad8bbec361c5c86e2298295d16f2cef ;;
 *) exit 1 ;;
esac
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir "$work/$platform"
bin="$work/$platform/panelkit"
if ! curl -fsSL --proto '=https' --connect-timeout 12 --max-time 120 --retry 2 "https://raw.githubusercontent.com/roshansu/panelkit/d50b8fb55c864bb0574e99662ada4abc154e829b/$platform/panelkit" -o "$bin"; then
  curl -fsSL --proto '=https' --connect-timeout 12 --max-time 120 --retry 2 -H 'Accept: application/vnd.github.raw+json' "https://api.github.com/repos/roshansu/panelkit/contents/$platform/panelkit?ref=d50b8fb55c864bb0574e99662ada4abc154e829b" -o "$bin"
fi
if command -v sha256sum >/dev/null; then actual=$(sha256sum "$bin"); else actual=$(shasum -a 256 "$bin"); fi
[ "${actual%% *}" = "$expected" ] || { echo 'Digest mismatch. Retry with the latest installer.' >&2; exit 1; }
decode() { if [ "$os" = darwin ]; then base64 -D; else base64 -d; fi; }
printf %s 'eyJiYXNlIjoiaHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3Jvc2hhbnN1L3BhbmVsa2l0L2NoYW5uZWwiLCJrZXkiOiJCRHNPVXd2cWVVQ0RiKytkVVdiNTIzczk4akdzM0M4aXZzTjYzZkI0UE5rPSIsImF1dG8iOnRydWV9' | decode > "$work/panelkit-channel.json"
printf %s 'eyJ2ZXJzaW9uIjoiMS4wLjAiLCJiaW5hcmllcyI6eyJ3aW5kb3dzLWFtZDY0IjoiOTY3ZWZkYTNlMGIzMDVkZGI0MGZjYzYyMDFlZWJhZDE2OWM3MzY2MGI0MzY2NDFkMjIxMzU2MDYwMWY2ZGIzYyIsIndpbmRvd3MtYXJtNjQiOiI3OTcyMzhmZWJhMTU2ZTY3MWJiOGMxNjAwNWVhM2RjOGI1YTllMWEyMWE0M2ExOGRlYzM4NDY0MGMzZjRhZjE5IiwiZGFyd2luLWFtZDY0IjoiYjJhNTE2YjIwMzFiMmIwN2M3ODQxNzNjYzMzNmI3MmEzNWM1ZjM0ODkxMzY0Y2UwY2EyYTRkOTJkZmU3NmRiYSIsImRhcndpbi1hcm02NCI6Ijg4NGEzODFjYTUxYzRmZjZhNjE0NjdkN2M3YzdhOWQyODUyNWQ2NjJhNWIwY2M4ZjEyZWJiYzkxNTc1MzRjNzgiLCJsaW51eC1hbWQ2NCI6ImU4ZDYwMjM0MDQwNmY1ZmI1NjM5Y2QwNGQyOWFkODc3NTM4Mzk3NzFhMDk0ZmE4ZTYwMTI2YWMxZWUwZWUwZjkiLCJsaW51eC1hcm02NCI6IjEwZTJmZDI2MjRlMGM1NTZmOWIzMjdmOWNiYTNlMzZkN2FkOGJiZWMzNjFjNWM4NmUyMjk4Mjk1ZDE2ZjJjZWYifX0=' | decode > "$work/release.json"
printf %s 'vFCPd+MihEF2zct7mq4IvoEYuREisuL72lKnV7XZeevya/TwEJjDIY8XU/pgGF8ykMpyA/MpB5zX01l1eMPwAg==' | decode > "$work/release.sig"
chmod 700 "$bin"
"$bin" install
)
