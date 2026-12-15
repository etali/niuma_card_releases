param([Parameter(Mandatory)][string]$Destination, [Parameter(Mandatory)][string]$Manifest, [string]$WebZip)
$ErrorActionPreference = 'Stop'
if (Test-Path $Destination) { throw 'Use a new output directory.' }
Copy-Item "$PSScriptRoot/../docs" $Destination -Recurse
$assets = Get-Content -LiteralPath $Manifest -Raw -Encoding UTF8 | ConvertFrom-Json
$page = (Resolve-Path "$Destination/index.html").Path
$html = [IO.File]::ReadAllText($page)
# Give updated homepage assets fresh URLs even while the old files are cached.
foreach ($file in 'home.css', 'home.js', 'img/hero.webp', 'img/hero_s.webp', 'img/title.webp', 'img/orbit-circuit.svg') {
    $hash = (Get-FileHash -LiteralPath (Join-Path $Destination $file) -Algorithm SHA256).Hash.Substring(0, 12)
    $html = $html.Replace($file, "${file}?v=$hash")
}
$html = [regex]::Replace($html, '(?s)<a\b[^>]* data-asset="([^"]+)"[^>]*>.*?</a>', {
    param($match)
    $asset = $assets.($match.Groups[1].Value)
    if (!$asset) { return '' }
    $url = [Net.WebUtility]::HtmlEncode($asset.url)
    $tag = [Net.WebUtility]::HtmlEncode($asset.tag)
    return $match.Value.Insert(2, " href=`"$url`" data-version=`"$tag`" aria-description=`"$tag`"")
})
$web = $assets.'niuma-web.zip'
if ([bool]$web -ne [bool]$WebZip) { throw 'Web archive and manifest disagree.' }
$link = ''
if ($web) {
    $tag = [Net.WebUtility]::HtmlEncode($web.tag)
    $link = "<a class=`"btn alt`" href=`"./play/`" data-version=`"$tag`" aria-description=`"$tag`">&#27983;&#35272;&#22120;&#35797;&#29609;</a>"
}
[IO.File]::WriteAllText($page, $html.Replace('<!-- browser-play -->', $link))
if (!$WebZip) { return }

Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive = [IO.Compression.ZipFile]::OpenRead((Resolve-Path $WebZip))
try {
    $names = $archive.Entries.FullName
    foreach ($required in 'index.html','index.js','index.wasm','index.pck') {
        if ($names -cnotcontains $required) { throw "Missing $required" }
    }
    $play = New-Item -ItemType Directory "$Destination/play"
    foreach ($entry in $archive.Entries) {
        if ($entry.FullName -cnotmatch '^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*\.(?:html|js|wasm|pck|png|webmanifest|ico|svg|css)$') {
            throw "Unexpected export file: $($entry.FullName)"
        }
        [IO.Compression.ZipFileExtensions]::ExtractToFile($entry, (Join-Path $play.FullName $entry.Name))
    }
} finally { $archive.Dispose() }
