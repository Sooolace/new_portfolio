// src/components/sections/HeroSidebar.jsx
import { profile } from "../../data/profile";
import DinoBanner from "../common/DinoBanner";

const statusColors = { online: "#23A559", idle: "#F0B232", dnd: "#F23F43" };

export default function HeroSidebar() {
  return (
<div
  className="hero-sidebar"
  style={{
    position: "sticky",
    top: "96px",        
    height: "calc(100vh - 96px)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  }}
    >
      {/* banner — fixed height, sits at the top */}
      <div style={{ height: "180px", flexShrink: 0 }}>
        <DinoBanner />
      </div>

<div style={{ padding: "0 2rem 2rem", marginTop: "-50px", position: "relative", zIndex: 1 }}>
<div style={{ position: "relative", width: "96px" }}>
  <img
    src={profile.avatar}
    alt={profile.name}
    style={{
      width: "86px",
      height: "86px",
      borderRadius: "50%",
      objectFit: "cover",
      border: "4px solid #1e1f22",
      display: "block",
    }}
  />
  <span
    style={{
      position: "absolute",
      bottom: "4px",
      right: "4px",
      width: "20px",
      height: "20px",
      borderRadius: "50%",
      background: statusColors[profile.status],
      border: "3px solid #1e1f22",
    }}
  />
</div>

<h1 style={{ 
  color: "white", 
  fontSize: "26px", 
  fontWeight: 500, 
  margin: "16px 0 0",
  textAlign: "left"   // add this
}}>
  {profile.name}
</h1>

<p style={{ 
  color: "#DBDEE1", 
  fontSize: "15px", 
  lineHeight: 1.7, 
  marginTop: "16px",
  textAlign: "left"   // add this
}}>
  {profile.bio}
</p>

<div style={{ display: "flex", gap: "10px", marginTop: "24px" }}>
  <a href="/resume.pdf" style={{ background: "#5865F2", color: "white", padding: "9px 18px", borderRadius: "6px", fontSize: "14px", textDecoration: "none" }}>
    Resume
  </a>
  <a href="#contact" style={{ background: "rgba(255,255,255,0.06)", color: "white", padding: "9px 18px", borderRadius: "6px", fontSize: "14px", textDecoration: "none", border: "1px solid rgba(255,255,255,0.1)" }}>
    Get in touch
  </a>
</div>

{/* social icons */}
<div style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
  {[
    {
      href: "https://facebook.com/yourprofile",
      label: "Facebook",
      path: "M22 12a10 10 0 1 0-11.5 9.9v-7H7.9V12h2.6V9.8c0-2.6 1.5-4 3.9-4 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12h2.9l-.5 2.9h-2.4v7A10 10 0 0 0 22 12z",
    },
    {
      href: "https://linkedin.com/in/yourprofile",
      label: "LinkedIn",
      path: "M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2C18.5 11 17.7 9.8 15.9 9.8C14.6 9.8 13.8 10.6 13.5 11.3H13.4V10H10.7V18.5H13.5V13.6C13.5 12.4 13.7 11.3 15.2 11.3C16.6 11.3 16.7 12.6 16.7 13.7V18.5H18.5M7.7 8.4C8.6 8.4 9.3 7.7 9.3 6.9C9.3 6 8.6 5.3 7.7 5.3C6.8 5.3 6.1 6 6.1 6.9C6.1 7.7 6.8 8.4 7.7 8.4M9.1 18.5V10H6.3V18.5H9.1Z",
    },
    {
      href: "mailto:you@gmail.com",
      label: "Gmail",
      path: "M20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4M20 8L12 13L4 8V6L12 11L20 6V8Z",
    },
    {
      href: "https://github.com/yourprofile",
      label: "GitHub",
      path: "M12 2A10 10 0 0 0 2 12C2 16.4 4.9 20.2 8.8 21.5C9.3 21.6 9.5 21.3 9.5 21C9.5 20.7 9.5 20 9.5 19C7 19.5 6.4 17.8 6.4 17.8C6 16.7 5.4 16.4 5.4 16.4C4.5 15.8 5.5 15.8 5.5 15.8C6.5 15.9 7 16.8 7 16.8C8 18.4 9.5 18 10 17.7C10.1 17 10.4 16.5 10.7 16.3C8.5 16 6.3 15.2 6.3 11.5C6.3 10.4 6.7 9.6 7.3 8.9C7.2 8.7 6.8 7.7 7.4 6.4C7.4 6.4 8.3 6.1 9.5 7C10.3 6.8 11.2 6.7 12 6.7C12.8 6.7 13.7 6.8 14.5 7C15.7 6.1 16.6 6.4 16.6 6.4C17.2 7.7 16.8 8.7 16.7 8.9C17.3 9.6 17.7 10.4 17.7 11.5C17.7 15.2 15.5 16 13.3 16.3C13.7 16.6 14 17.2 14 18.1C14 19.4 14 20.6 14 21C14 21.3 14.2 21.6 14.7 21.5C18.6 20.2 21.5 16.4 21.5 12A10 10 0 0 0 12 2Z",
    },
].map((s) => (
  <a
    key={s.label}
    href={s.href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={s.label}
    style={{
      width: "46px",
      height: "46px",
      borderRadius: "50%",
      background: "transparent",
      border: "1px solid rgba(255,255,255,0.15)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "background 0.15s ease",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = "rgba(255,255,255,0.08)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = "transparent";
    }}
  >
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#DBDEE1">
      <path d={s.path} />
    </svg>
  </a>
))}
</div>
      </div>
    </div>
  );
}
