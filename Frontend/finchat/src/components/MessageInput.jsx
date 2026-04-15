// import React, { useState } from "react";
// import { FaPaperPlane, FaMicrophone, FaPaperclip, FaSmile } from "react-icons/fa";

// export default function MessageInput({ selectedChat }) {
//   const [message, setMessage] = useState("");

//   const handleSend = () => {
//     if (!message.trim()) return;
//     console.log("Send message:", message, "to chat:", selectedChat?.name);
//     setMessage("");
//   };

//   if (!selectedChat) return null;

//   return (
//     <div className="message-input">
//       <button className="icon-btn"><FaSmile /></button>
//       <button className="icon-btn"><FaPaperclip /></button>
//       <input
//         type="text"
//         placeholder="Type a message"
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//       />
//       {message.trim() ? (
//         <button className="send-btn" onClick={handleSend}><FaPaperPlane /></button>
//       ) : (
//         <button className="icon-btn"><FaMicrophone /></button>
//       )}
//     </div>
//   );
// }















// import React, { useState } from "react";
// import { FaPaperPlane, FaMicrophone, FaPaperclip, FaSmile } from "react-icons/fa";
// import EmojiPicker from "emoji-picker-react";

// export default function MessageInput({ selectedChat, socket, setMessages }) {
//   const [message, setMessage] = useState("");
//   const [showEmoji, setShowEmoji] = useState(false);
// const [recording, setRecording] = useState(false);
// const [mediaRecorder, setMediaRecorder] = useState(null);
//   // ✅ send message
//   const handleSend = () => {
//     if (!message.trim()) return;

//     socket.send(message);

//     setMessages((prev) => [
//       ...prev,
//       { sender: "me", text: message }
//     ]);

//     setMessage("");
//   };


//   const startRecording = async () => {
//   const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

//   const recorder = new MediaRecorder(stream);
//   let chunks = [];

//   recorder.ondataavailable = (e) => {
//     chunks.push(e.data);
//   };

//   recorder.onstop = () => {
//     const blob = new Blob(chunks, { type: "audio/webm" });

//     // send to backend
//     socket.send(blob);

//     // show in UI
//     setMessages((prev) => [
//       ...prev,
//       { sender: "me", audio: URL.createObjectURL(blob) }
//     ]);
//   };

//   recorder.start();
//   setMediaRecorder(recorder);
//   setRecording(true);
// };

// const stopRecording = () => {
//   mediaRecorder.stop();
//   setRecording(false);
// };


//   // ✅ emoji select
//   const onEmojiClick = (emojiData) => {
//     setMessage((prev) => prev + emojiData.emoji);
//     // setShowEmoji(false);
//   };

//   if (!selectedChat) return null;

//   return (
//     <div className="message-input" style={{ position: "relative" }}>
      
//       {/* 😊 Emoji Button */}
//       <button 
//         className="icon-btn" 
//         onClick={() => setShowEmoji(!showEmoji)}
//       >
//         <FaSmile />
//       </button>

//       {/* 📎 Attachment (same) */}
//       <button className="icon-btn">
//         <FaPaperclip />
//       </button>

//       {/* 📝 Input */}
//       <input
//         type="text"
//         placeholder="Type a message"
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//       />

//       {/* 🚀 Send / 🎤 Mic */}
//       {message.trim() ? (
//         <button className="send-btn" onClick={handleSend}>
//           <FaPaperPlane />
//         </button>
//       ) : (
//        <button
//   className="icon-btn"
//   onClick={recording ? stopRecording : startRecording}
// >
//   <FaMicrophone />
// </button>
//       )}

//       {/* 😍 Emoji Picker */}
//       {showEmoji && (
//         <div style={{ position: "absolute", bottom: "60px", zIndex: 1000 }}>
//           <EmojiPicker onEmojiClick={onEmojiClick} />
//         </div>
//       )}

//     </div>
//   );
// }









// import React, { useState } from "react";
// import { FaPaperPlane, FaMicrophone, FaPaperclip, FaSmile } from "react-icons/fa";
// import EmojiPicker from "emoji-picker-react";

// export default function MessageInput({ selectedChat, socket, setMessages }) {
//   const [message, setMessage] = useState("");
//   const [showEmoji, setShowEmoji] = useState(false);
//   const [recording, setRecording] = useState(false);
//   const [mediaRecorder, setMediaRecorder] = useState(null);

//   if (!selectedChat) return null;

//   // ✅ SEND TEXT
//   const handleSend = () => {
//     if (!message.trim()) return;

//     if (!socket || socket.readyState !== 1) {
//       console.log("❌ Socket not ready");
//       return;
//     }

//     socket.send(message);

//     setMessages((prev) => [
//       ...prev,
//       { sender: "me", text: message }
//     ]);

//     setMessage("");
//   };

//   // 😊 EMOJI SELECT
//   const onEmojiClick = (emojiData) => {
//     setMessage((prev) => prev + emojiData.emoji);
//   };

//   // 🎤 START RECORDING
//   const startRecording = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

//       const recorder = new MediaRecorder(stream);
//       let chunks = [];

//       recorder.ondataavailable = (e) => {
//         chunks.push(e.data);
//       };

//       recorder.onstop = () => {
//         const blob = new Blob(chunks, { type: "audio/webm" });

//         if (socket && socket.readyState === 1) {
//           socket.send(blob);
//         }

//         setMessages((prev) => [
//           ...prev,
//           { sender: "me", audio: URL.createObjectURL(blob) }
//         ]);
//       };

//       recorder.start();
//       setMediaRecorder(recorder);
//       setRecording(true);

//     } catch (err) {
//       console.log("Mic error:", err);
//     }
//   };

//   // ⏹ STOP RECORDING
//   const stopRecording = () => {
//     if (mediaRecorder) {
//       mediaRecorder.stop();
//       setRecording(false);
//     }
//   };

//   return (
//     <div className="message-input" style={{ position: "relative" }}>

//       {/* 😊 Emoji */}
//       <button
//         className="icon-btn"
//         onClick={() => setShowEmoji(!showEmoji)}
//       >
//         <FaSmile />
//       </button>

//       {/* 📎 Attach */}
//       <button className="icon-btn">
//         <FaPaperclip />
//       </button>

//       {/* 📝 Input */}
//       <input
//         type="text"
//         placeholder="Type a message"
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//       />

//       {/* 🚀 Send or 🎤 Mic */}
//       {message.trim() ? (
//         <button className="send-btn" onClick={handleSend}>
//           <FaPaperPlane />
//         </button>
//       ) : (
//         <button
//           className="icon-btn"
//           onClick={recording ? stopRecording : startRecording}
//         >
//           <FaMicrophone />
//         </button>
//       )}

//       {/* 😍 Emoji Picker */}
//       {showEmoji && (
//         <div style={{ position: "absolute", bottom: "60px", zIndex: 1000 }}>
//           <EmojiPicker onEmojiClick={onEmojiClick} />
//         </div>
//       )}

//     </div>
//   );
// }



// import React, { useState } from "react";
// import { FaPaperPlane, FaPaperclip, FaSmile } from "react-icons/fa";
// import EmojiPicker from "emoji-picker-react";

// export default function MessageInput({ selectedChat, socket, setMessages }) {
//   const [message, setMessage] = useState("");
//   const [showEmoji, setShowEmoji] = useState(false);

//   if (!selectedChat) return null;

//   // ✅ SEND TEXT
//   const handleSend = () => {
//     if (!message.trim()) return;

//     if (!socket || socket.readyState !== 1) {
//       console.log("Socket not ready");
//       return;
//     }

//     socket.send(JSON.stringify({
//       type: "text",
//       text: message
//     }));

//     setMessages((prev) => [
//       ...prev,
//       { sender: "me", text: message }
//     ]);

//     setMessage("");
//   };

//   // 😊 EMOJI
//   const onEmojiClick = (emojiData) => {
//     setMessage((prev) => prev + emojiData.emoji);
//   };

//   // 📁 FILE SEND
//   const handleFileSend = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     if (!socket || socket.readyState !== 1) {
//       console.log("Socket not ready");
//       return;
//     }

//     const reader = new FileReader();

//     reader.onload = () => {
//       const fileData = reader.result;

//       socket.send(JSON.stringify({
//         type: "file",
//         name: file.name,
//         file: fileData
//       }));

//       setMessages((prev) => [
//         ...prev,
//         {
//           sender: "me",
//           file: fileData,
//           name: file.name
//         }
//       ]);
//     };

//     reader.readAsDataURL(file);
//   };

//   return (
//     <div className="message-input" style={{ position: "relative" }}>

//       {/* 😊 Emoji */}
//       <button className="icon-btn" onClick={() => setShowEmoji(!showEmoji)}>
//         <FaSmile />
//       </button>

//       {/* 📎 File */}
//       <input
//         type="file"
//         id="fileInput"
//         style={{ display: "none" }}
//         onChange={handleFileSend}
//       />

//       <button
//         className="icon-btn"
//         onClick={() => document.getElementById("fileInput").click()}
//       >
//         <FaPaperclip />
//       </button>

//       {/* 📝 Input */}
//       <input
//         type="text"
//         placeholder="Type a message"
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//       />

//       {/* 🚀 Send */}
//       <button className="send-btn" onClick={handleSend}>
//         <FaPaperPlane />
//       </button>

//       {/* 😍 Emoji Picker */}
//       {showEmoji && (
//         <div style={{ position: "absolute", bottom: "60px", zIndex: 1000 }}>
//           <EmojiPicker onEmojiClick={onEmojiClick} />
//         </div>
//       )}

//     </div>
//   );
// }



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