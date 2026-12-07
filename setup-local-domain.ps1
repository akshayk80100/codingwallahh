param(
    [string]$Domain = "codingwallahskills.local"
)

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "🌐 Local Domain Setup: http://$Domain/" -ForegroundColor Yellow
Write-Host "==========================================================" -ForegroundColor Cyan

$hostsFile = "$env:windir\System32\drivers\etc\hosts"
$entry = "127.0.0.1`t$Domain"

# Check if hosts file entry already exists
$existing = Get-Content $hostsFile | Where-Object { $_ -match "\b$Domain\b" }

if (-not $existing) {
    try {
        Add-Content -Path $hostsFile -Value "`n$entry" -ErrorAction Stop
        Write-Host "✅ Added '$Domain' to Windows hosts file ($hostsFile)" -ForegroundColor Green
    } catch {
        Write-Warning "⚠️ To bind domain in Windows hosts file automatically, please run PowerShell as Administrator."
        Write-Warning "Manual step: Open Notepad as Administrator, open '$hostsFile', and add this line:"
        Write-Warning "    $entry"
    }
} else {
    Write-Host "✅ Windows hosts entry already exists for $Domain" -ForegroundColor Green
}

Write-Host "`n🚀 Starting high-availability server on port 80..." -ForegroundColor Cyan
& "$PSScriptRoot\serve.ps1" -Port 80 -HostName $Domain
