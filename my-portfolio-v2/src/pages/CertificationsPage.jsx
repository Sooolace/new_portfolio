// src/pages/CertificationsPage.jsx
import GlassCard from "../components/common/GlassCard";
import { certifications } from "../data/certifications";

export default function CertificationsPage() {
  return (
    <div style={{ padding: "2rem", maxWidth: "700px", margin: "0 auto" }}>
      <h1 style={{ color: "white", fontSize: "24px", marginBottom: "20px" }}>
        Certifications
      </h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {certifications.map((cert) => (
          <GlassCard key={cert.id} className="p-4">
            <div
              style={{
                padding: "14px 16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <h2
                  style={{
                    color: "white",
                    fontSize: "15px",
                    fontWeight: 500,
                  }}
                >
                  {cert.title}
                </h2>

                <p
                  style={{
                    color: "#949BA4",
                    fontSize: "13px",
                    marginTop: "2px",
                  }}
                >
                  {cert.issuer} · {cert.date}
                </p>
              </div>

              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#00A8FC",
                  fontSize: "13px",
                  textDecoration: "none",
                }}
              >
                View
              </a>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}