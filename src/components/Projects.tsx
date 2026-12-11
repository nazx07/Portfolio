"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "Vyapar OS – Multi-Tenant Business ERP",
      description:
        "A live multi-tenant billing, invoicing, and inventory management SaaS featuring OCR invoice scanning, PostgreSQL Row-Level Security, and real-time financial analytics.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
      image: "/vyapar-os.png",
      live: "https://vyaparos-beryl.vercel.app",
      github: "https://github.com/nazx07/vyaparos",
    },
    {
      title: "ArchGen – AI Software Architecture Generator",
      description:
        "Full-stack AI developer tool that converts natural language software requirements into structured system architecture diagrams and technical specs using LLM APIs.",
      tech: ["React", "TypeScript", "Python", "Django REST Framework", "LLM APIs"],
      image: "/archgen.png",
      live: "https://github.com/nazx07/archgen",
      github: "https://github.com/nazx07/archgen",
    },
    {
      title: "Al-Hilm Abroad Education Portal",
      description:
        "Responsive student admissions web platform with university listings, country comparison sliders, and automated multi-channel WhatsApp & callback inquiry workflows.",
      tech: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
      image: "/al-hilm.png",
      live: "https://alhilmabroad.netlify.app",
      github: "https://github.com/nazx07",
    },
    {
      title: "Node.js Inventory Management REST API",
      description:
        "Production-structured RESTful backend service with full CRUD endpoints, category filtering, Mongoose schema validation, and MongoDB Atlas integration.",
      tech: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST API"],
      image: "/node-api.png",
      live: "https://github.com/nazx07/node-inventory-api",
      github: "https://github.com/nazx07/node-inventory-api",
    },
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A curated selection of full-stack web platforms, AI tools, and backend APIs I have engineered.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-3xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-300 group shadow-lg hover:shadow-2xl flex flex-col justify-between bg-card/40"
            >
              <div>
                <div className="relative h-56 w-full overflow-hidden bg-secondary">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-8 pb-4">
                  <h3 className="text-xl md:text-2xl font-bold mb-3 tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="p-8 pt-0 space-y-6">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-semibold px-3 py-1 rounded-full bg-background border border-border text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-2 border-t border-border/50">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                  >
                    Live Demo <ExternalLink size={16} />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Source Code <Github size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
