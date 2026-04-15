

// import React, { useState } from "react";
// import ChatList from "../components/ChatList";
// import ChatWindow from "../components/ChatWindow";
// import MessageInput from "../components/MessageInput";
// import NewChat from "./NewChat";
// import "../styles/chat.css";

// export default function ChatPage() {
//   const [selectedChat, setSelectedChat] = useState(null);
//   const [showNewChat, setShowNewChat] = useState(false);

//   const [chats, setChats] = useState([
//     { id: 1, name: "Ali", lastMessage: "Hello!" },
//     { id: 2, name: "Sara", lastMessage: "Are you free today?" },
//     { id: 3, name: "Ahmed", lastMessage: "Let's meet up." },
//   ]);

//   // Start new chat
//   const handleStartChat = (number) => {
//     const newChat = {
//       id: Date.now(),
//       name: number,
//       lastMessage: "New chat started",
//     };

//     setChats([newChat, ...chats]);
//     setSelectedChat(newChat);
//     setShowNewChat(false);
//   };

//   if (showNewChat) {
//     return (
//       <NewChat
//         onBack={() => setShowNewChat(false)}
//         onStartChat={handleStartChat}
//       />
//     );
//   }

//   return (
//     <div className="chat-page">
//       <ChatList
//         chats={chats}
//         selectedChat={selectedChat}
//         setSelectedChat={setSelectedChat}
//         onNewChat={() => setShowNewChat(true)}
//       />

//       <div className="chat-area">
//         <ChatWindow selectedChat={selectedChat} />
//         <MessageInput selectedChat={selectedChat} />
//       </div>
//     </div>
//   );
// }


// import React, { useState, useEffect } from "react";
// import ChatList from "../components/ChatList";
// import ChatWindow from "../components/ChatWindow";
// import MessageInput from "../components/MessageInput";
// import NewChat from "./NewChat";
// import "../styles/chat.css";

// export default function ChatPage() {
//   const [selectedChat, setSelectedChat] = useState(null);
//   const [showNewChat, setShowNewChat] = useState(false);

//   const [messages, setMessages] = useState([]);
//   const [socket, setSocket] = useState(null);

//   const [chats, setChats] = useState([
//     { id: 1, name: "Ali", lastMessage: "Hello!" },
//     { id: 2, name: "Sara", lastMessage: "Are you free today?" },
//     { id: 3, name: "Ahmed", lastMessage: "Let's meet up." },
//   ]);

//   // 🔥 WebSocket connect
//   useEffect(() => {
//     const ws = new WebSocket("ws://localhost:8000/ws");

//     ws.onmessage = (event) => {
//       setMessages((prev) => [
//         ...prev,
//         { sender: "other", text: event.data },
//       ]);
//     };

//     setSocket(ws);

//     return () => ws.close();
//   }, []);

//   // Start new chat
//   const handleStartChat = (number) => {
//     const newChat = {
//       id: Date.now(),
//       name: number,
//       lastMessage: "New chat started",
//     };

//     setChats([newChat, ...chats]);
//     setSelectedChat(newChat);
//     setShowNewChat(false);
//   };

//   if (showNewChat) {
//     return (
//       <NewChat
//         onBack={() => setShowNewChat(false)}
//         onStartChat={handleStartChat}
//       />
//     );
//   }

//   return (
//     <div className="chat-page">
//       <ChatList
//         chats={chats}
//         selectedChat={selectedChat}
//         setSelectedChat={setSelectedChat}
//         onNewChat={() => setShowNewChat(true)}
//       />

//       <div className="chat-area">
//         <ChatWindow selectedChat={selectedChat} messages={messages} />

//         <MessageInput
//           selectedChat={selectedChat}
//           socket={socket}
//           setMessages={setMessages}
//         />
//       </div>
//     </div>
//   );
// }



// import React, { useState, useEffect } from "react";
// import ChatList from "../components/ChatList";
// import ChatWindow from "../components/ChatWindow";
// import MessageInput from "../components/MessageInput";
// import NewChat from "./NewChat";
// import "../styles/chat.css";

// export default function ChatPage() {
//   const [selectedChat, setSelectedChat] = useState(null);
//   const [showNewChat, setShowNewChat] = useState(false);

//   const [messages, setMessages] = useState([]);
//   const [socket, setSocket] = useState(null);

//   const [chats, setChats] = useState([
//     { id: 1, name: "Ali", lastMessage: "Hello!" },
//     { id: 2, name: "Sara", lastMessage: "Are you free today?" },
//     { id: 3, name: "Ahmed", lastMessage: "Let's meet up." },
//   ]);

//   useEffect(() => {
//     const ws = new WebSocket("ws://localhost:8000/ws");

//     ws.onmessage = (event) => {
//       let data;

//       try {
//         data = JSON.parse(event.data);
//       } catch {
//         data = { type: "text", text: event.data };
//       }

//       if (data.type === "file") {
//         setMessages((prev) => [
//           ...prev,
//           {
//             sender: "other",
//             file: data.file,
//             name: data.name
//           }
//         ]);
//       } else {
//         setMessages((prev) => [
//           ...prev,
//           { sender: "other", text: data.text }
//         ]);
//       }
//     };

//     setSocket(ws);

//     return () => ws.close();
//   }, []);

//   const handleStartChat = (number) => {
//     const newChat = {
//       id: Date.now(),
//       name: number,
//       lastMessage: "New chat started",
//     };

//     setChats([newChat, ...chats]);
//     setSelectedChat(newChat);
//     setShowNewChat(false);
//   };

//   if (showNewChat) {
//     return (
//       <NewChat
//         onBack={() => setShowNewChat(false)}
//         onStartChat={handleStartChat}
//       />
//     );
//   }

//   return (
//     <div className="chat-page">
//       <ChatList
//         chats={chats}
//         selectedChat={selectedChat}
//         setSelectedChat={setSelectedChat}
//         onNewChat={() => setShowNewChat(true)}
//       />

//       <div className="chat-area">
//         <ChatWindow selectedChat={selectedChat} messages={messages} />

//         <MessageInput
//           selectedChat={selectedChat}
//           socket={socket}
//           setMessages={setMessages}
//         />
//       </div>
//     </div>
//   );
// }



import React, { useState, useEffect } from "react";
import ChatList from "../components/ChatList";
import ChatWindow from "../components/ChatWindow";
import MessageInput from "../components/MessageInput";
import NewChat from "./NewChat";
import "../styles/chat.css";

export default function ChatPage() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [showNewChat, setShowNewChat] = useState(false);

  const [messages, setMessages] = useState([]);
  const [socket, setSocket] = useState(null);

  const [chats, setChats] = useState([
    { id: 1, name: "Ali", lastMessage: "Hello!" },
    { id: 2, name: "Sara", lastMessage: "Are you free today?" },
    { id: 3, name: "Ahmed", lastMessage: "Let's meet up." },
  ]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8000/ws");

    ws.onopen = () => console.log("Socket connected ✅");

    ws.onmessage = (event) => {
      let data;

      try {
        data = JSON.parse(event.data);
      } catch {
        data = { type: "text", text: event.data };
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "other",
          text: data.text,
          file: data.file,
          name: data.name
        }
      ]);
    };

    ws.onclose = () => console.log("Socket closed ❌");
    ws.onerror = (err) => console.log("Socket error", err);

    setSocket(ws);

    return () => ws.close();
  }, []);

  const handleStartChat = (number) => {
    const newChat = {
      id: Date.now(),
      name: number,
      lastMessage: "New chat started",
    };

    setChats([newChat, ...chats]);
    setSelectedChat(newChat);
    setShowNewChat(false);
  };

  if (showNewChat) {
    return (
      <NewChat
        onBack={() => setShowNewChat(false)}
        onStartChat={handleStartChat}
      />
    );
  }

  return (
    <div className="chat-page">
      <ChatList
        chats={chats}
        selectedChat={selectedChat}
        setSelectedChat={setSelectedChat}
        onNewChat={() => setShowNewChat(true)}
      />

      <div className="chat-area">
        <ChatWindow selectedChat={selectedChat} messages={messages} />

        <MessageInput
          selectedChat={selectedChat}
          socket={socket}
          setMessages={setMessages}
        />
      </div>
    </div>
  );
}