import express from "express";
import http from "http";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const server = http.createServer(app);

const io = new Server(server);

const PORT = 3000;

// Подключаем папку public как папку для статических файлов
app.use(express.static(path.join(__dirname, "public")));

// Обработка обычного GET-запроса на главную страницу
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Обработка WebSocket-соединений
io.on("connection", (socket) => {
  console.log("--------------------------------");
  console.log("New user connected");
  console.log("Socket ID:", socket.id);

  // Отправляем клиенту сообщение после подключения
  socket.emit("server-message", {
    text: "You are connected to the chat server.",
    socketId: socket.id,
  });

  // Получаем сообщение от клиента
  socket.on("client-message", (messageData) => {
    console.log("--------------------------------");
    console.log("Message received from client:");
    console.log("Socket ID:", socket.id);
    console.log("Message:", messageData.text);
    console.log("Created at:", messageData.createdAt);

    // Отправляем подтверждение обратно этому же клиенту
    socket.emit("server-message", {
      text: `Server received your message: "${messageData.text}"`,
      socketId: socket.id,
      createdAt: new Date().toLocaleString(),
    });
  });

  // Обработка отключения пользователя
  socket.on("disconnect", () => {
    console.log("--------------------------------");
    console.log("User disconnected");
    console.log("Socket ID:", socket.id);
  });
});

server.listen(PORT, () => {
  console.log("--------------------------------");
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log("--------------------------------");
});
