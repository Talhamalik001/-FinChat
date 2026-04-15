// import React from "react";
// import MessageItem from "./MessageItem";

// export default function ChatWindow({ selectedChat }) {
//   // Dummy messages
//   const messages = [
//     { id: 1, sender: "me", text: "Hi there!" },
//     { id: 2, sender: "other", text: "Hello! How are you?" },
//     { id: 3, sender: "me", text: "I am good, thanks!" },
//   ];

//   if (!selectedChat) {
//     return <div className="chat-window-empty">Select a chat to start messaging</div>;
//   }

//   return (
//     <div className="chat-window">
//       {messages.map((msg) => (
//         <MessageItem key={msg.id} sender={msg.sender} text={msg.text} />
//       ))}
//     </div>
//   );
// }


// import React from "react";
// import MessageItem from "./MessageItem";

// export default function ChatWindow({ selectedChat, messages }) {
//   if (!selectedChat) {
//     return <div className="chat-window-empty">Select a chat to start messaging</div>;
//   }

//   return (
//     <div className="chat-window">
//       {messages.map((msg, i) => (
//         <MessageItem key={i} sender={msg.sender} text={msg.text} />
//       ))}
//     </div>
//   );
// }


// import React from "react";
// import MessageItem from "./MessageItem";

// export default function ChatWindow({ selectedChat, messages }) {

//   if (!selectedChat) {
//     return <div className="chat-window-empty">Select a chat</div>;
//   }

//   return (
//     <div className="chat-window">
//       {messages.map((msg, i) => {

//         if (msg.file) {
//           if (msg.file.startsWith("data:image")) {
//             return (
//               <div key={i} className="message-bubble">
//                 <img src={msg.file} style={{ maxWidth: "200px" }} />
//               </div>
//             );
//           }

//           if (msg.file.startsWith("data:video")) {
//             return (
//               <div key={i} className="message-bubble">
//                 <video controls src={msg.file} style={{ maxWidth: "200px" }} />
//               </div>
//             );
//           }

//           return (
//             <div key={i} className="message-bubble">
//               <a href={msg.file} download={msg.name}>
//                 📄 {msg.name}
//               </a>
//             </div>
//           );
//         }

//         return (
//           <MessageItem key={i} sender={msg.sender} text={msg.text} />
//         );
//       })}
//     </div>
//   );
// }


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