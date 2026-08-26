import axios from "axios";
import { useState } from "react";
import "../index.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = async () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }

    try {
      const res = await axios.post(
        "https://ai-chat-h6ld.onrender.com/api/auth/forgot-password",
        { email }
      );

      alert(res.data.message || "If that email is registered, a reset link has been sent");
      setSent(true);
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Forgot Password</h2>

        {!sent ? (
          <>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
            />

            <button onClick={submit}>Send Reset Link</button>
          </>
        ) : (
          <p>Check your inbox for the reset link.</p>
        )}

        <p>
          Remembered your password?{" "}
          <span className="link" onClick={() => (window.location.href = "/login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}