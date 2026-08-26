import axios from "axios";
import { useState } from "react";
import { useParams } from "react-router-dom";
import "../index.css";

export default function ResetPassword() {
  const { token } = useParams();
  const [data, setData] = useState({
    password: "",
    confirmPassword: ""
  });

  const submit = async () => {
    if (!data.password || !data.confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (data.password !== data.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post(
        `https://ai-chat-h6ld.onrender.com/api/auth/reset-password/${token}`,
        { password: data.password }
      );

      alert(res.data.message || "Password reset successful");
      window.location.href = "/login";
    } catch (error) {
      alert(error.response?.data?.message || "Reset link is invalid or expired");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Reset Password</h2>

        <input
          type="password"
          placeholder="New Password"
          value={data.password}
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={data.confirmPassword}
          onChange={(e) => setData({ ...data, confirmPassword: e.target.value })}
          onKeyDown={(e) => e.key === "Enter" && submit()}
        />

        <button onClick={submit}>Reset Password</button>
      </div>
    </div>
  );
}