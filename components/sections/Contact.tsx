"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/_ui/SocialIcons";
import { personalInfo } from "@/data/portfolio";

function Field({
  id,
  label,
  type = "text",
  placeholder,
  multiline = false,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder: string;
  multiline?: boolean;
}) {
  return (
    <div className="group space-y-1.5">
      <label
        htmlFor={id}
        className="block text-[10px] tracking-[0.3em] uppercase font-medium text-muted-foreground group-focus-within:text-primary transition-colors duration-200"
      >
        {label}
      </label>
      {/* Border lives on this wrapper — no absolute overlap with textarea content */}
      <div className="relative border-b border-border group-focus-within:border-primary transition-colors duration-300">
        {multiline ? (
          <textarea
            id={id}
            name={id}
            placeholder={placeholder}
            required
            style={{ height: "160px" }}
            className="w-full bg-transparent text-foreground text-sm pt-1 pb-2 outline-none resize-none overflow-y-auto placeholder:text-muted-foreground/30 leading-relaxed"
          />
        ) : (
          <input
            id={id}
            name={id}
            type={type}
            placeholder={placeholder}
            required
            className="w-full bg-transparent text-foreground text-sm pt-1 pb-3 outline-none placeholder:text-muted-foreground/30"
          />
        )}
      </div>
    </div>
  );
}

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  return (
    <section id="contact" className="py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="w-8 h-px bg-primary" />
          <span className="text-xs text-primary font-medium tracking-[0.3em] uppercase">Contact</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2
              className="font-display font-extrabold leading-[0.88] tracking-tight mb-10"
              style={{ fontSize: "clamp(2.8rem, 7vw, 6.5rem)" }}
            >
              Let&apos;s build<br />
              <span className="text-primary">something.</span>
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-10 max-w-xs">
              Have a project in mind or just want to say hi? My inbox is always open.
            </p>

            {/* Email CTA */}
            <a
              href={`mailto:${personalInfo.email}`}
              data-cursor="mail"
              className="group relative inline-flex items-center gap-3 overflow-hidden border border-border px-6 py-4 rounded-xl hover:border-primary/40 transition-colors duration-300 w-full sm:w-auto"
            >
              <motion.span
                className="absolute inset-0 bg-primary"
                initial={{ x: "-101%" }}
                whileHover={{ x: "0%" }}
                transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
              />
              <span className="relative z-10 font-medium text-sm group-hover:text-primary-foreground transition-colors duration-200 truncate">
                {personalInfo.email}
              </span>
              <ArrowUpRight className="relative z-10 w-4 h-4 shrink-0 group-hover:text-primary-foreground transition-colors duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Info strip */}
            <div className="mt-12 pt-8 border-t border-border flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shrink-0" />
                <span className="text-muted-foreground font-medium">Open to work</span>
              </div>
              <span className="text-muted-foreground font-medium">{personalInfo.location}</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="open"
                className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="open"
                className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            {status === "sent" ? (
              <div className="h-full flex flex-col justify-center gap-5 py-8">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="text-[10px] tracking-[0.3em] uppercase text-primary font-medium mb-4">Sent</p>
                  <div
                    className="font-display font-extrabold leading-[0.9]"
                    style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
                  >
                    Got it<br />
                    <span className="text-primary">✦</span>
                  </div>
                  <p className="text-muted-foreground mt-4 leading-relaxed">
                    I&apos;ll be in touch within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-sm text-muted-foreground hover:text-primary transition-colors duration-200 border-b border-muted-foreground/30 hover:border-primary pb-0.5"
                  >
                    Send another →
                  </button>
                </motion.div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-8">
                  <Field id="name" label="Name" placeholder="John Doe" />
                  <Field id="email" label="Email" type="email" placeholder="john@example.com" />
                </div>
                <Field id="message" label="Message" placeholder="Tell me about your project…" multiline />

                <div className="flex items-center gap-6 pt-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    data-cursor="send"
                    className="group relative inline-flex items-center gap-2.5 bg-primary text-primary-foreground font-display font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-primary/90 disabled:opacity-50 transition-all duration-200 amber-glow"
                  >
                    {status === "sending" ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                        />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send message
                        <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </>
                    )}
                  </button>

                  <span className="text-xs text-muted-foreground">
                    Usually replies within 24h
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} <span className="text-primary font-medium">{personalInfo.name}</span>
        </p>
        <p className="text-xs text-muted-foreground">
          Designed & built with Next.js · Framer Motion · GSAP
        </p>
      </div>
    </footer>
  );
}
