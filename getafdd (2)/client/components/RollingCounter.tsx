import React, { useEffect, useMemo, useRef, useState } from "react";

interface RollingCounterProps {
  labelLeft?: string; // e.g., "Limit"
  labelRight?: string; // e.g., "Remaining"
  limit: number; // e.g., 1000
  remaining: number; // e.g., 286
}

const padDigits = (num: number, min = 1) => num.toString().padStart(min, "0");

const DigitWheel: React.FC<{ value: number; duration?: number }> = ({ value, duration = 900 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const first = containerRef.current.querySelector<HTMLDivElement>("[data-digit='0']");
    if (first) setHeight(first.getBoundingClientRect().height);
  }, []);

  const offset = height * value;

  return (
    <div className="relative overflow-hidden h-10 sm:h-12 w-6 sm:w-7 inline-block align-top" aria-hidden="true">
      <div
        ref={containerRef}
        className="transition-transform will-change-transform"
        style={{ transform: `translateY(-${offset}px)`, transitionDuration: `${duration}ms`, transitionTimingFunction: "cubic-bezier(0.2, 0.9, 0.3, 1)" }}
      >
        {Array.from({ length: 10 }).map((_, d) => (
          <div key={d} data-digit={d} className="h-10 sm:h-12 flex items-center justify-center">
            <span className="font-mono text-2xl sm:text-3xl font-bold tabular-nums">{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const RollingNumber: React.FC<{ value: number; duration?: number }> = ({ value, duration = 900 }) => {
  const digits = useMemo(() => padDigits(value).split("").map((d) => parseInt(d, 10)), [value]);
  return (
    <div className="inline-flex items-end">
      {digits.map((d, i) => (
        <DigitWheel key={i} value={d} duration={duration + i * 120} />
      ))}
    </div>
  );
};

const RollingCounter: React.FC<RollingCounterProps> = ({ labelLeft = "Limit", labelRight = "Remaining", limit, remaining }) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const prefersReduced = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const limitValue = mounted && !prefersReduced ? limit : Number(limit);
  const remValue = mounted && !prefersReduced ? remaining : Number(remaining);

  return (
    <div className="inline-flex flex-col items-center gap-2" aria-live="polite">
      <div className="flex items-center gap-4 bg-white/10 backdrop-blur px-4 py-2 rounded-lg border border-white/20">
        <div className="flex items-center gap-2 text-white">
          <span className="uppercase tracking-wider text-xs opacity-80">{labelLeft}</span>
          <RollingNumber value={limitValue} />
        </div>
        <span className="text-white/40">/</span>
        <div className="flex items-center gap-2 text-white">
          <span className="uppercase tracking-wider text-xs opacity-80">{labelRight}</span>
          <RollingNumber value={remValue} />
        </div>
      </div>
      <span className="text-white/70 text-xs">Live allocation counter</span>
    </div>
  );
};

export default RollingCounter;
