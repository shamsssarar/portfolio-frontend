"use client";

import { motion, type Variants } from "framer-motion";
import {
  Mail,
  Phone,
  MessageSquare,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";
import { CopyEmailButton } from "@/components/ui/RecruiterActions";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";
import { siteConfig } from "@/lib/site-config";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // Honeypot field
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2) {
      setSubmitStatus({
        type: "error",
        message: "Please enter your name (at least 2 characters).",
      });
      return;
    }

    if (trimmedMessage.length < 10) {
      setSubmitStatus({
        type: "error",
        message: "Please write a message of at least 10 characters.",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: formData.subject.trim(),
          message: trimmedMessage,
          website: formData.website,
        }),
        signal: AbortSignal.timeout(10000),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (response.ok) {
        setSubmitStatus({
          type: "success",
          message: "Protocol successful. Message sent.",
        });
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          website: "",
        });
      } else {
        setSubmitStatus({
          type: "error",
          message:
            payload.error || "Failed to send message. Please try again.",
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Request timed out or connection failed. Please try again or email directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 border-t border-border/50 bg-transparent relative z-10 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center md:text-left"
        >
          <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
            <span className="text-xs font-mono tracking-[0.2em] uppercase text-muted shrink-0">
              04 // Communication Channel
            </span>
            <div
              aria-hidden="true"
              className="hidden sm:block h-px flex-grow max-w-xs bg-gradient-to-r from-muted/60 via-border to-transparent telemetry-rule"
            />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Initiate Protocol<span className="text-muted">.</span>
          </h2>
          <p className="text-muted mt-4 max-w-2xl text-base md:text-lg mx-auto md:mx-0">
            Currently open for remote full-stack roles. Whether you have a
            question or want to discuss a potential opportunity, I&apos;ll get
            back to you promptly.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left Column: Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col gap-8"
          >
            <motion.div
              variants={itemVariants}
              className="flex items-start gap-4"
            >
              <div className="p-3 bg-background border border-border rounded-lg text-foreground shadow-lg">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-lg font-medium text-foreground mb-1">
                  Email
                </h3>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-muted hover:text-accent transition-colors break-all"
                  >
                    {siteConfig.email}
                  </a>
                  <CopyEmailButton variant="inline" />
                </div>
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
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="text-muted hover:text-accent transition-colors"
                >
                  {siteConfig.phoneDisplay}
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
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-accent transition-colors"
                >
                  Message on WhatsApp
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <SpotlightSurface
            beam
            className="p-6 md:p-8 rounded-2xl bg-[#0a0a0a]/90 shadow-2xl"
          >
            <motion.form
              onSubmit={handleSubmit}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-col gap-4 relative z-20"
            >
            {/* Hidden Honeypot Trap */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                type="text"
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={handleChange}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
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
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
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
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  maxLength={120}
                  autoComplete="email"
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
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                maxLength={140}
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
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                minLength={10}
                maxLength={2500}
                rows={5}
                placeholder="Hello Shams, I'd like to discuss..."
                className="px-4 py-3 bg-[#0a0a0a] border border-border rounded-md text-foreground focus:outline-none focus:border-muted transition-colors resize-none shadow-lg"
              />
            </div>

            {submitStatus.type && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-center gap-2 text-sm mt-2 ${
                  submitStatus.type === "success"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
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
          </SpotlightSurface>
        </div>
      </div>
    </section>
  );
}
