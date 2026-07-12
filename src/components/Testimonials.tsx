"use client";

import { motion } from "framer-motion";
import { MessageSquareQuote, Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ahmed K.",
      role: "CEO, E-Commerce Startup",
      content: "Naseem exceeded our expectations. His deep understanding of both business strategy and scalable web architecture completely transformed our platform. Conversion rates immediately jumped.",
      rating: 5
    },
    {
      name: "Sarah M.",
      role: "Director, Educational Consultancy",
      content: "A brilliant developer who fundamentally understands client needs. The study abroad portal he built was extremely fast, beautifully designed, and highly optimized for our inbound conversions.",
      rating: 5
    },
    {
      name: "John D.",
      role: "Founder, Tech Solutions",
      content: "Bringing Naseem in for our dashboard architecture was the best decision. His AI/ML integration skills are superb, and he delivers robust solutions on time.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/10 rounded-full blur-[100px] -z-10 mix-blend-screen" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/10 rounded-full blur-[100px] -z-10 mix-blend-screen" />

      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Client Feedback</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real feedback from professionals and businesses I have collaborated with.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="glass p-8 rounded-3xl border border-border/50 hover:border-primary/30 transition-all duration-300 relative group flex flex-col hover:shadow-2xl hover:-translate-y-2"
            >
              <MessageSquareQuote size={40} className="absolute top-6 right-6 text-primary/10 group-hover:text-primary/20 transition-colors duration-300" />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-emerald-500 text-emerald-500" />
                ))}
              </div>
              
              <p className="text-foreground/90 leading-relaxed italic mb-8 flex-grow relative z-10">
                "{test.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-foreground tracking-tight">{test.name}</h4>
                  <p className="text-sm font-semibold text-muted-foreground">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
