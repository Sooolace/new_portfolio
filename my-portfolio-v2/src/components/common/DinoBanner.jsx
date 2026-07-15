// src/components/common/DinoBanner.jsx
import { useState, useEffect } from "react";

export default function DinoBanner() {
  const roles = ["a Developer", "a Designer", "an IT Support Specialist"];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseTime = isDeleting ? 500 : 2000;

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setDisplayText((prev) =>
          isDeleting ? prev.slice(0, -1) : currentRole.slice(0, prev.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRoleIndex, roles]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#1e1e1e",
        border: "1px solid #2d2d2d",
        borderRadius: "8px",
        fontFamily: "'Fira Code', 'Geist Mono', monospace",
      }}
    >
      {/* title bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "6px 12px",
          background: "#252526",
          borderBottom: "1px solid #2d2d2d",
          flexShrink: 0,
        }}
      >
        <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#FF5F56" }} />
        <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#FFBD2E" }} />
        <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#27C93F" }} />
        <span style={{ color: "#8B8B8B", fontSize: "11px", marginLeft: "8px" }}>about-me.tsx</span>
      </div>

      {/* code area */}
<div
  style={{
    padding: "14px 20px 18px",
  }}
>
        <div style={{ fontSize: "13px", lineHeight: 1.9, textAlign: "left", width: "100%" }}>
          <div>
            <span style={{ color: "#6B7280", marginRight: "10px", display: "inline-block", width: "16px" }}>1</span>
            <span style={{ color: "#D4D4D4" }}>
              &lt;Hello, I'm{" "}
              <span style={{ color: "#4FC1FF", fontWeight: 600 }}>Kent Llavado</span>
              !&gt;
            </span>
          </div>
          <div>
            <span style={{ color: "#6B7280", marginRight: "10px", display: "inline-block", width: "16px" }}>2</span>
            <span style={{ color: "#D4D4D4" }}>
              &lt;I am{" "}
              <span style={{ color: "#4FC1FF", fontWeight: 600 }}>{displayText}</span>
              <span
                style={{
                  display: "inline-block",
                  width: "2px",
                  height: "13px",
                  background: "#4FC1FF",
                  marginLeft: "3px",
                  animation: "dino-cursor-blink 1s step-end infinite",
                }}
              />
              .
            </span>
          </div>
          <div>
            <span style={{ color: "#6B7280", marginRight: "10px", display: "inline-block", width: "16px" }}>3</span>
            <span style={{ color: "#D4D4D4" }}>
              &lt;I also design{" "}
              <span style={{ color: "#4FC1FF", fontWeight: 600 }}>posters</span> and{" "}
              <span style={{ color: "#4FC1FF", fontWeight: 600 }}>logos</span>....&gt;
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes dino-cursor-blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}