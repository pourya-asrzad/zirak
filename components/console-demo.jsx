"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { COUNTRIES } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ConsoleDemo() {
  const names = Object.keys(COUNTRIES);
  const [c, setC] = useState(names[0]);
  const [p, setP] = useState(0);

  useEffect(() => {
    setP(0);
    const t = setInterval(() => setP((x) => Math.min(x + 1, 3)), 700);
    return () => clearInterval(t);
  }, [c]);

  const d = COUNTRIES[c];
  return (
    <div id="demo" className="rounded-3xl bg-teal p-6 text-[#EAF3F1] shadow-[0_30px_60px_-30px_rgba(15,61,62,.6)]">
      <div className="mb-4 flex items-center gap-2">
        <span className="h-2.5 w-2.5 animate-pulse2 rounded-full bg-sun" />
        <b>RDMC AI console</b>
        <span className="text-sm text-[#9FC0BB]">Scanning the market…</span>
      </div>

      <div role="tablist" aria-label="Target country" className="mb-2 flex flex-wrap gap-2">
        {names.map((n) => (
          <button
            key={n}
            role="tab"
            aria-selected={n === c}
            onClick={() => setC(n)}
            className={cn(
              "rounded-full border px-4 py-1 text-sm transition-colors",
              n === c ? "border-sun bg-sun font-bold text-[#1b1500]" : "border-[#3B7B7A] hover:bg-teal-2"
            )}
          >
            {n}
          </button>
        ))}
      </div>
      <p className="text-sm text-[#9FC0BB]">Search market and language: {d.tag}</p>

      <ul className="my-5 space-y-1">
        {d.rivals.map(([name, s], i) => (
          <li key={c + name} className="grid grid-cols-[130px_1fr_30px] items-center gap-3 py-2 transition-opacity duration-500" style={{ opacity: p > i ? 1 : 0.2 }}>
            <span className="text-sm">{name}</span>
            <span className="h-2 overflow-hidden rounded-full bg-teal-3">
              <motion.i key={c + name} className="block h-full bg-sun" initial={{ width: 0 }} animate={{ width: p > i ? `${s}%` : 0 }} transition={{ duration: 0.7 }} />
            </span>
            <b>{s}</b>
          </li>
        ))}
      </ul>

      <div className="border-t border-[#2F6C6B] pt-4 transition-opacity duration-500" style={{ opacity: p >= 3 ? 1 : 0.2 }}>
        <b className="text-3xl text-sun">{d.gap}</b> keywords your competitors rank for and you don’t
        <p className="text-sm text-[#9FC0BB]">First article goes live tomorrow at 06:00</p>
      </div>
    </div>
  );
}
