"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ExternalLink, ArrowRight, X } from "lucide-react";
import { GithubIcon } from "@/components/_ui/SocialIcons";
import { ProjectModal } from "@/components/_ui/ProjectModal";
import { projects, personalInfo, type Project } from "@/data/portfolio";

/* Aggregate unique tech tags ranked by frequency across projects */
const filterTags = Array.from(
  projects
    .flatMap((p) => p.tech)
    .reduce((map, t) => map.set(t, (map.get(t) ?? 0) + 1), new Map<string, number>())
    .entries()
)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 8)
  .map(([tag]) => tag);

/* 3D tilt wrapper */
function TiltCard({
  children,
  className,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const gX   = useMotionValue(50);
  const gY   = useMotionValue(50);
  const springX = useSpring(rotX, { stiffness: 300, damping: 28 });
  const springY = useSpring(rotY, { stiffness: 300, damping: 28 });

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r   = el.getBoundingClientRect();
    const x   = (e.clientX - r.left) / r.width;
    const y   = (e.clientY - r.top)  / r.height;
    rotX.set(-(y - 0.5) * 12);
    rotY.set( (x - 0.5) * 12);
    gX.set(x * 100);
    gY.set(y * 100);
  }, [rotX, rotY, gX, gY]);

  const onLeave = useCallback(() => {
    rotX.set(0);
    rotY.set(0);
    gX.set(50);
    gY.set(50);
  }, [rotX, rotY, gX, gY]);

  return (
    <motion.div
      ref={ref}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 900 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0,  scale: 1    }}
      exit={{ opacity: 0, y: 16, scale: 0.95 }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
    >
      <TiltCard
        onClick={() => onOpen(project)}
        className="group relative border border-border rounded-xl overflow-hidden bg-card hover:border-primary/40 transition-colors duration-500 flex flex-col h-full cursor-pointer"
      >
        {/* Top gradient bar */}
        <div
          className="h-px w-full shrink-0"
          style={{ background: "linear-gradient(to right, transparent, var(--primary), transparent)" }}
        />

        <div className="p-6 flex flex-col flex-1">
          {/* Number + featured badge */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <span
                className="font-display font-bold text-5xl leading-none select-none"
                style={{ color: "color-mix(in srgb, var(--primary) 10%, transparent)" }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              {project.featured && (
                <span className="text-[10px] border border-primary/40 text-primary px-2 py-0.5 rounded-full font-medium tracking-wide">
                  Featured
                </span>
              )}
              {project.live && (
                <span className="flex items-center gap-1 text-[10px] text-green-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shrink-0" />
                  Live
                </span>
              )}
            </div>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  data-cursor="code"
                  onClick={(e) => e.stopPropagation()}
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
                  aria-label="Live site"
                  data-cursor="open"
                  onClick={(e) => e.stopPropagation()}
                  className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          <h3 className="font-display font-bold text-xl mb-3 group-hover:text-primary transition-colors duration-300 leading-tight">
            {project.title}
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
            {project.description}
          </p>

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

          {/* Impact stat */}
          {project.impact && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-5 pt-4 border-t border-border/50 flex items-baseline gap-2"
            >
              <span className="font-display font-bold text-xl text-primary leading-none">{project.impact.value}</span>
              <span className="text-xs text-muted-foreground">{project.impact.label}</span>
            </motion.div>
          )}

          {/* Click hint */}
          <div className={`flex items-center gap-1.5 text-xs text-muted-foreground/50 group-hover:text-primary/60 transition-colors duration-300 ${project.impact ? "mt-3" : "mt-5"}`}>
            <span>Click to view case study</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featured = projects.filter((p) => p.featured);
  const rest      = projects.filter((p) => !p.featured);

  const applyFilter = (p: Project) =>
    !activeFilter || p.tech.includes(activeFilter);

  const visibleFeatured = featured.filter(applyFilter);
  const visibleRest     = rest.filter(applyFilter);

  return (
    <section id="projects" className="py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <span className="w-8 h-px bg-primary" />
          <span className="text-xs text-primary font-medium tracking-[0.3em] uppercase">Work</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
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

        {/* Filter strip */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          <span className="text-xs text-muted-foreground font-medium mr-1">Filter by:</span>
          {filterTags.map((tag) => {
            const active = activeFilter === tag;
            return (
              <motion.button
                key={tag}
                onClick={() => setActiveFilter(active ? null : tag)}
                whileTap={{ scale: 0.94 }}
                className={[
                  "text-xs px-3 py-1.5 rounded-full font-medium tracking-wide border transition-all duration-200",
                  active
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
                ].join(" ")}
              >
                {tag}
              </motion.button>
            );
          })}
          <AnimatePresence>
            {activeFilter && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => setActiveFilter(null)}
                className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200"
              >
                <X className="w-3 h-3" />
                Clear
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Featured 2-col grid */}
        <AnimatePresence mode="popLayout">
          {visibleFeatured.length > 0 && (
            <motion.div layout className="grid lg:grid-cols-2 gap-4 mb-4">
              {visibleFeatured.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} onOpen={setSelectedProject} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Rest 3-col grid */}
        <AnimatePresence mode="popLayout">
          {visibleRest.length > 0 && (
            <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
              {visibleRest.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i + featured.length} onOpen={setSelectedProject} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        <AnimatePresence>
          {visibleFeatured.length === 0 && visibleRest.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-20 text-center text-muted-foreground text-sm"
            >
              No projects use <span className="text-primary font-medium">{activeFilter}</span>.
            </motion.div>
          )}
        </AnimatePresence>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 pt-4 border-t border-border"
        >
          <a
            href={personalInfo.github}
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

      {/* Project detail modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
