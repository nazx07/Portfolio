"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "Vyapar OS",
      description: "A modern AI-powered business management platform streamlining invoicing, inventory, and financial reporting with AI-assisted insights for SMEs.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
      image: "/vyapar-os.png",
      live: "https://vyaparos-beryl.vercel.app",
      github: "#",
    },
    {
      title: "Al-Hilm Abroad Education",
      description: "A high-conversion landing page and inquiry management system enabling students to explore medical studies abroad seamlessly.",
      tech: ["Next.js", "Framer Motion", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop",
      live: "#",
      github: "#",
    },
    {
      title: "AI Automation Dashboard",
      description: "An internal administrative dashboard integrating multiple LLM APIs to handle data processing, repetitive workflows, and business analytics.",
      tech: ["React", "Python", "OpenAI API", "Node.js"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
      live: "#",
      github: "#",
    },
    {
      title: "Onco",
      description: "A data visualization platform mapping cancer mortality rates across different regions with advanced interactive filtering and analytics.",
      tech: ["Next.js", "D3.js", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=2070&auto=format&fit=crop",
      live: "#",
      github: "#",
    },
    {
      title: "AI Software Architecture Creator",
      description: "An intelligent platform that drafts optimal software architectures and cloud diagrams based on natural language project descriptions.",
      tech: ["React", "TypeScript", "LLM Integration", "AWS"],
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
      live: "#",
      github: "#",
    }
  ];

  return (
    <section id="projects" className="py-24 relative bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Projects</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A curated selection of scalable platforms, AI-driven solutions, and digital products I have engineered.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group glass rounded-3xl overflow-hidden flex flex-col border border-border/50 hover:border-primary/50 transition-all duration-500 shadow-xl hover:shadow-2xl hover:-translate-y-2 bg-card/40"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:opacity-80 transition-opacity duration-500" />
              </div>
              
              <div className="p-8 flex flex-col flex-grow relative">
                <h3 className="text-2xl font-bold mb-3 tracking-tight">{project.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-primary/10 text-primary border border-primary/20">
                      {t}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-6 pt-5 border-t border-border/50">
                  <a href={project.live} className="flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors group/link">
                    <ExternalLink size={18} className="group-hover/link:scale-110 transition-transform" /> Live Demo
                  </a>
                  <a href={project.github} className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors group/link">
                    <Github size={18} className="group-hover/link:scale-110 transition-transform" /> Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-20 text-center flex justify-center"
        >
          <a href="#contact" className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full hover:scale-105 hover:shadow-[0_0_20px_rgba(var(--primary),0.4)] transition-all duration-300">
            Start a Project Together <ExternalLink size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
