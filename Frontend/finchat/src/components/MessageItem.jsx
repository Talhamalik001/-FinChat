// import React from "react";

// export default function MessageItem({ sender, text }) {
//   return (
//     <div className={`message-bubble ${sender === "me" ? "message-sent" : "message-received"}`}>
//       {text}
//     </div>
//   );
// }



// import React from "react";

// export default function MessageItem({ sender, text }) {
//   return (
//     <div className={`message-bubble ${sender === "me" ? "message-sent" : "message-received"}`}>
//       {text}
//     </div>
//   );
// }

import React from "react";

export default function MessageItem({ sender, text }) {

  // ✅ sirf emoji detect
  const isEmojiOnly = /^[\p{Emoji}\s]+$/u.test(text);

  return (
    <div
      className={`message-bubble ${
        sender === "me" ? "message-sent" : "message-received"
      }`}
      style={{
        fontSize: isEmojiOnly ? "32px" : "16px",
        lineHeight: isEmojiOnly ? "36px" : "normal"
      }}
    >
      {text}
    </div>
  );
}