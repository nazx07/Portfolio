"use client";

import { motion } from "framer-motion";
import { Code2, Server, Wrench } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Code2 size={24} />,
      skills: ["Next.js", "React", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 / CSS3"],
      delay: 0.1
    },
    {
      title: "Backend & Databases",
      icon: <Server size={24} />,
      skills: ["Python", "Django REST Framework", "Node.js", "Express.js", "PostgreSQL", "Supabase", "MongoDB"],
      delay: 0.2
    },
    {
      title: "AI, Tools & Deployment",
      icon: <Wrench size={24} />,
      skills: ["Git & GitHub", "REST APIs", "LLM Integration", "Vercel", "Postman", "VS Code"],
      delay: 0.3
    },
  ];

  return (
    <section id="skills" className="py-24 bg-secondary/10 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Technical Skills</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Core technologies and frameworks I use to design, build, and deploy full-stack web applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: category.delay }}
              className="glass p-8 rounded-3xl border border-border/50 hover:border-primary/50 transition-all duration-300 group shadow-lg hover:shadow-2xl hover:-translate-y-2 bg-card/40 flex flex-col"
            >
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/10 flex items-center justify-center mb-8 text-primary shadow-sm group-hover:scale-110 transition-transform duration-500">
                {category.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-6 tracking-tight">{category.title}</h3>
              <div className="flex flex-wrap gap-3 mt-auto">
                {category.skills.map((skill) => (
                  <span key={skill} className="text-sm font-semibold px-4 py-2 rounded-xl bg-background border border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
