import { createHash } from "node:crypto";
import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;
const rateLimitWindowMs = 10 * 60 * 1000;
const maxRateLimitEntries = 4096;
const maxRequestBodyBytes = 2048;
const upstreamTimeoutMs = 10_000;
const rateLimitMap = new Map<string, number[]>();

function jsonResponse(
  body: { error: string } | { message: string },
  status = 200,
) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

async function readRequestBody(request: Request) {
  const contentLength = request.headers.get("content-length");
  if (contentLength !== null) {
    if (!/^\d+$/.test(contentLength)) return { kind: "invalid" as const };
    if (Number(contentLength) > maxRequestBodyBytes) {
      return { kind: "too-large" as const };
    }
  }

  const reader = request.body?.getReader();
  if (!reader) return { kind: "ok" as const, body: "" };

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    totalBytes += value.byteLength;
    if (totalBytes > maxRequestBodyBytes) {
      await reader.cancel();
      return { kind: "too-large" as const };
    }

    chunks.push(value);
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return { kind: "ok" as const, body: new TextDecoder().decode(bytes) };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function checkRateLimit(email: string, now: number) {
  const recent = (rateLimitMap.get(email) ?? []).filter(
    (timestamp) => now - timestamp < rateLimitWindowMs,
  );

  if (recent.length >= 3) return false;

  if (!rateLimitMap.has(email) && rateLimitMap.size >= maxRateLimitEntries) {
    const oldestEmail = rateLimitMap.keys().next().value;
    if (oldestEmail !== undefined) rateLimitMap.delete(oldestEmail);
  }

  rateLimitMap.delete(email);
  rateLimitMap.set(email, [...recent, now]);
  return true;
}

function getNewsletterApiUrl() {
  const value = process.env.NEWSLETTER_API_URL;
  if (!value) return null;

  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    return url;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  ) {
    return jsonResponse({ error: "Expected a JSON request body." }, 415);
  }

  let requestBody: Awaited<ReturnType<typeof readRequestBody>>;
  try {
    requestBody = await readRequestBody(request);
  } catch {
    return jsonResponse({ error: "Unable to read the request body." }, 400);
  }

  if (requestBody.kind === "too-large") {
    return jsonResponse({ error: "Request body is too large." }, 413);
  }
  if (requestBody.kind === "invalid") {
    return jsonResponse({ error: "Invalid Content-Length header." }, 400);
  }

  let body: unknown;
  try {
    body = JSON.parse(requestBody.body);
  } catch {
    return jsonResponse({ error: "Invalid JSON request body." }, 400);
  }

  if (!isRecord(body)) {
    return jsonResponse({ error: "Invalid subscription details." }, 400);
  }

  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !emailPattern.test(email)) {
    return jsonResponse({ error: "Please enter a valid email address." }, 400);
  }

  if (body.consent !== true) {
    return jsonResponse(
      { error: "Please confirm that you agree to receive updates." },
      400,
    );
  }

  if (body.source !== undefined && body.source !== "footer") {
    return jsonResponse({ error: "Invalid subscription source." }, 400);
  }

  const now = Date.now();
  const rateLimitKey = createHash("sha256").update(email).digest("hex");
  if (!checkRateLimit(rateLimitKey, now)) {
    return jsonResponse(
      { error: "Too many attempts. Please try again in a few minutes." },
      429,
    );
  }

  const apiUrl = getNewsletterApiUrl();
  if (!apiUrl) {
    return jsonResponse(
      {
        error:
          "Newsletter subscriptions are not configured for this deployment. Please contact hello@celoht.com.",
      },
      503,
    );
  }

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.NEWSLETTER_API_KEY
          ? { Authorization: `Bearer ${process.env.NEWSLETTER_API_KEY}` }
          : {}),
      },
      body: JSON.stringify({
        email,
        source: body.source ?? "footer",
        consent: true,
        subscribedAt: new Date(now).toISOString(),
      }),
      redirect: "error",
      signal: AbortSignal.timeout(upstreamTimeoutMs),
    });
    await response.body?.cancel();

    if (response.status === 409) {
      return jsonResponse({ error: "This email is already subscribed." }, 409);
    }

    if (!response.ok) {
      console.error("Newsletter upstream request failed", response.status);
      return jsonResponse(
        {
          error: "The newsletter service could not accept this subscription.",
        },
        502,
      );
    }

    return jsonResponse({
      message: "Thanks for subscribing. You are on the list.",
    });
  } catch (error) {
    console.error(
      "Newsletter upstream request failed",
      error instanceof Error ? error.name : "UnknownError",
    );
    return jsonResponse(
      { error: "Unable to submit your email right now." },
      502,
    );
  }
}
