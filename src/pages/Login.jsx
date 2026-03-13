import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    localStorage.setItem("userEmail", email);

    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="title">Welcome back.</h1>
        <p className="subtitle">Sign in to your workspace</p>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input type="password" placeholder="********" />
          </div>

          <button className="login-btn">Sign in →</button>
        </form>

        <p className="note">Use any email & password to continue</p>
      </div>
    </div>
  );
}

export default Login;