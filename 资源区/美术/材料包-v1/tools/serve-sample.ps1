# 样板页用的最小静态服务（只用 ASCII 路由，内部映射到中文目录）
# 用法：
#   powershell -ExecutionPolicy Bypass -File serve-sample.ps1 -Port 8765
# 只监听 127.0.0.1；路由表写死，只服务样板页需要的文件。
# 注意：内嵌 C# 不含任何反斜杠字符。

param([int]$Port = 8765)

$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$pack = (Resolve-Path (Join-Path $here '..')).Path
$root = (Resolve-Path (Join-Path $here '../../../..')).Path
$dist = Join-Path $root '代码区/雨夜像素录音室/dist'
$maps = Join-Path $pack 'maps/rain-night-walk'

$routes = @{
  '/' = (Join-Path $pack 'samples/rain-glass/index.html')
  '/rain-glass.js' = (Join-Path $pack 'samples/rain-glass/rain-glass.js')
  '/package.json' = (Join-Path $pack 'package.json')
  '/room.png' = (Join-Path $dist 'assets/paper-c-v1/scene-room.png')
  '/fg.png' = (Join-Path $dist 'assets/paper-c-v1/scene-foreground.png')
  '/control.png' = (Join-Path $maps 'control.png')
  '/depth.png' = (Join-Path $maps 'depth.png')
  '/glass.png' = (Join-Path $maps 'glass.png')
  '/flow.png' = (Join-Path $maps 'flow.png')
  '/noise.png' = (Join-Path $pack 'shared/noise512.png')
}

foreach ($k in $routes.Keys) {
  if (-not (Test-Path -LiteralPath $routes[$k])) { throw ('route target missing: ' + $k + ' -> ' + $routes[$k]) }
}

Add-Type -TypeDefinition @'
using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;

public static class TinyServer
{
    static string Mime(string ext)
    {
        if (ext == ".html") return "text/html; charset=utf-8";
        if (ext == ".js") return "text/javascript; charset=utf-8";
        if (ext == ".json") return "application/json; charset=utf-8";
        if (ext == ".png") return "image/png";
        return "application/octet-stream";
    }

    public static void Run(int port, System.Collections.IDictionary routes)
    {
        var listener = new TcpListener(IPAddress.Loopback, port);
        listener.Start();
        Console.WriteLine("serving on http://127.0.0.1:" + port + "/");
        string crlf = new string(new char[] { (char)13, (char)10 });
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
                byte[] body = null;
                int code = 404;
                string mime = "text/plain; charset=utf-8";
                object target = routes.Contains(path) ? routes[path] : null;
                string file = target == null ? null : target.ToString();
                if (file != null && File.Exists(file))
                {
                    body = File.ReadAllBytes(file);
                    code = 200;
                    mime = Mime(Path.GetExtension(file).ToLowerInvariant());
                }
                if (body == null)
                {
                    body = Encoding.UTF8.GetBytes("not found");
                    Console.WriteLine("  diag contains=" + routes.Contains(path) + " target=" + (target == null ? "null" : target.GetType().FullName) + " file=" + file + " exists=" + (file != null && File.Exists(file)));
                }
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

[TinyServer]::Run($Port, $routes)
