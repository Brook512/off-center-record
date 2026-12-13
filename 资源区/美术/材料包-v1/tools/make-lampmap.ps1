# 灯位图：把 scene.<id>.lamps 里 role=emissive 的发光体烘成一张静态光晕图
# 用法：
#   powershell -ExecutionPolicy Bypass -File make-lampmap.ps1
# 可选参数：-Package <package.json> -Scene <场景 id> -Out <lampmap.png>
# 主灯（role=lamp）不进这张图：它带锥角与闪烁，由光照 pass 每帧解析计算。
# 公式（两端一致，写进 package.json 的 channels.lampmap）：
#   sigma = sqrt(area) * 1.8 + 6；gain = 0.85；逐灯高斯求和后按通道钳到 0..255
# 注意：内嵌 C# 源码不含任何反斜杠字符。

param(
  [string]$Package = "",
  [string]$Scene = "rain-night-walk",
  [string]$Out = ""
)

$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not $Package) { $Package = Join-Path $here '../package.json' }
if (-not $Out) { $Out = Join-Path $here ('../maps/' + $Scene + '/lampmap.png') }
if (-not (Test-Path -LiteralPath $Package)) { throw ("package not found: " + $Package) }

Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class LampMapBaker
{
    static void SavePixels(string path, int w, int h, byte[] buf)
    {
        using (var bmp = new Bitmap(w, h, PixelFormat.Format32bppArgb))
        {
            var rect = new Rectangle(0, 0, w, h);
            var data = bmp.LockBits(rect, ImageLockMode.WriteOnly, PixelFormat.Format32bppArgb);
            Marshal.Copy(buf, 0, data.Scan0, buf.Length);
            bmp.UnlockBits(data);
            bmp.Save(path, ImageFormat.Png);
        }
    }

    public static int Bake(string path, int w, int h, double[] xs, double[] ys, double[] areas, double[] rs, double[] gs, double[] bs)
    {
        double[] acc = new double[w * h * 3];
        for (int i = 0; i < xs.Length; i++)
        {
            double sigma = Math.Sqrt(Math.Max(1.0, areas[i])) * 1.8 + 6.0;
            double inv = 1.0 / (2.0 * sigma * sigma);
            int rad = (int)Math.Ceiling(sigma * 3.0);
            int x0 = Math.Max(0, (int)Math.Floor(xs[i]) - rad), x1 = Math.Min(w - 1, (int)Math.Ceiling(xs[i]) + rad);
            int y0 = Math.Max(0, (int)Math.Floor(ys[i]) - rad), y1 = Math.Min(h - 1, (int)Math.Ceiling(ys[i]) + rad);
            for (int y = y0; y <= y1; y++)
            {
                for (int x = x0; x <= x1; x++)
                {
                    double dx = x + 0.5 - xs[i], dy = y + 0.5 - ys[i];
                    double g = Math.Exp(-(dx * dx + dy * dy) * inv) * 0.85;
                    int o = (y * w + x) * 3;
                    acc[o] += rs[i] * g;
                    acc[o + 1] += gs[i] * g;
                    acc[o + 2] += bs[i] * g;
                }
            }
        }
        byte[] buf = new byte[w * h * 4];
        for (int i = 0; i < w * h; i++)
        {
            buf[i * 4 + 0] = (byte)Math.Max(0, Math.Min(255, (int)Math.Round(acc[i * 3 + 2] * 255)));
            buf[i * 4 + 1] = (byte)Math.Max(0, Math.Min(255, (int)Math.Round(acc[i * 3 + 1] * 255)));
            buf[i * 4 + 2] = (byte)Math.Max(0, Math.Min(255, (int)Math.Round(acc[i * 3 + 0] * 255)));
            buf[i * 4 + 3] = 255;
        }
        SavePixels(path, w, h, buf);
        return xs.Length;
    }
}
'@

$pkg = [System.IO.File]::ReadAllText($Package) | ConvertFrom-Json
$sc = $pkg.scene.$Scene
if (-not $sc) { throw ("scene not found: " + $Scene) }
$W = [int]$sc.canvas[0]
$H = [int]$sc.canvas[1]

$xs = New-Object System.Collections.Generic.List[double]
$ys = New-Object System.Collections.Generic.List[double]
$ar = New-Object System.Collections.Generic.List[double]
$cr = New-Object System.Collections.Generic.List[double]
$cg = New-Object System.Collections.Generic.List[double]
$cb = New-Object System.Collections.Generic.List[double]

foreach ($lamp in $sc.lamps) {
  if ($lamp.role -ne 'emissive') { continue }
  $hex = $lamp.color.TrimStart('#')
  if ($hex.Length -ne 6) { throw ("bad lamp color: " + $lamp.color) }
  $v = [Convert]::ToInt32($hex, 16)
  $xs.Add([double]$lamp.pos[0])
  $ys.Add([double]$lamp.pos[1])
  $ar.Add([double]($lamp.area))
  $cr.Add((($v -shr 16) -band 255) / 255.0)
  $cg.Add((($v -shr 8) -band 255) / 255.0)
  $cb.Add(($v -band 255) / 255.0)
}

$count = [LampMapBaker]::Bake($Out, $W, $H, $xs.ToArray(), $ys.ToArray(), $ar.ToArray(), $cr.ToArray(), $cg.ToArray(), $cb.ToArray())
Write-Output ("lampmap -> " + $Out)
Write-Output ("canvas: " + $W + "x" + $H + ", emissive lamps baked: " + $count)