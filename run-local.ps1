$ErrorActionPreference = "Stop"
$previousLocation = Get-Location
$originalSpringProfiles = $env:SPRING_PROFILES_ACTIVE
$exitCode = 1

try {
    Set-Location $PSScriptRoot
    $env:SPRING_PROFILES_ACTIVE = $null
    & .\mvnw.cmd spring-boot:run
    $exitCode = $LASTEXITCODE
} finally {
    $env:SPRING_PROFILES_ACTIVE = $originalSpringProfiles
    Set-Location $previousLocation
}

if ($exitCode -ne 0) {
    Write-Host "LearnTrace backend stopped with exit code $exitCode. Check the startup error above."
    Read-Host "Press Enter to close this window" | Out-Null
}

exit $exitCode
