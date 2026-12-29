import { useEffect, useState } from "react";
import { getProjects, type Project } from "../services/api";

function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjects("active")
      .then((data) => setProjects(data))
      .catch((err) => console.error("Failed to fetch projects:", err))
      .finally(() => setLoading(false));
  }, []);

  const successVideos = [
    {
      title: "Community Shelter Rebuild",
      url: "https://www.youtube.com/embed/tgbNymZ7vqY",
    },
    {
      title: "Vocational Skills Graduation",
      url: "https://www.youtube.com/embed/aqz-KE-bpKQ",
    },
    {
      title: "Child Nutrition Outreach",
      url: "https://www.youtube.com/embed/l9PxOanFjxQ",
    },
  ];

  return (
    <div style={{ padding: "40px" }}>

      <h2>Our impact</h2>

      <section style={{ margin: "28px 0 36px" }}>
        <h3 style={{ marginBottom: "10px" }}>Success Stories</h3>
        <p style={{ marginTop: 0, maxWidth: 760 }}>
          Fremnatos creates more impact in many things. The following videos are sample testimonies.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "18px",
          }}
        >
          {successVideos.map((video) => (
            <article
              key={video.url}
              style={{
                border: "1px solid #e3e3e3",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 10px 24px rgba(0,0,0,0.06)",
                background: "#fff",
              }}
            >
              <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
                <iframe
                  src={video.url}
                  title={video.title}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    border: "none",
                  }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div style={{ padding: "12px 14px" }}>
                <strong>{video.title}</strong>
                <div>
                  <a href={video.url.replace("/embed/", "/watch?v=")} target="_blank" rel="noreferrer">
                    Open on YouTube
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section style={{ margin: "28px 0 36px" }}>
        <h3 style={{ marginBottom: "10px" }}>Active Projects</h3>
        <p style={{ marginTop: 0, maxWidth: 760 }}>
          Support our ongoing projects and make a difference.
        </p>
        {loading ? (
          <p>Loading projects...</p>
        ) : projects.length === 0 ? (
          <p>No active projects at the moment.</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {projects.map((project) => {
              const progress = (project.raisedAmount / project.targetAmount) * 100;
              return (
                <article
                  key={project.id}
                  style={{
                    border: "1px solid #e3e3e3",
                    borderRadius: "12px",
                    overflow: "hidden",
                    boxShadow: "0 10px 24px rgba(0,0,0,0.06)",
                    background: "#fff",
                  }}
                >
                  {project.imageUrl && (
                    <div style={{ height: 160, overflow: "hidden" }}>
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                  )}
                  <div style={{ padding: "16px" }}>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        textTransform: "uppercase",
                        color: "#2e86de",
                        fontWeight: 600,
                      }}
                    >
                      {project.category}
                    </span>
                    <h4 style={{ margin: "8px 0" }}>{project.title}</h4>
                    <p style={{ fontSize: "0.9rem", color: "#666", marginBottom: "12px" }}>
                      {project.description}
                    </p>
                    <div style={{ marginBottom: "8px" }}>
                      <div
                        style={{
                          height: 8,
                          background: "#e9ecef",
                          borderRadius: 4,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${Math.min(progress, 100)}%`,
                            height: "100%",
                            background: "#2e86de",
                            borderRadius: 4,
                          }}
                        />
                      </div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem" }}>
                      <span>Raised: ${project.raisedAmount.toLocaleString()}</span>
                      <span>Goal: ${project.targetAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default Projects;
