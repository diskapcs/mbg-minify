import { useTheme } from "../../context/ThemeContext";
import {
  PlayCircle,
  CheckCircle2,
  GitBranch,
  ArrowRight,
  RotateCw,
} from "lucide-react";

// Flowchart symbols as SVG components
const FlowStart = ({ color, label, theme }) => (
  <div className="flex flex-col items-center gap-2">
    <div
      className="px-6 py-3 rounded-full border-2 flex items-center justify-center min-w-35 transition-all duration-300"
      style={{
        borderColor: color,
        background:
          theme === "dark"
            ? `linear-gradient(135deg, ${color}15, ${color}05)`
            : `linear-gradient(135deg, ${color}10, transparent)`,
        boxShadow: `0 0 20px ${color}20`,
      }}
    >
      <PlayCircle size={16} color={color} className="mr-2" />
      <span className="font-bold text-sm" style={{ color }}>
        {label}
      </span>
    </div>
  </div>
);

const FlowEnd = ({ color, label, theme }) => (
  <div className="flex flex-col items-center gap-2">
    <div
      className="px-6 py-3 rounded-full border-2 flex items-center justify-center min-w-35 transition-all duration-300"
      style={{
        borderColor: color,
        background:
          theme === "dark"
            ? `linear-gradient(135deg, ${color}15, ${color}05)`
            : `linear-gradient(135deg, ${color}10, transparent)`,
        boxShadow: `0 0 20px ${color}20`,
      }}
    >
      <CheckCircle2 size={16} color={color} className="mr-2" />
      <span className="font-bold text-sm" style={{ color }}>
        {label}
      </span>
    </div>
  </div>
);

const FlowProcess = ({ color, label, id, theme }) => (
  <div className="flex flex-col items-center gap-2">
    <div
      className="px-4 py-3 rounded-lg border-2 flex items-center justify-center min-w-30 transition-all duration-300 hover:scale-105"
      style={{
        borderColor: color,
        background:
          theme === "dark"
            ? `linear-gradient(135deg, ${color}12, ${color}05)`
            : `linear-gradient(135deg, ${color}08, transparent)`,
        boxShadow: `0 0 15px ${color}15`,
      }}
    >
      <div className="flex items-center gap-2">
        <div
          className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-black"
          style={{
            background: color,
            color: "#000",
          }}
        >
          {id}
        </div>
        <span className="font-semibold text-xs text-center" style={{ color }}>
          {label}
        </span>
      </div>
    </div>
  </div>
);

const FlowDecision = ({ color, label, theme }) => (
  <div className="flex flex-col items-center gap-2 relative">
    <div className="relative w-32 h-32 flex items-center justify-center">
      <div
        className="absolute inset-0 rotate-45 border-2 rounded-lg transition-all duration-300"
        style={{
          borderColor: color,
          background:
            theme === "dark"
              ? `linear-gradient(135deg, ${color}18, ${color}08)`
              : `linear-gradient(135deg, ${color}12, transparent)`,
          boxShadow: `0 0 20px ${color}20`,
        }}
      />
      <div className="relative z-10 flex items-center gap-1">
        <GitBranch size={14} color={color} />
        <span
          className="font-bold text-xs text-center max-w-20"
          style={{ color }}
        >
          {label}
        </span>
      </div>
    </div>
  </div>
);

const FlowArrow = ({ color, label, vertical = false, curved = false }) => (
  <div
    className={`flex items-center justify-center ${vertical ? "flex-col py-2" : "px-2"}`}
  >
    {vertical ? (
      <div className="flex flex-col items-center gap-1">
        <div
          className="w-0.5 h-8"
          style={{
            background: `linear-gradient(180deg, ${color}, ${color}60)`,
          }}
        />
        <ArrowRight size={20} color={color} className="rotate-90 opacity-70" />
        {label && (
          <span
            className="text-[10px] font-mono px-2 py-0.5 rounded"
            style={{
              color: color,
              background: `${color}15`,
            }}
          >
            {label}
          </span>
        )}
      </div>
    ) : curved ? (
      <div className="relative w-20 h-12">
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <marker
              id={`arrowhead-${color.replace("#", "")}`}
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 10 3, 0 6" fill={color} />
            </marker>
          </defs>
          <path
            d="M 5 6 Q 40 6, 40 24 Q 40 42, 75 42"
            stroke={color}
            strokeWidth="2"
            fill="none"
            strokeDasharray="4,4"
            markerEnd={`url(#arrowhead-${color.replace("#", "")})`}
            opacity="0.6"
          />
        </svg>
        {label && (
          <span
            className="absolute top-0 left-1/2 -translate-x-1/2 text-[9px] font-mono px-1.5 py-0.5 rounded whitespace-nowrap"
            style={{
              color: color,
              background: `${color}15`,
            }}
          >
            {label}
          </span>
        )}
      </div>
    ) : (
      <div className="flex items-center gap-1">
        <div
          className="h-0.5 w-8"
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}60)`,
          }}
        />
        <ArrowRight size={20} color={color} className="opacity-70" />
        {label && (
          <span
            className="text-[10px] font-mono px-2 py-0.5 rounded ml-1"
            style={{
              color: color,
              background: `${color}15`,
            }}
          >
            {label}
          </span>
        )}
      </div>
    )}
  </div>
);

export default function DetailedFlowDiagram({ flows }) {
  const { theme, colors } = useTheme();
  const isDark = theme === "dark";

  // Get flow colors
  const getFlowColor = (id) => flows.find((f) => f.id === id)?.color || "#888";
  const getFlowTitle = (id) => {
    const flow = flows.find((f) => f.id === id);
    return flow ? flow.title.split(" ").slice(0, 2).join(" ") : `Flow ${id}`;
  };

  return (
    <div className="mb-12">
      {/* Title */}
      <div className="text-center mb-8">
        <h2
          className="text-2xl font-black mb-2"
          style={{
            color: colors.text.primary,
            textShadow: isDark
              ? "0 0 30px rgba(0,212,255,0.3)"
              : "0 0 30px rgba(195,0,12,0.2)",
          }}
        >
          DETAILED PROCESS FLOW
        </h2>
        <p className="text-sm font-mono" style={{ color: colors.text.muted }}>
          Complete Cycle with Decision Points & Loops
        </p>
      </div>

      {/* Desktop View */}
      <div className="hidden lg:block">
        <div
          className="p-8 rounded-3xl border transition-colors duration-300"
          style={{
            borderColor: colors.border,
            background: isDark
              ? "linear-gradient(135deg, rgba(0,212,255,0.03), rgba(168,85,247,0.03))"
              : "linear-gradient(135deg, rgba(195,0,12,0.03), rgba(195,0,12,0.01))",
          }}
        >
          {/* Main Flow Path 1: 0 → 1 → 2 → 3 → 4 */}
          <div className="mb-16">
            <div className="flex items-center justify-center flex-wrap gap-4 mb-4">
              <FlowStart color={getFlowColor(0)} label="START" theme={theme} />
              <FlowArrow color={getFlowColor(0)} />
              <FlowProcess
                id={0}
                color={getFlowColor(0)}
                label={getFlowTitle(0)}
                theme={theme}
              />
              <FlowArrow color={getFlowColor(1)} />
              <FlowProcess
                id={1}
                color={getFlowColor(1)}
                label={getFlowTitle(1)}
                theme={theme}
              />
              <FlowArrow color={getFlowColor(2)} />
              <FlowProcess
                id={2}
                color={getFlowColor(2)}
                label={getFlowTitle(2)}
                theme={theme}
              />
              <FlowArrow color={getFlowColor(3)} />
              <FlowProcess
                id={3}
                color={getFlowColor(3)}
                label={getFlowTitle(3)}
                theme={theme}
              />
              <FlowArrow color={getFlowColor(4)} />
              <FlowProcess
                id={4}
                color={getFlowColor(4)}
                label={getFlowTitle(4)}
                theme={theme}
              />
            </div>
            <div className="text-center">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-mono"
                style={{
                  background: `${getFlowColor(4)}15`,
                  color: getFlowColor(4),
                  border: `1px solid ${getFlowColor(4)}30`,
                }}
              >
                Path 1: Initial Process Chain
              </span>
            </div>
          </div>

          {/* Main Flow Path 2: 4 → 5 → 6 → 7 */}
          <div className="mb-16">
            <div className="flex items-center justify-center flex-wrap gap-4 mb-4">
              <FlowProcess
                id={4}
                color={getFlowColor(4)}
                label={getFlowTitle(4)}
                theme={theme}
              />
              <FlowArrow color={getFlowColor(5)} />
              <FlowProcess
                id={5}
                color={getFlowColor(5)}
                label={getFlowTitle(5)}
                theme={theme}
              />
              <FlowArrow color={getFlowColor(6)} />
              <FlowProcess
                id={6}
                color={getFlowColor(6)}
                label={getFlowTitle(6)}
                theme={theme}
              />
              <FlowArrow color={getFlowColor(7)} />
              <FlowProcess
                id={7}
                color={getFlowColor(7)}
                label={getFlowTitle(7)}
                theme={theme}
              />
            </div>
            <div className="text-center">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-mono"
                style={{
                  background: `${getFlowColor(7)}15`,
                  color: getFlowColor(7),
                  border: `1px solid ${getFlowColor(7)}30`,
                }}
              >
                Path 2: Continuation Process
              </span>
            </div>
          </div>

          {/* Decision Point at Flow 7 */}
          <div className="mb-16">
            <div className="flex items-center justify-center gap-8">
              <FlowDecision
                color={getFlowColor(7)}
                label="Decision Point"
                theme={theme}
              />
            </div>
            <div className="text-center mt-4">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-mono"
                style={{
                  background: `${getFlowColor(7)}15`,
                  color: getFlowColor(7),
                  border: `1px solid ${getFlowColor(7)}30`,
                }}
              >
                After Flow 7: Multiple Paths Available
              </span>
            </div>
          </div>

          {/* Branch Paths from Flow 7 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Path 3: Return Loop (7 → 8 → 9 → 4) */}
            <div
              className="p-6 rounded-2xl border"
              style={{
                borderColor: `${getFlowColor(8)}30`,
                background: isDark
                  ? `${getFlowColor(8)}05`
                  : `${getFlowColor(8)}03`,
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <RotateCw size={16} color={getFlowColor(8)} />
                <h3
                  className="text-sm font-bold"
                  style={{ color: getFlowColor(8) }}
                >
                  Return Loop Path
                </h3>
              </div>
              <div className="flex flex-col items-center gap-4">
                <FlowProcess
                  id={7}
                  color={getFlowColor(7)}
                  label={getFlowTitle(7)}
                  theme={theme}
                />
                <FlowArrow color={getFlowColor(8)} vertical label="Return" />
                <FlowProcess
                  id={8}
                  color={getFlowColor(8)}
                  label={getFlowTitle(8)}
                  theme={theme}
                />
                <FlowArrow color={getFlowColor(9)} vertical />
                <FlowProcess
                  id={9}
                  color={getFlowColor(9)}
                  label={getFlowTitle(9)}
                  theme={theme}
                />
                <FlowArrow color={getFlowColor(4)} vertical label="Loop Back" />
                <FlowProcess
                  id={4}
                  color={getFlowColor(4)}
                  label={getFlowTitle(4)}
                  theme={theme}
                />
              </div>
              <div className="text-center mt-4">
                <span
                  className="text-xs font-mono px-2 py-1 rounded"
                  style={{
                    background: `${getFlowColor(8)}15`,
                    color: getFlowColor(8),
                  }}
                >
                  7 → 8 → 9 → 4
                </span>
              </div>
            </div>

            {/* Path 4: Feedback Loop (7 → 10 → 1) */}
            <div
              className="p-6 rounded-2xl border"
              style={{
                borderColor: `${getFlowColor(10)}30`,
                background: isDark
                  ? `${getFlowColor(10)}05`
                  : `${getFlowColor(10)}03`,
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <RotateCw size={16} color={getFlowColor(10)} />
                <h3
                  className="text-sm font-bold"
                  style={{ color: getFlowColor(10) }}
                >
                  Improvement Loop Path
                </h3>
              </div>
              <div className="flex flex-col items-center gap-4">
                <FlowProcess
                  id={7}
                  color={getFlowColor(7)}
                  label={getFlowTitle(7)}
                  theme={theme}
                />
                <FlowArrow color={getFlowColor(10)} vertical label="Feedback" />
                <FlowProcess
                  id={10}
                  color={getFlowColor(10)}
                  label={getFlowTitle(10)}
                  theme={theme}
                />
                <FlowArrow color={getFlowColor(1)} vertical label="Improve" />
                <FlowProcess
                  id={1}
                  color={getFlowColor(1)}
                  label={getFlowTitle(1)}
                  theme={theme}
                />
              </div>
              <div className="text-center mt-4">
                <span
                  className="text-xs font-mono px-2 py-1 rounded"
                  style={{
                    background: `${getFlowColor(10)}15`,
                    color: getFlowColor(10),
                  }}
                >
                  7 → 10 → 1
                </span>
              </div>
            </div>
          </div>

          {/* End State */}
          <div className="flex items-center justify-center">
            <FlowEnd
              color={getFlowColor(7)}
              label="CONTINUOUS CYCLE"
              theme={theme}
            />
          </div>
        </div>
      </div>

      {/* Mobile View */}
      <div className="lg:hidden px-4">
        <div
          className="p-6 rounded-2xl border transition-colors duration-300"
          style={{
            borderColor: colors.border,
            background: isDark
              ? "linear-gradient(135deg, rgba(0,212,255,0.03), rgba(168,85,247,0.03))"
              : "linear-gradient(135deg, rgba(195,0,12,0.03), rgba(195,0,12,0.01))",
          }}
        >
          {/* All paths in vertical layout */}
          <div className="space-y-8">
            {/* Path 1 */}
            <div>
              <h3
                className="text-xs font-bold mb-4 text-center"
                style={{ color: colors.text.primary }}
              >
                Main Flow: 0 → 1 → 2 → 3 → 4 → 5 → 6 → 7
              </h3>
              <div className="flex flex-col items-center gap-3">
                <FlowStart
                  color={getFlowColor(0)}
                  label="START"
                  theme={theme}
                />
                {[0, 1, 2, 3, 4, 5, 6, 7].map((id) => (
                  <div key={id} className="flex flex-col items-center gap-3">
                    <FlowArrow color={getFlowColor(id)} vertical />
                    <FlowProcess
                      id={id}
                      color={getFlowColor(id)}
                      label={getFlowTitle(id)}
                      theme={theme}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Decision */}
            <div className="py-6">
              <FlowDecision
                color={getFlowColor(7)}
                label="Decision Point"
                theme={theme}
              />
            </div>

            {/* Loop Paths */}
            <div className="space-y-6">
              <div
                className="p-4 rounded-xl border"
                style={{
                  borderColor: `${getFlowColor(8)}30`,
                  background: `${getFlowColor(8)}05`,
                }}
              >
                <h4
                  className="text-xs font-bold mb-3"
                  style={{ color: getFlowColor(8) }}
                >
                  Return: 7 → 8 → 9 → 4
                </h4>
                <div className="flex flex-col items-center gap-3">
                  <FlowProcess
                    id={8}
                    color={getFlowColor(8)}
                    label={getFlowTitle(8)}
                    theme={theme}
                  />
                  <FlowArrow color={getFlowColor(9)} vertical />
                  <FlowProcess
                    id={9}
                    color={getFlowColor(9)}
                    label={getFlowTitle(9)}
                    theme={theme}
                  />
                </div>
              </div>

              <div
                className="p-4 rounded-xl border"
                style={{
                  borderColor: `${getFlowColor(10)}30`,
                  background: `${getFlowColor(10)}05`,
                }}
              >
                <h4
                  className="text-xs font-bold mb-3"
                  style={{ color: getFlowColor(10) }}
                >
                  Improvement: 7 → 10 → 1
                </h4>
                <div className="flex flex-col items-center gap-3">
                  <FlowProcess
                    id={10}
                    color={getFlowColor(10)}
                    label={getFlowTitle(10)}
                    theme={theme}
                  />
                </div>
              </div>
            </div>

            <FlowEnd
              color={getFlowColor(7)}
              label="CONTINUOUS CYCLE"
              theme={theme}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
