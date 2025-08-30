import React from "react";
import profilePic from "../assets/profile.jpg"; // Image import
import { Link } from "react-router-dom";

export default function Home() {
  const styles = {
    hero: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 10% 60px",
      flexWrap: "wrap",
      background: "linear-gradient(135deg, #0f172a, #1e293b)",
      color: "#f1f5f9",
      minHeight: "100vh",
    },
    heroContent: {
      flex: "1",
      maxWidth: "600px",
    },
    heading: {
      fontSize: "2.5rem",
      fontWeight: "bold",
      marginBottom: "10px",
    },
    accent: {
      color: "#38bdf8",
    },
    subHeading: {
      fontSize: "1.5rem",
      fontWeight: "500",
      marginBottom: "20px",
    },
    paragraph: {
      fontSize: "1.1rem",
      lineHeight: "1.6",
      marginBottom: "25px",
    },
    highlight: {
      color: "#22d3ee",
      fontWeight: "600",
    },
    buttons: {
      display: "flex",
      gap: "15px",
      flexWrap: "wrap",
    },
    btnPrimary: {
      padding: "12px 25px",
      background: "#38bdf8",
      color: "#0f172a",
      textDecoration: "none",
      borderRadius: "8px",
      fontWeight: "600",
      transition: "0.3s",
    },
    btnSecondary: {
      padding: "12px 25px",
      background: "transparent",
      border: "2px solid #38bdf8",
      color: "#38bdf8",
      textDecoration: "none",
      borderRadius: "8px",
      fontWeight: "600",
      transition: "0.3s",
    },
    heroImage: {
      flex: "1",
      display: "flex",
      justifyContent: "center",
      marginTop: "20px",
    },
    img: {
      width: "280px",
      borderRadius: "50%",
      border: "4px solid #38bdf8",
      boxShadow: "0 0 20px rgba(56, 189, 248, 0.6)",
      animation: "float 3s ease-in-out infinite", // floating animation
    },
  };

  return (
    <section style={styles.hero}>
      <div style={styles.heroContent}>
        <h1 style={styles.heading}>
          Hi, I’m <span style={styles.accent}>Kowsar</span> 👋
        </h1>
        <h2 style={styles.subHeading}>MERN Stack Developer</h2>
        <p style={styles.paragraph}>
          I build <span style={styles.highlight}>fast</span>, 
          <span style={styles.highlight}> clean</span> and 
          <span style={styles.highlight}> modern</span> web apps with 
          <strong> MongoDB, Express, React and Node.js.</strong>
        </p>

        <div style={styles.buttons}>
          <Link to="/projects" style={styles.btnPrimary}>
            🚀 See Projects
          </Link>
          <a href="/Kowsar-CV.pdf" download style={styles.btnSecondary}>
            📄 Download CV
          </a>
        </div>
      </div>

      <div style={styles.heroImage}>
        <img src={profilePic} alt="Kowsar - MERN Developer" style={styles.img} />
      </div>

      {/* Add animation keyframes inside style tag */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>
    </section>
  );
}
