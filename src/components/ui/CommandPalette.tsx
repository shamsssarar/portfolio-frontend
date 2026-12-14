"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  ArrowUpRight,
  Copy,
  Download,
  FileText,
  Layers,
  MousePointer2,
  Navigation,
  Search,
  Sparkles,
  SunMoon,
} from "lucide-react";
import { projectsData } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";
import { triggerResumeModal } from "@/components/ui/RecruiterActions";
import { triggerThemeToggle } from "@/components/ui/ThemeProvider";

export function triggerCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("sd:open-cmdk"));
  }
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const handleCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("sd:open-cmdk", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("sd:open-cmdk", handleCustomOpen);
    };
  }, []);

  const runAction = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setFeedback("Email copied to clipboard");
      setTimeout(() => {
        setFeedback(null);
        setOpen(false);
      }, 650);
    } catch {
      runAction(() => {
        window.location.href = `mailto:${siteConfig.email}`;
      });
    }
  };

  const handleToggleMatrix = () => {
    runAction(() => {
      const current = window.sessionStorage.getItem("sd-ambient-matrix");
      const nextPaused = current !== "paused";
      window.sessionStorage.setItem(
        "sd-ambient-matrix",
        nextPaused ? "paused" : "active",
      );
      window.dispatchEvent(
        new CustomEvent<boolean>("sd:matrix-toggle", { detail: nextPaused }),
      );
    });
  };

  const handleToggleCursorTrail = () => {
    runAction(() => {
      const current = window.sessionStorage.getItem("sd-cursor-trail");
      const nextEnabled = current === "off";
      window.sessionStorage.setItem(
        "sd-cursor-trail",
        nextEnabled ? "on" : "off",
      );
      window.dispatchEvent(
        new CustomEvent<boolean>("sd:cursor-toggle", { detail: nextEnabled }),
      );
    });
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Developer Command Palette"
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-[80] flex items-start justify-center pt-[14vh] px-4 bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl border border-border bg-surface shadow-[0_24px_80px_rgba(0,0,0,0.45)] overflow-hidden"
      >
        <Command label="Command Menu" className="w-full">
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border bg-surface-sunken">
            <Search size={16} className="text-muted shrink-0" />
            <Command.Input
              autoFocus
              placeholder="Jump to architecture case study, copy email, preview resume..."
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted/70 focus:outline-none"
            />
            <kbd className="px-2 py-0.5 text-[10px] font-mono rounded border border-border bg-background text-muted shrink-0">
              ESC
            </kbd>
          </div>

          {feedback && (
            <div className="px-4 py-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 border-b border-emerald-500/20">
              {feedback}
            </div>
          )}

          <Command.List className="max-h-[360px] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-sm font-mono text-muted">
              No matching command or architecture route.
            </Command.Empty>

            <Command.Group
              heading="Recruiter Quick Actions"
              className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-muted"
            >
              <Command.Item
                value="Preview Resume Inline Modal PDF"
                onSelect={() => runAction(triggerResumeModal)}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-muted cursor-pointer data-[selected=true]:bg-surface-elevated data-[selected=true]:text-foreground transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <FileText size={15} />
                  <span>Preview Resume Inline</span>
                </span>
                <span className="text-[11px] font-mono text-muted/70">
                  Modal
                </span>
              </Command.Item>

              <Command.Item
                value="Download Resume PDF Shams Sarar"
                onSelect={() =>
                  runAction(() => {
                    const link = document.createElement("a");
                    link.href = siteConfig.resumePath;
                    link.download = siteConfig.resumeDownloadName;
                    link.click();
                  })
                }
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-muted cursor-pointer data-[selected=true]:bg-surface-elevated data-[selected=true]:text-foreground transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Download size={15} />
                  <span>Download Resume PDF</span>
                </span>
                <span className="text-[11px] font-mono text-muted/70">PDF</span>
              </Command.Item>

              <Command.Item
                value={`Copy Email Address ${siteConfig.email}`}
                onSelect={handleCopyEmail}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-muted cursor-pointer data-[selected=true]:bg-surface-elevated data-[selected=true]:text-foreground transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Copy size={15} />
                  <span>Copy Email ({siteConfig.email})</span>
                </span>
                <span className="text-[11px] font-mono text-muted/70">
                  Clipboard
                </span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading="Architecture Case Studies"
              className="mt-2 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-muted"
            >
              {projectsData.map((project) => (
                <Command.Item
                  key={project.id}
                  value={`Case Study ${project.title} ${project.techStack.join(" ")}`}
                  onSelect={() =>
                    runAction(() => router.push(`/projects/${project.id}`))
                  }
                  className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-muted cursor-pointer data-[selected=true]:bg-surface-elevated data-[selected=true]:text-foreground transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Layers size={15} />
                    <span>{project.title}</span>
                  </span>
                  <span className="text-[11px] font-mono text-muted/70">
                    Architecture →
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading="Portfolio Navigation"
              className="mt-2 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-muted"
            >
              {[
                { label: "Home // Hero", href: "/#home" },
                { label: "01 // About & Logic", href: "/#about" },
                { label: "01.5 // Technical Skills", href: "/#skills" },
                { label: "02 // Experience & Leadership", href: "/#experience" },
                { label: "03 // Featured Engineering", href: "/#projects" },
                { label: "04 // Initiate Contact", href: "/#contact" },
              ].map((nav) => (
                <Command.Item
                  key={nav.href}
                  value={`Go to ${nav.label}`}
                  onSelect={() => runAction(() => router.push(nav.href))}
                  className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm text-muted cursor-pointer data-[selected=true]:bg-surface-elevated data-[selected=true]:text-foreground transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Navigation size={14} />
                    <span>{nav.label}</span>
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading="Environment & Profiles"
              className="mt-2 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-muted"
            >
              <Command.Item
                value="Switch Toggle Theme Light Dark Mode Corner Sweep"
                onSelect={() => {
                  setOpen(false);
                  setTimeout(triggerThemeToggle, 40);
                }}
                className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm text-muted cursor-pointer data-[selected=true]:bg-surface-elevated data-[selected=true]:text-foreground transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <SunMoon size={14} />
                  <span>Toggle Theme (Dark / Light)</span>
                </span>
                <span className="text-[11px] font-mono text-muted/70">
                  Corner Sweep
                </span>
              </Command.Item>

              <Command.Item
                value="Toggle Ambient Matrix Rain Background Canvas"
                onSelect={handleToggleMatrix}
                className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm text-muted cursor-pointer data-[selected=true]:bg-surface-elevated data-[selected=true]:text-foreground transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Sparkles size={14} />
                  <span>Toggle Ambient Matrix Rain</span>
                </span>
                <span className="text-[11px] font-mono text-muted/70">
                  Canvas
                </span>
              </Command.Item>

              <Command.Item
                value="Toggle Cursor Trail Ribbon Pointer Effect"
                onSelect={handleToggleCursorTrail}
                className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm text-muted cursor-pointer data-[selected=true]:bg-surface-elevated data-[selected=true]:text-foreground transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <MousePointer2 size={14} />
                  <span>Toggle Cursor Trail</span>
                </span>
                <span className="text-[11px] font-mono text-muted/70">
                  Pointer
                </span>
              </Command.Item>

              <Command.Item
                value="Open GitHub Profile shamsssarar"
                onSelect={() =>
                  runAction(() =>
                    window.open(
                      siteConfig.links.github,
                      "_blank",
                      "noopener,noreferrer",
                    ),
                  )
                }
                className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm text-muted cursor-pointer data-[selected=true]:bg-surface-elevated data-[selected=true]:text-foreground transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <ArrowUpRight size={14} />
                  <span>GitHub Profile</span>
                </span>
                <span className="text-[11px] font-mono text-muted/70">
                  External
                </span>
              </Command.Item>

              <Command.Item
                value="Open LinkedIn Profile Shams Sarar"
                onSelect={() =>
                  runAction(() =>
                    window.open(
                      siteConfig.links.linkedin,
                      "_blank",
                      "noopener,noreferrer",
                    ),
                  )
                }
                className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm text-muted cursor-pointer data-[selected=true]:bg-surface-elevated data-[selected=true]:text-foreground transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <ArrowUpRight size={14} />
                  <span>LinkedIn Profile</span>
                </span>
                <span className="text-[11px] font-mono text-muted/70">
                  External
                </span>
              </Command.Item>
            </Command.Group>
          </Command.List>

          <div className="px-4 py-2.5 border-t border-border bg-surface-sunken flex items-center justify-between text-[11px] font-mono text-muted/80">
            <span>↑↓ Navigate • ↵ Select</span>
            <span>⌘K / Ctrl+K</span>
          </div>
        </Command>
      </div>
    </div>
  );
}
