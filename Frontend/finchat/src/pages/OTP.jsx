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