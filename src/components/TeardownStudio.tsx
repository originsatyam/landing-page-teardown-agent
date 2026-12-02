import React, { useRef, useState } from "react";
import { toBlob, toPng } from "html-to-image";
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  Loader2,
  Sparkles,
  Wand2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { RedesignedHero } from "@/components/RedesignedHero";
import type { TeardownResult } from "@/lib/types";

const PROXY_HOSTS = new Set([
  "storage.googleapis.com",
  "s3.us-east-1.amazonaws.com",
  "firecrawl-scrape-media.s3.amazonaws.com",
]);

function getScreenshotSrc(rawUrl: string): string {
  if (!rawUrl) return "";
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === "https:" && PROXY_HOSTS.has(parsed.hostname)) {
      return `/api/image-proxy?url=${encodeURIComponent(rawUrl)}`;
    }
  } catch {
    return rawUrl;
  }
  return rawUrl;
}

export const TeardownStudio: React.FC<{ initialTeardown?: TeardownResult | null }> = ({
  initialTeardown = null,
}) => {
  const [targetUrl, setTargetUrl] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jsonInput, setJsonInput] = useState("");
  const [teardown, setTeardown] = useState<TeardownResult | null>(initialTeardown);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!targetUrl.trim()) {
      setError("Enter a startup URL to run the teardown.");
      return;
    }

    setLoading(true);
    setError(null);
    setExportStatus(null);

    try {
      const res = await fetch("/api/teardown", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target_url: targetUrl.trim(),
          target_company_name: companyName.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.message || `Workflow failed (${res.status})`);
        return;
      }

      setTeardown(data as TeardownResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error calling n8n teardown API.");
    } finally {
      setLoading(false);
    }
  }

  function handleLoadJson() {
    setError(null);
    try {
      const parsed = JSON.parse(jsonInput);
      if (!parsed?.flaws || !parsed?.brand_tokens || !parsed?.redesigned_hero) {
        setError("JSON must include flaws, brand_tokens, and redesigned_hero.");
        return;
      }
      const normalized: TeardownResult = {
        slug: parsed.slug || "custom-preview",
        target_url: parsed.target_url || "https://example.com",
        company_name: parsed.company_name || "Target Startup",
        original_screenshot_url: parsed.original_screenshot_url || "",
        flaws: parsed.flaws,
        brand_tokens: parsed.brand_tokens,
        redesigned_hero: parsed.redesigned_hero,
      };
      setTeardown(normalized);
    } catch {
      setError("Invalid JSON. Paste the exact JSON output from the n8n workflow.");
    }
  }

  async function handleLoadSample() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/preview/latest");
      const data = await res.json();
      if (!res.ok) {
        setError(data?.message || "Could not load sample teardown.");
        return;
      }
      setTeardown(data as TeardownResult);
    } catch {
      setError("Failed to fetch sample teardown from n8n Data Table.");
    } finally {
      setLoading(false);
    }
  }

  async function handleExportPng() {
    if (!canvasRef.current || !teardown) return;
    setExportStatus("Rendering PNG...");
    try {
      const dataUrl = await toPng(canvasRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#09090b",
      });
      const link = document.createElement("a");
      link.download = `teardown-${teardown.slug || "redesign"}.png`;
      link.href = dataUrl;
      link.click();
      setExportStatus("PNG downloaded.");
    } catch {
      setExportStatus("PNG export failed. Check screenshot CORS or try again.");
    }
  }

  async function handleCopyPng() {
    if (!canvasRef.current) return;
    setExportStatus("Copying PNG...");
    try {
      const blob = await toBlob(canvasRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#09090b",
      });
      if (!blob || !navigator.clipboard || typeof ClipboardItem === "undefined") {
        setExportStatus("Clipboard image copy not supported in this browser — use Export PNG.");
        return;
      }
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setExportStatus("PNG copied to clipboard. Ready to paste in DM.");
    } catch {
      setExportStatus("Could not copy PNG to clipboard — use Export PNG.");
    }
  }

  async function handleCopyPreviewLink() {
    if (!teardown?.slug) return;
    const url = `${window.location.origin}/preview/${teardown.slug}`;
    await navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  }

  const screenshotSrc = teardown?.original_screenshot_url
    ? getScreenshotSrc(teardown.original_screenshot_url)
    : "";

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                <Layers className="w-4 h-4 text-zinc-100" />
              </div>
              <h1 className="text-2xl font-bold text-zinc-100">
                Landing Page Teardown Studio
              </h1>
              <Badge variant="secondary" className="text-[14px] font-medium">
                n8n + Firecrawl
              </Badge>
            </div>
            <p className="text-[15px] font-normal text-zinc-400">
              Audit above-the-fold conversion leaks and generate a brand-matched shadcn/ui Hero
              redesign ready for cold DMs.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={handleLoadSample}
            disabled={loading}
            className="min-h-[44px] px-4 text-[14px] font-medium border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Load Latest Teardown
          </Button>
        </header>

        <Card className="bg-zinc-900/60 border-zinc-800">
          <CardContent className="p-5 sm:p-6">
            <Tabs defaultValue="url" className="w-full">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <TabsList className="bg-zinc-950 border border-zinc-800 h-auto p-1 rounded-lg gap-1">
                  <TabsTrigger
                    value="url"
                    className="min-h-[44px] px-4 text-[14px] font-medium rounded-md border-0 text-zinc-400 hover:text-zinc-100 data-[state=active]:bg-zinc-800 data-[state=active]:text-zinc-50 dark:data-[state=active]:bg-zinc-800 dark:data-[state=active]:border-transparent shadow-none cursor-pointer"
                  >
                    Generate from URL
                  </TabsTrigger>
                  <TabsTrigger
                    value="json"
                    className="min-h-[44px] px-4 text-[14px] font-medium rounded-md border-0 text-zinc-400 hover:text-zinc-100 data-[state=active]:bg-zinc-800 data-[state=active]:text-zinc-50 dark:data-[state=active]:bg-zinc-800 dark:data-[state=active]:border-transparent shadow-none cursor-pointer"
                  >
                    Paste n8n JSON
                  </TabsTrigger>
                </TabsList>
                <span className="text-[14px] font-normal text-zinc-400">
                  Live webhook backed by Firecrawl + Gateway LLM
                </span>
              </div>

              <TabsContent value="url">
                <form
                  onSubmit={handleGenerate}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
                >
                  <div className="md:col-span-6">
                    <Input
                      type="text"
                      value={targetUrl}
                      onChange={(e) => setTargetUrl(e.target.value)}
                      placeholder="https://startup.com"
                      aria-label="Target startup URL"
                      className="min-h-[44px] bg-zinc-950 border-zinc-800 text-[15px] font-normal text-zinc-100 placeholder:text-zinc-500"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <Input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Company name (optional)"
                      aria-label="Company name"
                      className="min-h-[44px] bg-zinc-950 border-zinc-800 text-[15px] font-normal text-zinc-100 placeholder:text-zinc-500"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full min-h-[44px] text-[15px] font-semibold bg-zinc-100 text-zinc-950 hover:bg-zinc-200 cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Auditing Site...
                        </>
                      ) : (
                        <>
                          <Wand2 className="w-4 h-4 mr-2" />
                          Run Teardown
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </TabsContent>

              <TabsContent value="json" className="space-y-3">
                <textarea
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  rows={5}
                  placeholder='{"slug":"acme-123","company_name":"Acme","original_screenshot_url":"...","flaws":[...],"brand_tokens":{...},"redesigned_hero":{...}}'
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 text-[14px] font-normal text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-600"
                />
                <Button
                  type="button"
                  onClick={handleLoadJson}
                  className="min-h-[44px] px-5 text-[15px] font-semibold bg-zinc-100 text-zinc-950 hover:bg-zinc-200 cursor-pointer"
                >
                  Render Comparison from JSON
                </Button>
              </TabsContent>
            </Tabs>

            {error && (
              <Alert variant="destructive" className="mt-4 bg-red-950/40 border-red-900/70">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle className="text-[15px] font-semibold">Teardown Error</AlertTitle>
                <AlertDescription className="text-[14px] font-normal">{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {teardown ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[16px] font-semibold text-zinc-200">
                  Comparison Ready: {teardown.company_name}
                </span>
                {exportStatus && (
                  <Badge variant="outline" className="text-[14px] font-medium border-zinc-700 text-zinc-300">
                    {exportStatus}
                  </Badge>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCopyPng}
                  className="min-h-[44px] px-4 text-[14px] font-medium border-zinc-800 bg-zinc-900 hover:bg-zinc-800 cursor-pointer"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy PNG
                </Button>
                <Button
                  type="button"
                  onClick={handleExportPng}
                  className="min-h-[44px] px-4 text-[14px] font-semibold bg-zinc-100 text-zinc-950 hover:bg-zinc-200 cursor-pointer"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export PNG
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCopyPreviewLink}
                  className="min-h-[44px] px-4 text-[14px] font-medium border-zinc-800 bg-zinc-900 hover:bg-zinc-800 cursor-pointer"
                >
                  {copiedLink ? (
                    <Check className="w-4 h-4 mr-2 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4 mr-2" />
                  )}
                  {copiedLink ? "Link Copied" : "Copy Demo Link"}
                </Button>
                <a
                  href={`/preview/${teardown.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-md border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-[14px] font-medium text-zinc-100"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open Live Demo
                </a>
              </div>
            </div>

            <div
              ref={canvasRef}
              className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 sm:p-7 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <div>
                  <div className="text-[14px] font-medium text-zinc-400">
                    Conversion Teardown &amp; Hero Concept
                  </div>
                  <div className="text-xl font-bold text-zinc-100 mt-0.5">
                    {teardown.company_name}{" "}
                    <span className="text-[15px] font-normal text-zinc-400">
                      ({teardown.target_url})
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { label: "Primary", hex: teardown.brand_tokens.primary_hex },
                    { label: "Secondary", hex: teardown.brand_tokens.secondary_hex },
                    { label: "Bg", hex: teardown.brand_tokens.background_hex },
                  ].map((tok) => (
                    <div
                      key={tok.label}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-zinc-800 bg-zinc-900 text-[14px]"
                    >
                      <span
                        className="w-3 h-3 rounded-sm border border-white/15"
                        style={{ backgroundColor: tok.hex }}
                      />
                      <span className="text-zinc-400 font-normal">{tok.label}</span>
                      <span className="font-medium tabular-nums text-zinc-200">{tok.hex}</span>
                    </div>
                  ))}
                  <Badge variant="secondary" className="text-[14px] font-medium py-1.5 px-3">
                    {teardown.brand_tokens.font_family}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                <Card className="bg-zinc-900/50 border-zinc-800">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <CardTitle className="text-[17px] font-semibold text-zinc-100">
                        Before — Current Landing Page
                      </CardTitle>
                      <Badge
                        variant="destructive"
                        className="text-[14px] font-medium bg-red-500/15 text-red-400 border border-red-500/30"
                      >
                        3 Conversion Leaks
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="relative rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 aspect-[16/10]">
                      {screenshotSrc ? (
                        <img
                          src={screenshotSrc}
                          alt={`${teardown.company_name} current landing page`}
                          crossOrigin="anonymous"
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-zinc-500 text-[14px]">
                          <ImageIcon className="w-6 h-6" />
                          <span>No screenshot URL provided</span>
                        </div>
                      )}

                      <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-[16%] left-[8%] flex items-center gap-1.5 bg-red-600 text-white text-[14px] font-semibold px-3 py-1 rounded-full shadow-lg border border-white/20">
                          <span>1</span>
                          <span className="max-w-[170px] truncate">
                            {teardown.flaws[0]?.title || "Clarity Leak"}
                          </span>
                        </div>
                        <div className="absolute top-[42%] right-[8%] flex items-center gap-1.5 bg-red-600 text-white text-[14px] font-semibold px-3 py-1 rounded-full shadow-lg border border-white/20">
                          <span>2</span>
                          <span className="max-w-[170px] truncate">
                            {teardown.flaws[1]?.title || "CTA Friction"}
                          </span>
                        </div>
                        <div className="absolute bottom-[14%] left-[12%] flex items-center gap-1.5 bg-red-600 text-white text-[14px] font-semibold px-3 py-1 rounded-full shadow-lg border border-white/20">
                          <span>3</span>
                          <span className="max-w-[170px] truncate">
                            {teardown.flaws[2]?.title || "Proof Missing"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <Separator className="bg-zinc-800" />

                    <div className="space-y-3">
                      {teardown.flaws.slice(0, 3).map((flaw, index) => (
                        <div
                          key={`${flaw.title}-${index}`}
                          className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-4 space-y-2"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-red-500/20 text-red-400 border border-red-500/40 text-[14px] font-semibold inline-flex items-center justify-center shrink-0">
                              {index + 1}
                            </span>
                            <h3 className="text-[15px] font-semibold text-zinc-100">
                              {flaw.title}
                            </h3>
                            {flaw.psychology_principle && (
                              <Badge
                                variant="secondary"
                                className="text-[14px] font-medium bg-zinc-900 text-zinc-300 border border-zinc-800"
                              >
                                {flaw.psychology_principle}
                              </Badge>
                            )}
                          </div>
                          <p className="text-[14px] font-normal text-zinc-400 leading-relaxed pl-8">
                            {flaw.why_it_hurts_conversion}
                          </p>
                          <p className="text-[14px] font-medium text-emerald-400 leading-relaxed pl-8">
                            Fix: {flaw.fix_summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-zinc-900/50 border-zinc-800">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <CardTitle className="text-[17px] font-semibold text-zinc-100">
                        After — AI Conversion Redesign
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge className="text-[14px] font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          Full-Page Redesign
                        </Badge>
                        {teardown.slug && (
                          <a
                            href={`/preview/${teardown.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[14px] font-medium text-zinc-300 hover:text-white underline underline-offset-4"
                          >
                            Full View
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <RedesignedHero
                      companyName={teardown.company_name}
                      targetUrl={teardown.target_url}
                      brandTokens={teardown.brand_tokens}
                      hero={teardown.redesigned_hero}
                      page={teardown.redesigned_page ?? null}
                    />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        ) : (
          <Card className="bg-zinc-900/40 border-zinc-800 border-dashed">
            <CardContent className="p-12 text-center space-y-3">
              <div className="w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800 mx-auto flex items-center justify-center">
                <Layers className="w-5 h-5 text-zinc-400" />
              </div>
              <h2 className="text-lg font-semibold text-zinc-200">
                No Teardown Loaded Yet
              </h2>
              <p className="text-[15px] font-normal text-zinc-400 max-w-lg mx-auto leading-relaxed">
                Paste any startup URL above to trigger the n8n Firecrawl + UX Audit pipeline, or
                click &ldquo;Load Latest Teardown&rdquo; to inspect the live comparison studio.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};
