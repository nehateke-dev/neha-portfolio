import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 scroll-mt-24 flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-bold tracking-tight mb-4">Let's Connect</h2>
        <p className="text-muted-foreground mb-10 max-w-md mx-auto">
          Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
        </p>

        <div className="flex justify-center gap-6">
          <a
            href="#"
            className="flex items-center justify-center w-14 h-14 rounded-full bg-card border border-white/5 hover:border-primary/40 hover:bg-primary/10 hover:-translate-y-1 hover:shadow-[0_0_20px_-5px_rgba(123,97,255,0.2)] transition-all duration-300 text-muted-foreground hover:text-primary"
            aria-label="GitHub"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href="#"
            className="flex items-center justify-center w-14 h-14 rounded-full bg-card border border-white/5 hover:border-primary/40 hover:bg-primary/10 hover:-translate-y-1 hover:shadow-[0_0_20px_-5px_rgba(123,97,255,0.2)] transition-all duration-300 text-muted-foreground hover:text-primary"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href="mailto:neha@example.com"
            className="flex items-center justify-center w-14 h-14 rounded-full bg-card border border-white/5 hover:border-primary/40 hover:bg-primary/10 hover:-translate-y-1 hover:shadow-[0_0_20px_-5px_rgba(123,97,255,0.2)] transition-all duration-300 text-muted-foreground hover:text-primary"
            aria-label="Email"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
