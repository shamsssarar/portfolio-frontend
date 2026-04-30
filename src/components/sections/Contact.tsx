"use client";

import { motion, Variants } from "framer-motion";
import {
  Mail,
  Phone,
  MessageSquare,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const response = await fetch(
        "https://personal-portfolio-backend.vercel.app/api/contact/submit",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );

      if (response.ok) {
        setSubmitStatus({
          type: "success",
          message: "Protocol successful. Message sent.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" }); 
      } else {
        setSubmitStatus({
          type: "error",
          message: "Failed to send message. Please try again.",
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "Server error. Please check your connection.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      // CHANGED: Removed the backdrop-blur and opaque background. 
      // Set to transparent with relative positioning.
      className="py-24 px-6 border-t border-border/50 bg-transparent relative z-10"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Initiate Protocol<span className="text-muted">.</span>
          </h2>
          <p className="text-muted mt-4 max-w-2xl text-base md:text-lg mx-auto md:mx-0">
            Currently open for remote full-stack roles. Whether you have a
            question or want to discuss a potential opportunity, I'll get back
            to you promptly.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left Column: Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col gap-8"
          >
            <motion.div
              variants={itemVariants}
              className="flex items-start gap-4"
            >
              {/* Keeping the icon boxes solid so they pop against the rain */}
              <div className="p-3 bg-background border border-border rounded-lg text-foreground shadow-lg">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-lg font-medium text-foreground mb-1">
                  Email
                </h3>
                <a
                  href="mailto:your.email@example.com"
                  className="text-muted hover:text-accent transition-colors"
                >
                  your.email@example.com
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex items-start gap-4"
            >
              <div className="p-3 bg-background border border-border rounded-lg text-foreground shadow-lg">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-lg font-medium text-foreground mb-1">
                  Phone
                </h3>
                <a
                  href="tel:+8801XXXXXXXXX"
                  className="text-muted hover:text-accent transition-colors"
                >
                  +880 1XXX XXXXXX
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex items-start gap-4"
            >
              <div className="p-3 bg-background border border-border rounded-lg text-foreground shadow-lg">
                <MessageSquare size={24} />
              </div>
              <div>
                <h3 className="text-lg font-medium text-foreground mb-1">
                  WhatsApp
                </h3>
                <a
                  href="https://wa.me/8801XXXXXXXXX"
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted hover:text-accent transition-colors"
                >
                  Message on WhatsApp
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col gap-4 relative z-20"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-muted"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="px-4 py-3 bg-[#0a0a0a] border border-border rounded-md text-foreground focus:outline-none focus:border-muted transition-colors shadow-lg"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-muted"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="px-4 py-3 bg-[#0a0a0a] border border-border rounded-md text-foreground focus:outline-none focus:border-muted transition-colors shadow-lg"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="subject"
                className="text-sm font-medium text-muted"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Remote Full-Stack Opportunity"
                className="px-4 py-3 bg-[#0a0a0a] border border-border rounded-md text-foreground focus:outline-none focus:border-muted transition-colors shadow-lg"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="text-sm font-medium text-muted"
              >
                Message
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Hello Shams, I'd like to discuss..."
                className="px-4 py-3 bg-[#0a0a0a] border border-border rounded-md text-foreground focus:outline-none focus:border-muted transition-colors resize-none shadow-lg"
              ></textarea>
            </div>

            {submitStatus.type && (
              <div
                className={`flex items-center gap-2 text-sm mt-2 ${submitStatus.type === "success" ? "text-green-500" : "text-red-500"}`}
              >
                {submitStatus.type === "success" ? (
                  <CheckCircle size={16} />
                ) : (
                  <AlertCircle size={16} />
                )}
                {submitStatus.message}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="group flex items-center justify-center gap-2 w-full py-4 mt-2 bg-foreground text-background font-medium rounded-md hover:bg-muted transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              {!isSubmitting && (
                <Send
                  size={18}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}