"use client";

import { motion } from "framer-motion";
import { Monitor, PhoneCall, Rocket, Search } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Website Development",
      description: "Custom, high-performance websites built with modern frameworks tailored to your brand.",
      icon: <Monitor size={32} className="text-foreground" />,
    },
    {
      title: "Freelance Projects",
      description: "Dedicated full-stack development services to bring your ideas to life quickly and efficiently.",
      icon: <Rocket size={32} className="text-foreground" />,
    },
    {
      title: "Business Consultation",
      description: "Strategic insights on digital growth, technical architecture, and online presence.",
      icon: <PhoneCall size={32} className="text-foreground" />,
    },
    {
      title: "Digital Solutions",
      description: "End-to-end digital transformation, SEO optimization, and workflow automation.",
      icon: <Search size={32} className="text-foreground" />,
    },
  ];

  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      {/* Background flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">What I Do</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Providing end-to-end digital solutions that drive value and accelerate growth.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl hover:bg-secondary/20 transition-all duration-300 group"
            >
              <div className="mb-6 p-4 bg-background inline-block rounded-2xl shadow-sm border border-border group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
