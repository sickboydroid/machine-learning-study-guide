param([switch]$DownloadCourses, [switch]$InstallShortcut)

$ErrorActionPreference = 'Stop'

function Get-StudyPython {
    $runtime = Join-Path $PSScriptRoot '.mlp-runtime'
    $python = Join-Path $runtime 'python\python.exe'
    if (Test-Path -LiteralPath $python -PathType Leaf) { return $python }

    $launcher = Get-Command py.exe -ErrorAction SilentlyContinue
    if ($launcher) {
        $installed = & $launcher.Source -3.12 -c 'import sys; print(sys.executable)' 2>$null
        if ($LASTEXITCODE -eq 0 -and $installed -and (Test-Path -LiteralPath $installed -PathType Leaf)) {
            return $installed
        }
    }

    Write-Host 'Downloading portable Python 3.12 for MLP...'
    $null = New-Item -ItemType Directory -Path $runtime -Force
    $download = [IO.Path]::GetFullPath((Join-Path $runtime ([guid]::NewGuid().ToString('N'))))
    $null = New-Item -ItemType Directory -Path $download
    try {
        $release = Invoke-RestMethod -Uri 'https://api.github.com/repos/astral-sh/python-build-standalone/releases/latest' -TimeoutSec 30
        $asset = $release.assets | Where-Object {
            $_.name -match '^cpython-3\.12\.\d+\+\d+-x86_64-pc-windows-msvc-install_only\.tar\.gz$'
        } | Select-Object -First 1
        if (-not $asset -or $asset.digest -notmatch '^sha256:[0-9a-f]{64}$') {
            throw 'The portable Python release is missing its Windows archive or checksum.'
        }
        $archive = Join-Path $download $asset.name
        & curl.exe --fail --location --silent --show-error --retry 2 --connect-timeout 20 --output $archive $asset.browser_download_url
        if ($LASTEXITCODE -ne 0) { throw 'Could not download Python. Rerun start-mlp.cmd to retry.' }
        $hash = (Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash
        if ("sha256:$hash" -ne $asset.digest) { throw 'The portable Python download has the wrong checksum.' }

        & tar.exe -xf $archive -C $download
        $stagedPython = Join-Path $download 'python\python.exe'
        if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $stagedPython -PathType Leaf)) {
            throw 'Could not extract the portable Python runtime.'
        }
        if (-not (Test-Path -LiteralPath $python -PathType Leaf)) {
            [IO.Directory]::Move((Join-Path $download 'python'), (Join-Path $runtime 'python'))
        }
    } finally {
        $runtimeRoot = [IO.Path]::GetFullPath($runtime) + [IO.Path]::DirectorySeparatorChar
        if ($download.StartsWith($runtimeRoot, [StringComparison]::OrdinalIgnoreCase)) {
            Remove-Item -LiteralPath $download -Recurse -Force
        }
    }
    return $python
}

$python = Get-StudyPython
if ($InstallShortcut) {
    $programs = [Environment]::GetFolderPath('Programs', 'Create')
    if (-not $programs) { throw 'Windows could not locate the Start menu for this user.' }
    $target = Join-Path $programs 'MLP - Machine Learning Path.lnk'
    $shell = New-Object -ComObject WScript.Shell
    $shortcut = $shell.CreateShortcut($target)
    $shortcut.TargetPath = $python
    $shortcut.Arguments = '"{0}" --launch' -f (Join-Path $PSScriptRoot 'study_shortcut.py')
    $shortcut.WorkingDirectory = $PSScriptRoot
    $shortcut.IconLocation = '{0},0' -f (Join-Path $PSScriptRoot 'assets\guide-icon.ico')
    $shortcut.Description = 'Open MLP and resume course downloads'
    $shortcut.Save()
    Write-Host "Installed the MLP Start menu shortcut at $target"
    exit 0
}
$environment = Join-Path $PSScriptRoot '.venv'
$notebook = Join-Path $environment 'Scripts\jupyter-notebook.exe'
$notebookReady = Join-Path $environment 'mlp-notebooks-ready'
$offlineReady = Join-Path $environment 'mlp-offline-ready'
$ready = if ($DownloadCourses) { $offlineReady } else { $notebookReady }

$setupStatus = 0
if (-not (Test-Path -LiteralPath $ready -PathType Leaf) -or -not (Test-Path -LiteralPath $notebook -PathType Leaf)) {
    $setupArguments = @((Join-Path $PSScriptRoot 'setup_study_guide.py'))
    if (-not $DownloadCourses) { $setupArguments += '--skip-public' }
    & $python @setupArguments
    $setupStatus = $LASTEXITCODE
    if ($setupStatus -eq 0) {
        $null = New-Item -ItemType File -Path $notebookReady -Force
        if ($DownloadCourses) { $null = New-Item -ItemType File -Path $offlineReady -Force }
    } else {
        Write-Warning 'Setup is incomplete. MLP will open with the available materials. Rerun this command to continue setup.'
    }
}

& $python (Join-Path $PSScriptRoot 'ml_learning_path.py')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
exit $setupStatus
