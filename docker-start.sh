#!/bin/bash

# Build and start the Docker containers
echo "Building and starting Docker containers..."
docker compose up -d

# Check if containers are running
echo "Checking container status..."
docker compose ps

echo "Access the application at: http://localhost:3000"
echo ""
echo "To view logs, run: docker compose logs -f"
echo "To stop containers, run: docker compose down"
