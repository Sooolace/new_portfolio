// src/components/sections/ExperienceSection.jsx
import { useState } from "react";
import Section from "../common/Section";
import { work } from "../../data/work";

// map tech name -> simple icons slug (and optional brand color as hex, no #)
const techIconMap = {
  Laravel: { slug: "laravel", color: "FF2D20" },
  Vue: { slug: "vuedotjs", color: "4FC08D" },
  Figma: { slug: "figma", color: "F24E1E" },
  Postman: { slug: "postman", color: "FF6C37" },
  Photoshop: { slug: "adobephotoshop", color: "31A8FF" },
  ".NET": { slug: "dotnet", color: "512BD4" },
};

function TechIcon({ name }) {
  const info = techIconMap[name];

  return (
    <div
      title={name}
      style={{
        width: "34px",
        height: "34px",
        borderRadius: "8px",
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {info ? (
        <img
          src={`https://cdn.simpleicons.org/${info.slug}/${info.color}`}
          alt={name}
          style={{ width: "18px", height: "18px" }}
        />
      ) : (
        <span style={{ color: "#DBDEE1", fontSize: "11px", fontWeight: 600 }}>
          {name.charAt(0)}
        </span>
      )}
    </div>
  );
}

function ExperienceRow({ entry }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "18px 0",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
        {/* left: logo + text */}
        <div style={{ display: "flex", gap: "14px", alignItems: "flex-start", textAlign: "left" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "10px",
              background: "rgba(255,255,255,0.06)",
              flexShrink: 0,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {entry.logo ? (
              <img
                src={entry.logo}
                alt={entry.company}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <span style={{ color: "#DBDEE1", fontSize: "16px", fontWeight: 600 }}>
                {entry.company.charAt(0)}
              </span>
            )}
          </div>

<div style={{ textAlign: "left" }}>
  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
    <h3
      style={{
        color: "white",
        fontSize: "15px",
        fontWeight: 600,
        margin: 0,
        textAlign: "left",
      }}
    >
      {entry.company}
    </h3>

    <button
      onClick={() => setOpen((o) => !o)}
      aria-label="Toggle tech stack"
      style={{
        background: "transparent",
        border: "none",
        cursor: "pointer",
        color: "#80848E",
        fontSize: "18px", // Bigger arrow
        fontWeight: 600,
        padding: 0,
        marginLeft: "2px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "transform 0.2s ease",
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
      }}
    >
      ▾
    </button>
  </div>

  <p
    style={{
      color: "#949BA4",
      fontSize: "13px",
      margin: "3px 0 0",
      textAlign: "left",
    }}
  >
    {entry.role}
  </p>
</div>
        </div>

        {/* right: period + remote */}
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <p style={{ color: "#80848E", fontSize: "13px", margin: 0, whiteSpace: "nowrap" }}>
            {entry.period}
          </p>
          {entry.remote !== undefined && (
            <p style={{ color: "#80848E", fontSize: "13px", margin: "2px 0 0" }}>
              {entry.remote ? "Remote" : "On-site"}
            </p>
          )}
        </div>
      </div>

      {/* collapsible tech stack */}
      <div
        style={{
          maxHeight: open ? "200px" : "0px",
          opacity: open ? 1 : 0,
          overflow: "hidden",
          transition: "max-height 0.25s ease, opacity 0.2s ease",
        }}
      >
        <p style={{ color: "#DBDEE1", fontSize: "13px", lineHeight: 1.6, margin: "12px 0 0 58px", textAlign: "left" }}>
          {entry.description}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "10px", marginLeft: "58px" }}>
          {entry.tech.map((t) => (
            <TechIcon key={t} name={t} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ExperienceSection() {
  return (
    <Section title="Experience" textAlign="left">
      <div>
        {work.map((entry) => (
          <ExperienceRow key={entry.id} entry={entry} />
        ))}
      </div>
    </Section>
  );
}