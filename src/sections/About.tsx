import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-2xl font-semibold tracking-tight">About Me</h2>
          <div className="h-[1px] flex-1 bg-white/5" />
        </div>

        <p className="text-lg text-muted-foreground leading-relaxed">
          I'm Neha, a computer engineering student passionate about web development and design. I enjoy building simple, user-friendly applications that solve real-life problems. Currently, I'm focused on improving my React skills and exploring modern UI design to create clean and professional web experiences.
        </p>
      </motion.div>
    </section>
  );
}
