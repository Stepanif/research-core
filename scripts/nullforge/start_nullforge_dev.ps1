[CmdletBinding()]
param(
    [switch]$HelpOnly,
    [switch]$BuildOnly,
    [switch]$Launch
)

$ErrorActionPreference = "Stop"

function Write-Step {
    param([string]$Message)
    Write-Host "[nullforge-dev] $Message"
}

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$repoRoot = Resolve-Path (Join-Path $scriptDir "..\..")
$appDir = Join-Path $repoRoot "apps\nullforge-desktop"

Write-Step "Repo root: $repoRoot"
Write-Step "App dir: $appDir"

if (-not (Test-Path -LiteralPath (Join-Path $appDir "package.json"))) {
    throw "apps\nullforge-desktop\package.json was not found. Run this from the research-core repo checkout."
}

$pnpm = Get-Command pnpm -ErrorAction SilentlyContinue
if (-not $pnpm) {
    throw "pnpm was not found on PATH. This helper does not install dependencies."
}

$branch = "UNKNOWN"
try {
    $branch = (& git -C $repoRoot branch --show-current).Trim()
} catch {
    Write-Step "Could not read git branch: $($_.Exception.Message)"
}

Write-Step "Current branch: $branch"
if ($branch -ne "task/M8R-owner-runnable-dev-trial-readiness") {
    Write-Step "Expected branch is task/M8R-owner-runnable-dev-trial-readiness. Continuing without switching branches."
}

Write-Step "This helper does not install dependencies, change config, expand bridge commands, run real engine workflows, or create release artifacts."

if ($HelpOnly) {
    Write-Host ""
    Write-Host "Manual commands:"
    Write-Host "  pnpm --dir apps/nullforge-desktop build"
    Write-Host "  pnpm --dir apps/nullforge-desktop tauri dev"
    Write-Host ""
    Write-Host "Helper modes:"
    Write-Host "  -HelpOnly   Print this command summary."
    Write-Host "  -BuildOnly  Run the existing frontend build only."
    Write-Host "  -Launch     Run the existing frontend build, then launch Tauri dev."
    return
}

Write-Step "Running existing frontend build command."
& pnpm --dir $appDir build

if ($BuildOnly) {
    Write-Step "BuildOnly complete. To launch manually, run: pnpm --dir apps/nullforge-desktop tauri dev"
    return
}

if (-not $Launch) {
    Write-Step "Build complete. Re-run with -Launch to start the Tauri dev app."
    Write-Step "Manual launch command: pnpm --dir apps/nullforge-desktop tauri dev"
    return
}

Write-Step "Launching Tauri dev. Close the NullForge window or press Ctrl+C in this terminal when finished."
& pnpm --dir $appDir tauri dev
