import { Label } from "../atoms/Text";

export default function VisualBox({ visual, color, className = "" }) {
  return (
    <div
      className={`rounded-2xl overflow-hidden border flex items-center justify-center ${className}`}
      style={{
        borderColor: `${color}30`,
        background: `${color}05`,
        minHeight: 320,
      }}
    >
      <div className="w-full h-96 p-3">{visual}</div>
    </div>
  );
}
