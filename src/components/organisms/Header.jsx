import { Activity } from "lucide-react";
import Badge from "../atoms/Badge";
import { Title, Subtitle } from "../atoms/Text";
import ThemeToggle from "../molecules/ThemeToggle";
import { useTheme } from "../../context/ThemeContext";

export default function Header() {
  const { theme } = useTheme();
  const primaryColor = theme === "dark" ? "#00D4FF" : "#C3000C";

  return (
    <div className="text-center mt-10 relative">
      {/* Theme Toggle - positioned absolute top right */}
      <div className="absolute top-0 right-0">
        <ThemeToggle />
      </div>

      <Badge color={primaryColor} className="mb-4">
        <Activity size={12} className="animate-pulse" />
        <span>END TO END FLOW JOURNEY</span>
      </Badge>

      <Title color={primaryColor}>MBG FLOW SYSTEM</Title>

      {/* <Subtitle>
        Yayasan → SPPG / Dapur → Sekolah → Feedback → Continuous Cycle
      </Subtitle> */}

      <div
        className="mt-4 text-xs font-mono"
        style={{
          color: theme === "dark" ? "#6b7280" : "#9ca3af",
        }}
      >
        Klik setiap kartu untuk melihat detail sub-flow
      </div>
    </div>
  );
}
