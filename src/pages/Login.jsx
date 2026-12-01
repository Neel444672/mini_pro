
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        if (email === "" || password === "") {
            alert("Please Enter Email and Password");
        } else {
            alert("Login Successfully!");
        }
    };

    return (
        <div className="login-container">

            <div className="login-box">

                <div className="login-icon">
                    🎓
                </div>

                <h2>Welcome Back!</h2>

                <p className="login-subtitle">
                    Login to Student Management System
                </p>

                <form onSubmit={handleLogin}>

                    <div className="input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="login-btn">
                        Login Now →
                    </button>

                </form>

                <div className="register-link">
                    Don't have an account?
                    <Link to="/register"> Register Now</Link>
                </div>

            </div>

        </div>
    );
}

export default Login;
