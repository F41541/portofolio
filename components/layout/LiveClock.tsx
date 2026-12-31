"use client";

import * as React from "react";
import { Clock } from "lucide-react";

export function LiveClock() {
  const [timeStr, setTimeStr] = React.useState<string>("");

  React.useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setTimeStr(formatted);
      } catch {
        setTimeStr(new Date().toTimeString().slice(0, 8));
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 text-xs text-text-muted">
      <Clock className="w-3.5 h-3.5 shrink-0" />
      <span>Cirebon, WIB</span>
      <span className="font-mono tabular-nums text-text-secondary">{timeStr || "00:00:00"}</span>
    </div>
  );
}
