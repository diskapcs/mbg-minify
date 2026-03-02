export default function FlowTab({ detail, flowColor, isActive, onClick }) {
  return (
    <button
      className="px-4 py-2 rounded-xl text-sm font-bold border transition-all duration-200"
      style={{
        borderColor: isActive ? flowColor : `${flowColor}30`,
        background: isActive ? `${flowColor}20` : "transparent",
        color: isActive ? flowColor : `${flowColor}70`,
        boxShadow: isActive ? `0 0 20px ${flowColor}30` : "none",
      }}
      onClick={onClick}
    >
      {detail.id} {detail.icon}
    </button>
  );
}
