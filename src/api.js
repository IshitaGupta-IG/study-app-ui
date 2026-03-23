// src/api.js
const BASE_URL = "http://127.0.0.1:8000";

export async function fetchHistory(username) {
  const res = await fetch(`${BASE_URL}/conversations?user_id=${username}`);
  return res.json();
}

export async function sendMessage(conversationId, content) {
  const res = await fetch(`${BASE_URL}/study`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversation_id: conversationId, user_id: "Ishita", question: content }),
  });
  return res.json();
}

export async function createConversation(username) {
  const res = await fetch(`${BASE_URL}/conversations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: username, question: "" }),
  });
  return res.json();
}