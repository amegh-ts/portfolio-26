"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted]       = useState(false);
  const [active, setActive]         = useState(false);
  const [origin, setOrigin]         = useState("50% 50%");
  const [overlayColor, setOverlay]  = useState("#080808");
  const [goingDark, setGoingDark]   = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-9 h-9" />;

  const isDark = theme === "dark";

  const handleClick = () => {
    if (active) return;
    const toDark = !isDark;
    setGoingDark(toDark);
    setOverlay(toDark ? "#080808" : "#f5f0e8");
    if (btnRef.current) {
      const { left, top, width, height } = btnRef.current.getBoundingClientRect();
      setOrigin(`${left + width / 2}px ${top + height / 2}px`);
    }
    setActive(true);
    setTimeout(() => setTheme(toDark ? "dark" : "light"), 530);
    setTimeout(() => setActive(false), 1100);
  };

  return (
    <>
      <button
        ref={btnRef}
        onClick={handleClick}
        disabled={active}
        data-cursor={isDark ? "light" : "dark"}
        aria-label="Toggle theme"
        className="relative w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-200"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="sun"
              initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Sun className="w-4 h-4" />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Moon className="w-4 h-4" />
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      {active && createPortal(
        <>
          {/* ── Layer 1: Amber wave — brand flash ── */}
          <motion.div
            className="fixed inset-0 pointer-events-none z-99995"
            style={{ backgroundColor: "#f59e0b" }}
            animate={{
              clipPath: [
                `circle(0% at ${origin})`,
                `circle(150% at ${origin})`,
                `circle(150% at ${origin})`,
              ],
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: 0.95,
              times: [0, 0.46, 1],
              ease: "easeInOut",
            }}
          />

          {/* ── Layer 2: New-theme color trails the amber ring ── */}
          <motion.div
            className="fixed inset-0 pointer-events-none z-99996"
            style={{ backgroundColor: overlayColor }}
            animate={{
              clipPath: [
                `circle(0% at ${origin})`,
                `circle(150% at ${origin})`,
                `circle(150% at ${origin})`,
              ],
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: 0.9,
              delay: 0.1,
              times: [0, 0.5, 1],
              ease: "easeInOut",
            }}
          />

          {/* ── Layer 3: Centered icon flash ── */}
          <motion.div
            className="fixed inset-0 pointer-events-none z-99998 flex items-center justify-center"
            animate={{
              opacity: [0, 0, 1, 1, 0],
              scale:   [0.5, 0.5, 1.08, 1, 0.75],
            }}
            transition={{
              duration: 0.95,
              times: [0, 0.28, 0.46, 0.62, 0.86],
              ease: "easeOut",
            }}
            style={{
              color: goingDark ? "#f5f0e8" : "#080808",
              filter: "drop-shadow(0 0 24px rgba(245,158,11,0.5))",
            }}
          >
            {goingDark
              ? <Moon style={{ width: 80, height: 80, strokeWidth: 1.2 }} />
              : <Sun  style={{ width: 80, height: 80, strokeWidth: 1.2 }} />
            }
          </motion.div>
        </>,
        document.body
      )}
    </>
  );
}
