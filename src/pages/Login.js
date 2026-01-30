import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Login.css";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    // demo login (NO PASSWORD CHECK YET)
    login({ email });
  };

  return (
    <div className="login-hero">

      <div className="login-overlay">
        <div className="login-box">
          <h1>BUILDERZ</h1>
          <p>Infrastructure Monitoring System</p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <div className="login-error">{error}</div>}

            <button type="submit">LOGIN</button>
          </form>

          <span className="login-footer">
            © 2026 Real-Time Infrastructure Safety
          </span>
        </div>
      </div>
    </div>
  );
}
import "./Login.css";

