
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="logo">Hashir</h2>

        <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={`navbar-ul ${isOpen ? "active" : ""}`}>
          <li>
            <a href="#about-section" className="navbar-a">
              About
            </a>
          </li>
          <li>
            <a href="#skill-section" className="navbar-a">
              Skills
            </a>
          </li>
          <li>
            <a href="#project-section" className="navbar-a">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact-form" className="navbar-a">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
