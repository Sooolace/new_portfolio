// src/pages/HomePage.jsx
import HeroSidebar from "../components/sections/HeroSidebar";
import ExperienceSection from "../components/sections/ExperienceSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import AboutSection from "../components/sections/AboutSection";
import ContactSection from "../components/sections/ContactSection";
import ActivitySection from "../components/sections/ActivitySection";

export default function HomePage() {
  return (
    <div
      className="home-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(280px, 360px) minmax(0, 1fr)",
        columnGap: "clamp(1rem, 2vw, 2rem)",
        maxWidth: "1120px",
        margin: "0 auto",
        alignItems: "start",
      }}
    >
      <HeroSidebar />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          minWidth: 0,
          padding: "2.5rem 2rem 0",
          boxSizing: "border-box",
        }}
      >
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <ActivitySection />
        <ContactSection />
      </div>
    </div>
  );
}