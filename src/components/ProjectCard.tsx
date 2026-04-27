import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  highlight: string;
  demoLink: string;
}

export default function ProjectCard({ title, description, highlight, demoLink }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative flex flex-col justify-between p-8 rounded-2xl bg-card border border-white/5 overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_-5px_rgba(123,97,255,0.15)]"
    >
      {/* Subtle background glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="relative z-10">
        <h3 className="text-xl font-semibold mb-3 text-foreground tracking-tight">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
          {description}
        </p>
      </div>
      
      <div className="relative z-10 mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
        <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
          {highlight}
        </span>
        <a
          href={demoLink}
          className="p-2 rounded-full hover:bg-white/5 transition-colors text-muted-foreground hover:text-primary"
          aria-label={`View ${title} demo`}
        >
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </motion.div>
  );
}
