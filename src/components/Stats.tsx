"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
}

function StatItem({ value, suffix, label }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;

    const start = 0;
    const duration = 2000; // 2 seconds animation
    const end = value;
    if (start === end) return;

    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      
      // easeOutQuad easing formula
      const easeOutQuad = (t: number) => t * (2 - t);
      const currentCount = Math.floor(easeOutQuad(progress) * end);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [inView, value]);

  return (
    <div ref={ref} className="text-center p-6 space-y-1.5 flex flex-col items-center">
      <div className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent dark:from-rose-400 dark:to-purple-400">
        {count}
        {suffix}
      </div>
      <div className="text-xs sm:text-sm font-semibold tracking-wider text-zinc-500 dark:text-zinc-400 uppercase">
        {label}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-16 bg-rose-50/20 dark:bg-zinc-950/20 border-y border-rose-100/20 dark:border-zinc-800/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 md:gap-y-0 divide-y md:divide-y-0 md:divide-x divide-rose-100/40 dark:divide-zinc-800/40">
          <div className="pt-0">
            <StatItem value={10} suffix="+" label="Reviews" />
          </div>
          <div className="pt-8 md:pt-0">
            <StatItem value={1000} suffix="+" label="Happy Clients" />
          </div>
          <div className="pt-8 md:pt-0">
            <StatItem value={5} suffix="+" label="Years Experience" />
          </div>
          <div className="pt-8 md:pt-0">
            <StatItem value={500} suffix="+" label="Bridal Makeovers" />
          </div>
        </div>
      </div>
    </section>
  );
}
