"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="py-32 border-t border-border">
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

        {/* Experience list */}
        <div className="divide-y divide-border">
          {experience.map((entry, i) => (
            <motion.div
              key={entry.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: "easeOut" as const }}
              className="group grid lg:grid-cols-[200px_1fr_200px] gap-6 py-10 items-start hover:bg-card/40 -mx-6 px-6 transition-colors duration-300"
            >
              {/* Index + company */}
              <div>
                <span className="text-xs text-muted-foreground font-medium tracking-widest mb-1 block">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-display font-bold text-lg group-hover:text-primary transition-colors duration-200">
                  {entry.company}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{entry.location}</p>
              </div>

              {/* Role + bullets */}
              <div>
                <p className="font-display font-semibold text-base mb-4">{entry.role}</p>
                <ul className="space-y-2">
                  {entry.points.map((pt, j) => (
                    <li key={j} className="text-sm text-muted-foreground leading-relaxed flex gap-3">
                      <span className="text-primary mt-1.5 shrink-0">—</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Duration */}
              <div className="lg:text-right">
                <span className="text-xs text-muted-foreground tracking-wide font-medium border border-border px-3 py-1 rounded-full">
                  {entry.duration}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
