import React from "react";
import { motion } from "framer-motion";

const skills = [
  "React",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Git"
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-2xl font-semibold tracking-tight">Skills & Tech Stack</h2>
          <div className="h-[1px] flex-1 bg-white/5" />
        </div>

        <div className="flex flex-wrap gap-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="px-5 py-2.5 rounded-full bg-card border border-white/5 text-sm font-medium text-foreground hover:border-primary/30 hover:bg-primary/5 transition-colors cursor-default"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
