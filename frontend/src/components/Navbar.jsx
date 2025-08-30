import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaUser, FaProjectDiagram, FaEnvelope, FaMoon, FaSun, FaCode } from "react-icons/fa";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Load preference
  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode");
    if (savedMode === "true") setDarkMode(true);
  }, []);

  useEffect(() => {
    document.body.style.background = darkMode ? "#0f172a" : "#f3f4f6";
    document.body.style.color = darkMode ? "#e0f2fe" : "#1e293b";
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 10%",
      background: darkMode ? "#1e293b" : "#ffffff",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      position: "sticky",
      top: 0,
      zIndex: 100,
      fontFamily: "Arial, sans-serif",
    },
    brand: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      fontSize: "1.5rem",
      fontWeight: "700",
      color: darkMode ? "#38bdf8" : "#0f172a",
    },
    links: {
      display: "flex",
      gap: "20px",
      alignItems: "center",
    },
    link: {
      display: "flex",
      alignItems: "center",
      gap: "5px",
      textDecoration: "none",
      fontWeight: "500",
      fontSize: "1rem",
      padding: "6px 12px",
      borderRadius: "6px",
      transition: "0.3s",
      color: darkMode ? "#e0f2fe" : "#1e293b",
    },
    active: {
      background: darkMode ? "#38bdf8" : "#0ea5e9",
      color: darkMode ? "#0f172a" : "#ffffff",
    },
    toggleBtn: {
      cursor: "pointer",
      padding: "6px 12px",
      border: "none",
      borderRadius: "6px",
      background: darkMode ? "#334155" : "#e0f2fe",
      color: darkMode ? "#e0f2fe" : "#0f172a",
      fontSize: "0.9rem",
      fontWeight: "600",
      display: "flex",
      alignItems: "center",
      gap: "5px",
      transition: "0.3s",
    },
    hamburger: {
      display: "none",
      fontSize: "1.5rem",
      cursor: "pointer",
      color: darkMode ? "#e0f2fe" : "#1e293b",
    },
    mobileMenu: {
      display: menuOpen ? "flex" : "none",
      flexDirection: "column",
      gap: "12px",
      padding: "15px",
      background: darkMode ? "#1e293b" : "#ffffff",
      position: "absolute",
      top: "60px",
      right: "10%",
      borderRadius: "10px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
      transition: "all 0.3s ease-in-out",
    },
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.brand}>
        <FaCode /> Kowsar<span style={{ color: darkMode ? "#0ea5e9" : "#38bdf8" }}>.dev</span>
      </div>

      {/* Desktop Links */}
      <div style={styles.links} className="desktop-links">
        <NavLink to="/" style={({ isActive }) => (isActive ? { ...styles.link, ...styles.active } : styles.link)}>
          <FaHome /> Home
        </NavLink>
        <NavLink to="/about" style={({ isActive }) => (isActive ? { ...styles.link, ...styles.active } : styles.link)}>
          <FaUser /> About
        </NavLink>
        <NavLink to="/projects" style={({ isActive }) => (isActive ? { ...styles.link, ...styles.active } : styles.link)}>
          <FaProjectDiagram /> Projects
        </NavLink>
        <NavLink to="/contact" style={({ isActive }) => (isActive ? { ...styles.link, ...styles.active } : styles.link)}>
          <FaEnvelope /> Contact
        </NavLink>
        <button style={styles.toggleBtn} onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <><FaSun /> Light</> : <><FaMoon /> Dark</>}
        </button>
      </div>

      {/* Hamburger for Mobile */}
      <div style={styles.hamburger} className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      {/* Mobile Menu */}
      <div style={styles.mobileMenu} className="mobile-menu">
        <NavLink to="/" onClick={() => setMenuOpen(false)} style={({ isActive }) => (isActive ? { ...styles.link, ...styles.active } : styles.link)}>
          <FaHome /> Home
        </NavLink>
        <NavLink to="/about" onClick={() => setMenuOpen(false)} style={({ isActive }) => (isActive ? { ...styles.link, ...styles.active } : styles.link)}>
          <FaUser /> About
        </NavLink>
        <NavLink to="/projects" onClick={() => setMenuOpen(false)} style={({ isActive }) => (isActive ? { ...styles.link, ...styles.active } : styles.link)}>
          <FaProjectDiagram /> Projects
        </NavLink>
        <NavLink to="/contact" onClick={() => setMenuOpen(false)} style={({ isActive }) => (isActive ? { ...styles.link, ...styles.active } : styles.link)}>
          <FaEnvelope /> Contact
        </NavLink>
        <button style={styles.toggleBtn} onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <><FaSun /> Light</> : <><FaMoon /> Dark</>}
        </button>
      </div>

      {/* Responsive rules */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-links { display: none; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
