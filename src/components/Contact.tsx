"use client";

import { motion } from "framer-motion";
import { Send, MapPin, Mail, Phone, ExternalLink, Instagram, Linkedin } from "lucide-react";
import { useState, useRef } from "react";
import { sendEmail } from "@/app/actions/sendEmail";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    setStatus("idle");
    setErrorMessage("");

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
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Let's Connect</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you have a project in mind, a business idea, or just want to say hi, my inbox is always open.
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
            <div className="glass p-8 rounded-3xl space-y-8 border border-border/50 shadow-xl">
              <h3 className="text-2xl font-bold tracking-tight">Contact Details</h3>

              <div className="flex items-start gap-4">
                <div className="p-3.5 bg-primary/10 rounded-2xl shrink-0 border border-primary/20">
                  <Mail size={22} className="text-primary" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm text-muted-foreground font-medium mb-1">Email</p>
                  <a href="mailto:naseemnizam007@gmail.com" className="text-base font-semibold hover:text-primary transition-colors truncate block">
                    naseemnizam007@...
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3.5 bg-green-500/10 rounded-2xl shrink-0 border border-green-500/20">
                  <Phone size={22} className="text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">WhatsApp</p>
                  <a href="https://wa.me/918136990585" target="_blank" rel="noreferrer" className="text-base font-semibold hover:text-green-500 transition-colors">
                    +91 8136990585
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3.5 bg-pink-500/10 rounded-2xl shrink-0 border border-pink-500/20">
                  <Instagram size={22} className="text-pink-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">Instagram</p>
                  <a href="https://www.instagram.com/nazeem_nizam__" target="_blank" rel="noreferrer" className="text-base font-semibold hover:text-pink-500 transition-colors">
                    @nazeem_nizam__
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

              <div className="flex items-start gap-4 pt-4 border-t border-border/50">
                <div className="p-3.5 bg-secondary rounded-2xl shrink-0 border border-border">
                  <MapPin size={22} className="text-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">Location</p>
                  <p className="text-base font-semibold">Trivandrum, Kerala</p>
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
                  <label htmlFor="name" className="text-sm font-medium ml-1">Your Name</label>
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
                <label htmlFor="message" className="text-sm font-medium ml-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow resize-none"
                ></textarea>
              </div>

              {status === "error" && (
                <p className="text-red-500 text-sm font-medium px-2">{errorMessage || "Failed to send message over server."}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-foreground text-background rounded-xl font-medium flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-70 transition-opacity"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : status === "success" ? (
                  "Message Sent successfully!"
                ) : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
