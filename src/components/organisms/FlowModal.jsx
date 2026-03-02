import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Button from "../atoms/Button";
import { Label, Heading } from "../atoms/Text";
import FlowTab from "../molecules/FlowTab";
import KeyPointItem from "../molecules/KeyPointItem";
import VisualBox from "../molecules/VisualBox";
import { useTheme } from "../../context/ThemeContext";

export default function FlowModal({ flow, onClose }) {
  const [activeDetail, setActiveDetail] = useState(0);
  const [animating, setAnimating] = useState(false);
  const { theme, colors } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!flow) return null;

  const detail = flow.details[activeDetail];

  function switchDetail(idx) {
    if (idx === activeDetail) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveDetail(idx);
      setAnimating(false);
    }, 200);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 transition-colors duration-300"
      style={{
        background: colors.overlay,
        backdropFilter: "blur(12px)",
      }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl rounded-3xl overflow-hidden border transition-colors duration-300"
        style={{
          borderColor: `${flow.color}40`,
          background: colors.bg.gradient,
          boxShadow: `0 0 80px ${flow.color}20, 0 0 160px ${flow.color}08`,
          maxHeight: "90vh",
          overflowY: "auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="relative px-8 pt-8 pb-5"
          style={{ borderBottom: `1px solid ${flow.color}25` }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
            style={{
              background: `linear-gradient(90deg, transparent, ${flow.color}, transparent)`,
            }}
          />
          <div className="flex items-start justify-between gap-4">
            <div>
              <Label color={flow.color}>END-TO-END MBG FLOW</Label>
              <Heading level={2} color={flow.color}>
                {flow.id}. {flow.title}
              </Heading>
              <p
                className="text-sm mt-1 opacity-60"
                style={{ color: flow.color }}
              >
                {flow.subtitle}
              </p>
            </div>
            <button
              onClick={onClose}
              className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-xl font-bold border transition-all hover:scale-110"
              style={{
                borderColor: `${flow.color}40`,
                color: flow.color,
                background: `${flow.color}10`,
              }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Sub-flow tabs */}
          <div className="flex gap-3 mt-5">
            {flow.details.map((d, i) => (
              <FlowTab
                key={d.id}
                detail={d}
                flowColor={flow.color}
                isActive={activeDetail === i}
                onClick={() => switchDetail(i)}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div
          className="px-8 py-6"
          style={{ opacity: animating ? 0 : 1, transition: "opacity 0.2s" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Visual */}
            <VisualBox visual={detail.visual} color={flow.color} />

            {/* Info */}
            <div className="flex flex-col gap-4">
              <div>
                <Label color={flow.color}>SUB-FLOW {detail.id}</Label>
                <Heading level={3}>{detail.title}</Heading>
              </div>

              <p
                className="text-sm leading-relaxed opacity-80"
                style={{ color: colors.text.secondary }}
              >
                {detail.description}
              </p>

              <div
                className="rounded-xl border p-4 flex flex-col gap-2"
                style={{
                  borderColor: `${flow.color}20`,
                  background: `${flow.color}08`,
                }}
              >
                <Label color={flow.color}>KEY POINTS</Label>
                {detail.points.map((pt, i) => (
                  <KeyPointItem
                    key={i}
                    point={pt}
                    index={i}
                    color={flow.color}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer nav */}
        <div
          className="px-8 pb-6 flex justify-between items-center"
          style={{
            borderTop: `1px solid ${flow.color}20`,
            paddingTop: "1.25rem",
          }}
        >
          <Button
            disabled={activeDetail === 0}
            onClick={() => switchDetail(activeDetail - 1)}
            color={flow.color}
          >
            <ChevronLeft size={16} className="inline" /> Prev
          </Button>

          <div
            className="text-xs font-mono opacity-40"
            style={{ color: flow.color }}
          >
            {activeDetail + 1} / {flow.details.length}
          </div>

          <Button
            disabled={activeDetail === flow.details.length - 1}
            onClick={() => switchDetail(activeDetail + 1)}
            color={flow.color}
          >
            Next <ChevronRight size={16} className="inline" />
          </Button>
        </div>
      </div>
    </div>
  );
}
