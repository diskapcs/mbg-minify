import { useState, useEffect } from "react";
import FlowCard from "../molecules/FlowCard";
import FlowConnector from "../molecules/FlowConnector";

export default function FlowList({ flows, connectorColors, onFlowClick }) {
  const [visible, setVisible] = useState([]);
  const [hoveredStates, setHoveredStates] = useState({});

  useEffect(() => {
    flows.forEach((_, i) => {
      setTimeout(() => {
        setVisible((prev) => [...prev, i]);
      }, i * 80);
    });
  }, [flows]);

  const handleHover = (index, isHovered) => {
    setHoveredStates((prev) => ({ ...prev, [index]: isHovered }));
  };

  return (
    <div className="flex flex-col">
      {flows.map((flow, i) => (
        <div key={flow.id}>
          <div
            style={{
              opacity: visible.includes(i) ? 1 : 0,
              transform: visible.includes(i)
                ? "translateY(0)"
                : "translateY(20px)",
              transition: "opacity 0.4s ease, transform 0.4s ease",
            }}
          >
            <FlowCard
              flow={flow}
              onClick={() => onFlowClick(flow)}
              hovered={hoveredStates[i]}
              onHover={(isHovered) => handleHover(i, isHovered)}
            />
          </div>
          {i < flows.length - 1 && (
            <div
              style={{
                opacity: visible.includes(i) ? 1 : 0,
                transition: "opacity 0.4s ease 0.1s",
              }}
            >
              <FlowConnector color={connectorColors[i + 1]} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
