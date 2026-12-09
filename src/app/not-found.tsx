import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center px-6 pt-28 pb-16">
      <div className="max-w-lg w-full text-center p-10 rounded-2xl border border-border bg-[#0a0a0a]/90 backdrop-blur-md shadow-2xl">
        <span className="text-xs font-mono uppercase tracking-widest text-muted">
          Error 404 // Route Unresolved
        </span>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mt-3 mb-4">
          Resource Not Found<span className="text-muted">.</span>
        </h1>
        <p className="text-muted leading-relaxed mb-8">
          The page or architecture document you requested does not exist or has
          been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background font-medium rounded-md hover:bg-muted transition-colors"
        >
          <ArrowLeft size={18} />
          Return to Portfolio
        </Link>
      </div>
    </main>
  );
}
