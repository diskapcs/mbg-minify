import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full transition-all duration-300 border"
      style={{
        background: isDark
          ? "linear-gradient(135deg, #1a1f35 0%, #0f1419 100%)"
          : "linear-gradient(135deg, #FFE4E6 0%, #e6dfdf 100%)",
        borderColor: isDark ? "rgba(255,255,255,0.2)" : "rgba(195,0,12,0.3)",
        boxShadow: isDark
          ? "0 0 20px rgba(0,212,255,0.2), inset 0 2px 4px rgba(0,0,0,0.3)"
          : "0 0 20px rgba(195,0,12,0.15), inset 0 2px 4px rgba(195,0,12,0.1)",
      }}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {/* Toggle Circle */}
      <div
        className="absolute top-0.5 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300"
        style={{
          left: isDark ? "2px" : "calc(100% - 26px)",
          background: isDark
            ? "linear-gradient(135deg, #00D4FF 0%, #0099CC 100%)"
            : "linear-gradient(135deg, #C3000C 0%, #A00009 100%)",
          boxShadow: isDark
            ? "0 2px 8px rgba(0,212,255,0.5)"
            : "0 2px 8px rgba(195,0,12,0.5)",
        }}
      >
        {isDark ? (
          <Moon size={14} color="#0a0f1e" strokeWidth={2.5} />
        ) : (
          <Sun size={14} color="#e6dfdf" strokeWidth={2.5} />
        )}
      </div>

      {/* Icons on track */}
      <div className="absolute inset-0 flex items-center justify-between px-1.5 pointer-events-none">
        <Sun
          size={12}
          color={isDark ? "#6b7280" : "#C3000C"}
          strokeWidth={2}
          className="transition-opacity duration-300"
          style={{ opacity: isDark ? 0.3 : 0.6 }}
        />
        <Moon
          size={12}
          color={isDark ? "#00D4FF" : "#6b7280"}
          strokeWidth={2}
          className="transition-opacity duration-300"
          style={{ opacity: isDark ? 0.6 : 0.3 }}
        />
      </div>
    </button>
  );
}
