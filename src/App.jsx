import { useState } from "react";
import { ChatInput } from "./components/ChatInput";
import ChatMessages from "./components/ChatMessages";
import "./App.css";

function App() {
  const [chatMessages, setChatMessages] = useState([
    {
      message: "hello chatbot",
      sender: "user",
      id: "id1",
    },
    {
      message: "hello how can i help you",
      sender: "robot",
      id: "id2",
    },
    {
      message: "it good to see you ",
      sender: "user",
      id: "id3",
    },
    {
      message: "thank you ",
      sender: "robot",
      id: "id4",
    },
  ]);
  return (
    <div className="chat-app">
      <div className="chat-panel">
        <div className="chat-header">
          <div>
            <div className="chat-title">Chatbot</div>
            <div className="chat-sub">online</div>
          </div>
        </div>

        <div className="chat-body">
          <ChatMessages chatMessages={chatMessages} />
        </div>

        <div className="chat-input">
          <ChatInput
            chatMessages={chatMessages}
            setChatMessages={setChatMessages}
          />
        </div>
      </div>
    </div>
  );
}
export default App;
