@echo off
setlocal
set "TASK_GODOT=%GODOT_BIN%"
if not defined TASK_GODOT set "TASK_GODOT=D:\Desktop\Godot_v4.7.2-stable_mono_win64\Godot_v4.7.2-stable_mono_win64.exe"
if not exist "%TASK_GODOT%" (
  echo Godot executable not found. Set GODOT_BIN to your Godot executable.
  pause
  exit /b 1
)
start "" "%TASK_GODOT%" --editor --path "%~dp0."
