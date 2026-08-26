import axios from "axios";
import { useState } from "react";
import "../index.css";

export default function Login() {
  const [data, setData] = useState({
    username: "",
    password: ""
  });

  const login = async () => {
    if (!data.username || !data.password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post("https://ai-chat-h6ld.onrender.com/api/auth/login", data);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.username);
      window.location = "/";
    } catch (error) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={data.username}
          onChange={(e) =>
            setData({ ...data, username: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={data.password}
          onChange={(e) =>
            setData({ ...data, password: e.target.value })
          }
          onKeyDown={(e) => e.key === "Enter" && login()}
        />

        <button onClick={login}>Login</button>
        <p className="link" onClick={() => (window.location.href = "/forgot-password")}>
          Forgot Password?
        </p>

        <p>
          Don't have an account?{" "}
          <span className="link" onClick={() => (window.location = "/register")}>
            Register
          </span>
        </p>
      </div>
    </div>
  );
}