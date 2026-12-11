"use client";

import { motion } from "framer-motion";
import { Globe, Layers, Bot, ArrowUpRight } from "lucide-react";

export default function Services() {
  const offerings = [
    {
      title: "Custom Business Websites & Portals",
      description:
        "Fast, SEO-ready, mobile-responsive websites with automated WhatsApp/email lead capture—built with Next.js and Tailwind CSS.",
      deliverables: ["Next.js / React UI", "Mobile Responsive", "WhatsApp & Email Forms"],
      icon: <Globe size={24} />,
      delay: 0.1,
    },
    {
      title: "Full-Stack Web Apps & Billing/ERP Systems",
      description:
        "End-to-end web applications with secure authentication, role-based dashboards, and PostgreSQL/MongoDB databases tailored to your workflow.",
      deliverables: ["Custom Admin Dashboard", "Database & Auth", "Inventory / Booking Logic"],
      icon: <Layers size={24} />,
      delay: 0.2,
    },
    {
      title: "AI Automation & API Integrations",
      description:
        "Integrate smart AI chatbots, document/OCR data extraction, and custom REST APIs into your existing website or business tools.",
      deliverables: ["LLM / Chatbot Setup", "REST API Integration", "Workflow Automation"],
      icon: <Bot size={24} />,
      delay: 0.3,
    },
  ];

  return (
    <section id="services" className="py-24 relative bg-secondary/10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Freelance &amp; Custom Development
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Need a website, custom web app, or AI workflow built for your business? I take on select freelance projects with fast turnaround and clean code.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {offerings.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: item.delay }}
              className="glass p-8 rounded-3xl border border-border/50 hover:border-primary/50 transition-all duration-300 group shadow-lg hover:shadow-2xl hover:-translate-y-2 bg-card/40 flex flex-col justify-between"
            >
              <div>
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-500">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {item.deliverables.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-background border border-border text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                >
                  Request a Quote <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
