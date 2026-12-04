param(
    [ValidateSet('native-release','legacy-integration','legacy-input','quantized-interaction','commission-flow','phrase-flow')][string]$Suite = 'native-release',
    [Parameter(Mandatory=$true)][string]$ExpectedSha256,
    [ValidatePattern('^[a-zA-Z0-9._-]+$')][string]$EvidenceTag = '20261204',
    [ValidateSet('Dummy','WASAPI')][string]$AudioDriver = 'Dummy',
    [switch]$ProductionFps,
    [switch]$AllClassics,
    [string]$GodotConsole = 'D:\Desktop\Godot_v4.7.2-stable_mono_win64\Godot_v4.7.2-stable_mono_win64_console.exe'
)

$qaRoot = Split-Path -Parent $PSScriptRoot
$qaPack = Join-Path $qaRoot 'builds\windows64\RainyNightRecords.exe'
$qaHashBefore = (Get-FileHash -LiteralPath $qaPack -Algorithm SHA256).Hash
if ($qaHashBefore -ne $ExpectedSha256) { throw "Production package hash differs from the reviewed package: $qaHashBefore" }
$qaHarness = Join-Path $PSScriptRoot ('exported-qa-harness\' + $EvidenceTag + '\' + $Suite)
New-Item -ItemType Directory -Path $qaHarness -Force | Out-Null
$qaScripts = @('integration_runner.gd','input_pipeline_runner.gd','native_release_runner.gd','quantized_interaction_runner.gd','session_flow_runner.gd','phrase_flow_runner.gd')
$qaScriptHashes = [ordered]@{}
foreach ($qaName in $qaScripts) {
    $qaSourcePath = Join-Path $qaRoot ('tests\' + $qaName)
    $qaText = Get-Content -LiteralPath $qaSourcePath -Raw
    foreach ($qaBase in $qaScripts) {
        $qaText = $qaText.Replace('res://tests/' + $qaBase, ((Join-Path $qaHarness $qaBase).Replace('\','/')))
    }
    [IO.File]::WriteAllText((Join-Path $qaHarness $qaName), $qaText, [Text.UTF8Encoding]::new($false))
    $qaScriptHashes[$qaName] = (Get-FileHash -LiteralPath $qaSourcePath -Algorithm SHA256).Hash
}
$qaRunnerName = @{'native-release'='native_release_runner';'legacy-integration'='integration_runner';'legacy-input'='input_pipeline_runner';'quantized-interaction'='quantized_interaction_runner';'commission-flow'='session_flow_runner';'phrase-flow'='phrase_flow_runner'}[$Suite]
$qaExternalScript = (Join-Path $qaHarness ($qaRunnerName + '.gd')).Replace('\','/')
$qaScenePath = Join-Path $qaHarness ($qaRunnerName + '.tscn')
$qaScene = "[gd_scene load_steps=2 format=3]`n`n[ext_resource type=`"Script`" path=`"$qaExternalScript`" id=`"1`"]`n`n[node name=`"ExportedQARunner`" type=`"Node`"]`nscript = ExtResource(`"1`")`n"
[IO.File]::WriteAllText($qaScenePath, $qaScene, [Text.UTF8Encoding]::new($false))
$qaLog = Join-Path $PSScriptRoot ('pck-' + $Suite + '-' + $EvidenceTag + '.log')
$qaArguments = @('--display-driver','headless','--audio-driver',$AudioDriver,'--verbose','--main-pack',$qaPack,'--scene',$qaScenePath.Replace('\','/'),'--','--qa')
if ($ProductionFps) { $qaArguments += '--qa-production-fps' }
if ($AllClassics) { $qaArguments += '--qa-all-classics' }
$qaStarted = [DateTimeOffset]::Now
& $GodotConsole @qaArguments *> $qaLog
$qaExitCode = $LASTEXITCODE
$qaFinished = [DateTimeOffset]::Now
$qaTextLog = Get-Content -LiteralPath $qaLog -Raw
$qaSummary = [regex]::Match($qaTextLog, 'INTEGRATION RESULT: (\d+) checks, (\d+) failures')
$qaHashAfter = (Get-FileHash -LiteralPath $qaPack -Algorithm SHA256).Hash
$qaErrors = @($qaTextLog -split "`r?`n" | Where-Object { $_ -match '^(FAIL:|SCRIPT ERROR:|ERROR:)' -or $_ -match 'ObjectDB instances were leaked' })
$qaReport = [ordered]@{
    suite=$Suite; started=$qaStarted.ToString('o'); finished=$qaFinished.ToString('o')
    package=$qaPack; package_sha256_before=$qaHashBefore; package_sha256_after=$qaHashAfter
    expected_sha256=$ExpectedSha256; package_bytes=(Get-Item -LiteralPath $qaPack).Length
    engine=$GodotConsole; arguments=$qaArguments; external_scene=$qaScenePath
    test_source_sha256=$qaScriptHashes; log=$qaLog; exit_code=$qaExitCode
    checks=if($qaSummary.Success){[int]$qaSummary.Groups[1].Value}else{0}
    failures=if($qaSummary.Success){[int]$qaSummary.Groups[2].Value}else{-1}
    error_lines=$qaErrors
    natural_playback=@($qaTextLog -split "`r?`n" | Where-Object { $_ -match '^NATURAL CANON:' })
    requested_audio_driver=$AudioDriver; requested_fps=if($ProductionFps -or $Suite -eq 'commission-flow'){60}elseif($Suite -eq 'legacy-input'){$null}else{240}
    environment_lines=@($qaTextLog -split "`r?`n" | Where-Object { $_ -match '^(QUANTIZED|NATIVE|SESSION|PHRASE) ENVIRONMENT:' })
    scope='Production EXE PCK resources and real autoloads/scenes; external test harness; headless display and --qa with isolated saves. Master audio is muted; this does not certify visual quality or listening quality.'
}
$qaJsonPath = Join-Path $PSScriptRoot ('pck-' + $Suite + '-' + $EvidenceTag + '.json')
[IO.File]::WriteAllText($qaJsonPath, ($qaReport | ConvertTo-Json -Depth 6), [Text.UTF8Encoding]::new($false))
Get-Content -LiteralPath $qaLog -Tail 18
Write-Output "QA report: $qaJsonPath"
if($qaExitCode -ne 0 -or -not $qaSummary.Success -or $qaReport.failures -ne 0 -or $qaErrors.Count -gt 0 -or $qaHashBefore -ne $qaHashAfter){exit 1}
exit 0
