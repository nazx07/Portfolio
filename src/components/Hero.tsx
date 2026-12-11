"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Animated Subtle Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      
      {/* Floating orbs */}
      <motion.div 
        animate={{ y: [0, -20, 0], opacity: [0.5, 0.8, 0.5] }} 
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -z-10 mix-blend-screen" 
      />
      <motion.div 
        animate={{ y: [0, 20, 0], opacity: [0.3, 0.6, 0.3] }} 
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] -z-10 mix-blend-screen" 
      />

      <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium border-primary/20 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            Open to Full-Stack Roles &amp; Select Freelance Projects
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            Full-Stack &amp; AI <br className="hidden md:block"/> Software Developer <br className="hidden md:block"/> Building Scalable Apps
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground font-semibold">
            Next.js <span className="text-primary mx-1">|</span> React &amp; TypeScript <span className="text-primary mx-1">|</span> Python &amp; Django <span className="text-primary mx-1">|</span> Node.js &amp; SQL
          </p>
          
          <p className="text-base md:text-lg text-muted-foreground/90 md:max-w-lg leading-relaxed border-l-2 border-primary pl-4">
            2026 Computer Engineering graduate building production-ready web platforms, RESTful APIs, and AI-integrated workflows from scratch.
          </p>
          
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href="#projects"
              className="px-8 py-4 bg-foreground text-background font-bold rounded-full flex items-center gap-2 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-300"
            >
              View Projects <ArrowRight size={20} />
            </a>
            <a
              href="/Naseem_Nissamudeen_Resume.pdf"
              download
              className="px-8 py-4 glass hover:bg-secondary/50 font-bold rounded-full flex items-center gap-2 transition-all duration-300 hover:shadow-lg"
            >
              Download Resume <Download size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative perspective-1000 z-20"
        >
          {/* Premium Image Container */}
          <div className="relative w-full aspect-[4/5] max-w-sm mx-auto md:ml-auto group">
            {/* Soft background glow (animated on hover) */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/30 to-purple-500/30 rounded-[2.5rem] blur-2xl -z-10 opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
            
            {/* Rotated premium offset card */}
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-tr from-foreground/10 to-transparent transform rotate-3 border border-border group-hover:rotate-6 transition-transform duration-700" />
            
            {/* Main image container */}
            <div className="absolute inset-0 rounded-[2rem] overflow-hidden glass z-10 border border-white/10 shadow-2xl group-hover:shadow-[0_0_40px_rgba(255,255,255,0.1)] transition-all duration-500">
              <Image
                src="/Naseem.jpg"
                alt="Naseem Nissamudeen"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-center group-hover:scale-110 transition-transform duration-700 brightness-110 contrast-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
