const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const path = require("path");

const app = express();
const server = http.createServer(app);

// Servir arquivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// WebSocket para comunicação com ESP32
const wss = new WebSocket.Server({ server, path: "/ws" });

wss.on("connection", (ws) => {
  console.log("ESP32 conectado!");

  ws.on("message", (message) => {
    console.log("Dados recebidos:", message.toString());

    // Envia para todos os clientes conectados (dashboard)
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });

  ws.on("close", () => {
    console.log("ESP32 desconectado!");
  });
});

// Rodar servidor
server.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
