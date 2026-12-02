import React from "react";
import { ArrowRight, CheckCircle2, PlayCircle, ShieldCheck, Sparkles, XCircle } from "lucide-react";
import type { BrandTokens, RedesignedHero as RedesignedHeroData, RedesignedPage } from "@/lib/types";
import { isLightHex, sanitizeHex } from "@/lib/types";
import { InteractivePreviewWidget } from "@/components/InteractivePreviewWidget";

interface RedesignedHeroProps {
  companyName: string;
  targetUrl?: string;
  brandTokens: BrandTokens;
  hero: RedesignedHeroData;
  page?: RedesignedPage | null;
  standalone?: boolean;
}

export const RedesignedHero: React.FC<RedesignedHeroProps> = ({
  companyName,
  targetUrl,
  brandTokens,
  hero,
  page = null,
  standalone = false,
}) => {
  const primary = sanitizeHex(brandTokens.primary_hex, "#5E6AD2");
  const secondary = sanitizeHex(brandTokens.secondary_hex, "#26B5CE");
  const background = sanitizeHex(brandTokens.background_hex, "#09090B");
  const light = isLightHex(background);

  const headingColor = light ? "#09090b" : "#fafafa";
  const subheadingColor = light ? "#52525b" : "#a1a1aa";
  const borderCol = light ? "rgba(9, 9, 11, 0.12)" : "rgba(255, 255, 255, 0.12)";
  const surfaceBg = light ? "rgba(9, 9, 11, 0.03)" : "rgba(255, 255, 255, 0.03)";
  const secondaryBtnBg = light ? "rgba(9, 9, 11, 0.05)" : "rgba(255, 255, 255, 0.06)";

  return (
    <div
      className={
        standalone
          ? "min-h-screen w-full flex flex-col justify-between px-6 py-8 md:px-12 md:py-10"
          : "rounded-xl border p-6 md:p-8 flex flex-col justify-between gap-6"
      }
      style={{
        backgroundColor: background,
        color: headingColor,
        borderColor: borderCol,
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      {standalone && (
        <header
          className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b"
          style={{ borderColor: borderCol }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="w-3 h-3 rounded-full inline-block"
              style={{ backgroundColor: primary }}
            />
            <span className="text-[16px] font-bold">{companyName}</span>
          </div>

          {page?.nav_links && page.nav_links.length > 0 && (
            <nav className="hidden md:flex items-center gap-6">
              {page.nav_links.map((item) => (
                <a
                  key={item}
                  href="#workflow"
                  className="text-[14px] font-medium hover:opacity-80"
                  style={{ color: subheadingColor }}
                >
                  {item}
                </a>
              ))}
            </nav>
          )}

          <div className="flex items-center gap-3">
            {targetUrl && (
              <a
                href={targetUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[14px] font-medium px-4 py-2 rounded-lg border min-h-[44px] inline-flex items-center"
                style={{ borderColor: borderCol, color: subheadingColor }}
              >
                Original Site
              </a>
            )}
            <a
              href="#closing-cta"
              className="text-[14px] font-semibold px-4 py-2 rounded-lg min-h-[44px] inline-flex items-center"
              style={{ backgroundColor: primary, color: "#ffffff" }}
            >
              {hero.primary_cta}
            </a>
          </div>
        </header>
      )}

      <main className={standalone ? "max-w-6xl w-full mx-auto space-y-20" : "space-y-6"}>
        <section className="space-y-6">
          <div className="space-y-4">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[14px] font-medium border"
              style={{
                backgroundColor: `${primary}18`,
                borderColor: `${primary}40`,
                color: primary,
              }}
            >
              <Sparkles className="w-4 h-4" />
              <span>{hero.badge_text}</span>
            </div>

            <h1
              className={
                standalone
                  ? "text-4xl md:text-6xl font-bold leading-[1.08] max-w-4xl"
                  : "text-3xl md:text-[32px] font-bold leading-[1.15]"
              }
              style={{ color: headingColor }}
            >
              {hero.headline}
            </h1>

            <p
              className={
                standalone
                  ? "text-lg md:text-xl font-normal leading-relaxed max-w-2xl"
                  : "text-[16px] font-normal leading-relaxed"
              }
              style={{ color: subheadingColor }}
            >
              {hero.subheadline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="min-h-[44px] px-5 py-2.5 rounded-lg text-[15px] font-semibold inline-flex items-center gap-2 transition-opacity hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: primary, color: "#ffffff" }}
            >
              <span>{hero.primary_cta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              className="min-h-[44px] px-5 py-2.5 rounded-lg text-[15px] font-medium border inline-flex items-center gap-2 transition-opacity hover:opacity-90 cursor-pointer"
              style={{
                backgroundColor: secondaryBtnBg,
                borderColor: borderCol,
                color: headingColor,
              }}
            >
              <PlayCircle className="w-4 h-4" style={{ color: secondary }} />
              <span>{hero.secondary_cta}</span>
            </button>
          </div>

          <div
            className="flex items-center gap-2 text-[14px] font-normal pt-1"
            style={{ color: subheadingColor }}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: primary }} />
            <span>{hero.social_proof_strip}</span>
          </div>

          <InteractivePreviewWidget
            widgetType={hero.interactive_preview_widget_type}
            companyName={companyName}
            tokens={brandTokens}
          />
        </section>

        {!standalone && page && (
          <div
            className="rounded-xl border p-4 space-y-2"
            style={{ borderColor: borderCol, backgroundColor: surfaceBg }}
          >
            <div className="text-[14px] font-semibold" style={{ color: headingColor }}>
              Full-Page Sections Ready in Live Demo
            </div>
            <div className="text-[14px] font-normal" style={{ color: subheadingColor }}>
              Includes Problem vs. Solution ({page.problem_vs_solution.length}), How It Works (
              {page.how_it_works.length} steps), Trust Highlights ({page.trust_highlights.length}),
              and Closing CTA.
            </div>
          </div>
        )}

        {standalone && page && (
          <>
            <section className="space-y-6">
              <div className="space-y-2">
                <span className="text-[14px] font-semibold" style={{ color: primary }}>
                  Why Teams Switch
                </span>
                <h2 className="text-2xl md:text-3xl font-bold" style={{ color: headingColor }}>
                  From Manual Friction to Instant Clarity
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {page.problem_vs_solution.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border p-6 space-y-4"
                    style={{ borderColor: borderCol, backgroundColor: surfaceBg }}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-[14px] font-semibold text-red-400">
                        <XCircle className="w-4 h-4 shrink-0" />
                        <span>Current Friction</span>
                      </div>
                      <p className="text-[15px] font-normal leading-relaxed" style={{ color: subheadingColor }}>
                        {item.problem}
                      </p>
                    </div>
                    <div className="border-t pt-4 space-y-1.5" style={{ borderColor: borderCol }}>
                      <div className="flex items-center gap-2 text-[14px] font-semibold" style={{ color: primary }}>
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Redesigned Outcome</span>
                      </div>
                      <p className="text-[15px] font-medium leading-relaxed" style={{ color: headingColor }}>
                        {item.solution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="workflow" className="space-y-6">
              <div className="space-y-2">
                <span className="text-[14px] font-semibold" style={{ color: primary }}>
                  How It Works
                </span>
                <h2 className="text-2xl md:text-3xl font-bold" style={{ color: headingColor }}>
                  Three Steps to Value
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {page.how_it_works.map((step, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border p-6 space-y-3"
                    style={{ borderColor: borderCol, backgroundColor: surfaceBg }}
                  >
                    <span
                      className="w-8 h-8 rounded-lg text-[14px] font-bold inline-flex items-center justify-center"
                      style={{ backgroundColor: `${primary}20`, color: primary }}
                    >
                      {idx + 1}
                    </span>
                    <h3 className="text-[17px] font-semibold" style={{ color: headingColor }}>
                      {step.step_title}
                    </h3>
                    <p className="text-[15px] font-normal leading-relaxed" style={{ color: subheadingColor }}>
                      {step.step_detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <div className="space-y-2">
                <span className="text-[14px] font-semibold" style={{ color: primary }}>
                  Verified Capabilities
                </span>
                <h2 className="text-2xl md:text-3xl font-bold" style={{ color: headingColor }}>
                  Built for Production Reliability
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {page.trust_highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border p-6 space-y-2"
                    style={{ borderColor: borderCol, backgroundColor: surfaceBg }}
                  >
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 shrink-0" style={{ color: primary }} />
                      <h3 className="text-[17px] font-bold" style={{ color: headingColor }}>
                        {item.metric_or_claim}
                      </h3>
                    </div>
                    <p className="text-[15px] font-normal leading-relaxed" style={{ color: subheadingColor }}>
                      {item.context}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="closing-cta"
              className="rounded-2xl border p-8 md:p-12 text-center space-y-5"
              style={{ borderColor: `${primary}40`, backgroundColor: `${primary}12` }}
            >
              <h2 className="text-2xl md:text-4xl font-bold max-w-2xl mx-auto" style={{ color: headingColor }}>
                {page.closing_cta.headline}
              </h2>
              <p className="text-[16px] font-normal max-w-xl mx-auto leading-relaxed" style={{ color: subheadingColor }}>
                {page.closing_cta.subheadline}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  className="min-h-[44px] px-6 py-3 rounded-lg text-[15px] font-semibold inline-flex items-center gap-2 cursor-pointer hover:opacity-90"
                  style={{ backgroundColor: primary, color: "#ffffff" }}
                >
                  <span>{page.closing_cta.button_text}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>
          </>
        )}
      </main>

      {standalone && (
        <footer
          className="max-w-6xl w-full mx-auto pt-8 mt-16 border-t flex flex-wrap items-center justify-between gap-4 text-[14px] font-normal"
          style={{ borderColor: borderCol, color: subheadingColor }}
        >
          <span>Full-Page Conversion Redesign Concept for {companyName}</span>
          <span>
            Tokens: {primary} / {secondary} / {background} (Single Font: Inter)
          </span>
        </footer>
      )}
    </div>
  );
};
