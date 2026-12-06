# Crypto API

Minimal Node.js and TypeScript HTTP JSON API that fetches cryptocurrency prices from CoinGecko, containerized with Docker and Docker Compose.

# Endpoints

- `GET /health` - Returns the service status and any errirs
- `GET /prices` - Returns crypto prices for 3 cryptocurrencies from CoinGecko api.

# run on local machine (node.js)

bash
npm install
npm run build
npm start

# Running with Docker Compose

bash
docker compose up --build -d
