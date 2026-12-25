:; exec sh "$(dirname "$0")/install" "$@"
@echo off
setlocal
set "cpu=%PROCESSOR_ARCHITECTURE%"
if defined PROCESSOR_ARCHITEW6432 set "cpu=%PROCESSOR_ARCHITEW6432%"
if /I "%cpu%"=="AMD64" goto amd
if /I "%cpu%"=="ARM64" goto arm
echo Unsupported CPU
exit /b 1
:amd
"%~dp0windows-amd64\panelkit.exe" install %*
exit /b %errorlevel%
:arm
"%~dp0windows-arm64\panelkit.exe" install %*
exit /b %errorlevel%
