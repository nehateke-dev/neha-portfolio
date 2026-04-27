import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full border-t border-white/5 py-8 mt-24">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          © {currentYear} Neha. Built with React & Tailwind.
        </p>
        <p className="text-xs text-muted-foreground/50">
          Designed with intention.
        </p>
      </div>
    </footer>
  );
}
