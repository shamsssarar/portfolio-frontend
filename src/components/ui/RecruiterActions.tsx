"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download, ExternalLink, FileText, X } from "lucide-react";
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
      className={`group inline-flex items-center gap-2 px-4 py-3 rounded-md border border-border bg-[#0a0a0a]/90 text-sm font-medium text-muted hover:text-foreground hover:border-muted transition-colors ${className}`.trim()}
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
    <button
      type="button"
      onClick={triggerResumeModal}
      className={className}
    >
      {label}
    </button>
  );
}

export function ResumeViewerModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    };

    window.addEventListener("sd:open-resume", handleOpen);
    return () => window.removeEventListener("sd:open-resume", handleOpen);
  }, []);

  const closeModal = () => {
    setIsOpen(false);
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={() => setIsOpen(false)}
      onClick={(e) => {
        if (e.target === dialogRef.current) closeModal();
      }}
      aria-label={`${siteConfig.name} Resume Viewer`}
      className="backdrop:bg-black/80 backdrop:backdrop-blur-sm bg-transparent p-0 m-auto w-[94vw] max-w-4xl rounded-2xl border border-border shadow-2xl text-foreground open:flex open:flex-col"
    >
      {isOpen && (
        <div className="flex flex-col h-[85vh] bg-[#0a0a0a] rounded-2xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-border flex flex-wrap items-center justify-between gap-3 bg-[#080808]">
            <div className="flex items-center gap-2.5">
              <FileText size={18} className="text-muted" />
              <span className="text-sm font-mono text-foreground">
                {siteConfig.resumeDownloadName}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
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
                onClick={closeModal}
                aria-label="Close resume preview"
                className="p-1.5 rounded-md text-muted hover:text-foreground hover:bg-white/5 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <iframe
            src={`${siteConfig.resumePath}#view=FitH`}
            title={`${siteConfig.name} Resume`}
            className="w-full flex-grow bg-[#111111]"
          />
        </div>
      )}
    </dialog>
  );
}
