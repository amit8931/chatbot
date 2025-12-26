import { useEffect, useState } from "react";
import api from "../api/client";
import "./chat.css";

export default function ChatRoom({ chatId }) {
  const [messages,setMessages] = useState([]);
  const [content,setContent] = useState("");

  useEffect(() => {
    api.get(`/chats/${chatId}/messages`).then(res => {
      setMessages(res.data.data);
    });
  }, [chatId]);

  const send = async () => {
    const res = await api.post(`/chats/${chatId}/messages`, { content });
    setMessages([...messages, res.data.data]);
    setContent("");
  };

  return (
    <div className="chat-layout">
      <div className="chat-sidebar"></div>

      <div className="chat-room">
        <div className="messages">
          {messages.map(m => (
            <div
              key={m.id}
              className={`bubble ${m.is_me ? "me" : ""}`}
            >
              {m.content}
            </div>
          ))}
        </div>

        <div className="chat-input">
          <input
            value={content}
            onChange={e=>setContent(e.target.value)}
            placeholder="Type a message..."
          />
          <button onClick={send}>Send</button>
        </div>
      </div>
    </div>
  );
}
