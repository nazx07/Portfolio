"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Rocket, Code2, Briefcase } from "lucide-react";

export default function Achievements() {
  const stats = [
    {
      label: "Live Full-Stack & AI Apps",
      value: "4+",
      icon: <Rocket size={24} />,
    },
    {
      label: "Technical Internships",
      value: "2",
      icon: <Briefcase size={24} />,
    },
    {
      label: "Core Tech Stack",
      value: "12+",
      icon: <Code2 size={24} />,
    },
    {
      label: "Computer Eng. Graduate",
      value: "2026",
      icon: <CheckCircle2 size={24} />,
    },
  ];

  return (
    <section className="py-20 relative bg-primary/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex flex-col items-center justify-center p-6 text-center group"
            >
              <div className="mb-4 p-4 rounded-full bg-primary/10 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-sm border border-primary/20">
                {stat.icon}
              </div>
              <h4 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 text-foreground">
                {stat.value}
              </h4>
              <p className="text-sm md:text-base font-semibold text-muted-foreground">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}