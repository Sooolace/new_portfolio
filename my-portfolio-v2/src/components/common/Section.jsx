export default function Section({ label, title, textAlign = "left", children }) {
  return (
    <section style={{ width: "100%", maxWidth: "680px", margin: "0", padding: "0 0 4rem", boxSizing: "border-box" }}>
      {label && (
        <p style={{ 
          color: "#949BA4", 
          fontSize: "12px", 
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: "6px", 
          textAlign 
        }}>
          {label}
        </p>
      )}
      {title && (
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "28px", justifyContent: textAlign === "center" ? "center" : "flex-start" }}>
          <span style={{ width: "3px", height: "20px", background: "#5865F2", borderRadius: "2px" }} />
          <h2 style={{ color: "white", fontSize: "22px", fontWeight: 600, textAlign, margin: 0 }}>
            {title}
          </h2>
        </div>
      )}
      {children}
    </section>
  );
}