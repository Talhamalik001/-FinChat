import React, { useState } from "react";
import "../styles/newchat.css";

export default function NewChat({ onBack, onStartChat }) {
  const [number, setNumber] = useState("");

  const handleStart = () => {
    if (!number.trim()) return;
    onStartChat(number);
  };

  return (
    <div className="newchat-container">
      <div className="newchat-card">
        
        <button className="back-btn" onClick={onBack}>← Back</button>

        <h2>Start New Chat</h2>
        <p className="subtitle">Enter phone number</p>

        <input
          type="text"
          placeholder="Enter number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />

        <button className="start-btn" onClick={handleStart}>
          Start Chat
        </button>

      </div>
    </div>
  );
}