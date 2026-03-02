export default function Button({
  children,
  onClick,
  color,
  disabled = false,
  variant = "primary",
  className = "",
}) {
  const getStyles = () => {
    if (variant === "close") {
      return {
        borderColor: `${color}40`,
        color: color,
        background: `${color}10`,
      };
    }
    return {
      borderColor: `${color}40`,
      color: color,
      background: `${color}10`,
    };
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-xl text-sm font-bold border transition-all duration-200 disabled:opacity-20 hover:scale-105 ${className}`}
      style={getStyles()}
    >
      {children}
    </button>
  );
}
