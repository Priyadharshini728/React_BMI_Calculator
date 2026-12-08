
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        PULSE<span>.</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/bmi">BMI Calculator</Link>
      </div>

      <Link to="/bmi" className="nav-button">
        Get Started ↗
      </Link>
    </nav>
  );
}

export default Navbar;
