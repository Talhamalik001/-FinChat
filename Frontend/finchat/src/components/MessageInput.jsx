import React, { useState } from "react";
import { FaPaperPlane, FaPaperclip, FaSmile } from "react-icons/fa";
import EmojiPicker from "emoji-picker-react";

export default function MessageInput({ selectedChat, socket, setMessages }) {
  const [message, setMessage] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const MAX_SIZE = 5 * 1024 * 1024; // ✅ 5MB limit

  if (!selectedChat) return null;

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > MAX_SIZE) {
      alert("File too large (max 5MB)");
      return;
    }

    setSelectedFile(file);
  };

  const handleSend = () => {
    if (!socket || socket.readyState !== 1) {
      console.log("Socket not ready");
      return;
    }

    // 📁 FILE SEND
    if (selectedFile) {
      const reader = new FileReader();

      reader.onload = () => {
        socket.send(JSON.stringify({
          type: "file",
          name: selectedFile.name,
          file: reader.result
        }));

        setMessages((prev) => [
          ...prev,
          {
            sender: "me",
            file: reader.result,
            name: selectedFile.name
          }
        ]);

        setSelectedFile(null);
      };

      reader.readAsDataURL(selectedFile);
      return;
    }

    // 💬 TEXT SEND
    if (!message.trim()) return;

    socket.send(JSON.stringify({
      type: "text",
      text: message
    }));

    setMessages((prev) => [
      ...prev,
      { sender: "me", text: message }
    ]);

    setMessage("");
  };

  const onEmojiClick = (emojiData) => {
    setMessage((prev) => prev + emojiData.emoji);
  };

  return (
    <div className="message-input" style={{ position: "relative" }}>

      <button className="icon-btn" onClick={() => setShowEmoji(!showEmoji)}>
        <FaSmile />
      </button>

      <input
        type="file"
        id="fileInput"
        style={{ display: "none" }}
        onChange={handleFileSelect}
      />

      <button
        className="icon-btn"
        onClick={() => document.getElementById("fileInput").click()}
      >
        <FaPaperclip />
      </button>

      <input
        type="text"
        placeholder="Type a message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  }}
      />

      <button className="send-btn" onClick={handleSend}>
        <FaPaperPlane />
      </button>

      {showEmoji && (
        <div style={{ position: "absolute", bottom: "60px", zIndex: 1000 }}>
          <EmojiPicker onEmojiClick={onEmojiClick} />
        </div>
      )}

      {selectedFile && (
        <div style={{ fontSize: "12px" }}>
          📎 {selectedFile.name}
        </div>
      )}
    </div>
  );
}