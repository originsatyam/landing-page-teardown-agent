import type { APIRoute } from "astro";

const ALLOWED_HOSTS = new Set([
  "storage.googleapis.com",
  "s3.us-east-1.amazonaws.com",
  "firecrawl-scrape-media.s3.amazonaws.com",
]);

export const GET: APIRoute = async ({ url }) => {
  const rawUrl = url.searchParams.get("url");
  if (!rawUrl) {
    return new Response("Missing url parameter", { status: 400 });
  }

  let target: URL;
  try {
    target = new URL(rawUrl);
  } catch {
    return new Response("Invalid url parameter", { status: 400 });
  }

  if (target.protocol !== "https:" || !ALLOWED_HOSTS.has(target.hostname)) {
    return new Response("Disallowed screenshot host", { status: 403 });
  }

  try {
    const res = await fetch(target.toString());
    if (!res.ok) {
      return new Response("Failed to fetch screenshot", { status: res.status });
    }
    const contentType = res.headers.get("content-type") || "image/png";
    const buffer = await res.arrayBuffer();
    return new Response(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch {
    return new Response("Proxy fetch error", { status: 502 });
  }
};
