// src/components/common/GlassCard.jsx
export default function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`backdrop-blur-md bg-white/[0.03] border border-white/10 rounded-xl ${className}`}
    >
      {children}
    </div>
  );
}