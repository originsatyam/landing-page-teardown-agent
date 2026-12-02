import React, { useState } from "react";
import { Activity, ArrowRight, Check, Play, Sliders, Terminal, Zap } from "lucide-react";
import type { BrandTokens, InteractiveWidgetData } from "@/lib/types";
import { isLightHex, sanitizeHex } from "@/lib/types";

interface InteractivePreviewWidgetProps {
  widgetType: string;
  companyName: string;
  tokens: BrandTokens;
  widgetData?: InteractiveWidgetData | null;
}

export const InteractivePreviewWidget: React.FC<InteractivePreviewWidgetProps> = ({
  widgetType,
  companyName,
  tokens,
  widgetData = null,
}) => {
  const primary = sanitizeHex(tokens.primary_hex, "#5E6AD2");
  const secondary = sanitizeHex(tokens.secondary_hex, "#26B5CE");
  const bg = sanitizeHex(tokens.background_hex, "#09090B");
  const isLight = isLightHex(bg);

  const surfaceBg = isLight ? "rgba(9, 9, 11, 0.035)" : "rgba(255, 255, 255, 0.04)";
  const cardBg = isLight ? "#ffffff" : "rgba(9, 9, 11, 0.65)";
  const borderCol = isLight ? "rgba(9, 9, 11, 0.12)" : "rgba(255, 255, 255, 0.12)";
  const mutedText = isLight ? "#52525b" : "#a1a1aa";
  const bodyText = isLight ? "#18181b" : "#f4f4f5";

  const [teamSize, setTeamSize] = useState(12);
  const [activeStep, setActiveStep] = useState(0);
  const [sandboxRan, setSandboxRan] = useState(false);

  const scenarios = widgetData?.scenarios ?? [];
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const activeScenario = scenarios[scenarioIndex] ?? scenarios[0];
  const [customInput, setCustomInput] = useState(activeScenario?.sample_input ?? "");
  const [hasSimulated, setHasSimulated] = useState(true);

  if (widgetData && scenarios.length > 0 && activeScenario) {
    return (
      <div
        className="rounded-2xl p-6 border shadow-sm transition-colors"
        style={{ backgroundColor: cardBg, borderColor: borderCol, color: bodyText }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <span
              className="w-2.5 h-2.5 rounded-full inline-block"
              style={{ backgroundColor: primary }}
            />
            <span className="text-[15px] font-semibold">{widgetData.title}</span>
          </div>
          <span
            className="text-[14px] font-medium px-3 py-1 rounded-md"
            style={{ backgroundColor: `${primary}18`, color: primary }}
          >
            Live Sandbox
          </span>
        </div>

        <div
          className="flex flex-wrap gap-1.5 p-1 rounded-xl border mb-4"
          style={{ backgroundColor: surfaceBg, borderColor: borderCol }}
        >
          {scenarios.slice(0, 3).map((scenario, idx) => {
            const active = idx === scenarioIndex;
            return (
              <button
                key={scenario.name}
                type="button"
                onClick={() => {
                  setScenarioIndex(idx);
                  setCustomInput(scenario.sample_input);
                  setHasSimulated(true);
                }}
                className="flex-1 min-h-[44px] px-3 py-2 rounded-lg text-[14px] font-medium transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? primary : "transparent",
                  color: active ? "#ffffff" : mutedText,
                }}
              >
                {scenario.name}
              </button>
            );
          })}
        </div>

        <div className="space-y-4">
          <div>
            <label
              className="block text-[14px] font-medium mb-2"
              style={{ color: mutedText }}
            >
              {widgetData.input_label}
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder={widgetData.input_placeholder}
                className="flex-1 min-h-[44px] px-3.5 rounded-lg border text-[14px] font-normal focus:outline-none"
                style={{
                  backgroundColor: surfaceBg,
                  borderColor: borderCol,
                  color: bodyText,
                }}
              />
              <button
                type="button"
                onClick={() => setHasSimulated(true)}
                className="min-h-[44px] px-5 rounded-lg text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
                style={{ backgroundColor: primary, color: "#ffffff" }}
              >
                <Play className="w-4 h-4" />
                {widgetData.cta_label || "Run"}
              </button>
            </div>
          </div>

          {hasSimulated && (
            <div
              className="rounded-xl p-4 border space-y-3"
              style={{ backgroundColor: surfaceBg, borderColor: borderCol }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-semibold">{activeScenario.output_title}</span>
                <span
                  className="text-[14px] font-medium inline-flex items-center gap-1.5"
                  style={{ color: secondary }}
                >
                  <Check className="w-4 h-4" />
                  Verified Output
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(activeScenario.output_metrics ?? []).slice(0, 2).map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg p-3 border"
                    style={{ backgroundColor: cardBg, borderColor: borderCol }}
                  >
                    <div className="text-[14px] font-normal" style={{ color: mutedText }}>
                      {m.label}
                    </div>
                    <div className="text-[18px] font-bold mt-0.5">{m.value}</div>
                  </div>
                ))}
              </div>

              <p className="text-[14px] font-normal leading-relaxed" style={{ color: mutedText }}>
                {activeScenario.output_summary}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (widgetType === "roi_calculator") {
    const hoursSaved = teamSize * 6;
    const weeklyValue = hoursSaved * 45;
    return (
      <div
        className="rounded-xl p-5 border transition-colors"
        style={{ backgroundColor: surfaceBg, borderColor: borderCol, color: bodyText }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4" style={{ color: primary }} />
            <span className="text-[15px] font-semibold">
              {companyName} Impact Estimator
            </span>
          </div>
          <span
            className="text-[14px] font-medium px-3 py-1 rounded-md"
            style={{ backgroundColor: `${primary}20`, color: primary }}
          >
            Interactive Preview
          </span>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-[14px] mb-2">
              <span className="font-normal" style={{ color: mutedText }}>
                Active team seats
              </span>
              <span className="font-semibold">{teamSize} seats</span>
            </div>
            <input
              type="range"
              min={3}
              max={50}
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full h-2 rounded-lg cursor-pointer accent-current"
              style={{ color: primary }}
              aria-label="Active team seats"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div
              className="rounded-lg p-3.5 border"
              style={{ borderColor: borderCol }}
            >
              <div className="text-[14px] font-normal" style={{ color: mutedText }}>
                Hours saved / week
              </div>
              <div className="text-2xl font-bold mt-1">{hoursSaved} hrs</div>
            </div>
            <div
              className="rounded-lg p-3.5 border"
              style={{ borderColor: borderCol }}
            >
              <div className="text-[14px] font-normal" style={{ color: mutedText }}>
                Est. weekly lift
              </div>
              <div className="text-2xl font-bold mt-1" style={{ color: primary }}>
                ${weeklyValue.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (widgetType === "api_playground" || widgetType === "sandbox_simulator") {
    return (
      <div
        className="rounded-xl p-5 border"
        style={{ backgroundColor: surfaceBg, borderColor: borderCol, color: bodyText }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4" style={{ color: primary }} />
            <span className="text-[15px] font-semibold">
              {companyName} Live Sandbox
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSandboxRan(true)}
            className="min-h-[44px] px-4 rounded-lg text-[14px] font-semibold inline-flex items-center gap-1.5 transition-opacity hover:opacity-90 cursor-pointer"
            style={{ backgroundColor: primary, color: "#ffffff" }}
          >
            {sandboxRan ? <Check className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {sandboxRan ? "Executed (118ms)" : "Run Sample"}
          </button>
        </div>

        <div
          className="rounded-lg p-3.5 text-[14px] font-medium tabular-nums border space-y-1.5 overflow-x-auto"
          style={{
            borderColor: borderCol,
            backgroundColor: isLight ? "rgba(9,9,11,0.03)" : "rgba(0,0,0,0.35)",
          }}
        >
          <div className="font-normal" style={{ color: mutedText }}>
            POST /v1/{companyName.toLowerCase().replace(/[^a-z0-9]/g, "") || "app"}/simulate
          </div>
          <div>
            {sandboxRan
              ? `{ "status": "ready", "latency_ms": 118, "accent": "${secondary}" }`
              : `{ "mode": "instant_preview", "auth_required": false }`}
          </div>
        </div>
      </div>
    );
  }

  const steps = [
    { label: "1. Input", detail: "Paste project context" },
    { label: "2. Analyze", detail: "Instant validation" },
    { label: "3. Ship", detail: "Production ready" },
  ];

  return (
    <div
      className="rounded-xl p-5 border"
      style={{ backgroundColor: surfaceBg, borderColor: borderCol, color: bodyText }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          {widgetType === "live_metrics" ? (
            <Activity className="w-4 h-4" style={{ color: primary }} />
          ) : (
            <Zap className="w-4 h-4" style={{ color: primary }} />
          )}
          <span className="text-[15px] font-semibold">
            {companyName} Interactive Workflow
          </span>
        </div>
        <span className="text-[14px] font-normal" style={{ color: mutedText }}>
          Step {activeStep + 1} of 3
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {steps.map((step, idx) => {
          const active = idx === activeStep;
          return (
            <button
              key={step.label}
              type="button"
              onClick={() => setActiveStep(idx)}
              className="min-h-[44px] rounded-lg p-3.5 text-left border transition-all cursor-pointer"
              style={{
                borderColor: active ? primary : borderCol,
                backgroundColor: active ? `${primary}18` : "transparent",
              }}
            >
              <div className="text-[14px] font-semibold flex items-center justify-between">
                <span>{step.label}</span>
                {active && <ArrowRight className="w-4 h-4" style={{ color: primary }} />}
              </div>
              <div className="text-[14px] font-normal mt-1" style={{ color: mutedText }}>
                {step.detail}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
