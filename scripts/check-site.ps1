$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$html = Get-Content -LiteralPath (Join-Path $root 'index.html') -Raw
$javascript = Get-Content -LiteralPath (Join-Path $root 'app.js') -Raw
$references = [System.Collections.Generic.List[string]]::new()

foreach ($match in [regex]::Matches($html, '(?:src|href)="([^"]+)"')) {
    $reference = $match.Groups[1].Value
    if ($reference -notmatch '^(#|[a-z][a-z0-9+.-]*:|//)') {
        $references.Add(($reference -split '[?#]', 2)[0])
    }
}

$images = [regex]::Matches($javascript, 'image:\s*"([^"]+)"')
if ($images.Count -eq 0) {
    throw 'No bike image references found in app.js.'
}
foreach ($match in $images) {
    $references.Add((Join-Path 'assets' $match.Groups[1].Value))
}

$missing = @($references | Sort-Object -Unique | Where-Object {
    -not (Test-Path -LiteralPath (Join-Path $root $_) -PathType Leaf)
})
if ($missing.Count -gt 0) {
    throw "Missing local files: $($missing -join ', ')"
}

Write-Host "Checked $($references.Count) local references, including $($images.Count) bike images."
