import { useState } from "react";
import {
  Users,
  ClipboardList,
  ShoppingCart,
  ChefHat,
  Container,
  Package,
  Truck,
  UtensilsCrossed,
  ArrowLeftRight,
  Droplets,
  RefreshCw,
  ChevronRight,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const flowIcons = {
  0: Users,
  1: ClipboardList,
  2: ShoppingCart,
  3: ChefHat,
  4: Container,
  5: Package,
  6: Truck,
  7: UtensilsCrossed,
  8: ArrowLeftRight,
  9: Droplets,
  10: RefreshCw,
};

const flowColors = [
  "#00D4FF",
  "#00FF88",
  "#FFB800",
  "#FF6B35",
  "#A855F7",
  "#F43F5E",
  "#3B82F6",
  "#10B981",
  "#F97316",
  "#06B6D4",
  "#EC4899",
];

export default function FlowChart({ flows, onNodeClick }) {
  const [hoveredNode, setHoveredNode] = useState(null);
  const { theme, colors } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="mb-12 overflow-hidden">
      {/* Title */}
      <div className="text-center mb-8">
        {/* <h2
          className="text-2xl font-black mb-2"
          style={{
            color: colors.text.primary,
            textShadow: isDark
              ? "0 0 30px rgba(0,212,255,0.3)"
              : "0 0 30px rgba(195,0,12,0.2)",
          }}
        >
          FLOW DIAGRAM
        </h2> */}
        {/* <p className="text-sm font-mono" style={{ color: colors.text.muted }}>
          End-to-End Process Overview
        </p> */}
      </div>

      {/* Desktop View - Horizontal Flow */}
      <div className="hidden lg:block relative">
        <div className="relative h-64 flex items-center justify-between px-8">
          {/* Connection Line */}
          <div
            className="absolute top-1/2 left-8 right-8 h-0.5 -translate-y-1/2"
            style={{
              background: `linear-gradient(90deg, ${flowColors.join(", ")})`,
              opacity: 0.3,
            }}
          />

          {/* Nodes */}
          {flows.map((flow, index) => {
            const Icon = flowIcons[flow.id];
            const isHovered = hoveredNode === flow.id;

            return (
              <div
                key={flow.id}
                className="relative group cursor-pointer"
                onMouseEnter={() => setHoveredNode(flow.id)}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => onNodeClick && onNodeClick(flow)}
                style={{
                  animation: `fadeInUp 0.5s ease ${index * 0.1}s both`,
                }}
              >
                {/* Node Circle */}
                <div
                  className="w-20 h-20 rounded-full border-2 flex items-center justify-center relative z-10 transition-all duration-300"
                  style={{
                    borderColor: flow.color,
                    background: isHovered
                      ? `linear-gradient(135deg, ${flow.color}30, ${flow.color}10)`
                      : `linear-gradient(135deg, ${flow.color}15, transparent)`,
                    boxShadow: isHovered
                      ? `0 0 30px ${flow.color}60, 0 0 60px ${flow.color}30`
                      : `0 0 15px ${flow.color}20`,
                    transform: isHovered ? "scale(1.15)" : "scale(1)",
                  }}
                >
                  <Icon
                    size={isHovered ? 36 : 32}
                    color={flow.color}
                    className="transition-all duration-300"
                    style={{
                      filter: isHovered
                        ? `drop-shadow(0 0 8px ${flow.color})`
                        : "none",
                    }}
                  />

                  {/* Pulse Ring on Hover */}
                  {isHovered && (
                    <div
                      className="absolute inset-0 rounded-full border-2 animate-ping"
                      style={{ borderColor: flow.color, opacity: 0.5 }}
                    />
                  )}
                </div>

                {/* Number Badge */}
                <div
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black z-20"
                  style={{
                    background: flow.color,
                    color: "#000",
                    boxShadow: `0 0 15px ${flow.color}80`,
                  }}
                >
                  {flow.id}
                </div>

                {/* Label */}
                <div
                  className={`absolute top-24 left-1/2 -translate-x-1/2 whitespace-nowrap transition-all duration-300 ${isHovered ? "opacity-100 translate-y-0" : "opacity-60 translate-y-2"}`}
                >
                  <div
                    className="text-xs font-bold text-center px-2 py-1 rounded"
                    style={{
                      color: flow.color,
                      background: isHovered ? `${flow.color}20` : "transparent",
                    }}
                  >
                    {flow.title.split(" ")[0]}
                  </div>
                  <div
                    className="text-[10px] text-center mt-1"
                    style={{ color: colors.text.muted }}
                  >
                    {flow.details.length} steps
                  </div>
                </div>

                {/* Arrow to Next */}
                {index < flows.length - 1 && (
                  <div
                    className="absolute top-1/2 -translate-y-1/2 left-[calc(100%+0.5rem)] w-8 flex items-center justify-center"
                    style={{
                      animation: `slideRight 1s ease-in-out ${index * 0.1}s infinite`,
                    }}
                  >
                    <ChevronRight
                      size={20}
                      color={flowColors[index + 1]}
                      className="opacity-60"
                    />
                  </div>
                )}

                {/* Feedback Loop Arrow (from 10 to 1) */}
                {flow.id === 10 && (
                  <div className="absolute -bottom-12 left-0 right-0">
                    <svg width="100%" height="40" className="opacity-50">
                      <defs>
                        <marker
                          id="arrowhead-feedback"
                          markerWidth="10"
                          markerHeight="10"
                          refX="9"
                          refY="3"
                          orient="auto"
                        >
                          <polygon points="0 0, 10 3, 0 6" fill={flow.color} />
                        </marker>
                      </defs>
                      <path
                        d="M 40 0 Q 40 20, 10 30"
                        stroke={flow.color}
                        strokeWidth="2"
                        fill="none"
                        strokeDasharray="5,5"
                        markerEnd="url(#arrowhead-feedback)"
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from="10"
                          to="0"
                          dur="1s"
                          repeatCount="indefinite"
                        />
                      </path>
                    </svg>
                    {/* <div
                      className="text-[10px] font-mono text-center !mt-1"
                      style={{ color: flow.color }}
                    >
                      LOOP BACK
                    </div> */}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Legend Chips */}
        {/* <div className="flex flex-wrap justify-center gap-2 mt-20">
          {[
            { label: "Input", range: "0" },
            { label: "Planning", range: "1" },
            { label: "Procurement", range: "2" },
            { label: "Production", range: "3-5" },
            { label: "Distribution", range: "6-7" },
            { label: "Return", range: "8-9" },
            { label: "Feedback", range: "10" },
          ].map((phase, i) => (
            <div
              key={i}
              className="px-3 py-1 rounded-full border text-xs font-mono"
              style={{
                borderColor: `${flowColors[i]}40`,
                background: `${flowColors[i]}10`,
                color: flowColors[i],
              }}
            >
              {phase.label} ({phase.range})
            </div>
          ))}
        </div> */}
      </div>

      {/* Mobile View - Vertical Flow */}
      <div className="lg:hidden">
        <div className="relative space-y-6 px-4">
          {flows.map((flow, index) => {
            const Icon = flowIcons[flow.id];
            const isHovered = hoveredNode === flow.id;

            return (
              <div key={flow.id}>
                <div
                  className="flex items-center gap-4 cursor-pointer"
                  onClick={() => onNodeClick && onNodeClick(flow)}
                  onTouchStart={() => setHoveredNode(flow.id)}
                  onTouchEnd={() => setHoveredNode(null)}
                  style={{
                    animation: `fadeInLeft 0.5s ease ${index * 0.1}s both`,
                  }}
                >
                  {/* Node Circle */}
                  <div
                    className="shrink-0 w-16 h-16 rounded-full border-2 flex items-center justify-center relative transition-all duration-300"
                    style={{
                      borderColor: flow.color,
                      background: `linear-gradient(135deg, ${flow.color}20, ${flow.color}08)`,
                      boxShadow: `0 0 20px ${flow.color}30`,
                    }}
                  >
                    <Icon size={28} color={flow.color} />

                    {/* Number Badge */}
                    <div
                      className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-black"
                      style={{
                        background: flow.color,
                        color: "#000",
                      }}
                    >
                      {flow.id}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <div
                      className="font-bold text-sm"
                      style={{ color: flow.color }}
                    >
                      {flow.title}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: colors.text.muted }}
                    >
                      {flow.subtitle}
                    </div>
                    <div
                      className="text-[10px] mt-1"
                      style={{ color: colors.text.muted }}
                    >
                      {flow.details.length} steps
                    </div>
                  </div>

                  <ChevronRight
                    size={20}
                    color={flow.color}
                    className="opacity-50"
                  />
                </div>

                {/* Connector Line */}
                {index < flows.length - 1 && (
                  <div
                    className="ml-8 h-6 w-0.5"
                    style={{
                      background: `linear-gradient(180deg, ${flow.color}, ${flowColors[index + 1]})`,
                      opacity: 0.3,
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideRight {
          0%,
          100% {
            transform: translateX(0) translateY(-50%);
            opacity: 0.4;
          }
          50% {
            transform: translateX(8px) translateY(-50%);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
