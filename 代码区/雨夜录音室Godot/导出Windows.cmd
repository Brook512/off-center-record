@echo off
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0build_windows.ps1"
if errorlevel 1 (
  echo Build failed. Review the output above.
  pause
  exit /b 1
)
echo Build ready in builds\windows64.
pause
