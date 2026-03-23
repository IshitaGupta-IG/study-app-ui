import React from "react";

export default function MessageBubble({ role, content, username }) {
  const isUser = role === "user";
  const initials = isUser ? (username || "Me").slice(0, 2).toUpperCase() : "AI";

  const text =
    typeof content === "string"
      ? content
      : content?.output_text || JSON.stringify(content);

  return (
    <div className={`message ${isUser ? "user" : "ai"}`}>
      <span className="avatar">{initials}</span>
      <div className="bubble">
        <p>{text}</p>
      </div>
    </div>
  );
}