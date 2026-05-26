"use client";

import { useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";

interface Props {
  src: string | undefined;
  visible: boolean;
}

export function ProjectPreview({ src, visible }: Props) {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const x = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.8 });
  const y = useSpring(my, { stiffness: 60, damping: 20, mass: 0.8 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX + 28);
      my.set(e.clientY - 130);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  if (!src) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.82, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.82, rotate: 3 }}
          transition={{ duration: 0.22, ease: [0.76, 0, 0.24, 1] }}
          style={{ x, y, pointerEvents: "none" }}
          className="fixed top-0 left-0 z-[9990] w-64 h-44 rounded-xl overflow-hidden border border-border shadow-2xl"
        >
          <Image src={src} alt="" fill className="object-cover" unoptimized />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
