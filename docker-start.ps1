# Build and start the Docker containers
Write-Host "Building and starting Docker containers..." -ForegroundColor Green
docker compose up -d

# Check if containers are running
Write-Host "Checking container status..." -ForegroundColor Green
docker compose ps

Write-Host "Access the application at: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "To view logs, run: docker compose logs -f" -ForegroundColor Yellow
Write-Host "To stop containers, run: docker compose down" -ForegroundColor Yellow
