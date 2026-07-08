$ErrorActionPreference = "Stop"

$packageRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$source = Join-Path $packageRoot "skill\acoustic-particle-contact-simulation"
$target = Join-Path $env:USERPROFILE ".codex\skills\acoustic-particle-contact-simulation"

if (-not (Test-Path -LiteralPath $source)) {
  throw "Skill source folder not found: $source"
}

New-Item -ItemType Directory -Force -Path (Split-Path -Parent $target) | Out-Null
Copy-Item -LiteralPath $source -Destination (Split-Path -Parent $target) -Recurse -Force

Write-Host "Installed Codex skill to:"
Write-Host $target
Write-Host "Restart Codex to reload the skill list."
