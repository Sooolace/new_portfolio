// src/pages/WorkPage.jsx
import GlassCard from "../components/common/GlassCard";
import { work } from "../../data/work";

export default function WorkPage() {
  return (
    <div style={{ padding: "2rem", maxWidth: "700px", margin: "0 auto" }}>
      <h1 style={{ color: "white", fontSize: "24px", marginBottom: "20px" }}>
        Work experience
      </h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {work.map((entry) => (
          <GlassCard key={entry.id} className="p-4">
            <div style={{ padding: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h2 style={{ color: "white", fontSize: "16px", fontWeight: 500 }}>
                  {entry.role}
                </h2>
                <span style={{ color: "#949BA4", fontSize: "13px" }}>{entry.period}</span>
              </div>
              <p style={{ color: "#00A8FC", fontSize: "14px", marginTop: "2px" }}>
                {entry.company}
              </p>
              <p style={{ color: "#DBDEE1", fontSize: "14px", marginTop: "8px", lineHeight: 1.6 }}>
                {entry.description}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}