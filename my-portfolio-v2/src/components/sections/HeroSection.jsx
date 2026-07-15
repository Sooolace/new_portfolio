import { profile } from "../../data/profile";

const statusColors = { online: "#23A559", idle: "#F0B232", dnd: "#F23F43" };

export default function HeroSection() {
  return (
    <section style={{ maxWidth: "680px", margin: "0 auto", padding: "5rem 1.5rem 3rem", textAlign: "center" }}>
      <div style={{ position: "relative", width: "80px", margin: "0 auto" }}>
        <img
          src={profile.avatar}
          alt={profile.name}
          style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover" }}
        />
        <span
          style={{
            position: "absolute", bottom: "2px", right: "2px",
            width: "16px", height: "16px", borderRadius: "50%",
            background: statusColors[profile.status], border: "3px solid #1e1f22",
          }}
        />
      </div>

      <h1 style={{ color: "white", fontSize: "28px", marginTop: "16px" }}>{profile.name}</h1>
      <p style={{ color: "#949BA4", fontSize: "15px", marginTop: "4px" }}>{profile.role}</p>

      <p style={{ color: "#DBDEE1", fontSize: "15px", marginTop: "16px", lineHeight: 1.7 }}>
        {profile.bio}
      </p>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "24px" }}>
        <a href="/resume.pdf" style={{ background: "#5865F2", color: "white", padding: "9px 18px", borderRadius: "6px", fontSize: "14px", textDecoration: "none" }}>
          Resume
        </a>
        <a href="#contact" style={{ background: "rgba(255,255,255,0.06)", color: "white", padding: "9px 18px", borderRadius: "6px", fontSize: "14px", textDecoration: "none", border: "1px solid rgba(255,255,255,0.1)" }}>
          Get in touch
        </a>
      </div>
    </section>
  );
}