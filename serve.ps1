param(
    [int]$Port = 8080,
    [string]$HostName = "localhost"
)

$path = "C:\Users\USER\.gemini\antigravity\scratch\coding-wallah"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://${HostName}:${Port}/")

try {
    $listener.Start()
    Write-Output "High-Reliability Server Active on http://${HostName}:${Port}/"
} catch {
    Write-Output "Listener start error: $($_.Exception.Message)"
    exit 1
}

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $response.AddHeader("X-Content-Type-Options", "nosniff")
        $response.AddHeader("X-Frame-Options", "SAMEORIGIN")

        $localPath = $request.Url.LocalPath.TrimStart('/')
        if ([string]::IsNullOrEmpty($localPath)) {
            $localPath = "index.html"
        } elseif ($localPath -eq "test-portal") {
            $localPath = "test-portal.html"
        } elseif ($localPath -eq "health") {
            $healthData = [System.Text.Encoding]::UTF8.GetBytes('{"status":"healthy"}')
            $response.ContentType = "application/json"
            $response.ContentLength64 = $healthData.Length
            $response.OutputStream.Write($healthData, 0, $healthData.Length)
            $response.OutputStream.Close()
            continue
        }

        $filePath = Join-Path $path $localPath
        if (-not (Test-Path $filePath -PathType Leaf) -and (Test-Path "$filePath.html" -PathType Leaf)) {
            $filePath = "$filePath.html"
        }

        if (Test-Path $filePath -PathType Leaf) {
            $content = [System.IO.File]::ReadAllBytes($filePath)
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = "text/html; charset=utf-8"
            switch ($ext) {
                ".html" { $contentType = "text/html; charset=utf-8" }
                ".js"   { $contentType = "application/javascript; charset=utf-8" }
                ".css"  { $contentType = "text/css; charset=utf-8" }
                ".json" { $contentType = "application/json; charset=utf-8" }
                ".png"  { $contentType = "image/png" }
                ".jpg"  { $contentType = "image/jpeg" }
                ".jpeg" { $contentType = "image/jpeg" }
                ".svg"  { $contentType = "image/svg+xml" }
                ".pdf"  { $contentType = "application/pdf" }
                ".pptx" { $contentType = "application/vnd.openxmlformats-officedocument.presentationml.presentation" }
            }

            $response.ContentType = $contentType
            $response.ContentLength64 = $content.Length
            $response.OutputStream.Write($content, 0, $content.Length)
        } else {
            $response.StatusCode = 404
            $notFoundMsg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $response.ContentType = "text/plain"
            $response.ContentLength64 = $notFoundMsg.Length
            $response.OutputStream.Write($notFoundMsg, 0, $notFoundMsg.Length)
        }
        $response.OutputStream.Close()
    } catch {
        # continue loop safely
    }
}
