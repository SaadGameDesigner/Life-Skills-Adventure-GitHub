param([string]$DocumentRoot = 'C:\xampp\htdocs')
$ErrorActionPreference = 'Stop'
$source = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$target = Join-Path (Resolve-Path -LiteralPath $DocumentRoot).Path 'LifeSkillsAdventure'
if ([IO.Path]::GetFullPath($target) -eq $source) { throw 'Choose a separate Apache document root.' }

# Refuse to write over a different application.
if ((Test-Path -LiteralPath $target) -and (Get-ChildItem -LiteralPath $target -Force)) {
    $page = Join-Path $target 'index.html'
    if (!(Test-Path -LiteralPath $page) -or
        !(Select-String -LiteralPath $page -SimpleMatch '<meta name="application-name" content="Life Skills Adventure">' -Quiet)) {
        throw "Existing destination has unrelated contents: $target"
    }
}

$files = @('dist/bundle.js', 'LICENSES.txt', 'vendor/phaser/phaser.min.js',
           'vendor/phaser/LICENSE.md', 'vendor/phaser/eventemitter3-LICENSE.txt')
# These original poses are kept in source control. The game uses animation sheets for them.
$unqueued = @('mascot_happy.png','mascot_encouraging.png','mascot_celebrating.png')
$files += Get-ChildItem -LiteralPath (Join-Path $source 'assets') -File -Recurse |
    Where-Object { $_.Name -notin $unqueued } |
    ForEach-Object { $_.FullName.Substring($source.Length + 1) }
$files += @('.htaccess','profile.css','backend/.htaccess','backend/buildings.json',
            'api/common.php','api/health.php','api/players.php','api/session.php',
            'api/progress.php','api/history.php','api/results.php','index.html')
foreach ($file in $files) {
    if (!(Test-Path -LiteralPath (Join-Path $source $file) -PathType Leaf)) { throw "Missing runtime file: $file" }
}
foreach ($file in $files) {
    $destination = Join-Path $target $file
    [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($destination)) | Out-Null
    Copy-Item -LiteralPath (Join-Path $source $file) -Destination $destination -Force
}
Write-Output "Deployed $($files.Count) runtime and license files to $target"
