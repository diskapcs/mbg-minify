import { ChevronRight } from "lucide-react";
import Icon from "../atoms/Icon";
import { useTheme } from "../../context/ThemeContext";

export default function FlowCard({ flow, onClick, hovered, onHover }) {
  const { theme, colors } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className="relative cursor-pointer rounded-2xl border transition-all duration-500 select-none group"
      style={{
        borderColor: hovered ? flow.color : `${flow.color}40`,
        background: hovered
          ? `linear-gradient(135deg, ${flow.color}18 0%, ${colors.bg.primary} 100%)`
          : `linear-gradient(135deg, ${flow.color}08 0%, ${colors.bg.primary} 100%)`,
        boxShadow: hovered
          ? `0 0 40px ${flow.color}30, 0 0 80px ${flow.color}10`
          : "none",
        transform: hovered ? "translateY(-4px) scale(1.01)" : "none",
      }}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onClick={onClick}
    >
      {/* Glow top edge */}
      <div
        className="absolute top-0 left-8 right-8 h-px rounded-full opacity-60"
        style={{
          background: `linear-gradient(90deg, transparent, ${flow.color}, transparent)`,
        }}
      />

      <div className="flex items-center gap-5 p-5">
        {/* Number badge */}
        <div
          className="shrink-0 w-14 h-14 rounded-xl flex items-center justify-center font-black text-2xl border"
          style={{
            borderColor: `${flow.color}50`,
            background: `${flow.color}12`,
            color: flow.color,
            fontFamily: "'Courier New', monospace",
            textShadow: `0 0 20px ${flow.color}`,
          }}
        >
          {flow.id}
        </div>

        {/* Icon */}
        <Icon>{flow.icon}</Icon>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <div
            className="text-xs font-bold tracking-widest mb-1 opacity-60"
            style={{
              color: flow.color,
              fontFamily: "'Courier New', monospace",
            }}
          >
            FLOW {flow.id}
          </div>
          <div
            className="font-bold text-lg leading-tight tracking-wide"
            style={{ color: colors.text.primary }}
          >
            {flow.title}
          </div>
          <div
            className="text-sm mt-0.5 opacity-60"
            style={{ color: flow.color }}
          >
            {flow.subtitle}
          </div>
        </div>

        {/* Detail count + arrow */}
        <div className="shrink-0 flex flex-col items-end gap-2">
          <div
            className="text-xs px-2 py-1 rounded-full border font-mono"
            style={{
              borderColor: `${flow.color}40`,
              color: flow.color,
              background: `${flow.color}10`,
            }}
          >
            {flow.details.length} sub-flow
          </div>
          <div
            className="transition-transform duration-300 group-hover:translate-x-1"
            style={{ color: flow.color }}
          >
            <ChevronRight size={24} />
          </div>
        </div>
      </div>

      {/* Bottom pulse bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px rounded-full"
        style={{
          background: hovered
            ? `linear-gradient(90deg, transparent, ${flow.color}80, transparent)`
            : "transparent",
        }}
      />
    </div>
  );
}
