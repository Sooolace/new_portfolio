// src/pages/ProjectsPage.jsx
import GlassCard from "../components/common/GlassCard";
import { projects } from "../data/projects";

export default function ProjectsPage() {
  return (
    <div style={{ padding: "2rem", maxWidth: "700px", margin: "0 auto" }}>
      <h1 style={{ color: "white", fontSize: "24px", marginBottom: "20px" }}>
        Projects
      </h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {projects.map((project) => (
          <GlassCard key={project.id} className="p-4">
            <div style={{ padding: "16px" }}>
              <h2
                style={{
                  color: "#00A8FC",
                  fontSize: "16px",
                  fontWeight: 500,
                }}
              >
                {project.title}
              </h2>

              <p
                style={{
                  color: "#DBDEE1",
                  fontSize: "14px",
                  marginTop: "6px",
                }}
              >
                {project.description}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "6px",
                  marginTop: "10px",
                  flexWrap: "wrap",
                }}
              >
                {project.tech.map((t) => (
                  <span
                    key={t}
                    style={{
                      background: "#3f4147",
                      color: "#DBDEE1",
                      fontSize: "11px",
                      padding: "3px 10px",
                      borderRadius: "10px",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#00A8FC",
                  fontSize: "13px",
                  marginTop: "10px",
                  display: "inline-block",
                }}
              >
                View project →
              </a>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}