import React from "react";
import { motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";

const projects = [
  {
    title: "Whisper Diary",
    description:
      "A personal journaling application designed to capture daily thoughts in a clean and private interface.",
    highlight: "State management and use of local storage",
    demoLink: "#",
  },
  {
    title: "Notes Summarizer",
    description:
      "A utility tool that converts long-form text into short, readable summaries for quick understanding.",
    highlight: "Text processing and efficient UI design",
    demoLink: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-2xl font-semibold tracking-tight">Selected Projects</h2>
          <div className="h-[1px] flex-1 bg-white/5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              highlight={project.highlight}
              demoLink={project.demoLink}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
