// src/components/common/FloatingSidebar.jsx
import { profile } from "../../data/profile";
import { links } from "../../data/links";

export default function FloatingSidebar({ side = "left" }) {
  const positionStyle = side === "left" ? { left: "24px" } : { right: "24px" };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "0",
        ...positionStyle,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        paddingBottom: "24px",
        zIndex: 20,
      }}
    >
      {side === "left" && (
        <p
          style={{
            color: "#949BA4",
            fontSize: "13px",
            letterSpacing: "1px",
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            margin: 0,
          }}
        >
          {profile.name}
        </p>
      )}

      {side === "right" &&
        links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            style={{
              color: "#949BA4",
              fontSize: "13px",
              writingMode: "vertical-rl",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#DBDEE1")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#949BA4")}
          >
            {link.label}
          </a>
        ))}

      <div
        style={{
          width: "1px",
          height: "80px",
          background: "rgba(255,255,255,0.15)",
        }}
      />
    </div>
  );
}