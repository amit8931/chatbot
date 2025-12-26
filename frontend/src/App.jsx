import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ChatList from "./pages/ChatList";
import ChatRoom from "./pages/ChatRoom";
import { getToken } from "./auth/auth";

export default function App() {
  const [loggedIn,setLoggedIn] = useState(!!getToken());
  const [chatId,setChatId] = useState(null);

  if (!loggedIn) {
    return (
      <>
        <Login onLogin={()=>setLoggedIn(true)} />
        <Register />
      </>
    );
  }

  if (chatId) {
    return <ChatRoom chatId={chatId} />;
  }

  return <ChatList openChat={setChatId} />;
}
