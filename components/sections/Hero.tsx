"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/_ui/SocialIcons";
import { personalInfo } from "@/data/portfolio";

/* Split a string into animated char spans */
function AnimatedText({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.85,
              ease: [0.76, 0, 0.24, 1],
              delay: delay + wi * 0.08,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* Cycles through role titles with a slide-up/down animation */
function RoleCycler({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, [roles.length]);
  return (
    <span
      className="inline-flex overflow-hidden"
      style={{ height: "1.35em", verticalAlign: "bottom" }}
      aria-label={roles[index]}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
          className="block"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* Rotating geometric ring — the visual centerpiece */
function GeometricRing() {
  return (
    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[min(55vw,700px)] h-[min(55vw,700px)] pointer-events-none select-none" aria-hidden>
      {/* Outer thin ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 rounded-full border border-foreground/5"
      />
      {/* Middle dashed ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[10%] rounded-full"
        style={{
          border: "1px dashed color-mix(in srgb, var(--primary) 18%, transparent)",
        }}
      />
      {/* Inner ring with amber glow nodes */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[22%] rounded-full border border-foreground/5"
      >
        {/* Amber node at top */}
        <div
          className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary"
          style={{ boxShadow: "0 0 12px color-mix(in srgb, var(--primary) 80%, transparent)" }}
        />
        {/* Dot at bottom */}
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-foreground/20" />
      </motion.div>
      {/* Center cross */}
      <div className="absolute inset-[38%] flex items-center justify-center">
        <div className="w-full h-px bg-foreground/5" />
        <div className="absolute w-px h-full bg-foreground/5" />
        <div className="w-4 h-4 rounded-full border border-primary/30 flex items-center justify-center">
          <div className="w-1 h-1 rounded-full bg-primary/60" />
        </div>
      </div>
      {/* Radial amber glow behind */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--primary) 4%, transparent) 0%, transparent 65%)",
        }}
      />
    </div>
  );
}

type Ripple = { id: number; x: number; y: number };

export function Hero() {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const addRipple = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id   = Date.now() + Math.random();
    setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => setRipples((r) => r.filter((rip) => rip.id !== id)), 1400);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-16 overflow-hidden cursor-crosshair"
      onClick={addRipple}
    >
      {/* Click ripples */}
      {ripples.map((rip) => (
        <motion.div
          key={rip.id}
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 9, opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          style={{ left: rip.x, top: rip.y }}
          className="absolute w-20 h-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/50 pointer-events-none z-5"
        />
      ))}

      {/* Geometric ring centerpiece */}
      <GeometricRing />

      {/* Very subtle top gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 30% 50%, color-mix(in srgb, var(--primary) 4%, transparent) 0%, transparent 70%)",
        }}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-6 py-24 relative z-10">
        {/* Available tag */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2.5 mb-12"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-muted-foreground font-medium tracking-[0.25em] uppercase">
            Available for work · {new Date().getFullYear()}
          </span>
        </motion.div>

        {/* Name — big display type */}
        <h1
          className="font-display font-bold leading-[0.88] tracking-tight mb-10"
          style={{ fontSize: "clamp(3.8rem, 11vw, 10.5rem)" }}
        >
          <AnimatedText text={personalInfo.firstName} delay={0.15} />
          <br />
          <AnimatedText
            text={personalInfo.lastName}
            delay={0.25}
            className="text-primary"
          />
        </h1>

        {/* Subtitle + meta row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 max-w-5xl">
          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="text-muted-foreground max-w-sm leading-relaxed"
            style={{ fontSize: "clamp(0.95rem, 1.8vw, 1.2rem)" }}
          >
            {personalInfo.bio}
          </motion.p>

          {/* Role + links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="flex flex-col items-start sm:items-end gap-3 shrink-0"
          >
            <span className="text-xs text-primary font-display font-semibold tracking-[0.2em] uppercase">
              <RoleCycler roles={personalInfo.roles} />
            </span>
            <div className="flex items-center gap-5">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                aria-label="GitHub"
                data-cursor="code"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                aria-label="LinkedIn"
                data-cursor="link"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <span className="w-px h-4 bg-border" />
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200 tracking-wide border-b border-transparent hover:border-primary pb-px"
                data-cursor="mail"
              >
                {personalInfo.email}
              </a>
            </div>
          </motion.div>
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex flex-wrap items-center gap-5 mt-14"
        >
          <button
            onClick={() =>
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })
            }
            className="group inline-flex items-center gap-3 bg-primary text-primary-foreground font-display font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-primary/90 transition-colors duration-200 amber-glow"
            data-cursor="view"
          >
            View My Work
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              <ArrowDown className="w-4 h-4" />
            </motion.span>
          </button>

          <a
            href={personalInfo.resume}
            download
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 border-b border-muted-foreground/30 hover:border-foreground pb-px tracking-wide"
          >
            Download CV
          </a>

          {/* Inline stat */}
          <div className="ml-auto hidden lg:flex items-center gap-6 text-right">
            {personalInfo.stats.slice(0, 2).map((s) => (
              <div key={s.label}>
                <div className="font-display font-bold text-2xl text-primary">{s.value}</div>
                <div className="text-xs text-muted-foreground tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom strip */}
      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="max-w-7xl mx-auto w-full px-6 pb-6 flex items-center justify-between"
        >
          <span className="text-xs text-muted-foreground tracking-[0.2em] uppercase font-medium">
            Scroll
          </span>
          <motion.div
            animate={{ scaleY: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-10 bg-linear-to-b from-primary/60 to-transparent origin-top"
          />
        </motion.div>

      </div>
    </section>
  );
}
