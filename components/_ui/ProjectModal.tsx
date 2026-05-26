"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/_ui/SocialIcons";
import { type Project } from "@/data/portfolio";

interface Props {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = project ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 z-[9980] bg-background/75 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed right-0 top-0 bottom-0 z-[9981] w-full max-w-lg bg-card border-l border-border flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-border shrink-0">
              <div className="flex items-center gap-3">
                {project.featured && (
                  <span className="text-[10px] border border-primary/40 text-primary px-2 py-0.5 rounded-full font-medium tracking-wide">
                    Featured
                  </span>
                )}
                <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
                  Case Study
                </span>
              </div>
              <button
                onClick={onClose}
                data-cursor="close"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-8 py-10 space-y-10">
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.5 }}
                  className="font-display font-bold leading-tight mb-5"
                  style={{ fontSize: "clamp(2rem, 5vw, 2.8rem)" }}
                >
                  {project.title}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.5 }}
                  className="text-muted-foreground leading-relaxed text-base"
                >
                  {project.longDescription}
                </motion.p>
              </div>

              {/* Tech */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <p className="text-[10px] font-medium tracking-[0.3em] uppercase text-muted-foreground mb-4">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-sm border border-primary/30 bg-primary/5 text-primary px-3 py-1.5 rounded-full font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Divider */}
              <div className="h-px bg-border" />

              {/* Links */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.5 }}
                className="flex gap-3"
              >
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="open"
                    className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground font-display font-semibold text-sm py-3.5 rounded-full hover:bg-primary/90 transition-colors duration-200 amber-glow"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Live
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="code"
                    className="flex-1 flex items-center justify-center gap-2 border border-border text-foreground font-display font-semibold text-sm py-3.5 rounded-full hover:border-primary hover:text-primary transition-colors duration-200"
                  >
                    <GithubIcon className="w-4 h-4" />
                    GitHub
                  </a>
                )}
                {!project.live && !project.github && (
                  <p className="text-sm text-muted-foreground">Links coming soon.</p>
                )}
              </motion.div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
