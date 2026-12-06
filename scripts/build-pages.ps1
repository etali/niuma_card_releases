param([Parameter(Mandatory)][string]$Destination, [string]$WebZip)
$ErrorActionPreference = 'Stop'
if (Test-Path $Destination) { throw 'Use a new output directory.' }
Copy-Item "$PSScriptRoot/../docs" $Destination -Recurse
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
$page = (Resolve-Path "$Destination/index.html").Path
$html = [IO.File]::ReadAllText($page)
$marker = '<!-- browser-play -->'
if (!$html.Contains($marker)) { throw 'Missing homepage marker' }
[IO.File]::WriteAllText($page, $html.Replace($marker, '<a class="btn alt" href="./play/">&#27983;&#35272;&#22120;&#35797;&#29609;</a>'))
