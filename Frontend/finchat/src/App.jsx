// import React from "react";
// import Login from "./pages/login";
// import SignUp from "./pages/SignUp";
// import OTPVerification from "./pages/OTP";
// import ChatPage from "./pages/ChatPage";

// function App() {
//   // return <ChatPage />;
//   // return <Login />;
//   // return <SignUp />;
//   return <OTPVerification />;
  
// }

// export default App;


import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import OTPVerification from "./pages/OTP";
import ChatPage from "./pages/ChatPage";
import NewChat from "./pages/NewChat";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default route */}
        <Route path="/" element={<Login />} />

        {/* Auth flow */}
        <Route path="/signup" element={<SignUp />} />
        <Route path="/otp" element={<OTPVerification />} />

        {/* Main app */}
        <Route path="/chat" element={<ChatPage />} />

        {/* Optional separate page (if needed) */}
        <Route path="/new-chat" element={<NewChat />} />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;