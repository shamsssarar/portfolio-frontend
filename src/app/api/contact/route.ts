import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 3;

const ipRequestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = ipRequestLog.get(ip) ?? [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipRequestLog.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        error: "Too many submissions. Please wait a minute before trying again.",
      },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  // Honeypot anti-spam trap: silently succeed so bots don't adapt
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json(
      { error: "Please enter a valid name (2–80 characters)." },
      { status: 400 },
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 120) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 },
    );
  }

  if (subject.length > 140) {
    return NextResponse.json(
      { error: "Subject must be 140 characters or fewer." },
      { status: 400 },
    );
  }

  if (message.length < 10 || message.length > 2500) {
    return NextResponse.json(
      { error: "Message must be between 10 and 2,500 characters." },
      { status: 400 },
    );
  }

  const backendEndpoint =
    process.env.CONTACT_API_URL ||
    "https://personal-portfolio-backend.vercel.app/api/contact/submit";

  try {
    const upstreamResponse = await fetch(backendEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        subject: subject || "Portfolio Inquiry",
        message,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!upstreamResponse.ok) {
      let upstreamMessage = "Failed to send message. Please try again.";
      try {
        const errData = (await upstreamResponse.json()) as {
          message?: string;
          error?: string;
        };
        if (typeof errData.message === "string" && errData.message.trim()) {
          upstreamMessage = errData.message.trim();
        } else if (typeof errData.error === "string" && errData.error.trim()) {
          upstreamMessage = errData.error.trim();
        }
      } catch {
        // Keep default fallback error message if response is non-JSON
      }

      return NextResponse.json(
        { error: upstreamMessage },
        { status: upstreamResponse.status },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const isTimeout =
      err instanceof DOMException && err.name === "TimeoutError";
    return NextResponse.json(
      {
        error: isTimeout
          ? "The server took too long to respond. Please try again or email directly."
          : "Unable to reach the mail server right now. Please try again shortly.",
      },
      { status: 504 },
    );
  }
}
