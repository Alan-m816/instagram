import React, { useState } from "react";
import API from "../api.jsx";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const sendOTP = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/send-otp", { email });
      alert("OTP sent to your email!");
      window.location.href = `/reset-password?email=${email}`;
    } catch (err) {
      alert(err.response?.data?.message || "Failed to send OTP");
    }
  };

  return (
    <div className="auth-container">
      <h2>Forgot Password</h2>
      <form onSubmit={sendOTP}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br/>
        <button type="submit">Send OTP</button>
      </form>
    </div>
  );
}

