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

export interface InteractiveWidgetScenario {
  name: string;
  sample_input: string;
  output_title: string;
  output_metrics: Array<{ label: string; value: string }>;
  output_summary: string;
}

export interface InteractiveWidgetData {
  title: string;
  input_label: string;
  input_placeholder: string;
  cta_label: string;
  scenarios: InteractiveWidgetScenario[];
}

export interface RedesignedPage {
  nav_links: string[];
  interactive_widget_data?: InteractiveWidgetData | null;
  problem_vs_solution: Array<{ problem: string; solution: string }>;
  capabilities_bento?: Array<{
    tag: string;
    title: string;
    description: string;
    outcome: string;
  }>;
  how_it_works: Array<{
    step_title: string;
    step_detail: string;
    step_output?: string;
  }>;
  use_cases?: Array<{
    role: string;
    pain: string;
    outcome: string;
  }>;
  trust_highlights: Array<{ metric_or_claim: string; context: string }>;
  faq?: Array<{ question: string; answer: string }>;
  closing_cta: {
    headline: string;
    subheadline: string;
    button_text: string;
    secondary_text?: string;
  };
}

export interface TeardownResult {
  slug: string;
  target_url: string;
  company_name: string;
  original_screenshot_url: string;
  flaws: TeardownFlaw[];
  brand_tokens: BrandTokens;
  redesigned_hero: RedesignedHero;
  redesigned_page?: RedesignedPage | null;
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
