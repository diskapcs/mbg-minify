import { useTheme } from "../../context/ThemeContext";

export default function KeyPointItem({ point, index, color }) {
  const { colors } = useTheme();

  return (
    <div
      className="flex items-start gap-3 text-sm"
      style={{ color: colors.text.secondary }}
    >
      <span
        className="mt-0.5 w-5 h-5 shrink-0 rounded-md flex items-center justify-center text-xs font-bold"
        style={{ background: `${color}25`, color: color }}
      >
        {index + 1}
      </span>
      {point}
    </div>
  );
}
