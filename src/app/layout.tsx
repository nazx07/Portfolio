"use client";

import { Github, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border bg-background">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-center md:text-left space-y-2">
          <a href="#" className="text-xl md:text-2xl font-bold tracking-tighter inline-block mb-2">
            Naseem Nissamudeen<span className="text-primary">.</span>
          </a>
          <p className="text-sm text-muted-foreground font-medium">
            Full-Stack &amp; AI Software Developer — Building fast, scalable web applications.
          </p>
        </div>

        <div className="flex gap-4">
          <a href="https://github.com/nazx07" target="_blank" rel="noreferrer" className="p-3 glass rounded-full hover:bg-secondary transition-colors group" aria-label="GitHub">
            <Github size={20} className="group-hover:text-foreground transition-colors" />
          </a>
          <a href="https://www.linkedin.com/in/naseemnizamudeen" target="_blank" rel="noreferrer" className="p-3 glass rounded-full hover:bg-secondary transition-colors group" aria-label="LinkedIn">
            <Linkedin size={20} className="group-hover:text-blue-500 transition-colors" />
          </a>
          <a href="https://www.instagram.com/nazeem_nizam__" target="_blank" rel="noreferrer" className="p-3 glass rounded-full hover:bg-secondary transition-colors group" aria-label="Instagram">
            <Instagram size={20} className="group-hover:text-pink-500 transition-colors" />
          </a>
        </div>

      </div>
      <div className="container mx-auto px-6 md:px-12 mt-12 text-center text-xs text-muted-foreground">
        &copy; {currentYear} Naseem Nissamudeen. All rights reserved. Designed &amp; Built with Next.js.
      </div>
    </footer>
  );
}
