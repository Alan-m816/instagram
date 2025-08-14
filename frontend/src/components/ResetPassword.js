import React, { useState } from "react";
import API from "../api.jsx";
import { useLocation } from "react-router-dom";

export default function ResetPassword() {
  const query = new URLSearchParams(useLocation().search);
  const email = query.get("email");

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const resetPass = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/reset-password", { email, otp, newPassword });
      alert("Password reset successful!");
      window.location.href = "/login";
    } catch (err) {
      alert(err.response?.data?.message || "Failed to reset password");
    }
  };

  return (
    <div className="auth-container">
      <h2>Reset Password</h2>
      <form onSubmit={resetPass}>
        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        /><br/>
        <input
          type="password"
          placeholder="New password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        /><br/>
        <button type="submit">Reset Password</button>
      </form>
    </div>
  );
}
