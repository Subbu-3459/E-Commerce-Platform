# setup_env.ps1
# This script downloads and extracts a portable version of Node.js
# and verifies the local Java configuration.

$ErrorActionPreference = "Stop"

$nodeVersion = "v20.11.1"
$zipName = "node-$nodeVersion-win-x64.zip"
$downloadUrl = "https://nodejs.org/dist/$nodeVersion/$zipName"
$targetDir = "d:\project_ai\node"
$zipPath = Join-Path $targetDir $zipName

Write-Host "Checking for portable Node.js in $targetDir..."

if (-not (Test-Path $targetDir)) {
    New-Item -ItemType Directory -Path $targetDir | Out-Null
}

$nodeExe = Join-Path $targetDir "node-$nodeVersion-win-x64\node.exe"

if (-not (Test-Path $nodeExe)) {
    if (-not (Test-Path $zipPath)) {
        Write-Host "Downloading portable Node.js from $downloadUrl..."
        Invoke-WebRequest -Uri $downloadUrl -OutFile $zipPath
    }
    
    Write-Host "Extracting Node.js zip..."
    Expand-Archive -Path $zipPath -DestinationPath $targetDir -Force
    
    Write-Host "Cleaning up zip file..."
    Remove-Item $zipPath
} else {
    Write-Host "Portable Node.js already exists."
}

# Add local Node.js path to the session environment Path
$nodeBinDir = Join-Path $targetDir "node-$nodeVersion-win-x64"
$env:Path = "$nodeBinDir;" + $env:Path

Write-Host "Verifying Node.js version:"
& node -v
Write-Host "Verifying npm version:"
& npm -v

Write-Host "Verifying Java version:"
& java -version

Write-Host "Environment setup complete!"
