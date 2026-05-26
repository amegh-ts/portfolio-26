"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/data/portfolio";

const frontend = skills.filter((s) => s.category === "Frontend").map((s) => s.name);
const backend  = skills.filter((s) => s.category === "Backend" || s.category === "Database").map((s) => s.name);
const tools    = skills.filter((s) => s.category === "DevOps" || s.category === "Tools").map((s) => s.name);

const coreStack = [
  { name: "React / Next.js",   level: 95 },
  { name: "TypeScript",        level: 88 },
  { name: "Node.js / Express", level: 85 },
  { name: "MongoDB",           level: 82 },
  { name: "Tailwind CSS",      level: 93 },
  { name: "REST API Design",   level: 87 },
];

function ProficiencyBar({ name, level, index }: { name: string; level: number; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <div ref={ref} className="space-y-2.5">
      <div className="flex justify-between items-baseline">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.3, delay: index * 0.08 + 0.85 }}
          className="font-display font-bold text-sm text-primary"
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-px bg-border overflow-hidden">
        <motion.div
          className="h-full bg-primary origin-left"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: level / 100 } : {}}
          transition={{ duration: 1.2, delay: index * 0.08, ease: [0.76, 0, 0.24, 1] }}
        />
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  direction = "left",
  speed = "marquee-left",
  size = "text-3xl",
}: {
  items: string[];
  direction?: "left" | "right";
  speed?: string;
  size?: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden border-t border-border py-5">
      <div className={`flex whitespace-nowrap gap-0 ${speed}`}>
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`${size} font-display font-bold shrink-0 px-8 text-muted-foreground/30 hover:text-primary transition-colors duration-300`}
          >
            {item}
            <span className="text-primary mx-8 text-base">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-32 border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex items-center gap-4 mb-6">
          <span className="w-8 h-px bg-primary" />
          <span className="text-xs text-primary font-medium tracking-[0.3em] uppercase">Tech Stack</span>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h2
            className="font-display font-bold leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Tools I reach<br />
            <span className="text-primary">for every day.</span>
          </h2>
          <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">
            30+ technologies across the full stack — from pixel-perfect UI to distributed systems.
          </p>
        </div>
      </div>

      {/* Three marquee rows */}
      <MarqueeRow items={frontend} speed="marquee-left"      size="text-4xl" />
      <MarqueeRow items={backend}  speed="marquee-right"     size="text-3xl" />
      <MarqueeRow items={tools}    speed="marquee-left-slow" size="text-2xl" />

      {/* Core proficiency bars */}
      <div className="max-w-7xl mx-auto px-6 mt-20 mb-20">
        <div className="flex items-center gap-4 mb-10">
          <span className="w-8 h-px bg-primary" />
          <span className="text-xs text-primary font-medium tracking-[0.3em] uppercase">Core Expertise</span>
        </div>
        <div className="grid sm:grid-cols-2 gap-x-20 gap-y-8">
          {coreStack.map((s, i) => (
            <ProficiencyBar key={s.name} name={s.name} level={s.level} index={i} />
          ))}
        </div>
      </div>

      {/* Skill categories grid */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {[
            { label: "Frontend", items: frontend },
            { label: "Backend", items: backend.slice(0, 5) },
            { label: "Database", items: skills.filter(s => s.category === "Database").map(s => s.name) },
            { label: "DevOps & Tools", items: tools },
          ].map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-background p-8 group hover:bg-card transition-colors duration-300"
            >
              <p className="text-xs text-primary tracking-widest uppercase font-medium mb-5">{group.label}</p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-muted-foreground font-medium group-hover:text-foreground transition-colors duration-200 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/40 group-hover:bg-primary transition-colors duration-200" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
