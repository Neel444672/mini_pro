
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Registration.css";

function Registration() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function register(e) {
    e.preventDefault();

    alert("Registration Successful");

    setName("");
    setEmail("");
    setPassword("");
  }

  return (
    <div className="register-container">

      <div className="register-box">

        <div className="register-icon">
          🎓
        </div>

        <h1>Create Account</h1>

        <p className="register-subtitle">
          Register for Student Management System
        </p>

        <form onSubmit={register}>

          <div className="register-input-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="register-input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="register-input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Create your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="register-btn">
            Create Account →
          </button>

        </form>

        <div className="login-link">
          Already have an account?
          <Link to="/login"> Login Now</Link>
        </div>

      </div>

    </div>
  );
}

export default Registration;
