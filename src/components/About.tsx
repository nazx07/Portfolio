"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            About Me
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
          
          <div className="glass p-8 md:p-12 rounded-3xl text-left space-y-6 relative overflow-hidden border border-border/50 hover:border-border transition-colors shadow-2xl hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] group">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl mix-blend-screen group-hover:scale-150 transition-transform duration-1000" />
            
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground relative z-10">
              I am a 2026 <span className="text-foreground font-medium">Computer Engineering graduate</span> and <span className="text-foreground font-medium">Full-Stack Software Developer</span> based in Kerala, India, focused on building fast, scalable web applications and AI-integrated workflows using <span className="text-foreground font-medium">Next.js, React, TypeScript, Python/Django, Node.js, and PostgreSQL</span>.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground relative z-10">
              Rather than relying only on coursework, I design, build, and deploy end-to-end software—from multi-tenant SaaS platforms (<span className="text-foreground font-medium">VyaparOS</span>) and AI architecture generators (<span className="text-foreground font-medium">ArchGen</span>) to RESTful backend APIs. During my internships at <span className="text-foreground font-medium">First Bench Software</span> and <span className="text-foreground font-medium">LCC Computer Education</span>, I worked on Python data pipelines, API debugging, and structured code reviews. I am available to join immediately for Frontend, Backend, or Full-Stack Developer roles.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
