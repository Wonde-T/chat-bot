import { useState } from "react";
import { Chatbot } from "supersimpledev";


export function ChatInput({ chatMessages, setChatMessages }) {
        const [inputText, setInputText] = useState("");
        const [loading, setLoading] = useState(false);

        function saveInputText(event) {
          setInputText(event.target.value);
        }

        async function sendMessage() {
          if (!inputText.trim()) return;
          const newChatMessages = [
            ...chatMessages,
            {
              message: inputText,
              sender: "user",
              id: crypto.randomUUID(),
            },
          ];
          setInputText("");
          setChatMessages(newChatMessages);
          setLoading(true);

          // Add loading message
          setChatMessages([
            ...newChatMessages,
            {
              message: "loading.....",
              sender: "robot",
              id: "loading",
            },
          ]);

          const response = await Chatbot.getResponseAsync(inputText);

          setChatMessages([
            ...newChatMessages,
            {
              message: response,
              sender: "robot",
              id: crypto.randomUUID(),
            },
          ]);
          setLoading(false);
        }

        function Key(event){
          if (event.key === "Enter") {
            sendMessage();
          }
          if (event.key === "Escape") {
            setInputText('');
          }
        }

        return (
          <div>
            <input
              placeholder={loading ? "Sending..." : "send a message to chatbot"}
              size="30"
              onChange={saveInputText}
              value={inputText}
              onKeyDown={Key}
              disabled={loading}
            />
            <button onClick={sendMessage} disabled={loading}>
              {loading ? "Sending..." : "Send"}
            </button>
          </div>
        );
      }