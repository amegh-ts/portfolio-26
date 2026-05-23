"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personalInfo } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-t border-border pt-4">
      <div className="font-display font-bold text-3xl text-primary mb-1">{value}</div>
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

      /* Text lines */
      if (linesRef.current) {
        const lines = linesRef.current.querySelectorAll(".reveal-line");
        gsap.fromTo(
          lines,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: linesRef.current, start: "top 80%" },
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
                <StatItem key={s.label} value={s.value} label={s.label} />
              ))}
            </div>
          </div>

          {/* Right: bio text */}
          <div ref={linesRef} className="space-y-6 pt-2 lg:pt-16">
            <p className="reveal-line text-lg text-muted-foreground leading-relaxed">
              {personalInfo.longBio}
            </p>
            <p className="reveal-line text-lg text-muted-foreground leading-relaxed">
              Whether it&apos;s architecting a real-time messaging system handling millions of events,
              optimising database queries that power entire platforms, or crafting an interaction
              that makes users pause and notice — I care about every layer.
            </p>
            <p className="reveal-line text-lg text-muted-foreground leading-relaxed">
              Currently open to full-time roles and freelance projects. If you have something
              interesting, I&apos;d love to hear about it.
            </p>

            {/* Tags row */}
            <div className="reveal-line flex flex-wrap gap-2 pt-4">
              {["Frontend Architecture", "Backend Systems", "Performance", "UI/UX"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs border border-border px-3 py-1.5 rounded-full text-muted-foreground font-medium tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
