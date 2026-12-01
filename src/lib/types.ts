export interface TeardownFlaw {
  pillar?: string;
  psychology_principle?: string;
  title: string;
  why_it_hurts_conversion: string;
  fix_summary: string;
}

export interface BrandTokens {
  primary_hex: string;
  secondary_hex: string;
  background_hex: string;
  font_family: string;
}

export type WidgetType =
  | "sandbox_simulator"
  | "roi_calculator"
  | "workflow_preview"
  | "live_metrics"
  | "api_playground";

export interface RedesignedHero {
  badge_text: string;
  headline: string;
  subheadline: string;
  primary_cta: string;
  secondary_cta: string;
  social_proof_strip: string;
  interactive_preview_widget_type: WidgetType | string;
}

export interface TeardownResult {
  slug: string;
  target_url: string;
  company_name: string;
  original_screenshot_url: string;
  flaws: TeardownFlaw[];
  brand_tokens: BrandTokens;
  redesigned_hero: RedesignedHero;
}

export function isLightHex(hex: string): boolean {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6;
}

export function sanitizeHex(hex: string | undefined, fallback: string): string {
  if (!hex) return fallback;
  const trimmed = hex.trim();
  return /^#[0-9a-fA-F]{6}$/.test(trimmed) ? trimmed : fallback;
}
