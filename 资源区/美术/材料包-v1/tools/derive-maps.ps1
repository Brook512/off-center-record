# 数据图推导：从现有场景素材推导 控制图 / 深度图 / 玻璃遮罩 / 流场图 / 灯位候选
# 用法：
#   powershell -ExecutionPolicy Bypass -File derive-maps.ps1
# 可选参数：-Room <底图> -Foreground <前景> -OutDir <输出目录>
# 推导是启发式的，产出必须人工复看 preview.png 后再修正。
# 注意：内嵌 C# 源码不含任何反斜杠字符，引号与反斜杠一律用字符常量构造，
#       JSON 用字符串拼接而非格式串，避免 PowerShell 5.1 / csc 的转义踩坑。

param(
  [string]$Room = "",
  [string]$Foreground = "",
  [string]$OutDir = ""
)

$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$root = (Resolve-Path (Join-Path $here '../../../..')).Path
$webDist = Join-Path $root '代码区/雨夜像素录音室/dist'

if (-not $Room) { $Room = Join-Path $webDist 'assets/paper-c-v1/scene-room.png' }
if (-not $Foreground) { $Foreground = Join-Path $webDist 'assets/paper-c-v1/scene-foreground.png' }
if (-not $OutDir) { $OutDir = Join-Path $here '../maps/rain-night-walk' }

foreach ($p in @($Room, $Foreground)) {
  if (-not (Test-Path -LiteralPath $p)) { throw ("input not found: " + $p) }
}

Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;
using System.Globalization;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;

public static class MapDeriver
{
    static readonly char Q = (char)34;
    static readonly char BS = (char)92;

    static string Qs(string s) { return Q + s + Q; }

    static string Num(double v, int digits)
    {
        double r = Math.Round(v, digits);
        return r.ToString("0.####", CultureInfo.InvariantCulture);
    }

    static string Hex(long v)
    {
        int i = (int)Math.Max(0, Math.Min(255, v));
        return i.ToString("X2", CultureInfo.InvariantCulture);
    }

    static void Hsv(byte r, byte g, byte b, out double h, out double s, out double v)
    {
        double rf = r / 255.0, gf = g / 255.0, bf = b / 255.0;
        double max = Math.Max(rf, Math.Max(gf, bf));
        double min = Math.Min(rf, Math.Min(gf, bf));
        v = max;
        double d = max - min;
        s = max <= 0 ? 0 : d / max;
        if (d <= 1e-9) { h = 0; return; }
        double hh;
        if (max == rf) hh = ((gf - bf) / d) % 6.0;
        else if (max == gf) hh = ((bf - rf) / d) + 2.0;
        else hh = ((rf - gf) / d) + 4.0;
        hh *= 60.0;
        if (hh < 0) hh += 360.0;
        h = hh;
    }

    static byte[] ReadPixels(Bitmap bmp, out int stride)
    {
        var rect = new Rectangle(0, 0, bmp.Width, bmp.Height);
        var data = bmp.LockBits(rect, ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
        stride = data.Stride;
        byte[] buf = new byte[stride * bmp.Height];
        Marshal.Copy(data.Scan0, buf, 0, buf.Length);
        bmp.UnlockBits(data);
        return buf;
    }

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

    static bool IsWarm(double hh, double ss, double vv)
    {
        return hh >= 12 && hh <= 45 && ss > 0.35 && vv > 0.22;
    }

    // thin dark structure: pixels clearly brighter than self within 14px on both sides along one axis
    static bool IsThinDark(int x, int y, int w, int h, double[] vv, double self)
    {
        double need = self + 0.06;
        bool left = false, right = false, up = false, down = false;
        for (int d = 1; d <= 14; d++)
        {
            if (x - d >= 0 && vv[y * w + (x - d)] > need) left = true;
            if (x + d < w && vv[y * w + (x + d)] > need) right = true;
            if (y - d >= 0 && vv[(y - d) * w + x] > need) up = true;
            if (y + d < h && vv[(y + d) * w + x] > need) down = true;
        }
        return (left && right) || (up && down);
    }

    public static string Derive(string roomPath, string fgPath, string outDir)
    {
        Directory.CreateDirectory(outDir);
        int w, h, stride, fstride;
        byte[] room, fg;
        using (var rb = new Bitmap(roomPath)) { w = rb.Width; h = rb.Height; room = ReadPixels(rb, out stride); }
        using (var fb = new Bitmap(fgPath))
        {
            if (fb.Width != w || fb.Height != h) throw new Exception("foreground size does not match room");
            fg = ReadPixels(fb, out fstride);
        }

        int n = w * h;
        double[] hA = new double[n], sA = new double[n], vA = new double[n];
        for (int y = 0; y < h; y++)
            for (int x = 0; x < w; x++)
            {
                int i = y * stride + x * 4;
                int pi = y * w + x;
                Hsv(room[i + 2], room[i + 1], room[i], out hA[pi], out sA[pi], out vA[pi]);
            }

        // 1) row statistics
        double[] warmFrac = new double[h];
        double[] darkFrac = new double[h];
        for (int y = 0; y < h; y++)
        {
            int warm = 0, dark = 0;
            for (int x = 0; x < w; x++)
            {
                int pi = y * w + x;
                if (IsWarm(hA[pi], sA[pi], vA[pi])) warm++;
                if (vA[pi] < 0.28) dark++;
            }
            warmFrac[y] = (double)warm / w;
            darkFrac[y] = (double)dark / w;
        }

        // desk top edge: first sustained warm band in the lower half
        int deskY = h;
        for (int y = h / 2; y < h - 20; y++)
            if (warmFrac[y] > 0.4 && warmFrac[y + 8] > 0.4 && warmFrac[y + 16] > 0.4) { deskY = y; break; }

        // window sill: dark horizontal band directly above the desk
        int sillTop = deskY;
        int guard = 0;
        while (sillTop > 0 && darkFrac[sillTop - 1] > 0.55 && guard < 90) { sillTop--; guard++; }

        // 2) zones
        byte[] zone = new byte[n];
        byte[] lampMask = new byte[n];
        byte[] emissive = new byte[n];
        byte[] frameCand = new byte[n];
        for (int y = 0; y < h; y++)
        {
            for (int x = 0; x < w; x++)
            {
                int pi = y * w + x;
                double H = hA[pi], S = sA[pi], V = vA[pi];
                if (y >= deskY) { zone[pi] = 2; continue; }
                if (y >= sillTop) { zone[pi] = 1; continue; }

                bool inLampBox = x < w * 0.16 && y < h * 0.30;
                bool brightWarm = H >= 12 && H <= 45 && S > 0.45 && V > 0.55;
                if (brightWarm && inLampBox) { zone[pi] = 3; lampMask[pi] = 1; continue; }
                bool inPlantBox = (x < w * 0.19 && y < h * 0.30) || (x > w * 0.86 && y < h * 0.28) || (x < w * 0.06 && y > h * 0.55);
                if (inPlantBox && ((H >= 70 && H <= 170 && S > 0.25) || (H >= 280 && H <= 350 && S > 0.25))) { zone[pi] = 3; continue; }

                bool coolOrGrey = (H >= 195 && H <= 300) || S < 0.5;
                if (V < 0.32 && coolOrGrey && IsThinDark(x, y, w, h, vA, V)) { zone[pi] = 1; frameCand[pi] = 1; continue; }

                zone[pi] = 0;
                if (H >= 12 && H <= 45 && S > 0.5 && V > 0.6) emissive[pi] = 1;
            }
        }
        // complete vertical mullions: a column that is mostly frame is a mullion all the way to the sill
        for (int x = 0; x < w; x++)
        {
            int cnt = 0;
            for (int y = 0; y < sillTop; y++) if (frameCand[y * w + x] == 1) cnt++;
            if (cnt < (int)(sillTop * 0.5)) continue;
            for (int y = 0; y < sillTop; y++)
            {
                int pi = y * w + x;
                if (frameCand[pi] == 0 && vA[pi] < 0.32) { zone[pi] = 1; frameCand[pi] = 1; }
            }
        }

        // drop short frame fragments (city silhouettes, twigs); mullions are long runs
        for (int y = 0; y < h; y++)
            for (int x = 0; x < w; x++)
            {
                int pi = y * w + x;
                if (frameCand[pi] == 0) continue;
                int runV = 1;
                for (int d = 1; d < 40 && y - d >= 0 && frameCand[(y - d) * w + x] == 1; d++) runV++;
                for (int d = 1; d < 40 && y + d < h && frameCand[(y + d) * w + x] == 1; d++) runV++;
                int runH = 1;
                for (int d = 1; d < 40 && x - d >= 0 && frameCand[y * w + (x - d)] == 1; d++) runH++;
                for (int d = 1; d < 40 && x + d < w && frameCand[y * w + (x + d)] == 1; d++) runH++;
                if (runV < 40 && runH < 40) zone[pi] = 0;
            }
        for (int y = 0; y < h; y++)
            for (int x = 0; x < w; x++)
            {
                int pi = y * w + x;
                int fi = y * fstride + x * 4;
                if (fg[fi + 3] > 128) zone[pi] = 4;
            }

        // 3) output maps
        byte[] control = new byte[stride * h];
        byte[] depth = new byte[stride * h];
        byte[] glass = new byte[stride * h];
        byte[] flow = new byte[stride * h];
        byte[] preview = new byte[stride * h];
        double[] rainDir = new double[] { -0.12, 1.0 };
        double rl = Math.Sqrt(rainDir[0] * rainDir[0] + rainDir[1] * rainDir[1]);
        rainDir[0] /= rl; rainDir[1] /= rl;
        long[] zoneCount = new long[5];

        for (int y = 0; y < h; y++)
        {
            for (int x = 0; x < w; x++)
            {
                int pi = y * w + x;
                int i = y * stride + x * 4;
                int o = y * stride + x * 4;
                byte z = zone[pi];
                zoneCount[z]++;

                control[o] = z; control[o + 1] = z; control[o + 2] = z; control[o + 3] = 255;

                double dv;
                if (z == 0) dv = 0.05 + 0.30 * ((double)y / Math.Max(1, sillTop));
                else if (z == 1) dv = 0.60;
                else if (z == 2) dv = 0.80 + 0.20 * ((double)(y - deskY) / Math.Max(1, h - deskY));
                else if (z == 3) dv = 0.80;
                else dv = 1.0;
                byte db = (byte)Math.Round(Math.Max(0, Math.Min(1, dv)) * 255);
                depth[o] = db; depth[o + 1] = db; depth[o + 2] = db; depth[o + 3] = 255;

                byte gb = (z == 0) ? (byte)255 : (byte)0;
                glass[o] = gb; glass[o + 1] = gb; glass[o + 2] = gb; glass[o + 3] = 255;

                // flow: R = dir.x, G = dir.y, B = strength (glass only)
                if (z == 0)
                {
                    flow[o + 2] = (byte)Math.Round((0.5 + 0.5 * rainDir[0]) * 255);
                    flow[o + 1] = (byte)Math.Round((0.5 + 0.5 * rainDir[1]) * 255);
                    flow[o] = 255;
                }
                else { flow[o + 2] = 128; flow[o + 1] = 128; flow[o] = 0; }
                flow[o + 3] = 255;

                int pr = room[i + 2], pg = room[i + 1], pb = room[i];
                int tr = pr, tg = pg, tb = pb;
                if (z == 0) { tr = 60; tg = 140; tb = 255; }
                else if (z == 1) { tr = 255; tg = 60; tb = 60; }
                else if (z == 2) { tr = 60; tg = 220; tb = 90; }
                else if (z == 3) { tr = 255; tg = 220; tb = 60; }
                else { tr = 255; tg = 80; tb = 220; }
                preview[o] = (byte)((pb * 55 + tb * 45) / 100);
                preview[o + 1] = (byte)((pg * 55 + tg * 45) / 100);
                preview[o + 2] = (byte)((pr * 55 + tr * 45) / 100);
                preview[o + 3] = 255;
            }
        }

        // 4) connected components: hanging lamp and distant window lights
        var lamps = new List<string>();
        var stack = new Stack<int>();
        int[] comp = new int[n];
        for (int pi = 0; pi < n; pi++) comp[pi] = -1;
        int compId = 0;
        var blobs = new List<int[]>();
        var blobColors = new List<long[]>();
        for (int sy = 0; sy < h; sy++)
        {
            for (int sx = 0; sx < w; sx++)
            {
                int start = sy * w + sx;
                if (comp[start] != -1) continue;
                byte kind = zone[start] == 3 && lampMask[start] == 1 ? (byte)1 : (zone[start] == 0 && emissive[start] == 1 ? (byte)2 : (byte)0);
                if (kind == 0) { comp[start] = -2; continue; }
                int minX = sx, maxX = sx, minY = sy, maxY = sy, area = 0;
                long sr = 0, sg = 0, sb = 0;
                stack.Push(start);
                comp[start] = compId;
                while (stack.Count > 0)
                {
                    int cur = stack.Pop();
                    int cx = cur % w, cy = cur / w;
                    int ci = cy * stride + cx * 4;
                    area++;
                    sr += room[ci + 2]; sg += room[ci + 1]; sb += room[ci];
                    if (cx < minX) minX = cx; if (cx > maxX) maxX = cx;
                    if (cy < minY) minY = cy; if (cy > maxY) maxY = cy;
                    for (int dy = -1; dy <= 1; dy++)
                        for (int dx = -1; dx <= 1; dx++)
                        {
                            int nx = cx + dx, ny = cy + dy;
                            if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
                            int ni = ny * w + nx;
                            if (comp[ni] != -1) continue;
                            byte nk = zone[ni] == 3 && lampMask[ni] == 1 ? (byte)1 : (zone[ni] == 0 && emissive[ni] == 1 ? (byte)2 : (byte)0);
                            if (nk != kind) continue;
                            comp[ni] = compId;
                            stack.Push(ni);
                        }
                }
                blobs.Add(new int[] { kind, minX, minY, maxX, maxY, area });
                blobColors.Add(new long[] { sr, sg, sb });
                compId++;
            }
        }

        int lampIdx = -1;
        for (int i = 0; i < blobs.Count; i++)
            if (blobs[i][0] == 1 && (lampIdx < 0 || blobs[i][5] > blobs[lampIdx][5])) lampIdx = i;

        if (lampIdx >= 0)
        {
            var b = blobs[lampIdx];
            var c = blobColors[lampIdx];
            double cx = (b[1] + b[3]) / 2.0, cy = (b[2] + b[4]) / 2.0;
            string color = "#" + Hex(c[0] / b[5]) + Hex(c[1] / b[5]) + Hex(c[2] / b[5]);
            lamps.Add("{" + Qs("id") + ":" + Qs("hanging-lamp") + ","
                + Qs("role") + ":" + Qs("lamp") + ","
                + Qs("pos") + ":[" + Num(cx, 2) + "," + Num(cy, 2) + "],"
                + Qs("bbox") + ":[" + b[1] + "," + b[2] + "," + b[3] + "," + b[4] + "],"
                + Qs("color") + ":" + Qs(color) + ","
                + Qs("intensity") + ":1.0,"
                + Qs("cone") + ":35,"
                + Qs("flicker") + ":0.4}");
            for (int yy = (int)cy - 6; yy <= (int)cy + 6; yy++)
                for (int xx = (int)cx - 6; xx <= (int)cx + 6; xx++)
                {
                    if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
                    if ((xx - cx) * (xx - cx) + (yy - cy) * (yy - cy) > 36) continue;
                    int o = yy * stride + xx * 4;
                    preview[o] = 255; preview[o + 1] = 255; preview[o + 2] = 255; preview[o + 3] = 255;
                }
        }
        int emissiveCount = 0;
        for (int i = 0; i < blobs.Count && emissiveCount < 40; i++)
        {
            var b = blobs[i];
            if (b[0] != 2 || b[5] < 4 || b[5] > 400) continue;
            var c = blobColors[i];
            double cx = (b[1] + b[3]) / 2.0, cy = (b[2] + b[4]) / 2.0;
            string color = "#" + Hex(c[0] / b[5]) + Hex(c[1] / b[5]) + Hex(c[2] / b[5]);
            lamps.Add("{" + Qs("id") + ":" + Qs("window-light-" + emissiveCount) + ","
                + Qs("role") + ":" + Qs("emissive") + ","
                + Qs("pos") + ":[" + Num(cx, 2) + "," + Num(cy, 2) + "],"
                + Qs("area") + ":" + b[5] + ","
                + Qs("color") + ":" + Qs(color) + "}");
            emissiveCount++;
        }

        SavePixels(Path.Combine(outDir, "control.png"), w, h, control);
        SavePixels(Path.Combine(outDir, "depth.png"), w, h, depth);
        SavePixels(Path.Combine(outDir, "glass.png"), w, h, glass);
        SavePixels(Path.Combine(outDir, "flow.png"), w, h, flow);
        SavePixels(Path.Combine(outDir, "preview.png"), w, h, preview);

        double total = (double)w * h;
        string[] names = { "outside-glass", "window-frame", "desk", "room-object", "foreground" };
        var lines = new List<string>();
        lines.Add("{");
        lines.Add("  " + Qs("source_room") + ": " + Qs(roomPath.Replace(BS, '/')) + ",");
        lines.Add("  " + Qs("source_foreground") + ": " + Qs(fgPath.Replace(BS, '/')) + ",");
        lines.Add("  " + Qs("size") + ": [" + w + ", " + h + "],");
        lines.Add("  " + Qs("sill_top_y") + ": " + sillTop + ",");
        lines.Add("  " + Qs("desk_top_y") + ": " + deskY + ",");
        lines.Add("  " + Qs("zones") + ": {");
        lines.Add("    " + Qs("0") + ": " + Qs("outside-glass") + ",");
        lines.Add("    " + Qs("1") + ": " + Qs("window-frame-and-sill") + ",");
        lines.Add("    " + Qs("2") + ": " + Qs("desk") + ",");
        lines.Add("    " + Qs("3") + ": " + Qs("room-object") + ",");
        lines.Add("    " + Qs("4") + ": " + Qs("foreground"));
        lines.Add("  },");
        lines.Add("  " + Qs("zone_fraction") + ": {");
        for (int i = 0; i < 5; i++)
            lines.Add("    " + Qs(names[i]) + ": " + Num(zoneCount[i] / total, 4) + (i == 4 ? "" : ","));
        lines.Add("  },");
        lines.Add("  " + Qs("rain_direction") + ": [" + Num(rainDir[0], 4) + ", " + Num(rainDir[1], 4) + "],");
        lines.Add("  " + Qs("lamps") + ": [");
        for (int i = 0; i < lamps.Count; i++)
            lines.Add("    " + lamps[i] + (i == lamps.Count - 1 ? "" : ","));
        lines.Add("  ],");
        lines.Add("  " + Qs("notes") + ": [");
        lines.Add("    " + Qs("heuristic derivation; review preview.png and correct by hand") + ",");
        lines.Add("    " + Qs("window frame = thin dark cool structure with bright glass on both sides within 14px") + ",");
        lines.Add("    " + Qs("sill = dark horizontal band directly above the desk top edge") + ",");
        lines.Add("    " + Qs("rain direction is a constant default; replace with a flow map if the scene needs slanted rain"));
        lines.Add("  ]");
        lines.Add("}");
        var utf8 = new UTF8Encoding(false);
        string reportPath = Path.Combine(outDir, "derive-report.json");
        File.WriteAllText(reportPath, string.Join(Environment.NewLine, lines.ToArray()), utf8);
        return reportPath;
    }
}
'@

$report = [MapDeriver]::Derive($Room, $Foreground, $OutDir)
Write-Output ("derived -> " + $report)
