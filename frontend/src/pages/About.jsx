import { useState } from "react";
import { FaGithub, FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaJava, FaPython } from "react-icons/fa";
import { SiC, SiCplusplus, SiDjango, SiDart, SiFlutter, SiDjango as SiDjangoRest, SiLeetcode, SiCodeforces, SiCodechef } from "react-icons/si";

export default function About() {
  const [showSkills, setShowSkills] = useState(false);
  const [readMore, setReadMore] = useState(false);

  const skills = [
    { name: "HTML5", icon: <FaHtml5 size={28} color="#E34F26" /> },
    { name: "CSS3", icon: <FaCss3Alt size={28} color="#1572B6" /> },
    { name: "JavaScript", icon: <FaJs size={28} color="#F7DF1E" /> },
    { name: "Bootstrap", icon: <FaBootstrap size={28} color="#7952B3" /> },
    { name: "C", icon: <SiC size={28} color="#A8B9CC" /> },
    { name: "C++", icon: <SiCplusplus size={28} color="#00599C" /> },
    { name: "Java", icon: <FaJava size={28} color="#f89820" /> },
    { name: "Python", icon: <FaPython size={28} color="#3776AB" /> },
    { name: "Django", icon: <SiDjango size={28} color="#092E20" /> },
    { name: "DjangoREST", icon: <SiDjangoRest size={28} color="#ff1709" /> },
    { name: "Dart", icon: <SiDart size={28} color="#0175C2" /> },
    { name: "Flutter", icon: <SiFlutter size={28} color="#02569B" /> },
  ];

  const profiles = [
    { name: "GitHub", url: "https://github.com/kowsar-hossain", icon: <FaGithub size={28} color="white" />, bg: "#24292f" },
    { name: "LeetCode", url: "https://leetcode.com/kowsar_hossain", icon: <SiLeetcode size={28} color="white" />, bg: "#FFA116" },
    { name: "Codeforces", url: "https://codeforces.com/profile/kowsar20", icon: <SiCodeforces size={28} color="white" />, bg: "#1F8ACB" },
    { name: "CodeChef", url: "https://www.codechef.com/users/kowsar", icon: <SiCodechef size={28} color="white" />, bg: "#5B4638" }
  ];

  return (
    <div className="about-container">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="about-text">
          <h1>🚀 About Me</h1>
          <p>
            🤝 I’m a <span className="accent">MERN Stack Developer</span><br />
            🧠 Currently learning <span className="accent">Node.js</span> & <span className="accent">React</span><br />
            🔭 Working on <span className="accent">Web Application Projects</span><br />
            💬 Ask me about <span className="accent">Web Development</span>
            {readMore && (
              <> <br />I also enjoy problem solving on competitive programming platforms like 
              Codeforces, CodeChef, and LeetCode. My journey is focused on building scalable web solutions 
              and mobile apps with modern frameworks.</>
            )}
          </p>
          <button className="btn-primary" onClick={() => setReadMore(!readMore)}>
            {readMore ? "Read Less" : "Read More"}
          </button>
          <button className="btn-primary" onClick={() => setShowSkills(!showSkills)} style={{ marginLeft: "15px" }}>
            {showSkills ? "Hide Skills" : "Show Skills"}
          </button>
        </div>
      </div>

      {/* Skills Section */}
      {showSkills && (
        <div className="skills-section">
          <h2>🛠 My Skills</h2>
          <div className="skills-grid">
            {skills.map((skill, idx) => (
              <div className="skill-card" key={idx}>
                {skill.icon}
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Coding Profiles */}
      <div className="profiles-section">
        <h2>🌐 My Coding Profiles</h2>
        <div className="profiles-grid">
          {profiles.map((profile, idx) => (
            <a key={idx} href={profile.url} target="_blank" rel="noopener noreferrer"
               className="profile-card" style={{ background: profile.bg }}>
              <div className="icon">{profile.icon}</div>
              <span>{profile.name}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Download CV */}
      <div className="download-cv">
        <a href="/DIP.pdf" download className="btn-secondary">
          📄 Download My CV
        </a>
      </div>

      {/* Inline CSS */}
      <style>{`
        .about-container {
          padding: 50px 10%;
          background: linear-gradient(135deg, #0f172a, #1e293b);
          color: #f1f5f9;
          min-height: 100vh;
          font-family: Arial, sans-serif;
        }

        .about-hero {
          display: flex;
          align-items: flex-start;
          justify-content: flex-start;
          flex-direction: column;
          margin-bottom: 50px;
        }

        .about-text h1 {
          font-size: 2.5rem;
          margin-bottom: 20px;
          color: #38bdf8;
        }

        .about-text p {
          font-size: 1.2rem;
          margin-bottom: 20px;
          line-height: 1.8;
          color: #e0f2fe;
        }

        .accent {
          color: #22d3ee;
          font-weight: bold;
        }

        .btn-primary {
          padding: 10px 20px;
          border-radius: 8px;
          background: #38bdf8;
          color: #0f172a;
          font-weight: 600;
          cursor: pointer;
          border: none;
          transition: transform 0.3s, background 0.3s;
        }

        .btn-primary:hover {
          transform: scale(1.05);
          background: #22d3ee;
        }

        .skills-section h2, .profiles-section h2 {
          font-size: 2rem;
          margin-bottom: 20px;
          text-align: center;
          color: #22d3ee;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }

        .skill-card {
          background: #1e293b;
          padding: 15px;
          text-align: center;
          border-radius: 10px;
          font-weight: 600;
          box-shadow: 0 6px 15px rgba(0,0,0,0.3);
          transition: transform 0.3s, box-shadow 0.3s;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .skill-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.5);
        }

        .profiles-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          justify-content: center;
          margin-top: 20px;
        }

        .profile-card {
          padding: 12px 25px;
          border-radius: 10px;
          font-weight: 600;
          text-decoration: none;
          color: #ffffff;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .profile-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.5);
        }

        .download-cv {
          margin-top: 40px;
          text-align: center;
        }

        .btn-secondary {
          padding: 10px 25px;
          background: transparent;
          border: 2px solid #38bdf8;
          border-radius: 8px;
          font-weight: 600;
          color: #38bdf8;
          text-decoration: none;
          transition: transform 0.3s, background 0.3s, color 0.3s;
        }

        .btn-secondary:hover {
          transform: scale(1.05);
          background: #38bdf8;
          color: #0f172a;
        }

        @media (max-width: 768px) {
          .about-hero { flex-direction: column; text-align: center; }
          .about-text h1 { font-size: 2rem; }
          .about-text p { font-size: 1rem; }
        }
      `}</style>
    </div>
  );
}
