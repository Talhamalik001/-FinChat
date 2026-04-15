import React from "react";

export default function ChatList({ chats, selectedChat, setSelectedChat, onNewChat }) {
  return (
    <div className="chat-list">
      
      <div className="chat-header">
        <h3>Chats</h3>
        <button className="new-chat-btn" onClick={onNewChat}>＋</button>
      </div>

      {chats.map((chat) => (
        <div
          key={chat.id}
          className={`chat-item ${selectedChat?.id === chat.id ? "active" : ""}`}
          onClick={() => setSelectedChat(chat)}
        >
          <div className="chat-name">{chat.name}</div>
          <div className="chat-last">{chat.lastMessage}</div>
        </div>
      ))}
    </div>
  );
}