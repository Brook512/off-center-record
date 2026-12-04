param(
    [string]$GodotExecutable = 'D:/Desktop/Godot_v4.7.2-stable_mono_win64/Godot_v4.7.2-stable_mono_win64_console.exe'
)
$ErrorActionPreference = 'Stop'
if ($env:GODOT_BIN) { $GodotExecutable = $env:GODOT_BIN }
if (-not (Test-Path -LiteralPath $GodotExecutable -PathType Leaf)) {
    throw 'Godot executable not found. Pass -GodotExecutable or set GODOT_BIN.'
}
$taskProject = $PSScriptRoot
$taskBuildRoot = Join-Path $taskProject 'builds'
$taskOutput = Join-Path $taskBuildRoot 'windows64'
$taskExecutable = Join-Path $taskOutput 'RainyNightRecords.exe'
New-Item -ItemType Directory -Force -Path $taskOutput | Out-Null
Set-Content -LiteralPath (Join-Path $taskBuildRoot '.gdignore') -Value '' -Encoding ascii

function Invoke-GodotBuildStep {
    param([string]$StepName, [string[]]$StepArguments)
    $taskStdout = Join-Path $taskBuildRoot ($StepName + '.out.log')
    $taskStderr = Join-Path $taskBuildRoot ($StepName + '.err.log')
    $taskPreviousPreference = $ErrorActionPreference
    try {
        $ErrorActionPreference = 'Continue'
        & $GodotExecutable @StepArguments > $taskStdout 2> $taskStderr
        $taskStepExitCode = $LASTEXITCODE
    } finally {
        $ErrorActionPreference = $taskPreviousPreference
    }
    $taskStepLog = (Get-Content -LiteralPath $taskStdout -Raw) + (Get-Content -LiteralPath $taskStderr -Raw)
    Write-Host $taskStepLog
    # Godot may report script errors while still returning exit code zero.
    if ($taskStepExitCode -ne 0 -or $taskStepLog -match '(?m)^(SCRIPT ERROR:|ERROR:)') {
        throw ('Godot step failed: ' + $StepName + '. See builds/' + $StepName + '.*.log')
    }
}

Invoke-GodotBuildStep 'import' @('--headless', '--path', $taskProject, '--import')
Invoke-GodotBuildStep 'licenses' @('--headless', '--path', $taskProject, '--script', 'res://tools/write_license_notices.gd', '--', '--qa')
Invoke-GodotBuildStep 'export' @('--headless', '--path', $taskProject, '--export-release', 'Windows Desktop', $taskExecutable)
if (-not (Test-Path -LiteralPath $taskExecutable)) { throw 'Windows export did not produce an executable.' }
Invoke-GodotBuildStep 'audit' @('--headless', '--path', $taskOutput, '--main-pack', $taskExecutable, '--script', (Join-Path $taskProject 'tools/export_audit.gd'), '--', '--qa')

Copy-Item -LiteralPath (Join-Path $taskProject 'third_party/ggt/LICENSE.txt') -Destination (Join-Path $taskOutput 'GGT_LICENSE.txt') -Force
Copy-Item -LiteralPath (Join-Path $taskProject 'third_party/godot/LICENSE.txt') -Destination (Join-Path $taskOutput 'GODOT_LICENSE.txt') -Force
Copy-Item -LiteralPath (Join-Path $taskProject 'third_party/godot/COPYRIGHT.txt') -Destination (Join-Path $taskOutput 'GODOT_COPYRIGHT.txt') -Force
Copy-Item -LiteralPath (Join-Path $taskProject 'PLAYTEST.txt') -Destination (Join-Path $taskOutput '试玩说明.txt') -Force
[IO.File]::WriteAllText((Join-Path $taskOutput 'PlayFullscreen.cmd'), "@echo off`r`ncd /d `"%~dp0`"`r`nstart `"`" `"RainyNightRecords.exe`" -- --fullscreen`r`n", [Text.Encoding]::ASCII)
$taskMusicCredits = Join-Path $taskOutput 'MusicCredits'
New-Item -ItemType Directory -Force -Path $taskMusicCredits | Out-Null
Copy-Item -LiteralPath (Join-Path $taskProject 'third_party/music/canon-in-d/ATTRIBUTION.txt') -Destination $taskMusicCredits -Force
$taskScoreCredits = Join-Path $taskMusicCredits 'mutopia-2047'
New-Item -ItemType Directory -Force -Path $taskScoreCredits | Out-Null
foreach ($taskNotice in @('CC-BY-4.0.txt','manifest.json','source.zip','midi.zip')) {
    Copy-Item -LiteralPath (Join-Path $taskProject ('third_party/music/canon-in-d/mutopia-2047/' + $taskNotice)) -Destination $taskScoreCredits -Force
}
Copy-Item -LiteralPath (Join-Path $taskProject 'content/scores/canon-in-d.json') -Destination $taskMusicCredits -Force
$taskSongs = (Get-Content -LiteralPath (Join-Path $taskProject 'content/songs.json') -Raw | ConvertFrom-Json).songs
foreach ($taskSong in $taskSongs) {
    if ($taskSong.status -ne 'playable_prototype' -or -not $taskSong.credits_path) { continue }
    $taskSource = Join-Path $taskProject ('third_party/music/' + $taskSong.id)
    $taskDestination = Join-Path $taskMusicCredits $taskSong.id
    New-Item -ItemType Directory -Force -Path $taskDestination | Out-Null
    foreach ($taskSourceFile in (Get-ChildItem -LiteralPath $taskSource -File -Recurse)) {
        if ($taskSourceFile.Extension -eq '.import') { continue }
        $taskRelative = $taskSourceFile.FullName.Substring($taskSource.Length).TrimStart('\','/')
        $taskTargetFile = Join-Path $taskDestination $taskRelative
        New-Item -ItemType Directory -Force -Path (Split-Path -Parent $taskTargetFile) | Out-Null
        Copy-Item -LiteralPath $taskSourceFile.FullName -Destination $taskTargetFile -Force
    }
    Copy-Item -LiteralPath (Join-Path $taskProject ('content/scores/' + $taskSong.id + '.json')) -Destination (Join-Path $taskDestination 'runtime-score.json') -Force
}
$taskFontCredits = Join-Path $taskOutput 'FontCredits'
New-Item -ItemType Directory -Force -Path $taskFontCredits | Out-Null
Get-ChildItem -LiteralPath (Join-Path $taskProject 'assets/fonts') -Filter '*.txt' | Copy-Item -Destination $taskFontCredits -Force
$taskEngineVersion = (& $GodotExecutable --version | Out-String).Trim()
$taskArtifact = Get-Item -LiteralPath $taskExecutable
$taskManifest = [ordered]@{
    product = 'Rainy Night Records'
    version = '0.7.0-art-integration'
    engine = $taskEngineVersion
    preset = 'Windows Desktop'
    built_utc = (Get-Date).ToUniversalTime().ToString('o')
    executable = $taskArtifact.Name
    bytes = $taskArtifact.Length
    sha256 = (Get-FileHash -LiteralPath $taskExecutable -Algorithm SHA256).Hash
    embedded_pck = $true
    resource_audit = 'passed'
    signed = $false
}
$taskManifest | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $taskOutput 'BUILD_MANIFEST.json') -Encoding UTF8
$taskArchive = Join-Path $taskBuildRoot 'RainyNightRecords-Windows-x64.zip'
Compress-Archive -LiteralPath $taskOutput -DestinationPath $taskArchive -CompressionLevel Optimal -Force
Write-Host ('Windows build ready: ' + $taskExecutable)
Write-Host ('Delivery archive: ' + $taskArchive)
