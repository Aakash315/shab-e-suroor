"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export default function Clock() {
  const [now, setNow] = useState<string>(() => formatter.format(new Date()));

  useEffect(() => {
    const id = setInterval(() => setNow(formatter.format(new Date())), 1000);
    return () => clearInterval(id);
  }, []);

  const [time, meridiem] = now.split(" ");
  const [hour, minute] = time.split(":");

  return (
    <div className="font-display text-sm text-parchment/90 tabular sm:text-base">
      <span>{hour}</span>
      <span className="clock-colon">:</span>
      <span>{minute}</span>
      <span className="ml-1 text-xs text-parchment/60">{meridiem}</span>
    </div>
  );
}
