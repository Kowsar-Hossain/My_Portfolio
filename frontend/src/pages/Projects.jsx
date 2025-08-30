import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/api/projects`)
      .then((r) => r.json())
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err?.message || "Failed");
        setLoading(false);
      });
  }, []);

  return (
    <div className="projects-container">
      <h2>My Projects</h2>

      {loading && <div className="loader">Loading...</div>}
      {error && <p className="error">{error}</p>}

      <div className="projects-grid">
        {projects.map((p) => (
          <div className="project-card" key={p.id}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            {p.url && (
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn">
                Visit Project
              </a>
            )}
          </div>
        ))}
      </div>

      <style>{`
        .projects-container {
          padding: 50px 10%;
          background: linear-gradient(135deg, #0f172a, #1e293b);
          color: #f1f5f9;
          min-height: 100vh;
        }

        .projects-container h2 {
          font-size: 2.5rem;
          text-align: center;
          margin-bottom: 40px;
          color: #38bdf8;
        }

        .loader {
          text-align: center;
          font-size: 1.2rem;
          color: #38bdf8;
        }

        .error {
          text-align: center;
          color: salmon;
          font-weight: 600;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 25px;
        }

        .project-card {
          background: #1e293b;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.3);
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.5);
        }

        .project-card h3 {
          font-size: 1.5rem;
          margin-bottom: 10px;
          color: #38bdf8;
        }

        .project-card p {
          font-size: 1rem;
          line-height: 1.5;
          margin-bottom: 15px;
          color: #e0f2fe;
        }

        .project-card .btn {
          display: inline-block;
          padding: 8px 16px;
          background: #22d3ee;
          color: #0f172a;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          transition: transform 0.3s, background 0.3s;
        }

        .project-card .btn:hover {
          transform: scale(1.05);
          background: #38bdf8;
        }

        @media (max-width: 768px) {
          .projects-container {
            padding: 30px 5%;
          }
        }
      `}</style>
    </div>
  );
}
