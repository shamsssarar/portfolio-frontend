"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-6 pt-28 pb-16">
      <div className="max-w-lg w-full text-center p-10 rounded-2xl border border-border bg-[#0a0a0a]/90 backdrop-blur-md shadow-2xl">
        <span className="text-xs font-mono uppercase tracking-widest text-muted">
          Runtime Exception
        </span>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mt-3 mb-4">
          Something Went Wrong<span className="text-muted">.</span>
        </h1>
        <p className="text-muted leading-relaxed mb-8">
          An unexpected error interrupted rendering. You can retry loading this
          segment or return to the home page.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background font-medium rounded-md hover:bg-muted transition-colors"
          >
            <RotateCcw size={18} />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground font-medium rounded-md hover:border-muted transition-colors"
          >
            Back Home
          </Link>
        </div>
      </div>
    </main>
  );
}
