import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ params }) => {
  const slug = (params.slug || "").trim().toLowerCase();
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    return new Response(
      JSON.stringify({ error: "validation_error", message: "Invalid teardown slug." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const previewBaseUrl =
    import.meta.env.N8N_PREVIEW_WEBHOOK_URL || process.env.N8N_PREVIEW_WEBHOOK_URL;

  if (!previewBaseUrl) {
    return new Response(
      JSON.stringify({ error: "config_error", message: "N8N_PREVIEW_WEBHOOK_URL is missing." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const url = `${previewBaseUrl}?slug=${encodeURIComponent(slug)}`;
    const upstream = await fetch(url, { method: "GET" });
    const data = await upstream.text();
    return new Response(data, {
      status: upstream.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load preview";
    return new Response(
      JSON.stringify({ error: "upstream_unreachable", message }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }
};
