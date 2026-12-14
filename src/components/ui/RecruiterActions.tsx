"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  X,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function triggerResumeModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("sd:open-resume"));
  }
}

export function CopyEmailButton({
  variant = "pill",
  className = "",
}: {
  variant?: "pill" | "inline";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address to clipboard"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-border bg-background text-xs font-mono text-muted hover:text-foreground hover:border-muted transition-colors ${className}`.trim()}
      >
        {copied ? (
          <>
            <Check size={12} className="text-emerald-400" />
            <span className="text-emerald-400">Copied</span>
          </>
        ) : (
          <>
            <Copy size={12} />
            <span>Copy</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`group inline-flex items-center gap-2 px-4 py-3 rounded-md border border-border bg-surface/90 text-sm font-medium text-muted hover:text-foreground hover:border-muted transition-colors ${className}`.trim()}
    >
      {copied ? (
        <>
          <Check size={16} className="text-emerald-400" />
          <span className="text-emerald-400">Email Copied</span>
        </>
      ) : (
        <>
          <Copy
            size={16}
            className="group-hover:scale-105 transition-transform"
          />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}

export function OpenResumeModalButton({
  label = "Preview Resume",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <button type="button" onClick={triggerResumeModal} className={className}>
      {label}
    </button>
  );
}

export function ResumeViewerModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("sd:open-resume", handleOpen);
    return () => window.removeEventListener("sd:open-resume", handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const pdfViewerSrc = `${siteConfig.resumePath}#view=FitH&navpanes=0`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${siteConfig.name} Resume Viewer`}
      onClick={() => setIsOpen(false)}
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl h-[88vh] max-h-[920px] flex flex-col bg-surface rounded-2xl border border-border shadow-[0_24px_80px_rgba(0,0,0,0.5)] overflow-hidden"
      >
        {/* Top Modal Action Bar */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-border flex flex-wrap items-center justify-between gap-3 bg-surface-sunken shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText size={18} className="text-muted shrink-0" />
            <span className="text-xs sm:text-sm font-mono text-foreground truncate">
              {siteConfig.resumeDownloadName}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-background text-xs font-mono text-muted hover:text-foreground hover:border-muted transition-colors"
            >
              <ExternalLink size={13} />
              <span>New Tab</span>
            </a>
            <a
              href={siteConfig.resumePath}
              download={siteConfig.resumeDownloadName}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-foreground text-background text-xs font-mono font-semibold hover:bg-muted transition-colors"
            >
              <Download size={13} />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close resume preview"
              className="p-1.5 rounded-md text-muted hover:text-foreground hover:bg-surface-elevated transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Full-Bleed Flex-1 PDF Viewport with Mobile/Plugin Fallback */}
        <div className="relative flex-1 min-h-0 w-full bg-surface-sunken">
          <object
            data={pdfViewerSrc}
            type="application/pdf"
            aria-label={`${siteConfig.name} Resume PDF`}
            className="absolute inset-0 w-full h-full block border-0"
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-surface-sunken">
              <FileText size={36} className="text-muted mb-4" />
              <p className="text-base font-medium text-foreground mb-2">
                Inline PDF preview isn&apos;t supported in this browser view.
              </p>
              <p className="text-sm text-muted max-w-md mb-6">
                Open the resume in a full browser tab or download the PDF
                directly below.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={siteConfig.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-border bg-surface text-sm font-medium text-foreground hover:border-muted transition-colors"
                >
                  <ExternalLink size={15} />
                  Open in New Tab
                </a>
                <a
                  href={siteConfig.resumePath}
                  download={siteConfig.resumeDownloadName}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-foreground text-background text-sm font-medium hover:bg-muted transition-colors"
                >
                  <Download size={15} />
                  Download Resume
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
}
