export default function Badge({ children, color, className = "" }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-mono tracking-widest ${className}`}
      style={{
        borderColor: `${color}30`,
        color: color,
        background: `${color}08`,
      }}
    >
      {children}
    </div>
  );
}
