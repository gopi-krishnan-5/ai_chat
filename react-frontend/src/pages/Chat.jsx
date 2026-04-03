import { useState, useEffect } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import "../index.css";

export default function Chat() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [user, setUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const [route, setRoute] = useState("");

  const angularBase = "https://ai-chat-c2l8.vercel.app/";

  useEffect(() => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");
    if (token) setUser(username);
  }, []);

  const send = async () => {
    if (!prompt.trim()) return;

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first!");
      return;
    }

    try {
      const currentPrompt = prompt;
      setPrompt("");

      const res = await axios.post(
        "https://ai-chat-h6ld.onrender.com/api/chat/send",
        { prompt: currentPrompt },
        { headers: { Authorization: token } }
      );

      setMessages((prev) => [
        ...prev,
        { prompt: currentPrompt, response: res.data.response }
      ]);
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages((prev) => [
        ...prev,
        { prompt, response: "Error: Unable to get AI response." }
      ]);
    }
  };

  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>AI Chat</h2>

        {!user ? (
          <button onClick={() => (window.location.href = "/login")}>
            Login
          </button>
        ) : (
          <div className="dropdown">
            <span
              className="user-name"
              onClick={() => setShowMenu(!showMenu)}
            >
              {user}
            </span>

            {showMenu && (
              <div className="dropdown-menu">
                <p
                  onClick={() => {
                    const token = localStorage.getItem("token");
                    setRoute(`/history?token=${encodeURIComponent(token || "")}`);
                    setShowMenu(false);
                  }}
                >
                  History
                </p>
                <p onClick={logout}>Logout</p>
              </div>
            )}
          </div>
        )}
      </div>

      {route ? (
        <div className="iframe-wrapper">
          <div className="iframe-header">
            <button onClick={() => setRoute("")}> Back to Chat</button>
          </div>

          <iframe
            src={`${angularBase}${route}`}
            title="History Page"
            className="angular-frame"
          />
        </div>
      ) : (
        <>
          <div className="chat-main">
            {messages.length === 0 ? (
              <p className="empty-chat">Start chatting with AI...</p>
            ) : (
              messages.map((m, i) => (
                <div key={i} className="chat-box">
                  <div className="user-msg">
                    <b>You:</b> {m.prompt}
                  </div>

                  <div className="ai-msg">
                    <b>AI:</b>
                    <ReactMarkdown>{m.response}</ReactMarkdown>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="chat-footer">
            <input
              type="text"
              value={prompt}
              placeholder="Type your message..."
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
            />
            <button onClick={send}>Send</button>
          </div>
        </>
      )}
    </div>
  );
}