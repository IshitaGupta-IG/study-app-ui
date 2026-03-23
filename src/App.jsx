import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import Sidebar from './components/Chat/sidebar.jsx';
import ChatPage from './components/Chat/chat-page.jsx';
import './style.scss'; // your styles

function App() {
  const [username, setUsername] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [activeId, setActiveId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('ai_user');
    if (saved) {
      const data = JSON.parse(saved);
      setUsername(data.username);
    }
  }, []);

  const handleStart = () => {
    const name = nameInput.trim();
    if (!name) return;
    localStorage.setItem('ai_user', JSON.stringify({ username: name }));
    setUsername(name);
  };

  const handleReset = () => {
    localStorage.removeItem('ai_user');
    setUsername('');
    setNameInput('');
    setActiveId(null);
  };

  if (!username)
    return (
      <div className="setup-screen">
        <div className="setup-card">
          <div className="setup-icon">✦</div>
          <h1>AI Assistant</h1>
          <p>Enter your name to begin</p>
          <div className="setup-form">
            <label>
              Your name
              <input
                type="text"
                placeholder="e.g. Alex"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleStart()}
              />
            </label>
            <button
              className="btn-primary"
              onClick={handleStart}
              disabled={!nameInput.trim()}
            >
              Start Chatting
            </button>
          </div>
        </div>
      </div>
    );

  return (
    <div className="app">
      <header className="header">
        <button
          className="hamburger"
          onClick={() => setSidebarOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
        <div className="header-brand">✦ AI Assistant</div>
        <div className="header-right">
          <span className="header-user">{username}</span>
          <button className="btn-text" onClick={handleReset}>
            Change
          </button>
        </div>
      </header>

      <div className="body">
        <div className={`sidebar-wrap ${sidebarOpen ? '' : 'collapsed'}`}>
          <Sidebar
            username={username}
            activeId={activeId}
            tick={tick}
            onSelect={setActiveId}
            onNew={() => setActiveId(null)}
          />
        </div>
        <div className="main">
          <ChatPage
            username={username}
            conversationId={activeId}
            onConversationCreated={(id) => {
              setActiveId(id);
              setTick((t) => t + 1);
            }}
          />
        </div>
      </div>
    </div>
  );
}

// Mount root
const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(<App />);
}