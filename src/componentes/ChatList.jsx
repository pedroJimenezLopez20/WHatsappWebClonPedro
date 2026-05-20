import { useState, useEffect, useRef } from "react";
import chatsData from "../mocks/chats.json";

function ChatList({ onSelectChat }) {
  const [chats, setChats] = useState([]);
  const chatsTodos = useRef([]);
  const inputRef = useRef(null);

  useEffect(() => {
    setChats(chatsData);
    chatsTodos.current = [...chatsData];
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    const texto = inputRef.current.value.toLowerCase();
    const filtrados = chatsTodos.current.filter((chat) =>
      chat.name.toLowerCase().includes(texto)
    );
    setChats(filtrados);
  }

  return (
    <div className="chat-list-container">
      <div className="chat-list-header">
        <h2>Chats</h2>
      </div>
      
      <div className="search-container">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Buscar o empezar un nuevo chat"
            ref={inputRef}
            onChange={handleSearch}
          />
        </form>
      </div>

      <div className="chat-list">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className="chat-item"
            onClick={() => onSelectChat(chat)}
          >
            <div className="avatar">{chat.avatar}</div>
            <div className="chat-info">
              <div className="chat-name-time">
                <span className="name">{chat.name}</span>
                <span className="time">{chat.time}</span>
              </div>
              <p className="last-message">{chat.lastMessage}</p>
            </div>
          </div>
        ))}
        {chats.length === 0 && (
          <p className="no-results">No se encontraron chats</p>
        )}
      </div>
    </div>
  );
}

export default ChatList;
