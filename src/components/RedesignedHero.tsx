import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Eye,
  Layers,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Users,
  XCircle,
} from "lucide-react";
import type {
  BrandTokens,
  RedesignedHero as RedesignedHeroData,
  RedesignedPage,
  TeardownFlaw,
} from "@/lib/types";
import { isLightHex, sanitizeHex } from "@/lib/types";
import { InteractivePreviewWidget } from "@/components/InteractivePreviewWidget";

interface RedesignedHeroProps {
  companyName: string;
  targetUrl?: string;
  brandTokens: BrandTokens;
  hero: RedesignedHeroData;
  page?: RedesignedPage | null;
  flaws?: TeardownFlaw[];
  originalScreenshotUrl?: string;
  standalone?: boolean;
}

export const RedesignedHero: React.FC<RedesignedHeroProps> = ({
  companyName,
  targetUrl,
  brandTokens,
  hero,
  page = null,
  flaws = [],
  originalScreenshotUrl = "",
  standalone = false,
}) => {
  const [showAuditDrawer, setShowAuditDrawer] = useState(false);
  const [activeUseCaseIdx, setActiveUseCaseIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const primary = sanitizeHex(brandTokens.primary_hex, "#5E6AD2");
  const secondary = sanitizeHex(brandTokens.secondary_hex, "#26B5CE");
  const background = sanitizeHex(brandTokens.background_hex, "#09090B");
  const light = isLightHex(background);

  const headingColor = light ? "#09090b" : "#fafafa";
  const subheadingColor = light ? "#52525b" : "#a1a1aa";
  const borderCol = light ? "rgba(9, 9, 11, 0.10)" : "rgba(255, 255, 255, 0.11)";
  const surfaceBg = light ? "rgba(9, 9, 11, 0.03)" : "rgba(255, 255, 255, 0.03)";
  const elevatedBg = light ? "#ffffff" : "rgba(255, 255, 255, 0.04)";
  const secondaryBtnBg = light ? "rgba(9, 9, 11, 0.05)" : "rgba(255, 255, 255, 0.06)";

  const navAnchors = ["#capabilities", "#workflow", "#use-cases", "#faq"];

  return (
    <div
      className={
        standalone
          ? "min-h-screen w-full flex flex-col justify-between"
          : "rounded-xl border p-6 md:p-8 flex flex-col justify-between gap-6"
      }
      style={{
        backgroundColor: background,
        color: headingColor,
        borderColor: borderCol,
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
        letterSpacing: 0,
      }}
    >
      {standalone && (
        <header
          className="sticky top-0 z-30 w-full border-b backdrop-blur-md"
          style={{
            borderColor: borderCol,
            backgroundColor: light ? "rgba(252, 252, 252, 0.9)" : "rgba(9, 9, 11, 0.88)",
          }}
        >
          <div className="max-w-6xl w-full mx-auto px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span
                className="w-3 h-3 rounded-full inline-block"
                style={{ backgroundColor: primary }}
              />
              <span className="text-[16px] font-bold">{companyName}</span>
            </div>

            {page?.nav_links && page.nav_links.length > 0 && (
              <nav className="hidden md:flex items-center gap-7">
                {page.nav_links.slice(0, 4).map((item, idx) => (
                  <a
                    key={item}
                    href={navAnchors[idx] ?? "#workflow"}
                    className="text-[14px] font-medium hover:opacity-80 transition-opacity"
                    style={{ color: subheadingColor }}
                  >
                    {item}
                  </a>
                ))}
              </nav>
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              {flaws.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAuditDrawer((v) => !v)}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg border text-[14px] font-medium cursor-pointer transition-colors"
                  style={{
                    borderColor: borderCol,
                    backgroundColor: showAuditDrawer ? `${primary}18` : secondaryBtnBg,
                    color: showAuditDrawer ? primary : headingColor,
                  }}
                >
                  <Eye className="w-4 h-4" />
                  {showAuditDrawer ? "Hide UX Audit" : "View UX Audit"}
                </button>
              )}

              <a
                href={targetUrl || "#closing-cta"}
                target={targetUrl ? "_blank" : undefined}
                rel={targetUrl ? "noreferrer" : undefined}
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg text-[14px] font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: primary, color: "#ffffff" }}
              >
                {hero.primary_cta}
              </a>
            </div>
          </div>

          {showAuditDrawer && flaws.length > 0 && (
            <div
              className="border-t py-6 px-6 md:px-10"
              style={{ borderColor: borderCol, backgroundColor: surfaceBg }}
            >
              <div className="max-w-6xl mx-auto space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[14px] font-semibold" style={{ color: primary }}>
                      Behavioral UX Audit &amp; Original Capture
                    </div>
                    <h2 className="text-lg font-bold mt-0.5">
                      Why this redesign converts better for {companyName}
                    </h2>
                  </div>
                  {targetUrl && (
                    <a
                      href={targetUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg border text-[14px] font-medium"
                      style={{ borderColor: borderCol, color: headingColor }}
                    >
                      Visit Live Original
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  {originalScreenshotUrl && (
                    <div
                      className="lg:col-span-5 rounded-xl border overflow-hidden"
                      style={{ borderColor: borderCol, backgroundColor: elevatedBg }}
                    >
                      <div
                        className="px-4 py-2.5 border-b text-[14px] font-medium"
                        style={{ borderColor: borderCol, color: subheadingColor }}
                      >
                        Original Above-the-Fold Capture
                      </div>
                      <img
                        src={originalScreenshotUrl}
                        alt={`${companyName} original landing page`}
                        className="w-full h-56 object-cover object-top"
                      />
                    </div>
                  )}

                  <div
                    className={`${
                      originalScreenshotUrl ? "lg:col-span-7" : "lg:col-span-12"
                    } grid grid-cols-1 md:grid-cols-3 gap-4`}
                  >
                    {flaws.map((flaw, i) => (
                      <div
                        key={flaw.title}
                        className="rounded-xl border p-4 space-y-2"
                        style={{ borderColor: borderCol, backgroundColor: elevatedBg }}
                      >
                        <div className="text-[14px] font-semibold" style={{ color: primary }}>
                          {flaw.pillar || `Pillar ${i + 1}`}
                        </div>
                        <div className="text-[15px] font-bold leading-snug">{flaw.title}</div>
                        <p className="text-[14px] leading-relaxed" style={{ color: subheadingColor }}>
                          {flaw.why_it_hurts_conversion}
                        </p>
                        <div
                          className="pt-2 border-t text-[14px] font-medium leading-relaxed"
                          style={{ borderColor: borderCol }}
                        >
                          Fix: {flaw.fix_summary}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </header>
      )}

      {/* Main Content Container */}
      <div className={standalone ? "w-full" : "space-y-6"}>
        {/* Split Hero Section */}
        <section
          className={
            standalone
              ? "max-w-6xl w-full mx-auto px-6 md:px-10 pt-14 pb-16 md:pt-20 md:pb-20"
              : "w-full min-w-0"
          }
        >
          <div
            className={
              standalone
                ? "grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
                : "flex flex-col gap-6 min-w-0"
            }
          >
            <div className={standalone ? "lg:col-span-6 space-y-6" : "space-y-4 min-w-0"}>
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[14px] font-medium border"
                style={{
                  backgroundColor: `${primary}14`,
                  borderColor: `${primary}40`,
                  color: primary,
                }}
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{hero.badge_text}</span>
              </div>

              <h1
                className={
                  standalone
                    ? "text-4xl md:text-[52px] font-bold leading-[1.12]"
                    : "text-2xl md:text-3xl font-bold leading-[1.18]"
                }
              >
                {hero.headline}
              </h1>

              <p
                className={
                  standalone
                    ? "text-[17px] md:text-[18px] font-normal leading-[1.65]"
                    : "text-[15px] font-normal leading-[1.6]"
                }
                style={{ color: subheadingColor }}
              >
                {hero.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#closing-cta"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-xl text-[15px] font-semibold transition-opacity hover:opacity-90 cursor-pointer"
                  style={{ backgroundColor: primary, color: "#ffffff" }}
                >
                  <span>{hero.primary_cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#workflow"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-xl text-[15px] font-medium border transition-colors hover:opacity-90 cursor-pointer"
                  style={{
                    backgroundColor: secondaryBtnBg,
                    borderColor: borderCol,
                    color: headingColor,
                  }}
                >
                  <PlayCircle className="w-4 h-4" style={{ color: secondary }} />
                  <span>{hero.secondary_cta}</span>
                </a>
              </div>

              <div
                className="pt-4 border-t flex items-center gap-2.5 text-[14px] font-medium"
                style={{ borderColor: borderCol, color: subheadingColor }}
              >
                <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: secondary }} />
                <span>{hero.social_proof_strip}</span>
              </div>
            </div>

            <div className={standalone ? "lg:col-span-6" : "w-full min-w-0"}>
              <InteractivePreviewWidget
                widgetType={hero.interactive_preview_widget_type}
                companyName={companyName}
                tokens={brandTokens}
                widgetData={page?.interactive_widget_data ?? null}
              />
            </div>
          </div>
        </section>

        {/* Full-Page Sections (Standalone Preview Mode) */}
        {standalone && page && (
          <div className="space-y-20 pb-20">
            {/* Problem vs Solution Section */}
            {page.problem_vs_solution?.length > 0 && (
              <section
                className="border-y py-16 px-6 md:px-10"
                style={{ borderColor: borderCol, backgroundColor: surfaceBg }}
              >
                <div className="max-w-6xl mx-auto space-y-8">
                  <div className="max-w-2xl space-y-2">
                    <div className="text-[14px] font-semibold" style={{ color: primary }}>
                      Why Teams Switch
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold">
                      From fragmented manual checks to instant clarity
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {page.problem_vs_solution.map((pair, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border p-6 space-y-5"
                        style={{ borderColor: borderCol, backgroundColor: elevatedBg }}
                      >
                        <div className="space-y-2">
                          <div
                            className="inline-flex items-center gap-2 text-[14px] font-semibold"
                            style={{ color: subheadingColor }}
                          >
                            <XCircle className="w-4 h-4 shrink-0" />
                            <span>Before {companyName}</span>
                          </div>
                          <p
                            className="text-[14px] font-normal leading-relaxed"
                            style={{ color: subheadingColor }}
                          >
                            {pair.problem}
                          </p>
                        </div>

                        <div className="pt-4 border-t space-y-2" style={{ borderColor: borderCol }}>
                          <div
                            className="inline-flex items-center gap-2 text-[14px] font-semibold"
                            style={{ color: primary }}
                          >
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>With {companyName}</span>
                          </div>
                          <p className="text-[15px] font-medium leading-relaxed">
                            {pair.solution}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Capabilities Bento Grid */}
            {page.capabilities_bento && page.capabilities_bento.length > 0 && (
              <section id="capabilities" className="max-w-6xl mx-auto px-6 md:px-10 space-y-8">
                <div className="max-w-2xl space-y-2">
                  <div className="text-[14px] font-semibold" style={{ color: primary }}>
                    Core Capabilities
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold">
                    Built for speed, accuracy, and daily execution
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {page.capabilities_bento.map((cap) => (
                    <div
                      key={cap.title}
                      className="rounded-2xl border p-6 md:p-7 flex flex-col justify-between gap-5"
                      style={{ borderColor: borderCol, backgroundColor: elevatedBg }}
                    >
                      <div className="space-y-3">
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[14px] font-medium"
                          style={{ backgroundColor: `${primary}16`, color: primary }}
                        >
                          <Layers className="w-4 h-4" />
                          {cap.tag}
                        </span>
                        <h3 className="text-xl font-bold">{cap.title}</h3>
                        <p
                          className="text-[15px] font-normal leading-relaxed"
                          style={{ color: subheadingColor }}
                        >
                          {cap.description}
                        </p>
                      </div>

                      <div
                        className="pt-4 border-t flex items-center gap-2 text-[14px] font-semibold"
                        style={{ borderColor: borderCol, color: secondary }}
                      >
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>{cap.outcome}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* How It Works Section */}
            {page.how_it_works?.length > 0 && (
              <section id="workflow" className="max-w-6xl mx-auto px-6 md:px-10 space-y-8">
                <div className="max-w-2xl space-y-2">
                  <div className="text-[14px] font-semibold" style={{ color: primary }}>
                    How It Works
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold">
                    From setup to actionable output in three steps
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {page.how_it_works.map((step, i) => (
                    <div
                      key={step.step_title}
                      className="rounded-2xl border p-6 flex flex-col justify-between gap-5"
                      style={{ borderColor: borderCol, backgroundColor: surfaceBg }}
                    >
                      <div className="space-y-3">
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center text-[15px] font-bold"
                          style={{ backgroundColor: `${primary}18`, color: primary }}
                        >
                          0{i + 1}
                        </div>
                        <h3 className="text-lg font-bold">{step.step_title}</h3>
                        <p
                          className="text-[14px] font-normal leading-relaxed"
                          style={{ color: subheadingColor }}
                        >
                          {step.step_detail}
                        </p>
                      </div>

                      {step.step_output && (
                        <div
                          className="rounded-xl border px-4 py-3 text-[14px] font-medium"
                          style={{ borderColor: borderCol, backgroundColor: elevatedBg }}
                        >
                          Output: {step.step_output}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Role-Based Use Cases */}
            {page.use_cases && page.use_cases.length > 0 && (
              <section
                id="use-cases"
                className="border-y py-16 px-6 md:px-10"
                style={{ borderColor: borderCol, backgroundColor: surfaceBg }}
              >
                <div className="max-w-6xl mx-auto space-y-8">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div className="space-y-2">
                      <div className="text-[14px] font-semibold" style={{ color: primary }}>
                        Built For Every Stakeholder
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold">
                        Tailored workflows for your leadership &amp; ops teams
                      </h2>
                    </div>

                    <div
                      className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl border"
                      style={{ borderColor: borderCol, backgroundColor: elevatedBg }}
                    >
                      {page.use_cases.map((uc, idx) => {
                        const active = idx === activeUseCaseIdx;
                        return (
                          <button
                            key={uc.role}
                            type="button"
                            onClick={() => setActiveUseCaseIdx(idx)}
                            className="min-h-[44px] px-4 rounded-lg text-[14px] font-medium cursor-pointer transition-colors"
                            style={{
                              backgroundColor: active ? primary : "transparent",
                              color: active ? "#ffffff" : subheadingColor,
                            }}
                          >
                            {uc.role}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {page.use_cases[activeUseCaseIdx] && (
                    <div
                      className="rounded-2xl border p-7 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6"
                      style={{ borderColor: borderCol, backgroundColor: elevatedBg }}
                    >
                      <div className="space-y-2">
                        <div
                          className="inline-flex items-center gap-2 text-[14px] font-semibold"
                          style={{ color: subheadingColor }}
                        >
                          <Users className="w-4 h-4" />
                          <span>Challenge for {page.use_cases[activeUseCaseIdx].role}</span>
                        </div>
                        <p className="text-[16px] font-normal leading-relaxed">
                          {page.use_cases[activeUseCaseIdx].pain}
                        </p>
                      </div>

                      <div
                        className="md:border-l md:pl-6 space-y-2"
                        style={{ borderColor: borderCol }}
                      >
                        <div
                          className="inline-flex items-center gap-2 text-[14px] font-semibold"
                          style={{ color: primary }}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Outcome with {companyName}</span>
                        </div>
                        <p className="text-[16px] font-medium leading-relaxed">
                          {page.use_cases[activeUseCaseIdx].outcome}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Trust Highlights */}
            {page.trust_highlights?.length > 0 && (
              <section className="max-w-6xl mx-auto px-6 md:px-10 space-y-6">
                <div className="text-[14px] font-semibold" style={{ color: primary }}>
                  Verified Architecture &amp; Reliability
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {page.trust_highlights.map((item) => (
                    <div
                      key={item.metric_or_claim}
                      className="rounded-2xl border p-6 space-y-2"
                      style={{ borderColor: borderCol, backgroundColor: elevatedBg }}
                    >
                      <div className="text-lg font-bold">{item.metric_or_claim}</div>
                      <p
                        className="text-[14px] font-normal leading-relaxed"
                        style={{ color: subheadingColor }}
                      >
                        {item.context}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Buyer FAQ */}
            {page.faq && page.faq.length > 0 && (
              <section id="faq" className="max-w-4xl mx-auto px-6 md:px-10 space-y-6">
                <div className="text-center space-y-2">
                  <div className="text-[14px] font-semibold" style={{ color: primary }}>
                    Frequently Asked Questions
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold">
                    Everything teams ask before getting started
                  </h2>
                </div>

                <div className="space-y-3">
                  {page.faq.map((item, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div
                        key={item.question}
                        className="rounded-xl border overflow-hidden"
                        style={{ borderColor: borderCol, backgroundColor: elevatedBg }}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="w-full min-h-[52px] px-5 py-4 flex items-center justify-between gap-4 text-left text-[15px] font-semibold cursor-pointer"
                        >
                          <span>{item.question}</span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div
                            className="px-5 pb-5 text-[14px] font-normal leading-relaxed"
                            style={{ color: subheadingColor }}
                          >
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Closing CTA */}
            {page.closing_cta && (
              <section id="closing-cta" className="max-w-6xl mx-auto px-6 md:px-10">
                <div
                  className="rounded-2xl border p-8 md:p-12 text-center space-y-5"
                  style={{
                    borderColor: `${primary}40`,
                    backgroundColor: `${primary}0E`,
                  }}
                >
                  <h2 className="text-2xl md:text-4xl font-bold max-w-2xl mx-auto">
                    {page.closing_cta.headline}
                  </h2>
                  <p
                    className="text-[16px] font-normal max-w-xl mx-auto leading-relaxed"
                    style={{ color: subheadingColor }}
                  >
                    {page.closing_cta.subheadline}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={targetUrl || "#"}
                      target={targetUrl ? "_blank" : undefined}
                      rel={targetUrl ? "noreferrer" : undefined}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-xl text-[15px] font-semibold transition-opacity hover:opacity-90"
                      style={{ backgroundColor: primary, color: "#ffffff" }}
                    >
                      <span>{page.closing_cta.button_text}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    {page.closing_cta.secondary_text && (
                      <span className="text-[14px] font-medium" style={{ color: subheadingColor }}>
                        {page.closing_cta.secondary_text}
                      </span>
                    )}
                  </div>
                </div>
              </section>
            )}
          </div>
        )}

        {/* Compact Full-Page Summary in Studio Split View */}
        {!standalone && page && (
          <div className="pt-5 border-t space-y-4" style={{ borderColor: borderCol }}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[14px] font-semibold" style={{ color: primary }}>
                Full-Page Redesign Blueprint
              </span>
              <span className="text-[14px]" style={{ color: subheadingColor }}>
                {page.capabilities_bento?.length
                  ? `${page.capabilities_bento.length} Capabilities · `
                  : ""}
                {page.how_it_works?.length ?? 0} Workflow Steps ·{" "}
                {page.use_cases?.length ? `${page.use_cases.length} Personas · ` : ""}
                {page.faq?.length ? `${page.faq.length} FAQs` : "Closing CTA"}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {(page.how_it_works ?? []).slice(0, 3).map((step, idx) => (
                <div
                  key={step.step_title}
                  className="rounded-lg border p-3.5 space-y-1"
                  style={{ borderColor: borderCol, backgroundColor: surfaceBg }}
                >
                  <div className="text-[14px] font-semibold">
                    {idx + 1}. {step.step_title}
                  </div>
                  <p className="text-[14px] leading-relaxed" style={{ color: subheadingColor }}>
                    {step.step_detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {standalone && (
        <footer
          className="w-full border-t py-6 px-6 md:px-10"
          style={{ borderColor: borderCol }}
        >
          <div
            className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 text-[14px]"
            style={{ color: subheadingColor }}
          >
            <span>
              Interactive conversion redesign prepared for{" "}
              <strong style={{ color: headingColor }}>{companyName}</strong>
            </span>
            <a href="/" className="hover:underline font-medium" style={{ color: headingColor }}>
              Open Teardown Studio
            </a>
          </div>
        </footer>
      )}
    </div>
  );
};
