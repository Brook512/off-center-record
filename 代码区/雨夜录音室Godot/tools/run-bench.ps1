# 样板工程运行器：读材料包、搭舞台、量测、写报告。
# 用法：
#   powershell -ExecutionPolicy Bypass -File run-bench.ps1
#   powershell -ExecutionPolicy Bypass -File run-bench.ps1 -ValidateOnly
# 可用环境变量 GODOT_BIN 指定 Godot 4.8 可执行文件。
# 脚本解析失败时 Godot 不会自己退出，所以这里带硬超时与 --quit-after 兜底。

param(
  [string]$Out = "",
  [string]$Scene = "rain-night-walk",
  [double]$Time = 3.0,
  [double]$Seed = 0.0,
  [string]$Tier = "high",
  [switch]$ValidateOnly,
  [int]$TimeoutSec = 300
)

$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$project = (Resolve-Path (Join-Path $here '..')).Path
$bin = $env:GODOT_BIN
if (-not $bin) { $bin = 'C:/Users/30722/Desktop/Godot_v4.8-stable_mono_win64/Godot_v4.8-stable_mono_win64_console.exe' }
if (-not (Test-Path -LiteralPath $bin)) {
  Write-Output ('[FAIL] 找不到 Godot 可执行文件: ' + $bin)
  exit 1
}

$godotArgs = @('--path', $project, '--resolution', '1672x941', '--windowed', '--quit-after', '4000', 'res://scenes/material_bench.tscn')
if ($ValidateOnly) { $godotArgs += '--headless' }

$userArgs = @('--scene=' + $Scene, '--t=' + $Time, '--seed=' + $Seed, '--tier=' + $Tier)
if ($Out) { $userArgs += ('--out=' + $Out) }
if ($ValidateOnly) { $userArgs += '--validate-only' }

$stdoutPath = Join-Path $env:TEMP 'material-bench-stdout.txt'
$stderrPath = Join-Path $env:TEMP 'material-bench-stderr.txt'
if (Test-Path -LiteralPath $stdoutPath) { Remove-Item -LiteralPath $stdoutPath -Force }
if (Test-Path -LiteralPath $stderrPath) { Remove-Item -LiteralPath $stderrPath -Force }

$all = $godotArgs + @('--') + $userArgs
$proc = Start-Process -FilePath $bin -ArgumentList $all -NoNewWindow -PassThru -RedirectStandardOutput $stdoutPath -RedirectStandardError $stderrPath
if (-not $proc.WaitForExit($TimeoutSec * 1000)) {
  try { $proc.Kill() } catch { }
  Write-Output ('[FAIL] 运行超时（' + $TimeoutSec + ' 秒），已强制结束')
  if (Test-Path -LiteralPath $stdoutPath) { Get-Content -LiteralPath $stdoutPath -Encoding UTF8 }
  if (Test-Path -LiteralPath $stderrPath) { Get-Content -LiteralPath $stderrPath -Encoding UTF8 }
  exit 124
}

if (Test-Path -LiteralPath $stdoutPath) { Get-Content -LiteralPath $stdoutPath -Encoding UTF8 }
if (Test-Path -LiteralPath $stderrPath) { Get-Content -LiteralPath $stderrPath -Encoding UTF8 }
exit $proc.ExitCode
