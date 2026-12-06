"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_http_1 = __importDefault(require("node:http"));
const cryptoService_1 = require("./cryptoService");
const PORT = Number(process.env.PORT) || 8000;
const server = node_http_1.default.createServer(async (req, res) => {
    if (req.url === "/health") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ status: "ok" }));
        return;
    }
    if (req.url === "/prices") {
        try {
            const prices = await (0, cryptoService_1.fetchCryptoPrices)();
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ source: "coingecko", prices }));
        }
        catch (error) {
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
