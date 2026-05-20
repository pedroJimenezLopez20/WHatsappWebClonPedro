import { useState, useEffect, useRef } from "react";

function ChatWindow({ chat }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (chat) {
      setMessages([
        { id: 1, text: chat.lastMessage, sender: "them", time: chat.time }
      ]);
    }
  }, [chat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSend(e) {
    e.preventDefault();
    if (newMessage.trim() === "") return;

    const date = new Date();
    const timeStr = date.getHours() + ":" + String(date.getMinutes()).padStart(2, '0');

    const newMsg = {
      id: Date.now(),
      text: newMessage,
      sender: "me",
      time: timeStr
    };

    setMessages([...messages, newMsg]);
    setNewMessage("");
  }

  if (!chat) {
    return (
      <div className="chat-window-empty">
        <div className="empty-state">
          <h2>WhatsApp Web Clone</h2>
          <p>Envía y recibe mensajes sin mantener tu teléfono conectado.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-window-container">
      <div className="chat-window-header">
        <div className="avatar">{chat.avatar}</div>
        <div className="chat-header-info">
          <h3>{chat.name}</h3>
          <span>En línea</span>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message-bubble ${msg.sender === "me" ? "message-me" : "message-them"}`}
          >
            <p>{msg.text}</p>
            <span className="msg-time">{msg.time}</span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-container">
        <form onSubmit={handleSend} className="chat-form">
          <input
            type="text"
            placeholder="Escribe un mensaje"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button type="submit" className="send-btn">Enviar</button>
        </form>
      </div>
    </div>
  );
}

export default ChatWindow;
