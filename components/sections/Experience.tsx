"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { experience } from "@/data/portfolio";

export function Experience() {
  const sectionRef  = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" ref={sectionRef} className="py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <span className="w-8 h-px bg-primary" />
          <span className="text-xs text-primary font-medium tracking-[0.3em] uppercase">Career</span>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-20">
          <h2
            className="font-display font-bold leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Where I&apos;ve<br />
            <span className="text-primary">worked.</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
            {experience.length} roles across startups and agencies building production systems.
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative pl-10">
          {/* Track line */}
          <div className="absolute left-2.75 top-0 bottom-0 w-px bg-border" />
          {/* Animated fill */}
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute left-2.75 top-0 bottom-0 w-px bg-primary origin-top"
          />

          {experience.map((entry, i) => (
            <motion.div
              key={entry.company}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: "easeOut" as const }}
              className="relative flex gap-8 pb-16 last:pb-0"
            >
              {/* Dot connector */}
              <div className="absolute -left-10 top-1 z-10 w-5.75 h-5.75 rounded-full border-2 border-primary bg-background flex items-center justify-center shrink-0">
                {i === 0 && (
                  <motion.div
                    animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-full bg-primary/30"
                  />
                )}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.08 + 0.2 }}
                  className="w-2 h-2 rounded-full bg-primary"
                />
              </div>

              {/* Content */}
              <div className="flex-1 grid lg:grid-cols-[1fr_auto] gap-6 lg:gap-12 items-start group">
                <div>
                  {/* Company + index */}
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs text-muted-foreground font-medium tracking-widest">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="font-display font-bold text-lg group-hover:text-primary transition-colors duration-200">
                      {entry.company}
                    </p>
                    <span className="text-xs text-muted-foreground">{entry.location}</span>
                  </div>

                  {/* Role */}
                  <p className="font-display font-semibold text-base mb-4 text-muted-foreground">
                    {entry.role}
                  </p>

                  {/* Impact badge for current role */}
                  {i === 0 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.88 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.35 }}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shrink-0" />
                      <span className="text-xs text-primary font-medium tracking-wide">40K+ therapy hours served · Oppam</span>
                    </motion.div>
                  )}

                  {/* Bullets — each one reveals individually */}
                  <ul className="space-y-2">
                    {entry.points.map((pt, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-20px" }}
                        transition={{ duration: 0.45, delay: i * 0.06 + j * 0.1 + 0.3, ease: "easeOut" }}
                        className="text-sm text-muted-foreground leading-relaxed flex gap-3"
                      >
                        <span className="text-primary mt-1.5 shrink-0">—</span>
                        {pt}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Duration badge */}
                <div className="shrink-0 lg:text-right">
                  <span className={`text-xs tracking-wide font-medium border px-3 py-1 rounded-full ${i === 0 ? "border-primary/40 text-primary bg-primary/5" : "border-border text-muted-foreground"}`}>
                    {entry.duration}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
