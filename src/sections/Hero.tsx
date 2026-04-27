import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="min-h-[90vh] flex flex-col justify-center pt-20 pb-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-medium text-muted-foreground">Available for work</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
          Hi, I'm Neha. I build clean, functional web applications.
        </h1>
        
        <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10">
          Focused on React development and creating simple, efficient user experiences.
        </p>
        
        <a
          href="#projects"
          className="inline-flex items-center justify-center h-12 px-6 rounded-full bg-primary text-primary-foreground font-medium transition-transform hover:scale-105 active:scale-95 group"
        >
          View Projects
          <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
        </a>
      </motion.div>
    </section>
  );
}
