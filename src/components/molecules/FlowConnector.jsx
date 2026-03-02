import { ChevronDown } from "lucide-react";

export default function FlowConnector({ color }) {
  return (
    <div
      className="flex flex-col items-center py-1 z-10"
      style={{ minWidth: 32 }}
    >
      <div className="w-0.5 h-6 opacity-60" style={{ background: color }} />
      <ChevronDown size={20} color={color} className="opacity-70" />
    </div>
  );
}
