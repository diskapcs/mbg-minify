import { useTheme } from "../../context/ThemeContext";

export function Title({ children, color, className = "" }) {
  const { colors } = useTheme();

  return (
    <h1
      className={`text-4xl font-black mb-3 tracking-tight leading-none ${className}`}
      style={{
        color: colors.text.primary,
        textShadow: `0 0 60px ${color}30`,
      }}
    >
      {children}
    </h1>
  );
}

export function Subtitle({ children, className = "" }) {
  const { colors } = useTheme();

  return (
    <p
      className={`text-sm tracking-widest font-light ${className}`}
      style={{ color: colors.text.muted }}
    >
      {children}
    </p>
  );
}

export function Label({ children, color, className = "" }) {
  return (
    <div
      className={`text-xs font-mono tracking-widest mb-1 opacity-60 ${className}`}
      style={{ color }}
    >
      {children}
    </div>
  );
}

export function Heading({ children, level = 2, color, className = "" }) {
  const { colors } = useTheme();
  const Tag = `h${level}`;
  const sizeClasses = {
    1: "text-4xl",
    2: "text-2xl",
    3: "text-xl",
  };

  return (
    <Tag
      className={`${sizeClasses[level]} font-black tracking-wide ${className}`}
      style={{
        color: colors.text.primary,
        textShadow: color ? `0 0 30px ${color}50` : undefined,
      }}
    >
      {children}
    </Tag>
  );
}
