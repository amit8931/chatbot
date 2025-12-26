import { useEffect, useState } from "react";
import api from "../api/client";
import "./chat.css";

export default function ChatList({ openChat }) {
  const [chats, setChats] = useState([]);

  useEffect(() => {
    api.get("/chats").then(res => setChats(res.data.data));
  }, []);

  return (
    <div className="chat-layout">
      <div className="chat-sidebar">
        <h3>Chats</h3>
        {chats.map(chat => (
          <div className="chat-item" key={chat.id} onClick={() => openChat(chat.id)}>
            <strong>{chat.other_user.name}</strong>
            <p>{chat.last_message}</p>
          </div>
        ))}
      </div>

      <div className="chat-empty">
        Select a chat
      </div>
    </div>
  );
}
