import { RotateCw } from "lucide-react";

export default function Legend() {
  const loops = [
    "0 → 1 → 2 → 3 → 4",
    "4 → 5 → 6 → 7",
    "7 → 8 → 9 → 4",
    "7 → 10 → 1",
  ];

  return (
    <>
      <div
        className="mt-10 p-5 rounded-2xl border text-center"
        style={{ borderColor: "#ffffff10", background: "#ffffff04" }}
      >
        <div className="text-xs font-mono tracking-widest text-gray-500 mb-3 flex items-center justify-center gap-2">
          <RotateCw size={16} />
          CYCLE LOOP
        </div>
        <div className="flex flex-wrap justify-center gap-2 text-xs text-gray-500 font-mono">
          {loops.map((loop, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-full border"
              style={{ borderColor: "#ffffff15", background: "#ffffff05" }}
            >
              {loop}
            </span>
          ))}
        </div>
      </div>

      <div className="text-center mt-6 text-xs text-gray-700 font-mono">
        MBG SYSTEM © 2026
      </div>
    </>
  );
}
