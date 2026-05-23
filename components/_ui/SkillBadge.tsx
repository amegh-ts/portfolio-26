"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  name: string;
  index?: number;
  className?: string;
}

export function SkillBadge({ name, index = 0, className }: SkillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: index * 0.04,
      }}
      whileHover={{ scale: 1.1, y: -2 }}
    >
      <Badge
        variant="secondary"
        className={cn(
          "px-3 py-1.5 text-sm font-medium border border-border/50 bg-secondary/50 backdrop-blur-sm",
          "hover:border-primary/50 hover:bg-primary/10 hover:text-primary transition-all duration-200",
          className
        )}
      >
        {name}
      </Badge>
    </motion.div>
  );
}
