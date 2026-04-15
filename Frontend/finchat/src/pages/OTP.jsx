// import React, { useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import "../styles/otp.css";

// export default function OTPVerification() {
//   const [otp, setOtp] = useState(["", "", "", "", "", ""]); // 6 digits
//   const navigate = useNavigate();
//   const location = useLocation();

//   const phone = location.state?.phone; // 👈 login se aaya

//   const handleChange = (e, index) => {
//     const value = e.target.value;

//     if (/^[0-9]?$/.test(value)) {
//       const newOtp = [...otp];
//       newOtp[index] = value;
//       setOtp(newOtp);

//       if (value && index < 5) {
//         const nextInput = document.getElementById(`otp-${index + 1}`);
//         nextInput?.focus();
//       }
//     }
//   };

//   const handleVerify = async () => {
//     const finalOtp = otp.join("");

//     if (finalOtp.length !== 6) {
//       alert("Enter complete OTP");
//       return;
//     }

//     try {
//       const result = await window.confirmationResult.confirm(finalOtp);

//       alert("Verified ✅");

//       const handleVerify = async () => {
//   const finalOtp = otp.join("");

 

//   try {
//     const result = await window.confirmationResult.confirm(finalOtp);

//     alert("Verified ✅");

//     // 👇 phone lo
//     const phone = location.state?.phone;

//     // 👇 LOCAL STORAGE (important)
//     localStorage.setItem("userPhone", phone);

//     // 👇 BACKEND CALL (YAHAN ADD KARNA THA 🔥)
//     await fetch("http://127.0.0.1:8000/auth/firebase-login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ phone }),
//     });

//     // 👉 chat page
//     navigate("/chat");

//   } catch (error) {
//     alert("Invalid OTP ❌");
//   }
// };
//       console.log("User:", result.user);

//       // 👉 chat page
//       navigate("/chat");

//     } catch (error) {
//       alert("Invalid OTP ❌");
//     }
//   };

//   return (
//     <div className="otp-container">
//       <div className="otp-card">
//         <h2>Enter OTP</h2>
//         <p className="subtitle">We have sent an OTP to your phone</p>

//         <div className="otp-inputs">
//           {otp.map((value, index) => (
//             <input
//               key={index}
//               id={`otp-${index}`}
//               type="text"
//               maxLength="1"
//               value={value}
//               onChange={(e) => handleChange(e, index)}
//             />
//           ))}
//         </div>

//         <button onClick={handleVerify}>Verify OTP</button>

//         <p className="resend-text">
//           Didn't receive OTP? <span className="link">Resend OTP</span>
//         </p>
//       </div>
//     </div>
//   );
// }







// import React, { useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import "../styles/otp.css";

// export default function OTPVerification() {
//   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const phone = location.state?.phone;

//   const handleChange = (e, index) => {
//     const value = e.target.value;

//     if (/^[0-9]?$/.test(value)) {
//       const newOtp = [...otp];
//       newOtp[index] = value;
//       setOtp(newOtp);

//       if (value && index < 5) {
//         document.getElementById(`otp-${index + 1}`)?.focus();
//       }
//     }
//   };

//   // const handleVerify = async () => {
//   //   const finalOtp = otp.join("");

//   //   if (finalOtp.length !== 6) {
//   //     alert("Enter complete OTP");
//   //     return;
//   //   }

//   //   try {
//   //     // ✅ Firebase verify
//   //     const result = await window.confirmationResult.confirm(finalOtp);

//   //     alert("Verified ✅");

//   //     // ✅ phone save
//   //     localStorage.setItem("userPhone", phone);

//   //     // ✅ backend save
//   //     await fetch("http://127.0.0.1:8000/auth/firebase-login", {
//   //       method: "POST",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //       },
//   //       body: JSON.stringify({ phone }),
//   //     });

//   //     console.log("User:", result.user);

//   //     // ✅ go to chat
//   //     navigate("/chat");

//   //   } catch (error) {
//   //     console.log(error);
//   //     alert("Invalid OTP ❌");
//   //   }
//   // };
//   const handleVerify = async () => {
//   const finalOtp = otp.join("");

//   // ❌ OTP check hata diya (optional rakhna ho to rehne do)
//   // if (finalOtp.length !== 6) {
//   //   alert("Enter complete OTP");
//   //   return;
//   // }

//   try {
//     // ❌ Firebase verify REMOVE
//     // const result = await window.confirmationResult.confirm(finalOtp);

//     alert("Verified ✅ (Skipped)");

//     // ✅ phone save
//     localStorage.setItem("userPhone", phone);

//     // ✅ backend save
//     await fetch("http://127.0.0.1:8000/auth/firebase-login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ phone }),
//     });

//     // console.log("User:", result.user); ❌ remove (kyunki result ab nahi hai)

//     // ✅ go to chat
//     navigate("/chat");

//   } catch (error) {
//     console.log(error);
//     alert("Error ❌");
//   }
// };

//   return (
//     <div className="otp-container">
//       <div className="otp-card">
//         <h2>Enter OTP</h2>
//         <p className="subtitle">We have sent an OTP to your phone</p>

//         <div className="otp-inputs">
//           {otp.map((value, index) => (
//             <input
//               key={index}
//               id={`otp-${index}`}
//               type="text"
//               maxLength="1"
//               value={value}
//               onChange={(e) => handleChange(e, index)}
//             />
//           ))}
//         </div>

//         <button onClick={handleVerify}>Verify OTP</button>

//         <p className="resend-text">
//           Didn't receive OTP? <span className="link">Resend OTP</span>
//         </p>
//       </div>
//     </div>
//   );
// }



import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/otp.css";

export default function OTPVerification() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const navigate = useNavigate();

  // ✅ phone get from localStorage
  const phone = localStorage.getItem("userPhone");

  // ✅ safety check
  useEffect(() => {
    if (!phone || phone === "undefined") {
      alert("Phone missing ❌");
      navigate("/");
    }
  }, [phone, navigate]);

  console.log("PHONE:", phone);

  const handleChange = (e, index) => {
    const value = e.target.value;

    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`)?.focus();
      }
    }
  };

  const handleVerify = async () => {
    try {
      // ❌ OTP skip (temporary)
      alert("Verified ✅ (Skipped)");

      // ✅ save again (optional)
      localStorage.setItem("userPhone", phone);

      // ✅ backend call
      const res = await fetch("http://127.0.0.1:8000/auth/firebase-login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone: phone }),
      });

      const data = await res.json();
      console.log("Backend:", data);

      // ✅ next page
      navigate("/chat");

    } catch (error) {
      console.log(error);
      alert("Error ❌");
    }
  };

  return (
    <div className="otp-container">
      <div className="otp-card">
        <h2>Enter OTP</h2>
        <p className="subtitle">We have sent an OTP to your phone</p>

        <div className="otp-inputs">
          {otp.map((value, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              maxLength="1"
              value={value}
              onChange={(e) => handleChange(e, index)}
            />
          ))}
        </div>

        <button onClick={handleVerify}>Verify OTP</button>

        <p className="resend-text">
          Didn't receive OTP? <span className="link">Resend OTP</span>
        </p>
      </div>
    </div>
  );
}