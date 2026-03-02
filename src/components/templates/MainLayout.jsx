import { useTheme } from "../../context/ThemeContext";

export default function MainLayout({ children }) {
  const { theme, colors } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className="min-h-screen relative transition-colors duration-300"
      style={{
        background: isDark
          ? "linear-gradient(160deg, #060b14 0%, #0a0f1e 50%, #060b14 100%)"
          : "linear-gradient(160deg, #e6dfdf 0%, #ffffff 50%, #e6dfdf 100%)",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      {/* Background grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: isDark
            ? `linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
               linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)`
            : `linear-gradient(rgba(195,0,12,0.04) 1px, transparent 1px),
               linear-gradient(90deg, rgba(195,0,12,0.04) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Ambient glow blobs */}
      <div
        className="fixed top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none transition-opacity duration-300"
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(195,0,12,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="fixed bottom-0 right-1/4 w-96 h-96 rounded-full pointer-events-none transition-opacity duration-300"
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(195,0,12,0.05) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="relative z-10 mx-auto px-4 py-10">{children}</div>
    </div>
  );
}
