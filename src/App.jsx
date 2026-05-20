import { useState } from "react";
import ChatList from "./componentes/ChatList";
import ChatWindow from "./componentes/ChatWindow";

function App() {
  const [selectedChat, setSelectedChat] = useState(null);

  function handleLogout() {
    sessionStorage.removeItem("access_token");
    window.location.href = "login.html";
  }

  return (
    <div className="app-container">
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="profile-avatar">YO</div>
          <button className="logout-btn" onClick={handleLogout}>Cerrar Sesión</button>
        </div>
        <ChatList onSelectChat={setSelectedChat} />
      </div>
      <div className="main-content">
        <ChatWindow chat={selectedChat} />
      </div>
    </div>
  );
}

export default App;
