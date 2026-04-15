
import React from "react";
import MessageItem from "./MessageItem";

export default function ChatWindow({ selectedChat, messages }) {

  if (!selectedChat) {
    return <div className="chat-window-empty">Select a chat</div>;
  }

  return (
    <div className="chat-window">
      {messages.map((msg, i) => {

        if (msg.file) {

          if (msg.file.startsWith("data:image")) {
            return (
              <div key={i} className="message-bubble">
                <img src={msg.file} style={{ maxWidth: "200px" }} />
              </div>
            );
          }

          if (msg.file.startsWith("data:video")) {
            return (
              <div key={i} className="message-bubble">
                <video
                  controls
                  src={msg.file}
                  style={{ maxWidth: "200px", borderRadius: "8px" }}
                />
              </div>
            );
          }

          // 📄 DOC (WhatsApp style)
          return (
            <div key={i} className="message-bubble">
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px",
                borderRadius: "10px",
                background: "#dcf8c6"
              }}>
                📄
                <div>
                  <div style={{ fontWeight: "bold" }}>{msg.name}</div>
                  <a href={msg.file} download={msg.name} style={{ fontSize: "12px" }}>
                    Download
                  </a>
                </div>
              </div>
            </div>
          );
        }

        return <MessageItem key={i} sender={msg.sender} text={msg.text} />;
      })}
    </div>
  );
}