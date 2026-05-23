"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/_ui/SocialIcons";
import { projects } from "@/data/portfolio";

/* Individual project card */
function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: "easeOut" as const, delay: (index % 3) * 0.08 }}
      className="group relative border border-border rounded-xl overflow-hidden bg-card hover:border-primary/40 transition-all duration-500 flex flex-col"
    >
      {/* Top color bar */}
      <div
        className="h-px w-full"
        style={{ background: "linear-gradient(to right, transparent, var(--primary), transparent)" }}
      />

      <div className="p-6 flex flex-col flex-1">
        {/* Number + links */}
        <div className="flex items-start justify-between mb-6">
          <span
            className="font-display font-bold text-5xl leading-none select-none"
            style={{ color: "color-mix(in srgb, var(--primary) 10%, transparent)" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                data-cursor="code"
                className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200"
              >
                <GithubIcon className="w-3.5 h-3.5" />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live"
                data-cursor="open"
                className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-xl mb-3 group-hover:text-primary transition-colors duration-300 leading-tight">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="text-[11px] border border-border px-2 py-0.5 rounded-full text-muted-foreground font-medium tracking-wide"
            >
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="text-[11px] text-muted-foreground self-center">
              +{project.tech.length - 4}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <span className="w-8 h-px bg-primary" />
          <span className="text-xs text-primary font-medium tracking-[0.3em] uppercase">Work</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <h2
            className="font-display font-bold leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Selected<br />
            <span className="text-primary">projects.</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
            A mix of SaaS platforms, CRMs, and e-commerce — built for production, not portfolios.
          </p>
        </div>

        {/* Featured: 2-col large cards */}
        <div className="grid lg:grid-cols-2 gap-4 mb-4">
          {featured.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Rest: 3-col smaller cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {rest.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i + featured.length} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 pt-4 border-t border-border"
        >
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="open"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-200 font-medium"
          >
            <GithubIcon className="w-4 h-4" />
            View all projects on GitHub
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
