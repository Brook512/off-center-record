# 由网页端皮肤 + 数据图推导报告生成材料包 package.json
# 用法：
#   powershell -ExecutionPolicy Bypass -File build-package.ps1
# 可选参数：-Skin <网页端皮肤 json> -Report <derive-report.json> -Out <package.json>
# 约定：layers 段逐字取自网页端皮肤，不改写、不重排、不重新序列化；
#       数据图几何与灯位从 derive-report.json 注入；material 与 fx 为经验起点。

param(
  [string]$Skin = "",
  [string]$Report = "",
  [string]$Out = ""
)

$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$root = (Resolve-Path (Join-Path $here '../../../..')).Path
if (-not $Skin) { $Skin = Join-Path $root '代码区/雨夜像素录音室/dist/skins/default.json' }
if (-not $Report) { $Report = Join-Path $here '../maps/rain-night-walk/derive-report.json' }
if (-not $Out) { $Out = Join-Path $here '../package.json' }

foreach ($p in @($Skin, $Report)) {
  if (-not (Test-Path -LiteralPath $p)) { throw ("input not found: " + $p) }
}

$nl = [string][char]10
$cr = [string][char]13
$inv = [System.Globalization.CultureInfo]::InvariantCulture

function Get-JsonBlock([string]$text, [string]$key, [char]$open, [char]$close) {
  $idx = $text.IndexOf('"' + $key + '"')
  if ($idx -lt 0) { throw ("key not found: " + $key) }
  $i = $text.IndexOf([string]$open, $idx)
  if ($i -lt 0) { throw ("block start not found: " + $key) }
  $depth = 0
  $inStr = $false
  for ($j = $i; $j -lt $text.Length; $j++) {
    $c = $text[$j]
    if ($c -eq '"') { $inStr = -not $inStr; continue }
    if ($inStr) { continue }
    if ($c -eq $open) { $depth++ }
    elseif ($c -eq $close) {
      $depth--
      if ($depth -eq 0) { return $text.Substring($i, $j - $i + 1) }
    }
  }
  throw ("block end not found: " + $key)
}

$skinText = [System.IO.File]::ReadAllText($Skin).Replace($cr, '')
$reportText = [System.IO.File]::ReadAllText($Report).Replace($cr, '')
$rep = $reportText | ConvertFrom-Json

$layersBlock = (Get-JsonBlock $skinText 'layers' '{' '}').Trim()
$lampsBlock = (Get-JsonBlock $reportText 'lamps' '[' ']').Trim()

$W = $rep.size[0]
$H = $rep.size[1]
$sill = $rep.sill_top_y
$desk = $rep.desk_top_y
$rx = $rep.rain_direction[0].ToString('0.####', $inv)
$ry = $rep.rain_direction[1].ToString('0.####', $inv)

$lines = New-Object System.Collections.Generic.List[string]
$lines.Add('{')
$lines.Add('  "schema": "rainy-workbench-skin/v1",')
$lines.Add('  "package": "off-center-record/material-pack/v1",')
$lines.Add('  "name": "雨夜 · 纸艺工作台",')
$lines.Add('  "sourceRoot": "代码区/雨夜像素录音室/dist",')
$lines.Add('  "embedding": "path",')
$lines.Add('  "embeddingNote": "按路径引用文件，不内嵌；网页端 32 MiB 上限只约束内嵌皮肤",')
$lines.Add('  "resolution": {')
$lines.Add('    "design": [' + $W + ', ' + $H + '],')
$lines.Add('    "aspect": "16:9",')
$lines.Add('    "note": "网页端场景底图实测尺寸；Godot 端由原生 2172x724 降到此尺寸（已确认接受回退）"')
$lines.Add('  },')
$lines.Add('  "provenance": {')
$lines.Add('    "layers": "逐字取自 代码区/雨夜像素录音室/dist/skins/default.json，不改写不重排",')
$lines.Add('    "maps": "由 tools/derive-maps.ps1 启发式推导，已人工复看 preview.png，窗棂与窗台已修正",')
$lines.Add('    "material": "经验起点，未经实机调校",')
$lines.Add('    "fx": "经验起点，未经实机调校"')
$lines.Add('  },')
$lines.Add('  "layers": ' + $layersBlock + ',')
$lines.Add('  "scene": {')
$lines.Add('    "rain-night-walk": {')
$lines.Add('      "label": "雨夜行记",')
$lines.Add('      "canvas": [' + $W + ', ' + $H + '],')
$lines.Add('      "plates": {')
$lines.Add('        "far": { "src": "./assets/paper-c-v1/scene-room.png", "opacity": 1, "parallax": 0.15 },')
$lines.Add('        "mid": { "src": null, "note": "工作台场景当前没有独立中景；主菜单与唱片墙的 shop.*-mid 属于各自场景" },')
$lines.Add('        "near": { "src": "./assets/paper-c-v1/scene-foreground.png", "opacity": 1, "parallax": 1.0 }')
$lines.Add('      },')
$lines.Add('      "maps": {')
$lines.Add('        "root": "资源区/美术/材料包-v1/maps/rain-night-walk",')
$lines.Add('        "base": "maps/rain-night-walk",')
$lines.Add('        "control": "control.png",')
$lines.Add('        "depth": "depth.png",')
$lines.Add('        "glass": "glass.png",')
$lines.Add('        "flow": "flow.png",
        "lampmap": "lampmap.png",')
$lines.Add('        "report": "derive-report.json"')
$lines.Add('      },')
$lines.Add('      "zones": {')
$lines.Add('        "0": "outside-glass",')
$lines.Add('        "1": "window-frame-and-sill",')
$lines.Add('        "2": "desk",')
$lines.Add('        "3": "room-object",')
$lines.Add('        "4": "foreground"')
$lines.Add('      },')
$lines.Add('      "zoneMaterial": {')
$lines.Add('        "0": "glass",')
$lines.Add('        "1": "wood",')
$lines.Add('        "2": "wood",')
$lines.Add('        "3": "paper",')
$lines.Add('        "4": "paper",')
$lines.Add('        "note": "分区到 material 段的映射；材质 pass 按分区取粗糙度 / 高光 / 法线扰动 / 菲涅尔"')
$lines.Add('      },')
$lines.Add('      "channels": {')
$lines.Add('        "control": "R = 分区编号 0-4",')
$lines.Add('        "depth": "R = 0 远 .. 255 近",')
$lines.Add('        "glass": "R = 255 玻璃 / 0 非玻璃",')
$lines.Add('        "flow": "R = 方向 x, G = 方向 y, B = 强度",
        "lampmap": "RGB = role=emissive 发光体的静态光晕；sigma = sqrt(area) * 1.8 + 6，gain = 0.85；主灯（role=lamp）不在图内，由光照 pass 每帧解析计算"')
$lines.Add('      },')
$lines.Add('      "geometry": { "sillTopY": ' + $sill + ', "deskTopY": ' + $desk + ' },')
$lines.Add('      "lamps": ' + $lampsBlock + ',')
$lines.Add('      "rain": {')
$lines.Add('        "direction": [' + $rx + ', ' + $ry + '],')
$lines.Add('        "density": 0.6,')
$lines.Add('        "fallSpeed": 1.0,')
$lines.Add('        "maxOpacity": 0.55,')
$lines.Add('        "note": "雨只落在控制图 0 区；水痕只在玻璃遮罩内；maxOpacity 用于避免抢谱面"')
$lines.Add('      },')
$lines.Add('      "light": {')
$lines.Add('        "lampmapGain": 0.4,')
$lines.Add('        "coneGain": 0.85,')
$lines.Add('        "haloGain": 0.30,')
$lines.Add('        "haloFalloff": 130,')
$lines.Add('        "note": "光照 pass 的增益；灯位图本身已按 channels.lampmap 的公式烘好，这里只调强弱"')
$lines.Add('      }')
$lines.Add('    }')
$lines.Add('  },')
$lines.Add(@'
  "material": {
    "wood":  { "layer": "wood",        "roughness": 0.62, "specular": 0.35, "normalStrength": 0.25, "fresnel": 0.10 },
    "metal": { "layer": "metal",       "roughness": 0.38, "specular": 0.60, "normalStrength": 0.15, "fresnel": 0.25 },
    "paper": { "layer": "paper-label", "roughness": 0.85, "specular": 0.12, "normalStrength": 0.40, "fresnel": 0.05, "subsurface": 0.35 },
    "card":  { "layer": "card",        "roughness": 0.70, "specular": 0.20, "normalStrength": 0.20, "fresnel": 0.12 },
    "glass": { "layer": null,          "roughness": 0.08, "specular": 0.90, "normalStrength": 0.05, "fresnel": 0.60, "note": "玻璃不是贴图层，由玻璃 pass 渲染" }
  },
'@)
$lines.Add(@'
  "fx": {
    "sharedNoise": {
      "root": "package",
      "src": "./shared/noise512.png",
      "size": 512,
      "channels": "R = 低频 fbm，G = 中频 fbm，B = 高频值噪声，A = 255",
      "tiling": "四边严格可平铺；按整数个贴图周期滚动即无缝循环",
      "note": "由 tools/make-noise.ps1 生成，不取自外部素材"
    },
    "determinism": {
      "loopSec": 8,
      "random": "随机一律走哈希 rand(seed, slot, trip, channel)，不使用运行时随机数",
      "particles": "每个粒子槽在一个循环内落整数次，每次换位置；用 wrap(trip, m) 命名同一次下落",
      "noiseScroll": "噪声按整数个贴图周期滚动",
      "periodic": "周期函数在一个循环内取整数个完整周期",
      "testHook": "固定 t 与 seed 截图应逐像素可复现"
    },
    "constraints": {
      "hitstop": { "uiFreezeMs": [60, 100], "freezeAudioClock": false, "note": "顿帧只冻结 UI 层，音频时钟照常走" },
      "shake":   { "maxPx": [2, 4], "wholeScreen": false, "note": "震屏只作用于受影响区域，不整屏" },
      "flash":   { "frames": 1, "target": "self", "note": "闪白只提亮本体" }
    },
    "tiers": {
      "high": { "particles": 1.0, "dynamicLayers": 1.0, "samples": 1.0 },
      "mid":  { "particles": 0.6, "dynamicLayers": 0.8, "samples": 0.75 },
      "low":  { "particles": 0.3, "dynamicLayers": 0.5, "samples": 0.5 },
      "note": "降级顺序：先降粒子与动效层，再降采样，最后才降分辨率"
    },
    "card-hover": {
      "physics": { "model": "spring-damper", "stiffness": 180, "dampingRatio": 0.7, "mass": 1.0, "tiltFromPointer": true, "inertia": true },
      "noise":   { "type": "simplex2d", "freqHz": 0.2, "ampDeg": 0.3, "seed": 11 },
      "look":    { "contactShadow": true, "edgeHighlight": true },
      "budget":  { "shaderInstances": 1, "maxSamples": 2 }
    },
    "confetti": {
      "physics": { "model": "gravity-drag", "gravity": 9.8, "drag": 1.6, "terminalSpeed": 3.2, "spin": 6.0, "lifeSec": [0.4, 0.8], "deskRest": true },
      "noise":   { "type": "hash", "velocityJitter": 0.35, "flipPhase": true, "seed": 23 },
      "look":    { "twoSidedShading": true, "lampTint": true },
      "budget":  { "maxParticles": 12, "drawCalls": 1 }
    },
    "lamp-wick": {
      "physics": { "model": "spring-damper", "stiffness": 90, "dampingRatio": 1.0, "mass": 1.0 },
      "noise":   { "type": "fbm", "octaves": 3, "freqHz": [0.3, 1.2], "amp": 0.08, "spikeThreshold": 0.92, "seed": 37 },
      "look":    { "colorTemp": true, "specularFollow": true, "coneVolume": true },
      "budget":  { "passes": 1, "maxSamples": 3 }
    },
    "rain-glass": {
      "physics": { "model": "intermittent-slide", "streakSpeed": 1.0, "streakAccel": 2.4, "pauseSec": [0.2, 1.4] },
      "noise":   { "type": "column-hash", "columns": 84, "jitter": 0.15, "trailWarp": 0.2, "seed": 41 },
      "look":    { "refraction": true, "reflection": true, "streakHighlight": true, "lampWarmTint": true },
      "budget":  { "passes": 2, "maxSamplesEach": 4 }
    },
    "tape-reel": {
      "physics": { "model": "reel-conservation", "angularAccel": 4.0, "note": "角速度 = 线速度 / 当前半径；卷径按带量守恒" },
      "noise":   { "type": "none" },
      "look":    { "reelHighlight": true, "tapeReflection": true },
      "budget":  { "rotatingNodes": 2 }
    },
    "stamp": {
      "physics": { "model": "spring-damper", "stiffness": 260, "dampingRatio": 1.0, "mass": 1.2, "paperRebound": true },
      "noise":   { "type": "fbm", "octaves": 2, "freqHz": 6.0, "amp": 0.05, "seed": 53 },
      "look":    { "contactShadow": true, "inkEdge": true, "inkBleed": true },
      "budget":  { "shaders": 1, "particles": 6 }
    }
  }
'@)
$lines.Add('}')

$text = ($lines -join $nl) + $nl
[System.IO.File]::WriteAllText($Out, $text, (New-Object System.Text.UTF8Encoding($false)))
Write-Output ("package -> " + $Out)
Write-Output ("canvas: " + $W + "x" + $H + ", lamps: " + $rep.lamps.Count + ", sillTopY: " + $sill + ", deskTopY: " + $desk)
