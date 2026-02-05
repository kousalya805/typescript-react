import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>WEBSITE</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact Us</Link>
      </div>
    </nav>
  );
}

export default Navbar;
