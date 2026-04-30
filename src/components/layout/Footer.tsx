import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-6 border-t border-border bg-background">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-muted">
          &copy; {currentYear} Shams Sarar. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link href="#home" className="text-sm text-muted hover:text-foreground transition-colors">
            Back to Top
          </Link>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-sm text-muted hover:text-foreground transition-colors">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-sm text-muted hover:text-foreground transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}