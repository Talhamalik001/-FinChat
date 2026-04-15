// import React, { useState } from "react";
// import "../styles/login.css";
// import { useNavigate } from "react-router-dom";

// import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
// import { app } from "../firebase";

// export default function Login() {
//   const [phone, setPhone] = useState("");
//   const navigate = useNavigate();

//   const auth = getAuth(app);

//   const handleSendOTP = async () => {

//     if (phone.length !== 11) {
//       alert("Enter valid phone number");
//       return;
//     }

//     // ✅ create recaptcha only once
//     if (!window.recaptchaVerifier) {
//       window.recaptchaVerifier = new RecaptchaVerifier(
//         "recaptcha-container",
//         { size: "invisible" },
//         auth
//       );
//     }

//     const phoneNumber = "+92" + phone.slice(1);

//     try {
//       const confirmationResult = await signInWithPhoneNumber(
//         auth,
//         phoneNumber,
//         window.recaptchaVerifier
//       );

//       window.confirmationResult = confirmationResult;

//       alert("OTP sent ✅");

//       navigate("/otp", { state: { phone } });

//     } catch (error) {
//       console.log(error);
//       alert("OTP send failed ❌");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2>Welcome to FinChat</h2>

//         <input
//           type="text"
//           placeholder="Enter phone number"
//           value={phone}
//           onChange={(e) => setPhone(e.target.value)}
//         />

//         <button onClick={handleSendOTP}>Send OTP</button>

//         <div id="recaptcha-container"></div>
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import "../styles/login.css";
import { useNavigate } from "react-router-dom";

// import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
// import { app } from "../firebase";

export default function Login() {
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  // const auth = getAuth(app);

  const handleSendOTP = async () => {

    if (phone.length !== 11) {
      alert("Enter valid phone number");
      return;
    }

    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        "recaptcha-container",
        { size: "invisible" },
        auth
      );
    }

    const phoneNumber = "+92" + phone.slice(1);

    try {
      const confirmationResult = await signInWithPhoneNumber(
        auth,
        phoneNumber,
        window.recaptchaVerifier
      );

      window.confirmationResult = confirmationResult;

      // ✅ SAVE PHONE (IMPORTANT FIX)
      localStorage.setItem("userPhone", phone);

      alert("OTP sent ✅");

      navigate("/otp");

    } catch (error) {
      console.log(error);
      alert("OTP send failed ❌");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome to FinChat</h2>

        <input
          type="text"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button onClick={handleSendOTP}>Send OTP</button>

        <div id="recaptcha-container"></div>
      </div>
    </div>
  );
}