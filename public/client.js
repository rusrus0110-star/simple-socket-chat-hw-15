const socket = io();

const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");
const messagesList = document.getElementById("messagesList");

function addMessageToPage(message) {
  const messageItem = document.createElement("li");
  messageItem.classList.add("chat__message");

  const messageText = document.createElement("span");
  messageText.textContent = message.text;

  const messageTime = document.createElement("span");
  messageTime.classList.add("chat__message-time");
  messageTime.textContent = `Time: ${message.createdAt || new Date().toLocaleString()}`;

  messageItem.append(messageText, messageTime);
  messagesList.appendChild(messageItem);
}

socket.on("connect", () => {
  console.log("Connected to server");
  console.log("Socket ID:", socket.id);
});

socket.on("server-message", (messageData) => {
  console.log("Message from server:", messageData);

  addMessageToPage({
    text: messageData.text,
    createdAt: messageData.createdAt,
  });
});

socket.on("disconnect", () => {
  console.log("Disconnected from server");
});

messageForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const messageText = messageInput.value.trim();

  if (!messageText) {
    addMessageToPage({
      text: "Message cannot be empty.",
      createdAt: new Date().toLocaleString(),
    });

    return;
  }

  const messageData = {
    text: messageText,
    createdAt: new Date().toLocaleString(),
  };

  socket.emit("client-message", messageData);

  messageInput.value = "";
  messageInput.focus();
});
