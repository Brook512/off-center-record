# 生成全项目共用的可平铺噪声图（512x512，RGBA）
# 用法：
#   powershell -ExecutionPolicy Bypass -File make-noise.ps1
# 可选参数：-Out <png> -Size <边长>
# 机制（借鉴的是做法，不是别人的素材）：
#   晶格值噪声 + smoothstep 插值，晶格坐标取模，所以贴图四边严格可平铺；
#   多个倍频叠加成 fbm；滚动整数个贴图周期即无缝循环。
# 通道：
#   R = 低频 fbm（4/8/16/32 晶格），用于雾、水痕路径、灯芯闪烁
#   G = 中频 fbm（8/16/32/64 晶格），用于材质法线扰动、域扭曲
#   B = 高频值噪声（128 晶格），用于雨丝抖动与粒子初速
#   A = 255
# 各通道先求极值再线性归一化到 0-255，不做固定系数拉伸，避免削顶成平台。
# 注意：内嵌 C# 不含任何反斜杠字符。

param(
  [string]$Out = "",
  [int]$Size = 512
)

$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not $Out) { $Out = Join-Path $here '../shared/noise512.png' }

Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Globalization;
using System.IO;
using System.Runtime.InteropServices;

public static class NoiseMaker
{
    static double Hash(int a, int b, int seed)
    {
        ulong h = (ulong)(uint)a * 374761393UL + (ulong)(uint)b * 668265263UL + (ulong)(uint)seed * 2246822519UL;
        h = (h ^ (h >> 13)) * 1274126177UL;
        h = h ^ (h >> 16);
        return (double)(h & 0xFFFFFFUL) / 16777215.0;
    }

    static double ValueNoise(int x, int y, int size, int n, int seed)
    {
        double cs = (double)size / n;
        double gx = x / cs, gy = y / cs;
        int ix = (int)Math.Floor(gx), iy = (int)Math.Floor(gy);
        double u = gx - ix, v = gy - iy;
        double su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
        int x0 = ((ix % n) + n) % n, x1 = (x0 + 1) % n;
        int y0 = ((iy % n) + n) % n, y1 = (y0 + 1) % n;
        double a = Hash(x0, y0, seed), b = Hash(x1, y0, seed);
        double c = Hash(x0, y1, seed), d = Hash(x1, y1, seed);
        double top = a + (b - a) * su, bot = c + (d - c) * su;
        return top + (bot - top) * sv;
    }

    static double Fbm(int x, int y, int size, int[] cells, int seed)
    {
        double amp = 0.5, total = 0, sum = 0;
        for (int i = 0; i < cells.Length; i++)
        {
            sum += ValueNoise(x, y, size, cells[i], seed + i * 17) * amp;
            total += amp;
            amp *= 0.5;
        }
        return sum / total;
    }

    public static string Make(string outPath, int size)
    {
        int[] lowCells = new int[] { 4, 8, 16, 32 };
        int[] midCells = new int[] { 8, 16, 32, 64 };
        int n = size * size;
        double[] R = new double[n], G = new double[n], B = new double[n];
        double rMin = 1e9, rMax = -1e9, gMin = 1e9, gMax = -1e9, bMin = 1e9, bMax = -1e9;

        for (int y = 0; y < size; y++)
        {
            for (int x = 0; x < size; x++)
            {
                int i = y * size + x;
                double r = Fbm(x, y, size, lowCells, 101);
                double g = Fbm(x, y, size, midCells, 211);
                double b = ValueNoise(x, y, size, 128, 307);
                R[i] = r; G[i] = g; B[i] = b;
                if (r < rMin) rMin = r; if (r > rMax) rMax = r;
                if (g < gMin) gMin = g; if (g > gMax) gMax = g;
                if (b < bMin) bMin = b; if (b > bMax) bMax = b;
            }
        }

        int stride = size * 4;
        byte[] buf = new byte[stride * size];
        for (int y = 0; y < size; y++)
        {
            for (int x = 0; x < size; x++)
            {
                int i = y * size + x;
                int o = y * stride + x * 4;
                double r = (R[i] - rMin) / (rMax - rMin);
                double g = (G[i] - gMin) / (gMax - gMin);
                double b = (B[i] - bMin) / (bMax - bMin);
                buf[o] = (byte)Math.Round(b * 255);
                buf[o + 1] = (byte)Math.Round(g * 255);
                buf[o + 2] = (byte)Math.Round(r * 255);
                buf[o + 3] = 255;
            }
        }

        // tileability: seam difference against interior neighbour difference, same channel both sides
        double seamH = 0, innerH = 0, seamV = 0, innerV = 0;
        int half = size / 2;
        for (int y = 0; y < size; y++)
        {
            int row = y * stride;
            seamH += Math.Abs(buf[row + 2] - buf[row + (size - 1) * 4 + 2]);
            innerH += Math.Abs(buf[row + half * 4 + 2] - buf[row + (half + 1) * 4 + 2]);
        }
        for (int x = 0; x < size; x++)
        {
            seamV += Math.Abs(buf[x * 4 + 2] - buf[(size - 1) * stride + x * 4 + 2]);
            innerV += Math.Abs(buf[half * stride + x * 4 + 2] - buf[(half + 1) * stride + x * 4 + 2]);
        }

        Directory.CreateDirectory(Path.GetDirectoryName(outPath));
        using (var bmp = new Bitmap(size, size, PixelFormat.Format32bppArgb))
        {
            var rect = new Rectangle(0, 0, size, size);
            var data = bmp.LockBits(rect, ImageLockMode.WriteOnly, PixelFormat.Format32bppArgb);
            Marshal.Copy(buf, 0, data.Scan0, buf.Length);
            bmp.UnlockBits(data);
            bmp.Save(outPath, ImageFormat.Png);
        }

        return string.Format(CultureInfo.InvariantCulture,
            "size={0} rawRange R[{1:0.000},{2:0.000}] G[{3:0.000},{4:0.000}] B[{5:0.000},{6:0.000}] seamH={7:0.00} innerH={8:0.00} seamV={9:0.00} innerV={10:0.00}",
            size, rMin, rMax, gMin, gMax, bMin, bMax,
            seamH / size, innerH / size, seamV / size, innerV / size);
    }
}
'@

$stats = [NoiseMaker]::Make($Out, $Size)
Write-Output ("noise -> " + $Out)
Write-Output $stats
