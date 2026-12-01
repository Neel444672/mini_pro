
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/home" className="navbar-logo">
        🎓 Student Management
      </Link>

      <div className="navbar-links">
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/add">Add Student</Link>
        <Link to="/view">View Student</Link>
        <Link to="/all">All Students</Link>
      </div>

    </nav>
  );
}

export default Navbar;
