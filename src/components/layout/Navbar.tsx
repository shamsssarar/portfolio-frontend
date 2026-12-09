"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/Icons";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (isOpen) {
      setIsHidden((prev) => (prev ? false : prev));
      return;
    }
    const previous = scrollY.getPrevious() ?? 0;
    const shouldHide = latest > previous && latest > 150;
    setIsHidden((prev) => (prev !== shouldHide ? shouldHide : prev));
  });

  return (
    <motion.div
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-150%", opacity: 0 },
      }}
      initial="visible"
      animate={isHidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-6 inset-x-0 z-50 flex justify-center px-4"
    >
      <nav className="w-full max-w-5xl rounded-2xl md:rounded-full border border-border/50 bg-[#050505]/80 backdrop-blur-md shadow-2xl">
        <div className="px-6 h-16 flex items-center justify-between">
          {/* Brand/Logo */}
          <Link href="/" className="flex items-center group">
            <BrandLogo className="text-foreground mr-2 group-hover:text-muted transition-colors" />
            <span className="text-lg font-bold tracking-tighter text-foreground mt-0.5">
              {siteConfig.shortBrand}
              <span className="text-muted">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted hover:text-foreground transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 text-sm font-medium bg-foreground text-background rounded-full hover:scale-105 transition-transform duration-300"
            >
              View Resume
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="md:hidden text-muted hover:text-foreground transition-colors"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden border-t border-border/50 bg-transparent px-6 py-4 flex flex-col gap-4 rounded-b-2xl overflow-hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted hover:text-foreground transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="mt-2 w-full text-center py-3 text-sm font-medium bg-foreground text-background rounded-xl"
            >
              View Resume
            </a>
          </motion.div>
        )}
      </nav>
    </motion.div>
  );
}
