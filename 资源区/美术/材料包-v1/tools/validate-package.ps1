# 材料包校验：结构 / 图层 / 场景数据图 / 材质 / 特效
# 用法：
#   powershell -ExecutionPolicy Bypass -File validate-package.ps1
# 可选参数：-Package <package.json> -WebSkin <网页端皮肤 json>
# 退出码：0 = 无 FAIL；1 = 有 FAIL。
# 规则来源：方案一第二节校验条款 + 方案二第五节测试条款。

param(
  [string]$Package = "",
  [string]$WebSkin = ""
)

$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$root = (Resolve-Path (Join-Path $here '../../../..')).Path
if (-not $Package) { $Package = Join-Path $here '../package.json' }
if (-not $WebSkin) { $WebSkin = Join-Path $root '代码区/雨夜像素录音室/dist/skins/default.json' }

Add-Type -AssemblyName System.Drawing

$results = New-Object System.Collections.Generic.List[object]

function Add-R([string]$level, [string]$code, [string]$msg) {
  $results.Add([pscustomobject]@{ Level = $level; Code = $code; Message = $msg })
}

function To-Double($v) {
  if ($null -eq $v) { return $null }
  try { return [double]$v } catch { return $null }
}

function Test-Range($v, [double]$lo, [double]$hi) {
  $d = To-Double $v
  if ($null -eq $d) { return $false }
  return ($d -ge $lo -and $d -le $hi)
}

function Get-ImageSize([string]$path) {
  try {
    $img = [System.Drawing.Image]::FromFile($path)
    $w = $img.Width
    $h = $img.Height
    $img.Dispose()
    return @($w, $h)
  } catch { return $null }
}

if (-not (Test-Path -LiteralPath $Package)) {
  Write-Output ('[FAIL] package - 文件不存在: ' + $Package)
  exit 1
}

$text = [System.IO.File]::ReadAllText($Package)
try { $pkg = $text | ConvertFrom-Json }
catch {
  Write-Output ('[FAIL] package - JSON 解析失败: ' + $_.Exception.Message)
  exit 1
}

# --- 结构 ---
if ($pkg.schema -eq 'rainy-workbench-skin/v1') { Add-R 'OK' 'schema' 'schema = rainy-workbench-skin/v1' }
else { Add-R 'FAIL' 'schema' ('schema 不是 rainy-workbench-skin/v1: ' + $pkg.schema) }

if ($pkg.package) { Add-R 'OK' 'package' $pkg.package } else { Add-R 'FAIL' 'package' '缺少 package 字段' }

if ($null -eq $pkg.resolution.design) { Add-R 'FAIL' 'resolution.design' '缺少 resolution.design' }
else {
  $W = [int]$pkg.resolution.design[0]
  $H = [int]$pkg.resolution.design[1]
  if ($W -gt 0 -and $H -gt 0) { Add-R 'OK' 'resolution.design' ($W.ToString() + 'x' + $H.ToString()) }
  else { Add-R 'FAIL' 'resolution.design' '分辨率必须为正整数' }
}

$srcRoot = Join-Path $root $pkg.sourceRoot
if (Test-Path -LiteralPath $srcRoot) { Add-R 'OK' 'sourceRoot' $pkg.sourceRoot }
else { Add-R 'FAIL' 'sourceRoot' ('目录不存在: ' + $pkg.sourceRoot) }

# --- 图层 ---
$layerNames = @($pkg.layers.PSObject.Properties.Name)
Add-R 'OK' 'layers.count' ('图层数 ' + $layerNames.Count)

if (Test-Path -LiteralPath $WebSkin) {
  $web = [System.IO.File]::ReadAllText($WebSkin) | ConvertFrom-Json
  $webNames = @($web.layers.PSObject.Properties.Name)
  $missing = @($webNames | Where-Object { $layerNames -notcontains $_ })
  $extra = @($layerNames | Where-Object { $webNames -notcontains $_ })
  if ($missing.Count -eq 0 -and $extra.Count -eq 0) { Add-R 'OK' 'layers.ids' '图层 id 集合与网页端皮肤一致' }
  else { Add-R 'FAIL' 'layers.ids' ('与网页端不一致；缺少: ' + ($missing -join ',') + '；多出: ' + ($extra -join ',')) }
} else { Add-R 'WARN' 'layers.ids' '未找到网页端皮肤，跳过 id 集合比对' }

$fits = @('cover', 'contain', 'repeat', 'stretch')
$totalBytes = 0
foreach ($prop in $pkg.layers.PSObject.Properties) {
  $id = $prop.Name
  $v = $prop.Value
  if (-not $v.src) { Add-R 'FAIL' ('layer.' + $id) '缺少 src'; continue }
  $ok = $true
  if ($fits -notcontains $v.fit) { Add-R 'FAIL' ('layer.' + $id) ('fit 非法: ' + $v.fit); $ok = $false }
  if (-not (Test-Range $v.opacity 0 1)) { Add-R 'FAIL' ('layer.' + $id) ('opacity 超出 0-1: ' + $v.opacity); $ok = $false }
  if (-not (Test-Range $v.tileSize 64 2048)) { Add-R 'FAIL' ('layer.' + $id) ('tileSize 超出 64-2048: ' + $v.tileSize); $ok = $false }
  $full = Join-Path $srcRoot $v.src
  if (-not (Test-Path -LiteralPath $full)) { Add-R 'FAIL' ('layer.' + $id) ('src 不存在: ' + $v.src); continue }
  $len = (Get-Item -LiteralPath $full).Length
  $totalBytes += $len
  if ($len -gt 8388608) { Add-R 'FAIL' ('layer.' + $id) ('单图超过 8 MiB: ' + $len); $ok = $false }
  $size = Get-ImageSize $full
  if ($null -eq $size) { Add-R 'FAIL' ('layer.' + $id) 'src 不是可读图片'; continue }
  if ($ok) { Add-R 'OK' ('layer.' + $id) ($v.src + ' ' + $size[0] + 'x' + $size[1] + ' ' + $len + 'B') }
}

$totalMiB = [Math]::Round($totalBytes / 1MB, 2)
if ($pkg.embedding -eq 'inline') {
  if ($totalBytes -gt 33554432) { Add-R 'FAIL' 'layers.total' ('内嵌整套超过 32 MiB: ' + $totalMiB + ' MiB') }
  else { Add-R 'OK' 'layers.total' ('内嵌整套 ' + $totalMiB + ' MiB') }
} elseif ($pkg.embedding -eq 'path') {
  Add-R 'OK' 'layers.total' ('按路径引用，合计 ' + $totalMiB + ' MiB；32 MiB 上限只约束内嵌皮肤，此处不适用')
} else {
  Add-R 'FAIL' 'layers.total' ('缺少 embedding 字段（path 或 inline）: ' + $pkg.embedding)
}

# --- 场景 ---
foreach ($sp in $pkg.scene.PSObject.Properties) {
  $sid = $sp.Name
  $sc = $sp.Value
  $prefix = 'scene.' + $sid

  if ($sc.canvas[0] -eq $W -and $sc.canvas[1] -eq $H) { Add-R 'OK' ($prefix + '.canvas') ($W.ToString() + 'x' + $H.ToString()) }
  else { Add-R 'FAIL' ($prefix + '.canvas') 'canvas 与 resolution.design 不一致' }

  foreach ($pp in $sc.plates.PSObject.Properties) {
    $plateId = $pp.Name
    $pl = $pp.Value
    if ($null -eq $pl.src) {
      if ($pl.note) { Add-R 'WARN' ($prefix + '.plate.' + $plateId) '该层当前为空（已写 note）' }
      else { Add-R 'FAIL' ($prefix + '.plate.' + $plateId) 'src 为空且没有 note' }
      continue
    }
    $full = Join-Path $srcRoot $pl.src
    if (-not (Test-Path -LiteralPath $full)) { Add-R 'FAIL' ($prefix + '.plate.' + $plateId) ('src 不存在: ' + $pl.src); continue }
    $size = Get-ImageSize $full
    if ($null -eq $size) { Add-R 'FAIL' ($prefix + '.plate.' + $plateId) 'src 不是可读图片' }
    elseif ($size[0] -ne $W -or $size[1] -ne $H) { Add-R 'FAIL' ($prefix + '.plate.' + $plateId) ('尺寸 ' + $size[0] + 'x' + $size[1] + ' 与 canvas 不一致；必须同构图、不 trim') }
    else { Add-R 'OK' ($prefix + '.plate.' + $plateId) ($pl.src + ' ' + $size[0] + 'x' + $size[1]) }
  }

  $mapRoot = Join-Path $root $sc.maps.root
  foreach ($mp in @('control', 'depth', 'glass', 'flow', 'lampmap')) {
    $f = Join-Path $mapRoot $sc.maps.$mp
    if (-not (Test-Path -LiteralPath $f)) { Add-R 'FAIL' ($prefix + '.map.' + $mp) '文件不存在'; continue }
    $size = Get-ImageSize $f
    if ($null -eq $size) { Add-R 'FAIL' ($prefix + '.map.' + $mp) '不是可读图片' }
    elseif ($size[0] -ne $W -or $size[1] -ne $H) { Add-R 'FAIL' ($prefix + '.map.' + $mp) ('尺寸 ' + $size[0] + 'x' + $size[1] + ' 与固有层不一致') }
    else { Add-R 'OK' ($prefix + '.map.' + $mp) ($sc.maps.$mp + ' ' + $size[0] + 'x' + $size[1]) }
  }

  $repFile = Join-Path $mapRoot $sc.maps.report
  if (Test-Path -LiteralPath $repFile) {
    try { $null = ([System.IO.File]::ReadAllText($repFile) | ConvertFrom-Json); Add-R 'OK' ($prefix + '.map.report') '推导报告可解析' }
    catch { Add-R 'FAIL' ($prefix + '.map.report') ('推导报告解析失败: ' + $_.Exception.Message) }
  } else { Add-R 'FAIL' ($prefix + '.map.report') '推导报告不存在' }

  $zoneKeys = @($sc.zones.PSObject.Properties.Name)
  $badZones = @(@('0', '1', '2', '3', '4') | Where-Object { $zoneKeys -notcontains $_ })
  if ($badZones.Count -eq 0) { Add-R 'OK' ($prefix + '.zones') '分区 0-4 齐全' }
  else { Add-R 'FAIL' ($prefix + '.zones') ('缺少分区: ' + ($badZones -join ',')) }

  $materialNames = @($pkg.material.PSObject.Properties.Name)
  $badZoneMaterial = @()
  foreach ($z in @('0', '1', '2', '3', '4')) {
    $mname = $sc.zoneMaterial.$z
    if ($null -eq $mname) { $badZoneMaterial += ($z + '=缺失') }
    elseif ($materialNames -notcontains $mname) { $badZoneMaterial += ($z + '=' + $mname) }
  }
  if ($badZoneMaterial.Count -eq 0) { Add-R 'OK' ($prefix + '.zoneMaterial') '五个分区都映射到已存在的材质' }
  else { Add-R 'FAIL' ($prefix + '.zoneMaterial') ('分区材质映射无效: ' + ($badZoneMaterial -join ',')) }

  if ($sc.geometry.sillTopY -lt $sc.geometry.deskTopY -and $sc.geometry.deskTopY -le $H) { Add-R 'OK' ($prefix + '.geometry') ('sillTopY=' + $sc.geometry.sillTopY + ' deskTopY=' + $sc.geometry.deskTopY) }
  else { Add-R 'FAIL' ($prefix + '.geometry') '几何关系不成立' }

  $lampCount = 0
  $lampRole = 0
  $badLamp = 0
  foreach ($l in $sc.lamps) {
    $lampCount++
    if ($l.role -eq 'lamp') { $lampRole++ }
    $px = To-Double $l.pos[0]
    $py = To-Double $l.pos[1]
    if ($null -eq $px -or $null -eq $py -or $px -lt 0 -or $py -lt 0 -or $px -gt $W -or $py -gt $H) { $badLamp++; continue }
    if ($l.color -notmatch '^#[0-9A-Fa-f]{6}$') { $badLamp++ }
  }
  if ($badLamp -eq 0) { Add-R 'OK' ($prefix + '.lamps') ('灯位 ' + $lampCount + ' 个，其中主灯 ' + $lampRole + ' 个') }
  else { Add-R 'FAIL' ($prefix + '.lamps') ('有 ' + $badLamp + ' 个灯位越界或颜色格式错误') }

  $dx = To-Double $sc.rain.direction[0]
  $dy = To-Double $sc.rain.direction[1]
  if ($null -eq $dx -or $null -eq $dy) { Add-R 'FAIL' ($prefix + '.rain.direction') '方向不是数字' }
  else {
    $len2 = [Math]::Sqrt($dx * $dx + $dy * $dy)
    if ([Math]::Abs($len2 - 1) -lt 0.01) { Add-R 'OK' ($prefix + '.rain.direction') ('方向已归一化，长度 ' + [Math]::Round($len2, 4)) }
    else { Add-R 'FAIL' ($prefix + '.rain.direction') ('方向未归一化，长度 ' + $len2) }
  }

  $badLight = @()
  foreach ($k in @('lampmapGain', 'coneGain', 'haloGain', 'haloFalloff')) {
    $d = To-Double $sc.light.$k
    if ($null -eq $d -or $d -lt 0) { $badLight += $k }
  }
  if ($badLight.Count -eq 0) { Add-R 'OK' ($prefix + '.light') ('lampmapGain=' + $sc.light.lampmapGain + ' coneGain=' + $sc.light.coneGain + ' haloGain=' + $sc.light.haloGain + ' haloFalloff=' + $sc.light.haloFalloff) }
  else { Add-R 'FAIL' ($prefix + '.light') ('光照增益无效: ' + ($badLight -join ',')) }

  if (Test-Range $sc.rain.maxOpacity 0.0001 1) { Add-R 'OK' ($prefix + '.rain.maxOpacity') ('maxOpacity = ' + $sc.rain.maxOpacity) }
  else { Add-R 'FAIL' ($prefix + '.rain.maxOpacity') 'maxOpacity 必须在 (0,1]' }
}

# --- 材质 ---
foreach ($mp in $pkg.material.PSObject.Properties) {
  $mid = $mp.Name
  $m = $mp.Value
  if ($null -eq $m.layer) {
    if ($m.note) { Add-R 'WARN' ('material.' + $mid) '无贴图层（已写 note）' }
    else { Add-R 'FAIL' ('material.' + $mid) 'layer 为空且没有 note' }
  } elseif ($layerNames -notcontains $m.layer) { Add-R 'FAIL' ('material.' + $mid) ('layer 不存在于 layers: ' + $m.layer) }
  $bad = @()
  foreach ($f in @('roughness', 'specular', 'normalStrength', 'fresnel')) {
    if (-not (Test-Range $m.$f 0 1)) { $bad += $f }
  }
  if ($bad.Count -eq 0) { Add-R 'OK' ('material.' + $mid) ('roughness=' + $m.roughness + ' specular=' + $m.specular + ' normalStrength=' + $m.normalStrength + ' fresnel=' + $m.fresnel) }
  else { Add-R 'FAIL' ('material.' + $mid) ('参数超出 0-1: ' + ($bad -join ',')) }
}

# --- 特效 ---
$fx = $pkg.fx
if ($fx.sharedNoise.size -eq 512) { Add-R 'OK' 'fx.sharedNoise.size' '512' }
else { Add-R 'FAIL' 'fx.sharedNoise.size' ('应为 512: ' + $fx.sharedNoise.size) }

if ($null -eq $fx.sharedNoise.src) { Add-R 'WARN' 'fx.sharedNoise.src' '共享噪声图尚未生成' }
else {
  $noiseBase = $srcRoot
  if ($fx.sharedNoise.root -eq 'package') { $noiseBase = Split-Path -Parent $Package }
  $noisePath = Join-Path $noiseBase $fx.sharedNoise.src
  if (-not (Test-Path -LiteralPath $noisePath)) { Add-R 'FAIL' 'fx.sharedNoise.src' ('文件不存在: ' + $noisePath) }
  else {
    $ns = Get-ImageSize $noisePath
    if ($null -eq $ns) { Add-R 'FAIL' 'fx.sharedNoise.src' '不是可读图片' }
    elseif ($ns[0] -ne $fx.sharedNoise.size -or $ns[1] -ne $fx.sharedNoise.size) { Add-R 'FAIL' 'fx.sharedNoise.src' ('尺寸 ' + $ns[0] + 'x' + $ns[1] + ' 与声明的 ' + $fx.sharedNoise.size + ' 不一致') }
    else { Add-R 'OK' 'fx.sharedNoise.src' ($fx.sharedNoise.src + ' ' + $ns[0] + 'x' + $ns[1] + ' root=' + $fx.sharedNoise.root) }
  }
}

if ($null -eq $fx.determinism) { Add-R 'FAIL' 'fx.determinism' '缺少确定性约定' }
else {
  $missDet = @()
  foreach ($k in @('loopSec', 'random', 'particles', 'noiseScroll', 'periodic', 'testHook')) { if ($null -eq $fx.determinism.$k) { $missDet += $k } }
  if ($missDet.Count -eq 0) { Add-R 'OK' 'fx.determinism' '确定性约定齐全' }
  else { Add-R 'FAIL' 'fx.determinism' ('缺少: ' + ($missDet -join ',')) }
}

if ($fx.constraints.hitstop.freezeAudioClock -eq $false) { Add-R 'OK' 'fx.constraints.hitstop' '顿帧不停音频时钟' }
else { Add-R 'FAIL' 'fx.constraints.hitstop' '顿帧不得冻结音频时钟' }

if ($fx.constraints.shake.wholeScreen -eq $false) { Add-R 'OK' 'fx.constraints.shake' '震屏不整屏' }
else { Add-R 'FAIL' 'fx.constraints.shake' '震屏不得整屏' }

if ($fx.constraints.flash.frames -eq 1) { Add-R 'OK' 'fx.constraints.flash' '闪白 1 帧' }
else { Add-R 'FAIL' 'fx.constraints.flash' ('闪白必须 1 帧: ' + $fx.constraints.flash.frames) }

foreach ($t in @('high', 'mid', 'low')) {
  if ($null -eq $fx.tiers.$t) { Add-R 'FAIL' ('fx.tiers.' + $t) '缺少档位' }
}
if ($null -ne $fx.tiers.high -and $null -ne $fx.tiers.mid -and $null -ne $fx.tiers.low) {
  if ($fx.tiers.high.particles -ge $fx.tiers.mid.particles -and $fx.tiers.mid.particles -ge $fx.tiers.low.particles) { Add-R 'OK' 'fx.tiers' '三档单调不增' }
  else { Add-R 'FAIL' 'fx.tiers' '三档必须单调不增' }
}

foreach ($ep in $fx.PSObject.Properties) {
  if ($ep.Name -eq 'sharedNoise' -or $ep.Name -eq 'constraints' -or $ep.Name -eq 'tiers' -or $ep.Name -eq 'determinism') { continue }
  $e = $ep.Value
  $miss = @()
  foreach ($k in @('physics', 'noise', 'look', 'budget')) { if ($null -eq $e.$k) { $miss += $k } }
  if ($miss.Count -eq 0) { Add-R 'OK' ('fx.' + $ep.Name) 'physics / noise / look / budget 齐全' }
  else { Add-R 'FAIL' ('fx.' + $ep.Name) ('缺少: ' + ($miss -join ',')) }
}

# --- 汇总 ---
foreach ($r in $results) { Write-Output ('[' + $r.Level + '] ' + $r.Code + ' - ' + $r.Message) }
$fail = @($results | Where-Object { $_.Level -eq 'FAIL' })
$warn = @($results | Where-Object { $_.Level -eq 'WARN' })
$ok = @($results | Where-Object { $_.Level -eq 'OK' })
Write-Output ''
Write-Output ('OK ' + $ok.Count + ' / WARN ' + $warn.Count + ' / FAIL ' + $fail.Count)
if ($fail.Count -gt 0) { exit 1 }
