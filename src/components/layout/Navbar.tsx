"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/Icons";
import { triggerCommandPalette } from "@/components/ui/CommandPalette";
import { Magnetic } from "@/components/ui/Magnetic";
import { triggerResumeModal } from "@/components/ui/RecruiterActions";
import { ThemeToggleButton } from "@/components/ui/ThemeProvider";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { id: "about", name: "About", href: "/#about" },
  { id: "skills", name: "Skills", href: "/#skills" },
  { id: "experience", name: "Experience", href: "/#experience" },
  { id: "projects", name: "Projects", href: "/#projects" },
  { id: "contact", name: "Contact", href: "/#contact" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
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

  useEffect(() => {
    if (pathname.startsWith("/projects")) {
      return;
    }

    const computeActiveSection = () => {
      if (window.scrollY < 260) {
        setActiveSection((prev) => (prev !== "" ? "" : prev));
        return;
      }

      const probeY = window.innerHeight * 0.38;
      let matched = "";

      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          matched = link.id;
        }
      }

      setActiveSection((prev) => (prev !== matched ? matched : prev));
    };

    computeActiveSection();
    window.addEventListener("scroll", computeActiveSection, { passive: true });
    window.addEventListener("resize", computeActiveSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", computeActiveSection);
      window.removeEventListener("resize", computeActiveSection);
    };
  }, [pathname]);

  const resolvedActive = pathname.startsWith("/projects")
    ? "projects"
    : activeSection;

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
      <nav className="w-full max-w-5xl rounded-2xl md:rounded-full border border-border/70 bg-surface/85 backdrop-blur-md shadow-xl">
        <div className="px-6 h-16 flex items-center justify-between">
          {/* Brand/Logo */}
          <Link href="/" className="flex items-center group">
            <BrandLogo className="text-foreground mr-2 group-hover:text-muted transition-colors" />
            <span className="text-lg font-bold tracking-tighter text-foreground mt-0.5">
              {siteConfig.shortBrand}
              <span className="text-muted">.</span>
            </span>
          </Link>

          {/* Desktop Navigation with Active Scroll-Spy Pill */}
          <div className="hidden md:flex items-center gap-2">
            <div className="flex items-center gap-1 mr-4">
              {navLinks.map((link) => {
                const isActive = resolvedActive === link.id;
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors duration-300 ${
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-foreground/[0.07] border border-foreground/15 -z-10"
                      />
                    )}
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <ThemeToggleButton />

            <button
              type="button"
              onClick={triggerCommandPalette}
              aria-label="Open command palette (Ctrl+K or Cmd+K)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 mr-1 rounded-full border border-border bg-surface-sunken text-xs font-mono text-muted hover:text-foreground hover:border-muted transition-colors"
            >
              <span>⌘K</span>
            </button>

            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={triggerResumeModal}
                className="inline-block px-5 py-2 text-sm font-medium bg-foreground text-background rounded-full hover:bg-muted transition-colors duration-300"
              >
                Preview Resume
              </button>
            </Magnetic>
          </div>

          {/* Mobile Actions & Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggleButton />
            <button
              type="button"
              onClick={triggerCommandPalette}
              aria-label="Open command palette"
              className="px-2.5 py-1 rounded-md border border-border bg-surface-sunken text-xs font-mono text-muted hover:text-foreground"
            >
              ⌘K
            </button>
            <button
              type="button"
              aria-label={
                isOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isOpen}
              className="text-muted hover:text-foreground transition-colors"
              onClick={() => setIsOpen((prev) => !prev)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden border-t border-border/50 bg-transparent px-6 py-4 flex flex-col gap-3 rounded-b-2xl overflow-hidden"
          >
            {navLinks.map((link) => {
              const isActive = resolvedActive === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  className={`text-sm font-medium py-1 transition-colors ${
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                triggerResumeModal();
              }}
              className="mt-2 w-full text-center py-3 text-sm font-medium bg-foreground text-background rounded-xl"
            >
              Preview Resume
            </button>
          </motion.div>
        )}
      </nav>
    </motion.div>
  );
}
