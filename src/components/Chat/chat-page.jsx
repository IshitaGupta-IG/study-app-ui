import React, { useState, useEffect, useRef } from "react";
import MessageBubble from "./message-bubble.jsx";
import { sendMessage } from "../../api.js";

export default function ChatPage({ conversationId, username, onConversationCreated }) {
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Clear messages on new conversation
    setMessages([]);
  }, [conversationId]);

  const handleSend = async (text) => {
    if (!text) return;

    const res = await sendMessage(conversationId, text);

    let aiMessages = [];
    try {
      // Parse stringified Python response
      const parsed = JSON.parse(res.response.replace(/'/g, '"'));
      aiMessages = (parsed.messages || []).map((m) => ({
        role: m.__class__ === "HumanMessage" ? "user" : "ai",
        content: m.content?.content || m.content || "",
      }));
    } catch (err) {
      console.error("Failed to parse AI response:", err);
    }

    setMessages((prev) => [...prev, ...aiMessages]);
    onConversationCreated?.(conversationId);
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="chat-page">
      <div className="messages">
        {messages.map((m, i) => (
          <MessageBubble key={i} message={m} username={username} />
        ))}
        <div ref={messagesEndRef} />
      </div>
      {/* Input bar goes here */}
    </div>
  );
}