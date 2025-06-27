#!/bin/bash

# Run the importProducts.js script inside the app container
echo "Running product import script in Docker container..."
docker compose exec app node importProducts.js

echo "Import process completed."
