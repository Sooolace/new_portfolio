// src/components/sections/ProjectsSection.jsx
import { useState } from "react";
import Section from "../common/Section";
import { projects } from "../../data/projects";

function ExternalLinkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2A10 10 0 0 0 2 12C2 16.4 4.9 20.2 8.8 21.5C9.3 21.6 9.5 21.3 9.5 21C9.5 20.7 9.5 20 9.5 19C7 19.5 6.4 17.8 6.4 17.8C6 16.7 5.4 16.4 5.4 16.4C4.5 15.8 5.5 15.8 5.5 15.8C6.5 15.9 7 16.8 7 16.8C8 18.4 9.5 18 10 17.7C10.1 17 10.4 16.5 10.7 16.3C8.5 16 6.3 15.2 6.3 11.5C6.3 10.4 6.7 9.6 7.3 8.9C7.2 8.7 6.8 7.7 7.4 6.4C7.4 6.4 8.3 6.1 9.5 7C10.3 6.8 11.2 6.7 12 6.7C12.8 6.7 13.7 6.8 14.5 7C15.7 6.1 16.6 6.4 16.6 6.4C17.2 7.7 16.8 8.7 16.7 8.9C17.3 9.6 17.7 10.4 17.7 11.5C17.7 15.2 15.5 16 13.3 16.3C13.7 16.6 14 17.2 14 18.1C14 19.4 14 20.6 14 21C14 21.3 14.2 21.6 14.7 21.5C18.6 20.2 21.5 16.4 21.5 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

// Tech icon mapping
const techIconMap = {
  React: { slug: "react", color: "61DAFB" },
  "Node.js": { slug: "nodedotjs", color: "5FA04E" },
  JavaScript: { slug: "javascript", color: "F7DF1E" },
  PostgreSQL: { slug: "postgresql", color: "4169E1" },
  CSS: { slug: "css3", color: "1572B6" },
  "Pandascore API": { slug: "esea", color: "949BA4" },
  "Next.js": { slug: "nextdotjs", color: "FFFFFF" },
  "Tailwind CSS": { slug: "tailwindcss", color: "38BDF8" },
  "Chart.js": { slug: "chartdotjs", color: "FF6384" },
  "Weather API": { slug: "openweathermap", color: "EB6E4B" },
  "C#.NET": { slug: "csharp", color: "512BD4" },
  "Windows Forms": { slug: "windows", color: "0078D6" },
  MySQL: { slug: "mysql", color: "4479A1" },
  "Visual Basic.NET": { slug: "dotnet", color: "512BD4" },
  PHP: { slug: "php", color: "777BB4" },
  phpMyAdmin: { slug: "phpmyadmin", color: "6C78AF" },
};

function TechIcon({ name }) {
  const [hovered, setHovered] = useState(false);
  const info = techIconMap[name];

  return (
    <div
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          width: "28px",
          height: "28px",
          borderRadius: "7px",
          background: hovered ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.15s ease",
        }}
      >
        {info && (
          <img
            src={`https://cdn.simpleicons.org/${info.slug}/${info.color}`}
            alt={name}
            style={{ width: "14px", height: "14px" }}
          />
        )}
      </div>

      <div
        className="app-tooltip"
        style={{
          transform: hovered ? "translateX(-50%) translateY(0)" : "translateX(-50%) translateY(4px)",
          opacity: hovered ? 1 : 0,
        }}
      >
        {name}
        <div className="app-tooltip-arrow" />
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  const [flipped, setFlipped] = useState(false);
  const tech = project.technologies || project.tech || [];

  return (
    <div
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      style={{
        perspective: "1200px",
        height: "230px",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transition: "transform 0.55s cubic-bezier(0.4, 0.2, 0.2, 1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* FRONT */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            borderRadius: "12px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <div
            style={{
              position: "relative",
              height: "100%",
              width: "100%",
              background: "linear-gradient(135deg, rgba(88,101,242,0.15), rgba(168,85,247,0.1))",
            }}
          >
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "36px",
                  fontWeight: 700,
                }}
              >
                {project.title.charAt(0)}
              </div>
            )}

            {/* gradient for title readability */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 45%, transparent 70%)",
              }}
            />

            <h3
              style={{
                position: "absolute",
                bottom: "14px",
                left: "18px",
                right: "18px",
                color: "white",
                fontSize: "15px",
                fontWeight: 600,
                margin: 0,
                textAlign: "left",
              }}
            >
              {project.title}
            </h3>
          </div>
        </div>

        {/* BACK */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            borderRadius: "12px",
            overflow: "hidden",
            border: "1px solid rgba(88,101,242,0.35)",
            background: "#1b1c1f",
            padding: "18px 20px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <h3 style={{ color: "white", fontSize: "14px", fontWeight: 600, margin: 0, textAlign: "left" }}>
            {project.title}
          </h3>

          <p
            style={{
              color: "#B3B7BE",
              fontSize: "12.5px",
              lineHeight: 1.6,
              marginTop: "8px",
              textAlign: "left",
              flex: 1,
              display: "-webkit-box",
              WebkitLineClamp: 4,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {project.description}
          </p>

          {/* Tech icons with Stack label */}
          <div style={{ marginTop: "10px" }}>
            <div style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "8px",
              marginBottom: "6px"
            }}>
              <span style={{ 
                fontSize: "10px", 
                fontWeight: 300, 
                color: "#8B93FF", 
                opacity: 0.7,
                letterSpacing: "0.5px",
                textTransform: "uppercase",
              }}>
                Stack
              </span>
              <div style={{ 
                flex: 1, 
                height: "1px", 
                background: "rgba(139,147,255,0.15)" 
              }} />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {tech.map((t) => (
                <TechIcon key={t} name={t} />
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
            {project.link && project.link !== "#" && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View project"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "8px",
                  background: "#5865F2",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background 0.15s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#6b76f5")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#5865F2")}
              >
                <ExternalLinkIcon />
              </a>
            )}
            {project.github && project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View GitHub repository"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "8px",
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background 0.15s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
              >
                <GithubIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const featured = projects.slice(0, 4);

  return (
    <Section title="Projects" textAlign="left">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "28px" }}>
        <a
          href="/projects"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            color: "#DBDEE1",
            fontSize: "13px",
            fontWeight: 600,
            textDecoration: "none",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            padding: "9px 18px",
            borderRadius: "8px",
            transition: "all 0.15s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.09)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
        >
          View all projects →
        </a>
      </div>
    </Section>
  );
}