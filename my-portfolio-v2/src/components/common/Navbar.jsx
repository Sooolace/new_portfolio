// src/components/common/Navbar.jsx
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: scrolled ? "16px" : "0",
        left: "50%",
        transform: "translateX(-50%)",
        width: scrolled ? "fit-content" : "100%",
        maxWidth: scrolled ? "none" : "1100px",
        height: scrolled ? "56px" : "72px",
        display: "flex",
        alignItems: "center",
        justifyContent: scrolled ? "flex-start" : "center",
        gap: "24px",
        padding: scrolled ? "0 20px" : "0 32px",
        background: scrolled ? "rgba(30,31,34,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderRadius: scrolled ? "12px" : "0",
        border: scrolled ? "1px solid rgba(255,255,255,0.08)" : "1px solid transparent",
        transition: "all 0.25s ease",
        zIndex: 50,
      }}
    >
      <span style={{ color: "white", fontWeight: 500, fontSize: "14px" }}>Kent Llavado</span>
      <a href="/work" style={{ color: "#DBDEE1", fontSize: "14px", textDecoration: "none" }}>Work</a>
      <a href="/projects" style={{ color: "#DBDEE1", fontSize: "14px", textDecoration: "none" }}>Projects</a>
      <a href="/certifications" style={{ color: "#DBDEE1", fontSize: "14px", textDecoration: "none" }}>Certs</a>
    </nav>
  );
}