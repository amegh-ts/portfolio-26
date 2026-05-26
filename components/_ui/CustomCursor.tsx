"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowUpRight, Code2, AtSign, Eye, Send, Sun, Moon, ExternalLink,
} from "lucide-react";

const ICONS: Record<string, React.ReactNode> = {
  open:  <ArrowUpRight className="w-3.5 h-3.5" />,
  code:  <Code2        className="w-3.5 h-3.5" />,
  mail:  <AtSign       className="w-3.5 h-3.5" />,
  view:  <Eye          className="w-3.5 h-3.5" />,
  send:  <Send         className="w-3.5 h-3.5" />,
  light: <Sun          className="w-3.5 h-3.5" />,
  dark:  <Moon         className="w-3.5 h-3.5" />,
  link:  <ExternalLink className="w-3.5 h-3.5" />,
};

export function CustomCursor() {
  const [hovered, setHovered] = useState(false);
  const [label, setLabel]     = useState("");
  const [visible, setVisible] = useState(false);
  const [clicked, setClicked] = useState(false);

  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);

  /* Inner dot — very snappy */
  const dx = useSpring(mx, { stiffness: 700, damping: 38, mass: 0.25 });
  const dy = useSpring(my, { stiffness: 700, damping: 38, mass: 0.25 });

  /* Outer ring — springy lag, trails the dot slightly */
  const rx = useSpring(mx, { stiffness: 130, damping: 17, mass: 0.55 });
  const ry = useSpring(my, { stiffness: 130, damping: 17, mass: 0.55 });

  /* Glow blob — very slow */
  const gx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.9 });
  const gy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.9 });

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
          setLabel(el.dataset.cursor ?? "");
        });
        el.addEventListener("mouseleave", () => {
          setHovered(false);
          setLabel("");
        });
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

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return null;

  const icon = ICONS[label] ?? null;

  return (
    <>
      {/* ── Glow blob (slowest) ── */}
      <motion.div
        style={{
          x: gx, y: gy,
          translateX: "-50%", translateY: "-50%",
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--primary) 22%, transparent) 0%, transparent 70%)",
          filter: "blur(14px)",
        }}
        animate={{ opacity: visible ? 1 : 0, scale: hovered ? 2 : 1 }}
        transition={{ opacity: { duration: 0.3 }, scale: { duration: 0.4 } }}
        className="fixed top-0 left-0 pointer-events-none z-9996 w-24 h-24 rounded-full"
      />

      {/* ── Outer ring (medium lag, bouncy) ── */}
      <motion.div
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          opacity: visible && hovered ? 1 : 0,
          scale:   hovered ? (clicked ? 1.35 : 1) : 0.25,
        }}
        transition={{ type: "spring", stiffness: 180, damping: 20 }}
        className="fixed top-0 left-0 pointer-events-none z-9998 w-12 h-12 rounded-full border border-primary/50 flex items-center justify-center"
      >
        <motion.span
          animate={{
            opacity: icon ? 1 : 0,
            scale:   icon ? 1 : 0.5,
            rotate:  clicked ? 12 : 0,
          }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="text-primary"
        >
          {icon}
        </motion.span>
      </motion.div>

      {/* ── Inner dot (snappiest) ── */}
      <motion.div
        style={{ x: dx, y: dy, translateX: "-50%", translateY: "-50%" }}
        animate={{
          opacity: visible ? 1 : 0,
          scale:   clicked ? 0.5 : hovered ? 0.35 : 1,
        }}
        transition={{ type: "spring", stiffness: 700, damping: 35 }}
        className="fixed top-0 left-0 pointer-events-none z-9999 w-2.5 h-2.5 rounded-full bg-primary"
      />
    </>
  );
}
