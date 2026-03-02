import { Activity } from "lucide-react";
import Badge from "../atoms/Badge";
import { Title, Subtitle } from "../atoms/Text";

export default function Header() {
  const primaryColor = "#00D4FF";

  return (
    <div className="text-center mb-12">
      <Badge color={primaryColor} className="mb-4">
        <Activity size={12} className="animate-pulse" />
        <span>END TO END FLOW JOURNEY</span>
      </Badge>

      <Title color={primaryColor}>MBG FLOW SYSTEM</Title>

      <Subtitle>
        Yayasan → SPPG / Dapur → Sekolah → Feedback → Continuous Cycle
      </Subtitle>

      <div className="mt-4 text-xs text-gray-600 font-mono">
        Klik setiap kartu untuk melihat detail sub-flow
      </div>
    </div>
  );
}
