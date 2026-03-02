export function Title({ children, color, className = "" }) {
  return (
    <h1
      className={`text-4xl font-black text-white mb-3 tracking-tight leading-none ${className}`}
      style={{ textShadow: `0 0 60px ${color}30` }}
    >
      {children}
    </h1>
  );
}

export function Subtitle({ children, className = "" }) {
  return (
    <p
      className={`text-gray-400 text-sm tracking-widest font-light ${className}`}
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
  const Tag = `h${level}`;
  const sizeClasses = {
    1: "text-4xl",
    2: "text-2xl",
    3: "text-xl",
  };

  return (
    <Tag
      className={`${sizeClasses[level]} font-black text-white tracking-wide ${className}`}
      style={color ? { textShadow: `0 0 30px ${color}50` } : {}}
    >
      {children}
    </Tag>
  );
}
