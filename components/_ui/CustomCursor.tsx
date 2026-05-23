"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [hovered, setHovered]   = useState(false);
  const [label, setLabel]       = useState("");
  const [visible, setVisible]   = useState(false);
  const [clicked, setClicked]   = useState(false);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);

  /* Dot: snappy */
  const dx = useSpring(mx, { stiffness: 600, damping: 35, mass: 0.3 });
  const dy = useSpring(my, { stiffness: 600, damping: 35, mass: 0.3 });

  /* Glow blob: very laggy */
  const gx = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.8 });
  const gy = useSpring(my, { stiffness: 60, damping: 20, mass: 0.8 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onDown = () => setClicked(true);
    const onUp   = () => setClicked(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup",   onUp);

    const attach = () => {
      document.querySelectorAll<HTMLElement>("a, button, [data-cursor]").forEach((el) => {
        el.addEventListener("mouseenter", () => {
          setHovered(true);
          setLabel(el.dataset.cursor ?? "open");
        });
        el.addEventListener("mouseleave", () => { setHovered(false); setLabel(""); });
      });
    };
    attach();
    const obs = new MutationObserver(attach);
    obs.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup",   onUp);
      obs.disconnect();
    };
  }, [mx, my, visible]);

  /* SSR / touch guard */
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return null;

  return (
    <>
      {/* ── Blurred amber glow blob (slow follower) ── */}
      <motion.div
        style={{
          x: gx,
          y: gy,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(circle, color-mix(in srgb, var(--primary) 20%, transparent) 0%, transparent 70%)",
          filter: "blur(12px)",
        }}
        animate={{ opacity: visible ? 1 : 0, scale: hovered ? 1.6 : 1 }}
        transition={{ opacity: { duration: 0.3 } }}
        className="fixed top-0 left-0 pointer-events-none z-9997 w-20 h-20 rounded-full"
      />

      {/* ── Main cursor: amber pill / dot ── */}
      <motion.div
        style={{ x: dx, y: dy, translateX: "-50%", translateY: "-50%" }}
        animate={{
          opacity:      visible ? 1 : 0,
          width:        hovered ? (label ? label.length * 9 + 40 : 40) : 10,
          height:       hovered ? 32 : 10,
          borderRadius: hovered ? 999 : 999,
          scale:        clicked ? 0.85 : 1,
          backgroundColor: hovered ? "var(--primary)" : "var(--primary)",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 28, mass: 0.4 }}
        className="fixed top-0 left-0 pointer-events-none z-9999 flex items-center justify-center overflow-hidden"
      >
        <motion.span
          animate={{ opacity: hovered && label ? 1 : 0, y: hovered ? 0 : 4 }}
          transition={{ duration: 0.15 }}
          className="text-primary-foreground text-[10px] font-display font-bold tracking-widest uppercase whitespace-nowrap select-none"
        >
          {label}
        </motion.span>
      </motion.div>
    </>
  );
}
