import React, { useState } from "react";
import "../styles/chatbot.css";
import { askAI } from "../api/chatAPI";

function Chatbot() {

  const [messages, setMessages] = useState([
    { text: "Hello 👋 I'm CyberForge AI", sender: "bot" }
  ]);

  const [input, setInput] = useState("");

  const sendMessage = async () => {
  if (!input.trim()) return;

  const userMessage = { text: input, sender: "user" };

  setMessages((prev) => [...prev, userMessage]);

  const question = input;
  setInput("");

  // temporary loading message
  setMessages((prev) => [
    ...prev,
    { text: "Thinking...", sender: "bot" }
  ]);

  const aiReply = await askAI(question);

  setMessages((prev) => {
    const updated = [...prev];
    updated.pop(); // remove "Thinking..."
    return [...updated, { text: aiReply, sender: "bot" }];
  });
};

  // 🎤 Voice Input
  const startVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";

    recognition.start();

    recognition.onresult = (event) => {
      const voiceText = event.results[0][0].transcript;
      setInput(voiceText);
    };
  };

  // 🗑 Clear Chat
  const clearChat = () => {
    setMessages([
      { text: "Chat cleared.", sender: "bot" }
    ]);
  };

  return (
    <div className="chatbot">

      <div className="chat-header">
        🤖 CyberForge AI
      </div>

      <div className="chat-body">
        {messages.map((msg, i) => (
          <div key={i} className={`msg ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
      </div>

      <div className="chat-input">

     <input
  type="text"
  placeholder="Ask something..."
  value={input}
  onChange={(e) => setInput(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") sendMessage();
  }}
/>

        <button onClick={startVoice}>🎤</button>

        <button onClick={clearChat}>🗑</button>

        <button onClick={sendMessage}>➤</button>

      </div>

    </div>
  );
}

export default Chatbot;