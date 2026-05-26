"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, animate, useInView, useMotionValue } from "framer-motion";
import { personalInfo } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

function StatItem({ value, label, numericValue }: { value: string; label: string; numericValue: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(count, numericValue, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return controls.stop;
  }, [isInView, count, numericValue]);

  return (
    <div ref={ref} className="border-t border-border pt-4">
      <div className="font-display font-bold text-3xl text-primary mb-1">
        {display}{suffix}
      </div>
      <div className="text-xs text-muted-foreground tracking-widest uppercase">{label}</div>
    </div>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Number parallax */
      gsap.fromTo(
        numRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );

      /* Text lines — clip-path wipe reveal */
      if (linesRef.current) {
        const lines = linesRef.current.querySelectorAll(".reveal-line");
        gsap.fromTo(
          lines,
          { y: 28, opacity: 0, clipPath: "inset(0 0 100% 0)" },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            stagger: 0.15,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: linesRef.current, start: "top 82%" },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section label row */}
        <div className="flex items-center gap-4 mb-16">
          <span className="w-8 h-px bg-primary" />
          <span className="text-xs text-primary font-medium tracking-[0.3em] uppercase">About</span>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 lg:gap-24 items-start">
          {/* Left: oversized number + name */}
          <div>
            <span
              ref={numRef}
              className="section-number block mb-6 select-none"
              aria-hidden
            >
              01
            </span>
            <h2
              className="font-display font-bold leading-tight mb-8"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            >
              Building things<br />
              <span className="text-primary">that matter.</span>
            </h2>
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-6">
              {personalInfo.stats.map((s) => (
                <StatItem key={s.label} value={s.value} label={s.label} numericValue={s.numericValue} />
              ))}
            </div>
          </div>

          {/* Right: bio text */}
          <div ref={linesRef} className="space-y-6 pt-2 lg:pt-16">
            <p className="reveal-line text-lg text-muted-foreground leading-relaxed">
              {personalInfo.longBio}
            </p>
            <p className="reveal-line text-lg text-muted-foreground leading-relaxed">
              Whether it&apos;s building the booking flow behind Oppam&apos;s 40,000+ therapy sessions,
              crafting destination UIs that convert on Club Travalet, or shipping a job portal
              with role-based auth from the ground up — I care about every layer of the stack.
            </p>
            <p className="reveal-line text-lg text-muted-foreground leading-relaxed">
              Based in Kerala, working globally. Currently open to full-time roles and freelance
              projects. If you have something interesting, I&apos;d love to hear about it.
            </p>

            {/* Draggable tags — grab and throw them */}
            <div className="reveal-line pt-4">
              <p className="text-[10px] text-muted-foreground/50 mb-3 tracking-widest uppercase font-medium select-none">
                Drag these ↓
              </p>
              <div className="flex flex-wrap gap-2">
                {["MERN Stack", "Next.js", "TypeScript", "Kerala", "Open to Work", "Production First"].map((tag) => (
                  <motion.span
                    key={tag}
                    drag
                    dragConstraints={{ top: 0, left: 0, bottom: 0, right: 0 }}
                    dragElastic={0.18}
                    whileDrag={{
                      scale: 1.12,
                      zIndex: 50,
                      boxShadow: "0 8px 30px color-mix(in srgb, var(--primary) 25%, transparent)",
                      borderColor: "var(--primary)",
                      color: "var(--primary)",
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-block text-xs border border-border px-3 py-1.5 rounded-full text-muted-foreground font-medium tracking-wide cursor-grab active:cursor-grabbing select-none"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
