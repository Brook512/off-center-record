<#
Capture the actual exported EXE's PCK with the source QA harness kept outside it.
Example (run only after the source revision and package are frozen):
  .\tools\run_exported_art_qa.ps1 -Suite pages -EvidenceTag final-package `
      -ExpectedSha256 <EXE-SHA256> -SourceDigest <SOURCE-RUNTIME-DIGEST>
Use a fresh EvidenceTag for each attempt. This script never grants visual PASS.
-PrepareOnly writes the auditable external harness without launching the game.
#>
[CmdletBinding()]
param(
    [ValidateSet('pages','supplemental','themes')][string]$Suite = 'pages',
    [Parameter(Mandatory=$true)][ValidatePattern('^[a-fA-F0-9]{64}$')][string]$ExpectedSha256,
    [ValidatePattern('^[a-zA-Z0-9][a-zA-Z0-9._-]{0,79}$')][string]$EvidenceTag = ('package-' + (Get-Date -Format 'yyyyMMdd-HHmmss')),
    [ValidatePattern('^$|^[a-fA-F0-9]{64}$')][string]$SourceDigest = '',
    [ValidateSet('','rain-night-walk','canon-in-d','fur-elise','turkish-march','sugar-plum','clair-de-lune','nocturne-op9-2','spring','the-swan','blue-danube','the-entertainer')][string]$Theme = '',
    [ValidateSet('Dummy','WASAPI')][string]$AudioDriver = 'Dummy',
    [string]$GodotConsole = 'D:\Desktop\Godot_v4.7.2-stable_mono_win64\Godot_v4.7.2-stable_mono_win64_console.exe',
    [switch]$PrepareOnly
)
$ErrorActionPreference = 'Stop'
$qaRoot = [IO.Path]::GetFullPath((Split-Path -Parent $PSScriptRoot))
$qaPack = Join-Path $qaRoot 'builds/windows64/RainyNightRecords.exe'
$qaEvidenceRoot = Join-Path $qaRoot 'verification/art-integration-20261204'
$qaRunTag = $EvidenceTag + '-' + $Suite
$qaCaptureDirectory = [IO.Path]::GetFullPath((Join-Path $qaEvidenceRoot $qaRunTag))
$qaHarness = Join-Path $qaRoot ('verification/exported-art-harness/' + $qaRunTag)
$qaLog = Join-Path $qaRoot ('verification/pck-art-' + $qaRunTag + '.log')
$qaReportPath = Join-Path $qaRoot ('verification/pck-art-' + $qaRunTag + '.json')
$qaUtf8 = [Text.UTF8Encoding]::new($false)
$qaReplacements = [Collections.Generic.List[object]]::new()
if (-not $qaCaptureDirectory.StartsWith([IO.Path]::GetFullPath($qaEvidenceRoot) + [IO.Path]::DirectorySeparatorChar,[StringComparison]::OrdinalIgnoreCase)) {
    throw 'Evidence directory escaped the intended verification root.'
}
if ($Theme -and $Suite -ne 'themes') { throw '-Theme only applies to themes.' }
foreach ($qaInput in @($qaPack,$GodotConsole)) {
    if (-not (Test-Path -LiteralPath $qaInput -PathType Leaf)) { throw ('Missing input: ' + $qaInput) }
}
foreach ($qaOutput in @($qaCaptureDirectory,$qaHarness,$qaLog,$qaReportPath)) {
    if (Test-Path -LiteralPath $qaOutput) { throw ('Refusing to overwrite evidence: ' + $qaOutput) }
}
$qaHashBefore = (Get-FileHash -LiteralPath $qaPack -Algorithm SHA256).Hash.ToLowerInvariant()
if ($qaHashBefore -ne $ExpectedSha256.ToLowerInvariant()) { throw ('Package does not match ExpectedSha256: ' + $qaHashBefore) }

function Get-RuntimeSourceDigest {
    # Match art_capture_runner.gd: ordinal res:// paths, lowercase SHA256, LF, no trailing LF.
    $qaRelativeFiles = [Collections.Generic.List[string]]::new()
    foreach ($qaDirectory in @('ui','core','audio','services','framework','content','shaders','assets','scenes')) {
        foreach ($qaFile in (Get-ChildItem -LiteralPath (Join-Path $qaRoot $qaDirectory) -File -Recurse)) {
            if ($qaFile.Extension -cin @('.gd','.gdshader','.tscn','.json','.png','.woff2')) {
                $qaRelativeFiles.Add('res://' + $qaFile.FullName.Substring($qaRoot.Length+1).Replace('\','/'))
            }
        }
    }
    $qaRelativeFiles.Sort([StringComparer]::Ordinal)
    $qaLines = [Collections.Generic.List[string]]::new()
    foreach ($qaRelative in $qaRelativeFiles) {
        $qaPhysical = Join-Path $qaRoot $qaRelative.Substring(6)
        $qaLines.Add($qaRelative + ':' + (Get-FileHash -LiteralPath $qaPhysical -Algorithm SHA256).Hash.ToLowerInvariant())
    }
    $qaHasher = [Security.Cryptography.SHA256]::Create()
    try { return ([BitConverter]::ToString($qaHasher.ComputeHash($qaUtf8.GetBytes(($qaLines -join "`n"))))).Replace('-','').ToLowerInvariant() }
    finally { $qaHasher.Dispose() }
}
function ConvertTo-GodotStringLiteral([string]$Value) {
    # This produces a quoted GDScript literal, never executable shell text.
    return '"' + $Value.Replace('\','\\').Replace('"','\"').Replace("`r",'\r').Replace("`n",'\n') + '"'
}
function Replace-ExactOnce([string]$Text,[string]$Old,[string]$New,[string]$Description) {
    $qaCount = [regex]::Matches($Text,[regex]::Escape($Old)).Count
    if ($qaCount -ne 1) { throw ('Harness changed; expected one exact block for ' + $Description + ', found ' + $qaCount) }
    $qaReplacements.Add([ordered]@{kind=$Description; occurrences=1; original=$Old; replacement=$New})
    return $Text.Replace($Old,$New)
}
$qaSourceBefore = Get-RuntimeSourceDigest
if ($SourceDigest -and $qaSourceBefore -ne $SourceDigest.ToLowerInvariant()) {
    throw ('Current runtime source differs from SourceDigest: ' + $qaSourceBefore)
}
New-Item -ItemType Directory -Path $qaHarness | Out-Null
$qaScripts = @('integration_runner.gd','input_pipeline_runner.gd','native_release_runner.gd','art_capture_runner.gd')
$qaOriginalHashes = [ordered]@{}
$qaExternalHashes = [ordered]@{}
$qaOriginalText = [ordered]@{}
foreach ($qaName in $qaScripts) {
    $qaSourcePath = Join-Path $qaRoot ('tests/' + $qaName)
    $qaOriginalHashes[$qaName] = (Get-FileHash -LiteralPath $qaSourcePath -Algorithm SHA256).Hash.ToLowerInvariant()
    $qaOriginalText[$qaName] = [IO.File]::ReadAllText($qaSourcePath).Replace("`r`n","`n")
}
$qaDigestBlock = @'
func _build_digest() -> String:
	var files: Array[String]=[]
	for directory: String in ["ui","core","audio","services","framework","content","shaders","assets","scenes"]:
		_source_files("res://"+directory,files)
	files.sort()
	var hashes: PackedStringArray=[]
	for path: String in files: hashes.append(path+":"+FileAccess.get_sha256(path))
	return "\n".join(hashes).sha256_text()
'@
$qaDigestBlock = $qaDigestBlock.Replace("`r`n","`n")
$qaPackageLiteral = ConvertTo-GodotStringLiteral ($qaPack.Replace('\','/'))
$qaNewDigestBlock = 'func _build_digest() -> String:' + "`n`t" + '# Package evidence hashes the actual EXE, not the mutable source directory.' + "`n`t" + 'return FileAccess.get_sha256(' + $qaPackageLiteral + ')'
foreach ($qaName in $qaScripts) {
    $qaText = $qaOriginalText[$qaName]
    foreach ($qaBase in $qaScripts) {
        $qaOldPath = 'res://tests/' + $qaBase
        $qaNewPath = (Join-Path $qaHarness $qaBase).Replace('\','/')
        $qaCount = [regex]::Matches($qaText,[regex]::Escape($qaOldPath)).Count
        if ($qaCount -gt 0) {
            $qaReplacements.Add([ordered]@{file=$qaName;kind='external test inheritance / harness identity';occurrences=$qaCount;original=$qaOldPath;replacement=$qaNewPath})
            $qaText = $qaText.Replace($qaOldPath,$qaNewPath)
        }
    }
    if ($qaName -eq 'art_capture_runner.gd') {
        $qaText = Replace-ExactOnce $qaText $qaDigestBlock $qaNewDigestBlock 'digest function: source tree to actual package SHA256'
        $qaOriginalDirectory = 'capture_directory = "res://verification/art-integration-20261204/"+tag'
        $qaNewDirectory = 'capture_directory = ' + (ConvertTo-GodotStringLiteral ($qaEvidenceRoot.Replace('\','/') + '/')) + '+tag'
        $qaText = Replace-ExactOnce $qaText $qaOriginalDirectory $qaNewDirectory 'writable absolute capture directory'
        $qaText = Replace-ExactOnce $qaText '"implementation and assets did not change during capture"' '"actual exported package SHA256 did not change during capture"' 'digest assertion label (comparison preserved)'
        $qaHashField = '"build_sha256":capture_build_hash,'
        $qaExpandedHash = $qaHashField + '"build_sha256_kind":"package_executable_sha256","package_sha256":capture_build_hash,"source_runtime_sha256":' + (ConvertTo-GodotStringLiteral $qaSourceBefore) + ','
        $qaCount = [regex]::Matches($qaText,[regex]::Escape($qaHashField)).Count
        if ($qaCount -ne 2) { throw ('Expected two capture/manifest hash fields; found ' + $qaCount) }
        $qaReplacements.Add([ordered]@{file=$qaName;kind='explicit package/source hash semantics';occurrences=$qaCount;original=$qaHashField;replacement=$qaExpandedHash})
        $qaText = $qaText.Replace($qaHashField,$qaExpandedHash)
    }
    if ($qaText -match '(?m)^\s*extends\s+"res://tests/') { throw ('Unresolved external harness inheritance in ' + $qaName) }
    $qaTarget = Join-Path $qaHarness $qaName
    [IO.File]::WriteAllText($qaTarget,$qaText,$qaUtf8)
    $qaExternalHashes[$qaName] = (Get-FileHash -LiteralPath $qaTarget -Algorithm SHA256).Hash.ToLowerInvariant()
    if ((Get-FileHash -LiteralPath (Join-Path $qaRoot ('tests/' + $qaName)) -Algorithm SHA256).Hash.ToLowerInvariant() -ne $qaOriginalHashes[$qaName]) {
        throw ('Source harness changed while preparing: ' + $qaName)
    }
}
$qaScenePath = Join-Path $qaHarness 'art_capture_runner.tscn'
$qaSceneTemplate = @'
[gd_scene load_steps=2 format=3]

[ext_resource type="Script" path=__HARNESS_PATH__ id="1"]

[node name="ExportedArtCaptureRunner" type="Node"]
script = ExtResource("1")
'@
$qaSceneText = $qaSceneTemplate.Replace('__HARNESS_PATH__',(ConvertTo-GodotStringLiteral ((Join-Path $qaHarness 'art_capture_runner.gd').Replace('\','/'))))
[IO.File]::WriteAllText($qaScenePath,$qaSceneText,$qaUtf8)
$qaArguments = @('--path',(Split-Path -Parent $qaPack),'--audio-driver',$AudioDriver,'--main-pack',$qaPack,'--scene',$qaScenePath.Replace('\','/'),'--','--qa','--art-capture',('--art-tag='+$qaRunTag))
$qaArguments += '--art-' + $Suite
if ($Theme) { $qaArguments += '--art-theme=' + $Theme }
$qaReport = [ordered]@{
    schema='rainy-night/exported-render-qa/v1'; suite=$Suite; theme=$Theme; evidence_tag=$qaRunTag
    status='PREPARED_NOT_RUN'; package=$qaPack; expected_sha256=$ExpectedSha256.ToLowerInvariant()
    package_sha256_before=$qaHashBefore; package_sha256_after=$null
    source_runtime_sha256_before=$qaSourceBefore; source_runtime_sha256_after=$null; requested_source_digest=$SourceDigest
    source_mapping='Recorded source digest is independently checked when SourceDigest is supplied. It identifies the source freeze; the EXE SHA identifies the tested pack. This script does not prove build provenance by itself.'
    build_sha256_semantics='In capture manifest and entries, build_sha256 is an alias of package_sha256 (actual exported EXE bytes), never the source tree digest.'
    source_harness_sha256=$qaOriginalHashes; external_harness_sha256=$qaExternalHashes
    external_scene=$qaScenePath; external_scene_sha256=(Get-FileHash -LiteralPath $qaScenePath -Algorithm SHA256).Hash.ToLowerInvariant()
    preparation_script_sha256=(Get-FileHash -LiteralPath $PSCommandPath -Algorithm SHA256).Hash.ToLowerInvariant()
    replacements=$qaReplacements; engine=$GodotConsole; arguments=$qaArguments; capture_directory=$qaCaptureDirectory
    log=$qaLog; exit_code=$null; checks=0; failures=-1; evidence_errors=@()
    visual_qa_status='PENDING_INDEPENDENT_REVIEW'; github_gate='CLOSED'
    scope='Actual exported PCK scenes/resources/autoloads with a real GUI renderer and external QA harness. Existing input, fixture, save protection, native screenshot and cleanup assertions are preserved. Master audio is muted; no listening or independent visual approval is claimed.'
}
[IO.File]::WriteAllText($qaReportPath,($qaReport | ConvertTo-Json -Depth 12),$qaUtf8)
if ($PrepareOnly) { Write-Output ('Prepared only; no GUI launched. Metadata: ' + $qaReportPath); exit 0 }
$qaReport.started = [DateTimeOffset]::Now.ToString('o')
$qaLaunchError = ''
$qaExitCode = -1
try {
    $qaPreviousPreference = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    & $GodotConsole @qaArguments *> $qaLog
    $qaExitCode = $LASTEXITCODE
} catch { $qaLaunchError = $_.Exception.Message }
finally {
    $ErrorActionPreference = $qaPreviousPreference
    $qaReport.finished = [DateTimeOffset]::Now.ToString('o')
    $qaReport.package_sha256_after = (Get-FileHash -LiteralPath $qaPack -Algorithm SHA256).Hash.ToLowerInvariant()
}
$qaReport.source_runtime_sha256_after = Get-RuntimeSourceDigest
$qaReport.exit_code = $qaExitCode
$qaLogText = if (Test-Path -LiteralPath $qaLog) { [IO.File]::ReadAllText($qaLog) } else { '' }
$qaSummary = [regex]::Match($qaLogText,'INTEGRATION RESULT: (\d+) checks, (\d+) failures')
$qaEvidenceErrors = [Collections.Generic.List[string]]::new()
if ($qaLaunchError) { $qaEvidenceErrors.Add($qaLaunchError) }
foreach ($qaLine in ($qaLogText -split '\r?\n')) {
    if ($qaLine -match '^(FAIL:|SCRIPT ERROR:|ERROR:)' -or $qaLine -match 'ObjectDB instances were leaked') { $qaEvidenceErrors.Add($qaLine) }
}
if (-not $qaSummary.Success) { $qaEvidenceErrors.Add('Missing final integration summary / save-cleanup completion.') }
else { $qaReport.checks=[int]$qaSummary.Groups[1].Value; $qaReport.failures=[int]$qaSummary.Groups[2].Value }
if ($qaReport.package_sha256_after -ne $qaHashBefore -or $qaReport.package_sha256_after -ne $qaReport.expected_sha256) { $qaEvidenceErrors.Add('Package SHA changed or differs from ExpectedSha256.') }
if ($qaReport.source_runtime_sha256_after -ne $qaSourceBefore) { $qaEvidenceErrors.Add('Source freeze changed during package capture; provenance needs a fresh run.') }
$qaManifestPath = Join-Path $qaCaptureDirectory 'manifest.json'
if (-not (Test-Path -LiteralPath $qaManifestPath)) { $qaEvidenceErrors.Add('Rendered capture manifest is missing.') }
else {
    $qaManifest = [IO.File]::ReadAllText($qaManifestPath) | ConvertFrom-Json
    if ($qaManifest.renderer -eq 'headless') { $qaEvidenceErrors.Add('Headless output cannot certify rendered package evidence.') }
    if ($qaManifest.build_sha256_kind -ne 'package_executable_sha256' -or $qaManifest.package_sha256 -ne $qaHashBefore) { $qaEvidenceErrors.Add('Capture manifest does not identify this actual package.') }
    if ($qaManifest.capture_harness_sha256 -ne $qaExternalHashes['art_capture_runner.gd']) { $qaEvidenceErrors.Add('Capture harness identity mismatch.') }
    if ($qaManifest.failures -ne 0) { $qaEvidenceErrors.Add('Capture manifest contains failed assertions.') }
    if (@($qaManifest.captures).Count -eq 0) { $qaEvidenceErrors.Add('No actual PNG captures were produced.') }
    foreach ($qaCapture in $qaManifest.captures) {
        $qaPngPath = [IO.Path]::GetFullPath([string]$qaCapture.path)
        if (-not $qaPngPath.StartsWith($qaCaptureDirectory+[IO.Path]::DirectorySeparatorChar,[StringComparison]::OrdinalIgnoreCase)) { $qaEvidenceErrors.Add('Capture escaped evidence directory: '+$qaCapture.id); continue }
        if (-not (Test-Path -LiteralPath $qaPngPath)) { $qaEvidenceErrors.Add('Missing PNG: '+$qaCapture.id); continue }
        if ((Get-FileHash -LiteralPath $qaPngPath -Algorithm SHA256).Hash.ToLowerInvariant() -ne $qaCapture.sha256) { $qaEvidenceErrors.Add('PNG SHA mismatch: '+$qaCapture.id) }
        if ($qaCapture.canvas[0] -lt 1920 -or $qaCapture.canvas[1] -lt 1080) { $qaEvidenceErrors.Add('Capture below native 1920x1080: '+$qaCapture.id) }
        if ($qaCapture.package_sha256 -ne $qaHashBefore) { $qaEvidenceErrors.Add('Capture package identity mismatch: '+$qaCapture.id) }
    }
    $qaReport.capture_manifest=$qaManifestPath
    $qaReport.capture_manifest_sha256=(Get-FileHash -LiteralPath $qaManifestPath -Algorithm SHA256).Hash.ToLowerInvariant()
    $qaReport.capture_count=@($qaManifest.captures).Count
    $qaReport.renderer=$qaManifest.renderer
}
foreach ($qaName in $qaScripts) {
    if ((Get-FileHash -LiteralPath (Join-Path $qaHarness $qaName) -Algorithm SHA256).Hash.ToLowerInvariant() -ne $qaExternalHashes[$qaName]) { $qaEvidenceErrors.Add('External harness changed during capture: '+$qaName) }
    if ((Get-FileHash -LiteralPath (Join-Path $qaRoot ('tests/'+$qaName)) -Algorithm SHA256).Hash.ToLowerInvariant() -ne $qaOriginalHashes[$qaName]) { $qaEvidenceErrors.Add('Source harness changed during capture: '+$qaName) }
}
$qaReport.evidence_errors=$qaEvidenceErrors.ToArray()
$qaSucceeded = $qaExitCode -eq 0 -and $qaSummary.Success -and $qaReport.failures -eq 0 -and $qaEvidenceErrors.Count -eq 0
$qaReport.status=if($qaSucceeded){'CAPTURE_CHECKS_PASSED_PENDING_VISUAL_QA'}else{'FAILED'}
[IO.File]::WriteAllText($qaReportPath,($qaReport | ConvertTo-Json -Depth 12),$qaUtf8)
if (Test-Path -LiteralPath $qaLog) { Get-Content -LiteralPath $qaLog -Tail 18 }
Write-Output ('Package render QA report: ' + $qaReportPath)
if (-not $qaSucceeded) { exit 1 }
exit 0
