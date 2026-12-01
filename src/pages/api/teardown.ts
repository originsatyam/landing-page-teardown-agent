import type { APIRoute } from "astro";

export const POST: APIRoute = async ({ request }) => {
  const webhookUrl = import.meta.env.N8N_WEBHOOK_URL || process.env.N8N_WEBHOOK_URL;

  if (!webhookUrl) {
    return new Response(
      JSON.stringify({
        error: "config_error",
        message: "N8N_WEBHOOK_URL is not configured on the server.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  let body: { target_url?: string; target_company_name?: string };
  try {
    body = await request.json();
  } catch {
    return new Response(
      JSON.stringify({ error: "invalid_json", message: "Request body must be valid JSON." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  if (!body?.target_url || typeof body.target_url !== "string" || !body.target_url.trim()) {
    return new Response(
      JSON.stringify({ error: "validation_error", message: "target_url is required." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        target_url: body.target_url.trim(),
        target_company_name: body.target_company_name?.trim() || "",
      }),
    });

    const text = await upstream.text();
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = { error: "upstream_invalid_json", message: text || "Non-JSON response from n8n" };
    }

    return new Response(JSON.stringify(parsed), {
      status: upstream.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to reach n8n webhook";
    return new Response(
      JSON.stringify({ error: "upstream_unreachable", message }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }
};
