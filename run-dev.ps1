# run-dev.ps1
# Starts both the Spring Boot backend and React frontend dev servers.
# Run this script from the d:\project_ai directory.

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  NexShop E-Commerce Platform - Dev Mode" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Set local portable Node.js on PATH
$env:Path = "d:\project_ai\node\node-v20.11.1-win-x64;" + $env:Path

# Set JDK 17 for Maven compatibility
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-17.0.14.7-hotspot"
$env:Path = "$env:JAVA_HOME\bin;" + $env:Path

Write-Host "[1/2] Starting Spring Boot backend (port 8080)..." -ForegroundColor Green
$backendJob = Start-Process powershell -ArgumentList @(
    "-ExecutionPolicy", "Bypass",
    "-Command",
    "`$env:Path = 'C:\Program Files\Eclipse Adoptium\jdk-17.0.14.7-hotspot\bin;' + `$env:Path; `$env:JAVA_HOME = 'C:\Program Files\Eclipse Adoptium\jdk-17.0.14.7-hotspot'; Set-Location 'd:\project_ai\server'; .\mvnw.cmd spring-boot:run"
) -PassThru -WindowStyle Normal

Write-Host "[2/2] Starting React frontend (port 5173)..." -ForegroundColor Green
$frontendJob = Start-Process powershell -ArgumentList @(
    "-ExecutionPolicy", "Bypass",
    "-Command",
    "`$env:Path = 'd:\project_ai\node\node-v20.11.1-win-x64;' + `$env:Path; Set-Location 'd:\project_ai\client'; npm run dev"
) -PassThru -WindowStyle Normal

Write-Host ""
Write-Host "Both servers are starting in separate windows." -ForegroundColor Yellow
Write-Host ""
Write-Host "  Backend API  -> http://localhost:8080"       -ForegroundColor White
Write-Host "  Frontend App -> http://localhost:5173"       -ForegroundColor White
Write-Host "  H2 Console   -> http://localhost:8080/h2-console" -ForegroundColor White
Write-Host ""
Write-Host "Default accounts:" -ForegroundColor White
Write-Host "  Admin  -> username: admin  / password: admin123"  -ForegroundColor Gray
Write-Host "  User   -> username: user   / password: user123"   -ForegroundColor Gray
Write-Host ""
Write-Host "Press Ctrl+C to stop this script." -ForegroundColor DarkGray

# Keep script alive so user can Ctrl+C
try {
    Wait-Process -Id $frontendJob.Id
} finally {
    Write-Host "Shutting down..." -ForegroundColor Red
}
