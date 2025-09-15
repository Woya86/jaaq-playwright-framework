$SLACK_TOKEN = "xoxb-4108692537510-7263994042246-Fxhz3mbSKRRKZejivuQ9gdYN"

$CHANNEL_ID = "#databox-report"

$REPORT_FILE = "./reports/dashboard_report.txt"

$REPORT_CONTENT = Get-Content -Path $REPORT_FILE -Raw

$payload = @{
    channel = $CHANNEL_ID
    text    = "Dashboard report:`n`n$REPORT_CONTENT"
}

$jsonPayload = $payload | ConvertTo-Json -Compress

Invoke-RestMethod -Uri "https://slack.com/api/chat.postMessage" -Method Post -Headers @{
    "Authorization" = "Bearer $SLACK_TOKEN"
    "Content-Type"  = "application/json"
} -Body $jsonPayload