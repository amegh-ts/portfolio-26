"use client";

import { useRef, MouseEvent } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  header?: React.ReactNode;
  tilt?: boolean;
}

export function GlowCard({ children, className, header, tilt = true }: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!tilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    ref.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    ref.current.style.setProperty("--glow-x", `${(x / rect.width) * 100}%`);
    ref.current.style.setProperty("--glow-y", `${(y / rect.height) * 100}%`);
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: "transform 0.15s ease-out" }}
      className={cn("group relative", className)}
    >
      <Card className="relative overflow-hidden border border-border/50 bg-card/60 backdrop-blur-sm transition-all duration-300 group-hover:border-primary/30 group-hover:shadow-[0_0_30px_var(--glow)]">
        {/* Spotlight gradient on hover */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(139,92,246,0.08) 0%, transparent 60%)",
          }}
        />
        {header && <CardHeader>{header}</CardHeader>}
        <CardContent className={header ? "" : "p-6"}>{children}</CardContent>
      </Card>
    </motion.div>
  );
}
