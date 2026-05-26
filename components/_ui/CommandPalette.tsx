"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, ExternalLink, Mail, FileText, User, Code, Briefcase } from "lucide-react";
import { GithubIcon } from "@/components/_ui/SocialIcons";
import { personalInfo, projects } from "@/data/portfolio";

type Cmd = {
  id: string;
  label: string;
  description?: string;
  icon: React.ReactNode;
  action: () => void;
  group: string;
};

function buildCommands(): Cmd[] {
  const scroll = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  const nav: Cmd[] = [
    { id: "home",       label: "Go to top",       icon: <ArrowRight className="w-4 h-4" />, action: () => window.scrollTo({ top: 0, behavior: "smooth" }), group: "Navigate" },
    { id: "about",      label: "About",            icon: <User className="w-4 h-4" />,       action: () => scroll("#about"),      group: "Navigate" },
    { id: "skills",     label: "Skills",           icon: <Code className="w-4 h-4" />,       action: () => scroll("#skills"),     group: "Navigate" },
    { id: "projects",   label: "Projects",         icon: <Briefcase className="w-4 h-4" />, action: () => scroll("#projects"),   group: "Navigate" },
    { id: "experience", label: "Experience",       icon: <Briefcase className="w-4 h-4" />, action: () => scroll("#experience"), group: "Navigate" },
    { id: "contact",    label: "Contact",          icon: <Mail className="w-4 h-4" />,       action: () => scroll("#contact"),    group: "Navigate" },
  ];

  const links: Cmd[] = [
    { id: "github",   label: "Open GitHub",   description: personalInfo.github,   icon: <GithubIcon className="w-4 h-4" />,   action: () => window.open(personalInfo.github,   "_blank"), group: "Links" },
    { id: "email",    label: "Send email",    description: personalInfo.email,    icon: <Mail className="w-4 h-4" />,          action: () => window.open(`mailto:${personalInfo.email}`),   group: "Links" },
    { id: "resume",   label: "Download CV",   description: "PDF resume",          icon: <FileText className="w-4 h-4" />,      action: () => window.open(personalInfo.resume, "_blank"),    group: "Links" },
  ];

  const projs: Cmd[] = projects.map((p) => ({
    id: `project-${p.slug}`,
    label: p.title,
    description: p.description.slice(0, 60) + "…",
    icon: <ExternalLink className="w-4 h-4" />,
    action: () => {
      scroll("#projects");
    },
    group: "Projects",
  }));

  return [...nav, ...links, ...projs];
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery]   = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const cmds = buildCommands();

  const filtered = query.trim()
    ? cmds.filter(
        (c) =>
          c.label.toLowerCase().includes(query.toLowerCase()) ||
          c.description?.toLowerCase().includes(query.toLowerCase()) ||
          c.group.toLowerCase().includes(query.toLowerCase())
      )
    : cmds;

  const grouped = filtered.reduce<Record<string, Cmd[]>>((acc, c) => {
    acc[c.group] = acc[c.group] ? [...acc[c.group], c] : [c];
    return acc;
  }, {});

  const run = useCallback((cmd: Cmd) => {
    cmd.action();
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (!open) return;
      if (e.key === "Escape") { setOpen(false); setQuery(""); }
      if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, filtered.length - 1)); }
      if (e.key === "ArrowUp")   { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
      if (e.key === "Enter" && filtered[active]) run(filtered[active]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, active, filtered, run]);

  useEffect(() => {
    if (open) { setTimeout(() => inputRef.current?.focus(), 50); setActive(0); }
  }, [open]);

  useEffect(() => { setActive(0); }, [query]);

  let globalIdx = 0;

  return (
    <>
      {/* Trigger hint in navbar — rendered separately in Navbar */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => { setOpen(false); setQuery(""); }}
              className="fixed inset-0 z-9990 bg-background/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.18, ease: [0.76, 0, 0.24, 1] }}
              className="fixed top-[15vh] left-1/2 -translate-x-1/2 z-9991 w-full max-w-lg"
            >
              <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-2xl">
                {/* Input */}
                <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
                  <Search className="w-4 h-4 text-muted-foreground shrink-0" />
                  <input
                    ref={inputRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Type a command or search…"
                    className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
                  />
                  <kbd className="text-[10px] text-muted-foreground border border-border px-1.5 py-0.5 rounded font-mono">
                    ESC
                  </kbd>
                </div>

                {/* Results */}
                <div className="max-h-[55vh] overflow-y-auto py-2">
                  {Object.entries(grouped).map(([group, items]) => (
                    <div key={group}>
                      <p className="px-5 py-2 text-[10px] font-medium tracking-[0.3em] uppercase text-muted-foreground">
                        {group}
                      </p>
                      {items.map((cmd) => {
                        const idx = globalIdx++;
                        const isActive = idx === active;
                        return (
                          <button
                            key={cmd.id}
                            onClick={() => run(cmd)}
                            onMouseEnter={() => setActive(idx)}
                            className={[
                              "w-full flex items-center gap-3 px-5 py-3 text-left transition-colors duration-100",
                              isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted/40",
                            ].join(" ")}
                          >
                            <span className={isActive ? "text-primary" : "text-muted-foreground"}>
                              {cmd.icon}
                            </span>
                            <span className="flex-1 min-w-0">
                              <span className="text-sm font-medium block">{cmd.label}</span>
                              {cmd.description && (
                                <span className="text-xs text-muted-foreground truncate block">
                                  {cmd.description}
                                </span>
                              )}
                            </span>
                            {isActive && <ArrowRight className="w-3.5 h-3.5 shrink-0 text-primary" />}
                          </button>
                        );
                      })}
                    </div>
                  ))}

                  {filtered.length === 0 && (
                    <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                      No results for &ldquo;{query}&rdquo;
                    </p>
                  )}
                </div>

                {/* Footer hint */}
                <div className="px-5 py-3 border-t border-border flex items-center gap-4 text-[10px] text-muted-foreground">
                  <span><kbd className="font-mono border border-border px-1 rounded">↑↓</kbd> navigate</span>
                  <span><kbd className="font-mono border border-border px-1 rounded">↵</kbd> select</span>
                  <span><kbd className="font-mono border border-border px-1 rounded">esc</kbd> close</span>
                  <span className="ml-auto">⌘K to toggle</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
