"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/data/portfolio";

export function Preloader() {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    // Block Lenis + native scroll events so nothing scrolls underneath
    const block = (e: Event) => e.preventDefault();
    window.addEventListener("wheel",      block, { passive: false });
    window.addEventListener("touchmove",  block, { passive: false });

    const duration = 1800;
    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setCount(Math.round(eased * 100));

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          window.removeEventListener("wheel",     block);
          window.removeEventListener("touchmove", block);
          window.scrollTo(0, 0);
          setVisible(false);
          setTimeout(() => {
            document.documentElement.style.overflow = "";
            document.body.style.overflow = "";
          }, 900);
        }, 300);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel",     block);
      window.removeEventListener("touchmove", block);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-99999 bg-background flex flex-col p-8 sm:p-14 select-none pointer-events-none"
        >
          {/* Top row */}
          <div className="flex justify-between items-center">
            <span className="text-[11px] tracking-[0.35em] uppercase text-muted-foreground font-medium">
              Portfolio
            </span>
            <span className="text-[11px] tracking-[0.35em] uppercase text-muted-foreground font-medium">
              {new Date().getFullYear()}
            </span>
          </div>

          {/* Center */}
          <div className="flex-1 flex items-center">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-[11px] tracking-[0.35em] uppercase text-primary font-medium mb-5"
              >
                {personalInfo.roles[0]}
              </motion.p>

              <h1
                className="font-display font-extrabold leading-[0.88] tracking-tight"
                style={{ fontSize: "clamp(3.5rem, 12vw, 11rem)" }}
              >
                <motion.span
                  className="block"
                  initial={{ clipPath: "inset(0 0 100% 0)" }}
                  animate={{ clipPath: "inset(0 0 0% 0)" }}
                  transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
                >
                  {personalInfo.firstName}
                </motion.span>
                <motion.span
                  className="block text-primary"
                  initial={{ clipPath: "inset(0 0 100% 0)" }}
                  animate={{ clipPath: "inset(0 0 0% 0)" }}
                  transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: 0.22 }}
                >
                  {personalInfo.lastName}
                </motion.span>
              </h1>
            </div>
          </div>

          {/* Bottom: progress */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground font-medium">
                Loading
              </span>
              <span
                className="font-display font-bold text-primary tabular-nums"
                style={{ fontSize: "clamp(0.75rem, 1.5vw, 0.9rem)" }}
              >
                {String(count).padStart(3, "0")}
              </span>
            </div>

            {/* Progress bar */}
            <div className="h-px bg-border overflow-hidden">
              <div
                className="h-full bg-primary"
                style={{ width: `${count}%`, transition: "none" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
