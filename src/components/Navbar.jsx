import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="navbar">
      <img
        src="/public/images/Logo.jpg"
        alt="Logo"
        style={{ width: "50px", height: "50px", borderRadius: "50%" }}
      />

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#home">Home</a>
        <a href="#About">About</a>
        <a href="#team">Team</a>
        <a href="#matches">Matches</a>
        <a href="#contact">Contact</a>
      </div>

      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}

export default Navbar;