import { useEffect, useState } from "react";
import { getPrograms, type Program } from "../services/api";

const Programs = () => {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPrograms(undefined, "active")
      .then((data) => setPrograms(data))
      .catch((err) => console.error("Failed to fetch programs:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="about-page">
      <div style={{ padding: "40px", maxWidth: 1200, margin: "0 auto" }}>
        <h1 style={{ marginBottom: "16px" }}>Our Programs</h1>
        <p style={{ marginBottom: "40px", maxWidth: 700, fontSize: "1.1rem", color: "#666" }}>
          We offer comprehensive care programs designed to support vulnerable members of our community.
        </p>

        {loading ? (
          <p>Loading programs...</p>
        ) : programs.length === 0 ? (
          <p>No programs available at the moment.</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px",
            }}
          >
            {programs.map((program) => (
              <article
                key={program.id}
                style={{
                  border: "1px solid #e3e3e3",
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  background: "#fff",
                }}
              >
                {program.imageUrl && (
                  <div style={{ height: 200, overflow: "hidden" }}>
                    <img
                      src={program.imageUrl}
                      alt={program.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                )}
                <div style={{ padding: "20px" }}>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      color: "#2e86de",
                      fontWeight: 600,
                    }}
                  >
                    {program.category}
                  </span>
                  <h3 style={{ margin: "12px 0" }}>{program.title}</h3>
                  <p style={{ fontSize: "0.9rem", color: "#666", marginBottom: "16px" }}>
                    {program.description}
                  </p>
                  <a
                    href={`/programs/${program.slug}`}
                    style={{ color: "#2e86de", fontWeight: 600 }}
                  >
                    Learn more →
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Programs;