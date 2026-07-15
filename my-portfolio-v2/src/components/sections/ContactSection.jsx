export default function ContactSection() {
  return (
    <section id="contact" style={{ maxWidth: "680px", margin: "0 auto", padding: "5rem 1.5rem", textAlign: "center" }}>
      <p style={{ color: "white", fontSize: "20px", marginBottom: "20px" }}>
        Hey, you scrolled this far — let's talk.
      </p>
      <a href="mailto:you@email.com" style={{ background: "#5865F2", color: "white", padding: "10px 22px", borderRadius: "6px", fontSize: "14px", textDecoration: "none" }}>
        Get in touch
      </a>
    </section>
  );
}