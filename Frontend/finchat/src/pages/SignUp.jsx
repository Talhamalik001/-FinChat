

// import React, { useState } from "react";
// import "../styles/signup.css";
// import { useNavigate } from "react-router-dom";
 

// export default function SignUp() {
//   const [name, setName] = useState("");
//   const [phone, setPhone] = useState("");
//   const navigate = useNavigate();

//   // const handleSignUp = () => {
//   //   console.log("SignUp Info:", { name, phone });
 

// const handleSignUp = async () => {
//   const data = await signupUser(name, phone);
//   console.log(data);
// // };

//     // OTP page pe bhejo
//     navigate("/otp");
//   };

//   return (
//     <div className="signup-container">
//       <div className="signup-card">
//         <h2>Create Your Account</h2>
//         <p className="subtitle">Enter your details to get started</p>

//         <input
//           type="text"
//           placeholder="Full Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />

//         <input
//           type="text"
//           placeholder="Phone Number"
//           value={phone}
//           onChange={(e) => setPhone(e.target.value)}
//         />

//         <button onClick={handleSignUp}>Send OTP</button>

//         <p className="login-text">
//           Already have an account?{" "}
//           <span className="link" onClick={() => navigate("/")}>
//             Login
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }










// import React, { useState } from "react";
// import "../styles/signup.css";
// import { useNavigate } from "react-router-dom";

// export default function SignUp() {
//   const [name, setName] = useState("");
//   const [phone, setPhone] = useState("");
//   const navigate = useNavigate();

//   const handleSignUp = () => {
//     if (phone.length !== 11) {
//       alert("Enter valid phone number");
//       return;
//     }

//     // 👉 signup ke baad login pe bhejo (OTP wahan se jayega)
//     navigate("/", { state: { phone, name } });
//   };

//   return (
//     <div className="signup-container">
//       <div className="signup-card">
//         <h2>Create Your Account</h2>
//         <p className="subtitle">Enter your details to get started</p>

//         <input
//           type="text"
//           placeholder="Full Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />

//         <input
//           type="text"
//           placeholder="Phone Number"
//           value={phone}
//           onChange={(e) => setPhone(e.target.value)}
//         />

//         <button onClick={handleSignUp}>Send OTP</button>

//         <p className="login-text">
//           Already have an account?{" "}
//           <span className="link" onClick={() => navigate("/")}>
//             Login
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import "../styles/signup.css";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleSignUp = () => {
    if (phone.length !== 11) {
      alert("Enter valid phone number");
      return;
    }

    // 👉 login page pe bhejo
    navigate("/", { state: { phone, name } });
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>Create Your Account</h2>
        <p className="subtitle">Enter your details to get started</p>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button onClick={handleSignUp}>Send OTP</button>

        <p className="login-text">
          Already have an account?{" "}
          <span className="link" onClick={() => navigate("/")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}