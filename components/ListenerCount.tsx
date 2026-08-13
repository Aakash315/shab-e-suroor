"use client";

import { useEffect, useState } from "react";

// There is no listener-tracking backend in this build, so this is an ambient,
// simulated number that drifts slowly — matched to the "late-night radio"
// feel rather than a real count. Wire this to a real source (Vercel Edge
// Config, a KV counter, Pusher presence, etc.) if you want an accurate figure.
export default function ListenerCount() {
  const [count, setCount] = useState(214);

  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => {
        const drift = Math.round((Math.random() - 0.5) * 6);
        return Math.max(38, c + drift);
      });
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-1.5 font-body text-xs text-parchment/70 sm:text-sm">
      <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_6px_var(--color-ember)]" />
      <span className="tabular">{count}</span>
      <span className="hidden text-parchment/50 sm:inline">listening now</span>
    </div>
  );
}
