// src/components/sections/AboutSection.jsx
import { useState, useRef, useEffect } from "react";
import Section from "../common/Section";

const techIconMap = {
  React: { slug: "react", color: "61DAFB" },
  "Vue.js": { slug: "vuedotjs", color: "4FC08D" },
  JavaScript: { slug: "javascript", color: "F7DF1E" },
  TypeScript: { slug: "typescript", color: "3178C6" },
  "Tailwind CSS": { slug: "tailwindcss", color: "38BDF8" },
  "Node.js": { slug: "nodedotjs", color: "5FA04E" },
  Express: { slug: "express", color: "FFFFFF" },
  PHP: { slug: "php", color: "777BB4" },
  Laravel: { slug: "laravel", color: "FF2D20" },
  PostgreSQL: { slug: "postgresql", color: "4169E1" },
  MySQL: { slug: "mysql", color: "4479A1" },
  phpMyAdmin: { slug: "phpmyadmin", color: "6C78AF" },
  Figma: { slug: "figma", color: "F24E1E" },
  Photoshop: { slug: "adobephotoshop", color: "31A8FF" },
  Canva: { slug: "canva", color: "00C4CC" },
};

const stacks = [
  { 
    title: "Frontend", 
    items: ["React", "Vue.js", "JavaScript", "TypeScript", "Tailwind CSS"], 
    Decoration: FrontendDecoration 
  },
  { 
    title: "Backend", 
    items: ["Node.js", "Express", "PHP", "Laravel"], 
    Decoration: BackendDecoration 
  },
  { 
    title: "Database", 
    items: ["PostgreSQL", "MySQL", "phpMyAdmin"], 
    Decoration: DatabaseDecoration 
  },
  { 
    title: "UI/UX Tools", 
    items: ["Figma", "Photoshop", "Canva"], 
    Decoration: DesignDecoration 
  },
];

function TechIcon({ name }) {
  const [hovered, setHovered] = useState(false);
  const info = techIconMap[name];

  return (
    <div
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "10px",
          background: hovered ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.05)",
          border: hovered ? "1px solid rgba(88,101,242,0.4)" : "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: hovered ? "translateY(-3px)" : "translateY(0)",
          transition: "all 0.2s ease",
          cursor: "default",
        }}
      >
        {info && (
          <img
            src={`https://cdn.simpleicons.org/${info.slug}/${info.color}`}
            alt={name}
            style={{ width: "18px", height: "18px" }}
          />
        )}
      </div>

      <div
        className="app-tooltip"
        style={{
          transform: hovered ? "translateX(-50%) translateY(0)" : "translateX(-50%) translateY(4px)",
          opacity: hovered ? 1 : 0,
        }}
      >
        {name}
        <div className="app-tooltip-arrow" />
      </div>
    </div>
  );
}

// Frontend: orbiting atom-like rings (nods to React/component architecture)
function FrontendDecoration() {
  return (
    <svg
      viewBox="0 0 400 200"
      style={{ position: "absolute", top: 0, right: 0, width: "70%", height: "100%", opacity: 0.7, pointerEvents: "none" }}
      preserveAspectRatio="xMaxYMid slice"
    >
      <g transform="translate(340,90)">
        <ellipse cx="0" cy="0" rx="65" ry="24" fill="none" stroke="rgba(97,218,251,0.5)" strokeWidth="1.5" />
        <ellipse cx="0" cy="0" rx="65" ry="24" fill="none" stroke="rgba(88,101,242,0.4)" strokeWidth="1.5" transform="rotate(60)" />
        <ellipse cx="0" cy="0" rx="65" ry="24" fill="none" stroke="rgba(168,85,247,0.4)" strokeWidth="1.5" transform="rotate(120)" />
        <circle cx="0" cy="0" r="5" fill="#61DAFB" opacity="0.9" />
        <circle cx="65" cy="0" r="3" fill="#5865F2" opacity="0.8" />
        <circle cx="-45" cy="18" r="3" fill="#A855F7" opacity="0.8" />
        <circle cx="25" cy="-22" r="3" fill="#61DAFB" opacity="0.7" />
        <circle cx="-25" cy="-22" r="2.5" fill="#8B93FF" opacity="0.6" />
        <circle cx="45" cy="18" r="2.5" fill="#A855F7" opacity="0.6" />
      </g>
      {/* scattered code brackets */}
      <text x="30" y="35" fill="rgba(97,218,251,0.4)" fontSize="22" fontFamily="monospace" fontWeight="bold">{"</>"}</text>
      <text x="50" y="55" fill="rgba(88,101,242,0.3)" fontSize="14" fontFamily="monospace">{"{}"}</text>
      <path d="M 20 150 L 20 175 L 50 175" fill="none" stroke="rgba(88,101,242,0.35)" strokeWidth="1.5" />
      <circle cx="20" cy="150" r="3" fill="rgba(97,218,251,0.6)" />
      <path d="M 380 180 L 380 160 L 360 140" fill="none" stroke="rgba(168,85,247,0.3)" strokeWidth="1.5" />
      <circle cx="360" cy="140" r="2.5" fill="rgba(168,85,247,0.5)" />
    </svg>
  );
}

// Backend: server rack lines + connection nodes
function BackendDecoration() {
  return (
    <svg
      viewBox="0 0 400 200"
      style={{ position: "absolute", top: 0, right: 0, width: "70%", height: "100%", opacity: 0.7, pointerEvents: "none" }}
      preserveAspectRatio="xMaxYMid slice"
    >
      {/* server rack stack */}
      <g transform="translate(300,40)">
        {[0, 24, 48, 72].map((y, i) => (
          <g key={i}>
            <rect x="0" y={y} width="80" height="18" rx="4" fill="none" stroke="rgba(95,164,78,0.5)" strokeWidth="1.5" />
            <circle cx="10" cy={y + 9} r="3" fill={i === 1 ? "#5FA04E" : "rgba(95,164,78,0.6)"} />
            <line x1="20" y1={y + 9} x2="70" y2={y + 9} stroke="rgba(95,164,78,0.3)" strokeWidth="1.5" strokeDasharray="3 3" />
            {i < 3 && (
              <line x1="40" y1={y + 18} x2="40" y2={y + 24} stroke="rgba(95,164,78,0.3)" strokeWidth="1" />
            )}
          </g>
        ))}
      </g>
      {/* connecting data lines */}
      <path d="M 20 20 L 20 60 L 60 90 L 60 130" fill="none" stroke="rgba(88,101,242,0.35)" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="3" fill="rgba(88,101,242,0.5)" />
      <circle cx="60" cy="90" r="2.5" fill="rgba(88,101,242,0.4)" />
      <path d="M 340 160 L 370 160 L 390 180" fill="none" stroke="rgba(95,164,78,0.4)" strokeWidth="1.5" />
      <circle cx="390" cy="180" r="3" fill="#5FA04E" opacity="0.6" />
      <text x="230" y="175" fill="rgba(95,164,78,0.55)" fontSize="11" fontFamily="monospace" fontWeight="bold">api-call</text>
      {/* data nodes */}
      <circle cx="280" cy="30" r="2.5" fill="rgba(88,101,242,0.4)" />
      <circle cx="260" cy="50" r="2" fill="rgba(95,164,78,0.4)" />
      <line x1="280" y1="30" x2="260" y2="50" stroke="rgba(88,101,242,0.25)" strokeWidth="1" />
    </svg>
  );
}

// Database: cylinder/table stack + grid
function DatabaseDecoration() {
  return (
    <svg
      viewBox="0 0 400 200"
      style={{ position: "absolute", top: 0, right: 0, width: "70%", height: "100%", opacity: 0.7, pointerEvents: "none" }}
      preserveAspectRatio="xMaxYMid slice"
    >
      {/* db cylinder */}
      <g transform="translate(330,90)">
        <ellipse cx="0" cy="-40" rx="38" ry="11" fill="none" stroke="rgba(65,105,225,0.5)" strokeWidth="1.5" />
        <path d="M -38 -40 L -38 40" stroke="rgba(65,105,225,0.45)" strokeWidth="1.5" />
        <path d="M 38 -40 L 38 40" stroke="rgba(65,105,225,0.45)" strokeWidth="1.5" />
        <ellipse cx="0" cy="0" rx="38" ry="11" fill="none" stroke="rgba(65,105,225,0.4)" strokeWidth="1.5" />
        <ellipse cx="0" cy="40" rx="38" ry="11" fill="none" stroke="rgba(65,105,225,0.5)" strokeWidth="1.5" />
        {/* inner data rows */}
        <line x1="-30" y1="-20" x2="30" y2="-20" stroke="rgba(65,105,225,0.25)" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="-30" y1="0" x2="30" y2="0" stroke="rgba(65,105,225,0.25)" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="-30" y1="20" x2="30" y2="20" stroke="rgba(65,105,225,0.25)" strokeWidth="1" strokeDasharray="2 2" />
      </g>
      {/* grid/table pattern */}
      <g transform="translate(40,130)" opacity="0.45">
        <rect x="0" y="0" width="70" height="42" fill="none" stroke="rgba(88,101,242,0.4)" strokeWidth="1.5" />
        <line x1="23" y1="0" x2="23" y2="42" stroke="rgba(88,101,242,0.35)" strokeWidth="1.5" />
        <line x1="46" y1="0" x2="46" y2="42" stroke="rgba(88,101,242,0.35)" strokeWidth="1.5" />
        <line x1="0" y1="14" x2="70" y2="14" stroke="rgba(88,101,242,0.35)" strokeWidth="1.5" />
        <line x1="0" y1="28" x2="70" y2="28" stroke="rgba(88,101,242,0.35)" strokeWidth="1.5" />
        {/* corner dots */}
        <circle cx="0" cy="0" r="2" fill="rgba(65,105,225,0.5)" />
        <circle cx="70" cy="0" r="2" fill="rgba(65,105,225,0.5)" />
        <circle cx="0" cy="42" r="2" fill="rgba(65,105,225,0.5)" />
        <circle cx="70" cy="42" r="2" fill="rgba(65,105,225,0.5)" />
      </g>
      <text x="240" y="30" fill="rgba(65,105,225,0.55)" fontSize="11" fontFamily="monospace" fontWeight="bold">SELECT *</text>
      <path d="M 120 175 L 180 175" stroke="rgba(65,105,225,0.3)" strokeWidth="1" />
      <circle cx="120" cy="175" r="2" fill="rgba(65,105,225,0.4)" />
    </svg>
  );
}

// UI/UX: pen tool anchor points + color swatch shapes
function DesignDecoration() {
  return (
    <svg
      viewBox="0 0 400 200"
      style={{ position: "absolute", top: 0, right: 0, width: "70%", height: "100%", opacity: 0.7, pointerEvents: "none" }}
      preserveAspectRatio="xMaxYMid slice"
    >
      {/* bezier pen path with anchor points */}
      <path
        d="M 240 140 C 270 100, 310 170, 350 80"
        fill="none"
        stroke="rgba(242,78,30,0.5)"
        strokeWidth="2"
      />
      <circle cx="240" cy="140" r="4" fill="none" stroke="#F24E1E" strokeWidth="2" opacity="0.8" />
      <circle cx="350" cy="80" r="4" fill="none" stroke="#F24E1E" strokeWidth="2" opacity="0.8" />
      <circle cx="295" cy="130" r="3" fill="#A855F7" opacity="0.7" />
      <circle cx="320" cy="160" r="2.5" fill="#F24E1E" opacity="0.5" />
      {/* control handles */}
      <line x1="240" y1="140" x2="260" y2="110" stroke="rgba(242,78,30,0.3)" strokeWidth="1" strokeDasharray="2 2" />
      <line x1="350" y1="80" x2="330" y2="100" stroke="rgba(242,78,30,0.3)" strokeWidth="1" strokeDasharray="2 2" />

      {/* color swatch circles */}
      <circle cx="40" cy="30" r="12" fill="none" stroke="rgba(0,196,204,0.5)" strokeWidth="1.5" />
      <circle cx="65" cy="30" r="12" fill="none" stroke="rgba(242,78,30,0.45)" strokeWidth="1.5" />
      <circle cx="52" cy="50" r="12" fill="none" stroke="rgba(49,168,255,0.45)" strokeWidth="1.5" />
      {/* fill color indicators */}
      <circle cx="40" cy="30" r="6" fill="rgba(0,196,204,0.2)" />
      <circle cx="65" cy="30" r="6" fill="rgba(242,78,30,0.2)" />
      <circle cx="52" cy="50" r="6" fill="rgba(49,168,255,0.2)" />

      {/* ruler ticks */}
      <line x1="20" y1="170" x2="130" y2="170" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      {[20, 40, 60, 80, 100, 120].map((x) => (
        <line key={x} x1={x} y1="165" x2={x} y2="175" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
      ))}
      <text x="50" y="190" fill="rgba(255,255,255,0.2)" fontSize="8" fontFamily="monospace">0  20  40  60  80  100  120</text>
      
      {/* layer icon */}
      <rect x="340" y="150" width="30" height="20" rx="2" fill="none" stroke="rgba(168,85,247,0.3)" strokeWidth="1" />
      <rect x="345" y="147" width="20" height="14" rx="2" fill="none" stroke="rgba(168,85,247,0.25)" strokeWidth="1" />
    </svg>
  );
}

function TechCarousel() {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const animationRef = useRef(null);
  const scrollPosition = useRef(0);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartScroll = useRef(0);
  const dragMoved = useRef(false);
  const isPaused = useRef(false);

  // Create doubled array for infinite loop
  const doubledStacks = [...stacks, ...stacks, ...stacks];

  const getCardWidth = () => {
    const container = containerRef.current;
    if (!container) return 0;
    const firstCard = container.querySelector('.carousel-card');
    if (!firstCard) return 0;
    return firstCard.offsetWidth + 16; // width + gap
  };

  const getTotalWidth = () => {
    return getCardWidth() * stacks.length;
  };

  const animate = () => {
    const container = containerRef.current;
    if (!container) return;

    // Only animate if not dragging and not paused
    if (!isDragging.current && !isPaused.current) {
      // Adjust speed based on hover state
      const speed = isHovered ? 0.15 : 0.5; // pixels per frame
      
      // Scroll right
      scrollPosition.current += speed;
      
      const totalWidth = getTotalWidth();
      
      // Reset to beginning when we've scrolled past one full set
      if (scrollPosition.current >= totalWidth) {
        scrollPosition.current -= totalWidth;
      }
      
      // Apply scroll
      container.scrollLeft = scrollPosition.current;
    }
    
    animationRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    // Start animation
    animationRef.current = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle hover - just changes speed, doesn't reset position
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // Mouse drag to scroll manually
  const handleMouseDown = (e) => {
    const container = containerRef.current;
    if (!container) return;
    
    isDragging.current = true;
    dragMoved.current = false;
    dragStartX.current = e.pageX;
    dragStartScroll.current = container.scrollLeft;
    isPaused.current = true; // Pause auto-scroll
    container.style.cursor = "grabbing";
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    const container = containerRef.current;
    if (!container) return;
    
    const delta = e.pageX - dragStartX.current;
    if (Math.abs(delta) > 4) dragMoved.current = true;
    
    const newScroll = dragStartScroll.current - delta;
    container.scrollLeft = newScroll;
    scrollPosition.current = newScroll;
  };

  const handleMouseUp = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    isPaused.current = false; // Resume auto-scroll
    const container = containerRef.current;
    if (container) {
      container.style.cursor = "default";
    }
  };

  const handleMouseLeaveContainer = () => {
    // If mouse leaves container while dragging, clean up
    if (isDragging.current) {
      isDragging.current = false;
      isPaused.current = false;
      const container = containerRef.current;
      if (container) {
        container.style.cursor = "default";
      }
    }
  };

  return (
    <div 
      style={{ marginTop: "28px", position: "relative" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeaveContainer}
        style={{
          display: "flex",
          gap: "16px",
          overflowX: "hidden",
          paddingBottom: "6px",
          paddingLeft: "12%",
          paddingRight: "12%",
          scrollbarWidth: "none",
          userSelect: "none",
          position: "relative",
          cursor: "default",
        }}
        className="tech-carousel-track"
      >
        {doubledStacks.map((stack, index) => {
          const Decoration = stack.Decoration;
          return (
            <div
              key={`${stack.title}-${index}`}
              className="carousel-card"
              style={{
                flex: "0 0 76%",
                scrollSnapAlign: "center",
                background: "rgba(255,255,255,0.055)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
                padding: "20px 22px",
                transform: "scale(0.95)",
                opacity: 0.85,
                transition: "all 0.3s ease",
                cursor: "default",
                minWidth: "300px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {Decoration && <Decoration />}

              <div style={{ position: "relative", zIndex: 1 }}>
                <h3 style={{ color: "white", fontSize: "14px", fontWeight: 600, margin: "0 0 14px", textAlign: "left" }}>
                  {stack.title}
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {stack.items.map((name) => (
                    <TechIcon key={name} name={name} />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Gradient overlays for smooth fade effect */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "60px",
          height: "100%",
          background: "linear-gradient(to right, #0d0d0f, transparent)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "60px",
          height: "100%",
          background: "linear-gradient(to left, #0d0d0f, transparent)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      <style>{`
        .tech-carousel-track::-webkit-scrollbar { display: none; }
        .carousel-card {
          transition: all 0.3s ease;
        }
        .carousel-card:hover {
          transform: scale(1) !important;
          opacity: 1 !important;
          background: rgba(255,255,255,0.075) !important;
          border-color: rgba(88,101,242,0.35) !important;
        }
      `}</style>
    </div>
  );
}

export default function AboutSection() {
  return (
    <Section title="Short Profile" textAlign="left">
      <p style={{ color: "#DBDEE1", fontSize: "14px", lineHeight: 1.7, marginTop: "10px", textAlign: "left" }}>
        I create websites and applications with a focus on clean, user-friendly interfaces,
        reusable components, and efficient frontend logic. I enjoy turning ideas into working
        digital products.
      </p>

      <TechCarousel />
    </Section>
  );
}