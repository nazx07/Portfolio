"use client";

import { motion } from "framer-motion";
import { Send, MapPin, Mail, Phone, MessageCircle, Linkedin, Github } from "lucide-react";
import { useState, useRef } from "react";
import { sendEmail } from "@/app/actions/sendEmail";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [inquiryType, setInquiryType] = useState("Full-Time / Internship Role");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    setStatus("idle");
    setErrorMessage("");

    const rawMessage = formData.get("message") as string;
    formData.set("message", `[Inquiry Type: ${inquiryType}]\n\n${rawMessage}`);

    const result = await sendEmail(formData);

    setIsSubmitting(false);

    if (result.error) {
      setStatus("error");
      setErrorMessage(result.error);
    } else {
      setStatus("success");
      if (formRef.current) {
        formRef.current.reset();
      }
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Hire Me or Start a Project
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Looking to hire a Full-Stack Developer or need a custom website, ERP, or AI solution built? Send a message below or chat directly on WhatsApp.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-8"
          >
            <div className="glass p-8 rounded-3xl space-y-7 border border-border/50 shadow-xl">
              <h3 className="text-2xl font-bold tracking-tight">Contact Details</h3>

              <div className="flex items-start gap-4">
                <div className="p-3.5 bg-primary/10 rounded-2xl shrink-0 border border-primary/20">
                  <Mail size={22} className="text-primary" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm text-muted-foreground font-medium mb-1">Email</p>
                  <a href="mailto:naseemnizam007@gmail.com" className="text-sm md:text-base font-semibold hover:text-primary transition-colors break-all block">
                    naseemnizam007@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3.5 bg-green-500/10 rounded-2xl shrink-0 border border-green-500/20">
                  <Phone size={22} className="text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">WhatsApp / Phone</p>
                  <a href="https://wa.me/918136990585" target="_blank" rel="noreferrer" className="text-base font-semibold hover:text-green-500 transition-colors">
                    +91 81369 90585
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3.5 bg-blue-500/10 rounded-2xl shrink-0 border border-blue-500/20">
                  <Linkedin size={22} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">LinkedIn</p>
                  <a href="https://www.linkedin.com/in/naseemnizamudeen" target="_blank" rel="noreferrer" className="text-base font-semibold hover:text-blue-500 transition-colors">
                    naseemnizamudeen
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3.5 bg-secondary rounded-2xl shrink-0 border border-border">
                  <Github size={22} className="text-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">GitHub</p>
                  <a href="https://github.com/nazx07" target="_blank" rel="noreferrer" className="text-base font-semibold hover:text-primary transition-colors">
                    github.com/nazx07
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-4 border-t border-border/50">
                <div className="p-3.5 bg-secondary rounded-2xl shrink-0 border border-border">
                  <MapPin size={22} className="text-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">Location</p>
                  <p className="text-base font-semibold">Kollam / Trivandrum, Kerala (Open to Relocation &amp; Remote)</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass p-8 md:p-10 rounded-3xl"
          >
            <form ref={formRef} action={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium ml-1">Your Name / Company</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium ml-1">Your Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="inquiryType" className="text-sm font-medium ml-1">What are you looking for?</label>
                <select
                  id="inquiryType"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                >
                  <option value="Full-Time / Internship Role">Full-Time / Internship Software Role</option>
                  <option value="Custom Business Website">Freelance: Custom Business Website</option>
                  <option value="Full-Stack Web App / ERP">Freelance: Full-Stack Web App / Billing ERP</option>
                  <option value="AI / API Integration">Freelance: AI Chatbot or API Integration</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium ml-1">Project Details or Role Information</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Share your project requirements, timeline, or role details..."
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow resize-none"
                ></textarea>
              </div>

              {status === "error" && (
                <p className="text-red-500 text-sm font-medium px-2">{errorMessage || "Failed to send message over server."}</p>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-foreground text-background rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-70 transition-opacity"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : status === "success" ? (
                    "Message Sent Successfully!"
                  ) : (
                    <>Send Inquiry <Send size={18} /></>
                  )}
                </button>

                <a
                  href="https://wa.me/918136990585?text=Hi%20Naseem%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20role%20or%20project."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-4 glass border border-green-500/30 hover:bg-green-500/10 text-foreground rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  Quick WhatsApp Chat <MessageCircle size={18} className="text-green-500" />
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
