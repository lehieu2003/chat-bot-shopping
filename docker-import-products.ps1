# Run the importProducts.js script inside the app container
Write-Host "Running product import script in Docker container..." -ForegroundColor Green
docker compose exec app node importProducts.js

Write-Host "Import process completed." -ForegroundColor Green
