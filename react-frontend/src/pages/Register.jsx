import { useState } from "react";
import axios from "axios";
import "../index.css";

export default function Register() {
  const [data, setData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const register = async () => {
    if (!data.username || !data.email || !data.password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post(
        "https://ai-chat-kegi.onrender.com/api/auth/register",
        data
      );

      alert(res.data.message || "Registered Successfully");
      window.location.href = "/login";
    } catch (error) {
      console.error("Register error:", error);

      alert(
        error.response?.data?.message || "Registration failed"
      );
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Register</h2>

        <input
          type="text"
          placeholder="Username"
          value={data.username}
          onChange={(e) =>
            setData({ ...data, username: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={data.email}
          onChange={(e) =>
            setData({ ...data, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={data.password}
          onChange={(e) =>
            setData({ ...data, password: e.target.value })
          }
          onKeyDown={(e) => e.key === "Enter" && register()}
        />

        <button onClick={register}>Register</button>

        <p>
          Already have an account?{" "}
          <span
            className="link"
            onClick={() => (window.location.href = "/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}