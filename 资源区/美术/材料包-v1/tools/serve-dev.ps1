# 网页端开发服务：把 网页端 dist 当站点根，另外把材料包挂到 /material-pack/ 前缀下
# 用法：
#   powershell -ExecutionPolicy Bypass -File serve-dev.ps1 -Port 8766
# 只监听 127.0.0.1。材料包不在 dist 里，所以用前缀路由而不是复制文件：
#   /                      -> dist/index.html
#   /<任意路径>            -> dist/<路径>
#   /material-pack/<路径>  -> 材料包/<路径>（package.json、maps/、shared/）
# 这样材料包仍是唯一真源，网页端不存第二份副本。
# 注意：内嵌 C# 源码不含任何反斜杠字符。

param([int]$Port = 8766)

$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$pack = (Resolve-Path (Join-Path $here '..')).Path
$root = (Resolve-Path (Join-Path $here '../../../..')).Path
$dist = Join-Path $root '代码区/雨夜像素录音室/dist'

foreach ($p in @($dist, $pack)) {
  if (-not (Test-Path -LiteralPath $p)) { throw ('missing root: ' + $p) }
}

Add-Type -TypeDefinition @'
using System;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;

public static class DevServer
{
    static string Mime(string ext)
    {
        if (ext == ".html" || ext == ".htm") return "text/html; charset=utf-8";
        if (ext == ".js" || ext == ".mjs") return "text/javascript; charset=utf-8";
        if (ext == ".css") return "text/css; charset=utf-8";
        if (ext == ".json") return "application/json; charset=utf-8";
        if (ext == ".png") return "image/png";
        if (ext == ".jpg" || ext == ".jpeg") return "image/jpeg";
        if (ext == ".webp") return "image/webp";
        if (ext == ".gif") return "image/gif";
        if (ext == ".avif") return "image/avif";
        if (ext == ".svg") return "image/svg+xml";
        if (ext == ".woff2") return "font/woff2";
        if (ext == ".woff") return "font/woff";
        if (ext == ".ttf") return "font/ttf";
        if (ext == ".txt") return "text/plain; charset=utf-8";
        return "application/octet-stream";
    }

    public static void Run(int port, string distRoot, string packRoot)
    {
        var listener = new TcpListener(IPAddress.Loopback, port);
        listener.Start();
        Console.WriteLine("dev server on http://127.0.0.1:" + port + "/");
        Console.WriteLine("  dist  -> " + distRoot);
        Console.WriteLine("  pack  -> " + packRoot + " (mounted at /material-pack/)");
        string crlf = new string(new char[] { (char)13, (char)10 });
        string sep = new string(new char[] { (char)92 });
        string distFull = Path.GetFullPath(distRoot);
        string packFull = Path.GetFullPath(packRoot);
        string prefix = "/material-pack/";
        while (true)
        {
            using (var client = listener.AcceptTcpClient())
            using (var stream = client.GetStream())
            {
                byte[] buf = new byte[8192];
                int n = stream.Read(buf, 0, buf.Length);
                string req = Encoding.ASCII.GetString(buf, 0, n);
                int lineEnd = req.IndexOf((char)10);
                string first = lineEnd > 0 ? req.Substring(0, lineEnd) : req;
                string[] parts = first.Split(' ');
                string path = parts.Length > 1 ? parts[1] : "/";
                int qi = path.IndexOf('?');
                if (qi >= 0) path = path.Substring(0, qi);
                try { path = Uri.UnescapeDataString(path); } catch { path = "/"; }
                string baseRoot = distFull;
                string rel;
                if (path.StartsWith(prefix, StringComparison.Ordinal)) { baseRoot = packFull; rel = path.Substring(prefix.Length); }
                else { rel = path.TrimStart('/'); if (rel.Length == 0) rel = "index.html"; }
                byte[] body = null;
                int code = 404;
                string mime = "text/plain; charset=utf-8";
                string file = null;
                try
                {
                    file = Path.GetFullPath(Path.Combine(baseRoot, rel.Replace('/', Path.DirectorySeparatorChar)));
                }
                catch { file = null; }
                bool inside = file != null && file.StartsWith(baseRoot + sep, StringComparison.OrdinalIgnoreCase);
                if (inside && File.Exists(file))
                {
                    body = File.ReadAllBytes(file);
                    code = 200;
                    mime = Mime(Path.GetExtension(file).ToLowerInvariant());
                }
                if (body == null) body = Encoding.UTF8.GetBytes("not found");
                var head = new StringBuilder();
                head.Append("HTTP/1.1 " + code + (code == 200 ? " OK" : " Not Found") + crlf);
                head.Append("Content-Type: " + mime + crlf);
                head.Append("Content-Length: " + body.Length + crlf);
                head.Append("Cache-Control: no-store" + crlf);
                head.Append("Connection: close" + crlf + crlf);
                byte[] hb = Encoding.ASCII.GetBytes(head.ToString());
                stream.Write(hb, 0, hb.Length);
                stream.Write(body, 0, body.Length);
                stream.Flush();
                Console.WriteLine(code + " " + path);
            }
        }
    }
}
'@

[DevServer]::Run($Port, $dist, $pack)