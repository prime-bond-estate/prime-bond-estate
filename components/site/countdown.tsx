"use client";

import { useEffect, useState } from "react";

function diffParts(target: number) {
  const now = Date.now();
  const diff = Math.max(0, target - now);
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown({ deadline }: { deadline: string }) {
  const target = new Date(deadline).getTime();
  const [parts, setParts] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const timeout = setTimeout(() => setParts(diffParts(target)), 0);
    const id = setInterval(() => setParts(diffParts(target)), 1000);
    return () => {
      clearTimeout(timeout);
      clearInterval(id);
    };
  }, [target]);

  const units = [
    { value: parts.d, label: "Days" },
    { value: parts.h, label: "Hours" },
    { value: parts.m, label: "Mins" },
    { value: parts.s, label: "Secs" },
  ];

  return (
    <div className="grid grid-cols-4 justify-center gap-2 sm:flex sm:gap-6">
      {units.map((u) => (
        <div key={u.label} className="text-center">
          <span className="font-display block rounded border border-primary/20 bg-card px-2 py-3 text-3xl text-foreground sm:min-w-[72px] sm:px-4 sm:text-5xl">
            {pad(u.value)}
          </span>
          <span className="mt-1.5 block text-[10px] uppercase tracking-[0.2em] text-primary">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
