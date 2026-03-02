import { RotateCw } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function Legend() {
  const { theme, colors } = useTheme();
  const isDark = theme === "dark";

  const loops = [
    "0 → 1 → 2 → 3 → 4",
    "4 → 5 → 6 → 7",
    "7 → 8 → 9 → 4",
    "7 → 10 → 1",
  ];

  return (
    <>
      <div
        className="mt-10 p-5 rounded-2xl border text-center transition-colors duration-300"
        style={{
          borderColor: colors.border,
          background: isDark ? "#ffffff04" : "rgba(195,0,12,0.04)",
        }}
      >
        <div
          className="text-xs font-mono tracking-widest mb-3 flex items-center justify-center gap-2"
          style={{ color: colors.text.muted }}
        >
          <RotateCw size={16} />
          CYCLE LOOP
        </div>
        <div className="flex flex-wrap justify-center gap-2 text-xs font-mono">
          {loops.map((loop, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-full border transition-colors duration-300"
              style={{
                borderColor: colors.border,
                background: isDark ? "#ffffff05" : "rgba(195,0,12,0.03)",
                color: colors.text.muted,
              }}
            >
              {loop}
            </span>
          ))}
        </div>
      </div>

      <div
        className="text-center mt-6 text-xs font-mono"
        style={{ color: colors.text.muted }}
      >
        MBG SYSTEM © 2026
      </div>
    </>
  );
}
