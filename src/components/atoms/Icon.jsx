export default function Icon({ children, size = "w-16 h-16", className = "" }) {
  return (
    <div
      className={`shrink-0 ${size} transition-transform duration-300 group-hover:scale-110 ${className}`}
    >
      {children}
    </div>
  );
}
