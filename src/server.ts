import http from "node:http";
import { fetchCryptoPrices } from "./cryptoService";

const PORT = Number(process.env.PORT) || 8000;

const server = http.createServer(async (req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  if (req.url === "/prices") {
    try {
      const prices = await fetchCryptoPrices();
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ source: "coingecko", prices }));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      res.writeHead(502, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: message }));
    }
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found. Try /prices or /health" }));
});

server.listen(PORT, () => {
  console.log(`Crypto API listening on http://localhost:${PORT}`);
});