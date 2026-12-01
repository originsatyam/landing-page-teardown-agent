import React from "react";
import { ArrowRight, CheckCircle2, PlayCircle, Sparkles } from "lucide-react";
import type { BrandTokens, RedesignedHero as RedesignedHeroData } from "@/lib/types";
import { isLightHex, sanitizeHex } from "@/lib/types";
import { InteractivePreviewWidget } from "@/components/InteractivePreviewWidget";

interface RedesignedHeroProps {
  companyName: string;
  targetUrl?: string;
  brandTokens: BrandTokens;
  hero: RedesignedHeroData;
  standalone?: boolean;
}

export const RedesignedHero: React.FC<RedesignedHeroProps> = ({
  companyName,
  targetUrl,
  brandTokens,
  hero,
  standalone = false,
}) => {
  const primary = sanitizeHex(brandTokens.primary_hex, "#5E6AD2");
  const secondary = sanitizeHex(brandTokens.secondary_hex, "#26B5CE");
  const background = sanitizeHex(brandTokens.background_hex, "#09090B");
  const light = isLightHex(background);

  const headingColor = light ? "#09090b" : "#fafafa";
  const subheadingColor = light ? "#52525b" : "#a1a1aa";
  const borderCol = light ? "rgba(9, 9, 11, 0.12)" : "rgba(255, 255, 255, 0.12)";
  const secondaryBtnBg = light ? "rgba(9, 9, 11, 0.05)" : "rgba(255, 255, 255, 0.06)";

  return (
    <section
      className={
        standalone
          ? "min-h-screen w-full flex flex-col justify-between px-6 py-8 md:px-12 md:py-12"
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
          className="max-w-5xl w-full mx-auto flex items-center justify-between pb-6 mb-6 border-b"
          style={{ borderColor: borderCol }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="w-3 h-3 rounded-full inline-block"
              style={{ backgroundColor: primary }}
            />
            <span className="text-[16px] font-semibold">{companyName}</span>
          </div>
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
        </header>
      )}

      <div className={standalone ? "max-w-5xl w-full mx-auto my-auto space-y-8" : "space-y-6"}>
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
                ? "text-4xl md:text-6xl font-bold leading-[1.08] max-w-3xl"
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
      </div>

      {standalone && (
        <footer
          className="max-w-5xl w-full mx-auto pt-8 mt-8 border-t flex flex-wrap items-center justify-between gap-4 text-[14px] font-normal"
          style={{ borderColor: borderCol, color: subheadingColor }}
        >
          <span>Interactive Hero Concept for {companyName}</span>
          <span>
            Tokens: {primary} / {secondary} / {background} ({brandTokens.font_family})
          </span>
        </footer>
      )}
    </section>
  );
};
