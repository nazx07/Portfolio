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
              I am a results-driven <span className="text-foreground font-medium">Full Stack Developer and Business Mentor</span> based in Kerala, India, focused on building scalable digital solutions and helping businesses grow through technology. With hands-on experience in modern web development and freelancing, I combine technical expertise with strategic thinking.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground relative z-10">
              I am also actively exploring <span className="text-foreground font-medium">AI/ML</span> to create smarter, future-ready systems. My goal is to build impactful products, generate multiple income streams, and continuously evolve in both technology and business.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
