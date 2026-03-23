import React from "react";

export default function Sidebar({ username, onNew }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <button className="btn-primary w-full" onClick={onNew}>
          + New Chat
        </button>
      </div>

      <div className="sidebar-list">
        <p className="sidebar-empty">
          Conversation history disabled for now.
        </p>
      </div>

      <div className="sidebar-footer">
        Chatting as <strong>{username}</strong>
      </div>
    </aside>
  );
}