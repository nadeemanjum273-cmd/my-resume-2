import React, { useEffect, useState } from "react";
import { Calculator, CheckCircle2, Info, Sparkles } from "lucide-react";
import { ProjectCalculatorConfig } from "../data/projectsData";
import { SITE_LINKS } from "../data/portfolioConfig";

interface ProjectCostCalculatorProps {
  projectTitle: string;
  config: ProjectCalculatorConfig;
  lang: "en" | "ur";
  onRequestQuote: () => void;
}

const formatPkr = (amount: number) => `PKR ${amount.toLocaleString("en-PK")}`;

export const ProjectCostCalculator: React.FC<ProjectCostCalculatorProps> = ({
  projectTitle,
  config,
  lang,
  onRequestQuote,
}) => {
  const isUr = lang === "ur";

  // State for branches & cameras
  const [sliderValue, setSliderValue] = useState<number>(
    config.type === "branches" || config.type === "cameras" ? config.defaultValue : 2
  );
  const [camerasPerBranchIdx, setCamerasPerBranchIdx] = useState<number>(
    config.type === "branches"
      ? Math.max(0, config.cameraSteps.indexOf(config.defaultCamerasPerBranch))
      : 3
  );
  const [aiCamerasCount, setAiCamerasCount] = useState<number>(
    config.type === "branches" ? config.aiDefaultCameras : 2
  );
  const [toggleAddOn, setToggleAddOn] = useState<boolean>(false);
  const [customTrainingChecked, setCustomTrainingChecked] = useState<boolean>(false);

  // State for tiers
  const [selectedTierId, setSelectedTierId] = useState<string>(
    config.type === "tiers"
      ? (config.tiers.find((t) => t.recommended)?.id ?? config.tiers[0].id)
      : ""
  );
  const [selectedTierAddOns, setSelectedTierAddOns] = useState<string[]>([]);

  // State for scope
  const [selectedScopeId, setSelectedScopeId] = useState<string>(
    config.type === "scope" ? config.scopes[0].id : ""
  );

  // Reset local state when switching projects
  useEffect(() => {
    if (config.type === "branches") {
      setSliderValue(config.defaultValue);
      setCamerasPerBranchIdx(
        Math.max(0, config.cameraSteps.indexOf(config.defaultCamerasPerBranch))
      );
      setAiCamerasCount(config.aiDefaultCameras);
      setToggleAddOn(false);
      setCustomTrainingChecked(false);
    } else if (config.type === "cameras") {
      setSliderValue(config.defaultValue);
      setToggleAddOn(false);
      setCustomTrainingChecked(false);
    } else if (config.type === "tiers") {
      setSelectedTierId(
        config.tiers.find((t) => t.recommended)?.id ?? config.tiers[0].id
      );
      setSelectedTierAddOns([]);
    } else if (config.type === "scope") {
      setSelectedScopeId(config.scopes[0].id);
    }
  }, [config]);

  const toggleTierAddOn = (id: string) => {
    setSelectedTierAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Compute estimate summary
  let primaryPriceDisplay = "";
  let breakdownLines: string[] = [];
  let quoteSummaryText = "";

  // Helper values for branches mode
  const camerasPerBranch =
    config.type === "branches"
      ? (config.cameraSteps[camerasPerBranchIdx] ?? config.defaultCamerasPerBranch)
      : 16;
  const totalLiveCameras = sliderValue * camerasPerBranch;
  const maxAiCameras =
    config.type === "branches"
      ? Math.max(1, Math.min(config.aiMaxCap, totalLiveCameras))
      : 1;
  const effectiveAiCameras = Math.min(aiCamerasCount, maxAiCameras);

  useEffect(() => {
    if (config.type === "branches" && aiCamerasCount > maxAiCameras) {
      setAiCamerasCount(maxAiCameras);
    }
  }, [config.type, aiCamerasCount, maxAiCameras]);

  if (config.type === "branches") {
    const dashboardCost = 15000 + (sliderValue - 1) * 10000;
    const aiRate =
      effectiveAiCameras <= 2 ? 3500 : effectiveAiCameras <= 5 ? 3000 : 2500;
    const aiCameraCost = toggleAddOn ? effectiveAiCameras * aiRate : 0;
    const customTrainingCost =
      toggleAddOn && customTrainingChecked ? config.customTrainingPricePkr : 0;
    const totalCost = dashboardCost + aiCameraCost + customTrainingCost;

    primaryPriceDisplay = formatPkr(totalCost);

    breakdownLines = [
      isUr
        ? `ڈیش بورڈ سیٹ اپ (${sliderValue} برانچز، ${totalLiveCameras} لائیو کیمرے): ${formatPkr(dashboardCost)}`
        : `Dashboard Setup (${sliderValue} ${sliderValue === 1 ? "Branch" : "Branches"}, ${totalLiveCameras} Live Cams): ${formatPkr(dashboardCost)}`,
    ];

    if (toggleAddOn) {
      breakdownLines.push(
        isUr
          ? `AI کیمرہ ٹریننگ (${effectiveAiCameras} AI کیمرے @ ${formatPkr(aiRate)}/کیمرہ): ${formatPkr(aiCameraCost)}`
          : `AI Camera Training (${effectiveAiCameras} AI ${effectiveAiCameras === 1 ? "Cam" : "Cams"} @ ${formatPkr(aiRate)}/cam): ${formatPkr(aiCameraCost)}`
      );
      if (customTrainingChecked) {
        breakdownLines.push(
          isUr
            ? `کسٹم ماڈل ٹریننگ: ${formatPkr(customTrainingCost)}`
            : `Custom Model Training: ${formatPkr(customTrainingCost)}`
        );
      }
    }

    quoteSummaryText = `${projectTitle} — ${sliderValue} Branch(es), ${totalLiveCameras} Total Live Cams (${camerasPerBranch}/branch)${
      toggleAddOn
        ? `, ${effectiveAiCameras} AI Cams @ ${formatPkr(aiRate)}/cam${
            customTrainingChecked
              ? ` + Custom Model Training (${formatPkr(customTrainingCost)})`
              : ""
          }`
        : ""
    } | Total Estimated Setup: ${primaryPriceDisplay}`;
  } else if (config.type === "cameras") {
    let basePrice = 15000;
    let tierLabel = isUr ? "اسٹارٹر بیس سیٹ اپ (1–2 کیمرے)" : "Starter Base Setup (1–2 cameras)";
    if (sliderValue >= 3 && sliderValue <= 5) {
      basePrice = 25000;
      tierLabel = isUr ? "اسمارٹ گروتھ سیٹ اپ (3–5 کیمرے)" : "Smart Growth Setup (3–5 cameras)";
    } else if (sliderValue >= 6) {
      basePrice = 25000 + (sliderValue - 5) * 2500;
      tierLabel = isUr
        ? `25,000 بیس + ${sliderValue - 5} اضافی کیمرے (2,500/کیمرہ)`
        : `PKR 25,000 base + ${sliderValue - 5} extra cam(s) @ PKR 2,500`;
    }
    const total = basePrice + (toggleAddOn ? config.addOnPricePkr : 0);
    primaryPriceDisplay = formatPkr(total);
    breakdownLines = [
      `${tierLabel}${
        toggleAddOn
          ? isUr
            ? " + کسٹم ماڈل ٹریننگ (7,500 روپے)"
            : " + Custom Model Training (PKR 7,500)"
          : ""
      }`,
    ];
    quoteSummaryText = `${projectTitle} (${sliderValue} AI cameras${
      toggleAddOn ? " + Custom Training" : ""
    }, Estimate: ${primaryPriceDisplay})`;
  } else if (config.type === "tiers") {
    const activeTier =
      config.tiers.find((t) => t.id === selectedTierId) ?? config.tiers[0];
    const activeAddOns = config.addOns.filter((a) =>
      selectedTierAddOns.includes(a.id)
    );
    primaryPriceDisplay = formatPkr(activeTier.pricePkr);
    const addOnParts = activeAddOns.map((a) =>
      isUr ? `${a.labelUr} (${a.priceLabelUr})` : `${a.labelEn} (${a.priceLabelEn})`
    );
    breakdownLines = [
      isUr
        ? `${activeTier.nameUr} (یکمشت)${addOnParts.length ? ` + ${addOnParts.join(" + ")}` : ""}`
        : `${activeTier.nameEn} (one-time)${addOnParts.length ? ` + ${addOnParts.join(" + ")}` : ""}`,
    ];
    quoteSummaryText = `${projectTitle} — ${activeTier.nameEn} (${primaryPriceDisplay})${
      activeAddOns.length
        ? ` + ${activeAddOns.map((a) => a.labelEn).join(", ")}`
        : ""
    }`;
  } else if (config.type === "scope") {
    const activeScope =
      config.scopes.find((s) => s.id === selectedScopeId) ?? config.scopes[0];
    primaryPriceDisplay = `${formatPkr(activeScope.pricePkr)}${
      activeScope.isPlus ? "+" : ""
    }`;
    breakdownLines = [isUr ? activeScope.subtitleUr : activeScope.subtitleEn];
    quoteSummaryText = `${projectTitle} — ${activeScope.nameEn} (${primaryPriceDisplay})`;
  }

  const whatsappUrl = `${SITE_LINKS.whatsappUrl}?text=${encodeURIComponent(
    `Hello Nadeem! I would like a quote for:\n${quoteSummaryText}`
  )}`;

  const handleBookSetupClick = () => {
    window.dispatchEvent(
      new CustomEvent("portfolio:prefill-quote", {
        detail: { summary: quoteSummaryText },
      })
    );
    onRequestQuote();
  };

  return (
    <div
      dir={isUr ? "rtl" : "ltr"}
      className={`flex flex-col gap-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] dark:border-white/10 dark:bg-[#080B11]/90 p-4 sm:p-5 ${isUr ? "font-arabic" : ""}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 dark:border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-600 dark:border-cyan-400/30 dark:bg-cyan-500/15 dark:text-cyan-300">
            <Calculator className="h-4 w-4" />
          </div>
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
              {isUr ? "پروجیکٹ لاگت کا تخمینہ (PKR)" : "Project Cost Estimator (PKR)"}
            </h4>
            <p className="text-[11px] text-[#64748B] dark:text-slate-400">
              {isUr
                ? "اپنی ضرورت کے مطابق سلائیڈر یا آپشن منتخب کریں"
                : "Adjust parameters below for an instant PKR setup estimate"}
            </p>
          </div>
        </div>
      </div>

      {/* Type: Branches + Cameras (Live + AI) */}
      {config.type === "branches" && (
        <div className="flex flex-col gap-4">
          {/* Slider 1: Number of Branches (1 to 6) */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 text-xs font-mono">
              <span className="text-[#475569] dark:text-slate-300">
                {isUr ? "برانچز کی تعداد" : "Number of Branches"}
              </span>
              <span className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-bold text-blue-700 dark:border-cyan-400/40 dark:bg-cyan-500/15 dark:text-cyan-300">
                {sliderValue}{" "}
                {isUr
                  ? "برانچز"
                  : sliderValue === 1
                  ? "Branch"
                  : "Branches"}
              </span>
            </div>
            <input
              type="range"
              min={config.min}
              max={config.max}
              value={sliderValue}
              onChange={(e) => setSliderValue(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 dark:bg-slate-800 accent-blue-600 dark:accent-[#22d3ee]"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#64748B] dark:text-slate-500">
              <span>{config.min}</span>
              <span>{config.max}</span>
            </div>
          </div>

          {/* Slider 2: Cameras per Branch (4, 8, 12, 16) + Total Live Cameras Badge */}
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="text-[#475569] dark:text-slate-300">
                {isUr ? "فی برانچ کیمرے (لائیو گرڈ)" : "Cameras per Branch (Live Grid)"}
              </span>
              <div className="flex items-center gap-2">
                <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-bold text-[#0F172A] dark:border-white/15 dark:bg-white/5 dark:text-white">
                  {camerasPerBranch} / {isUr ? "برانچ" : "branch"}
                </span>
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-bold text-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-300">
                  {isUr
                    ? `کل ${totalLiveCameras} لائیو کیمرے`
                    : `${totalLiveCameras} Total Live Cameras`}
                </span>
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={config.cameraSteps.length - 1}
              step={1}
              value={camerasPerBranchIdx}
              onChange={(e) => setCamerasPerBranchIdx(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 dark:bg-slate-800 accent-blue-600 dark:accent-[#22d3ee]"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#64748B] dark:text-slate-500">
              {config.cameraSteps.map((step) => (
                <span key={step}>{step}</span>
              ))}
            </div>
          </div>

          {/* Toggle: Enable AI Analytics & Per-Camera Training (Phase 2) */}
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 transition-colors hover:border-blue-300 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/40">
            <input
              type="checkbox"
              checked={toggleAddOn}
              onChange={(e) => setToggleAddOn(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 bg-white accent-blue-600 dark:border-white/20 dark:bg-slate-900 dark:accent-[#22d3ee]"
            />
            <div className="flex flex-col gap-0.5 text-xs">
              <span className="font-semibold text-[#0F172A] dark:text-white">
                {isUr ? config.aiToggleLabelUr : config.aiToggleLabelEn}
              </span>
              <span className="font-mono text-[11px] text-blue-600 dark:text-cyan-300">
                {isUr
                  ? "1–2 کیمرے: 3,500/کیمرہ • 3–5: 3,000/کیمرہ • 6+: 2,500/کیمرہ"
                  : "1–2 cams: PKR 3,500/cam • 3–5: PKR 3,000/cam • 6+: PKR 2,500/cam"}
              </span>
            </div>
          </label>

          {/* Conditional Phase 2 AI Camera Controls */}
          {toggleAddOn && (
            <div className="flex flex-col gap-3 rounded-xl border border-blue-200 bg-blue-50/70 dark:border-cyan-400/30 dark:bg-cyan-500/[0.06] p-3.5">
              {/* Slider 3: Active AI Cameras to Train */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#0F172A] dark:text-slate-200">
                    {isUr ? "AI ٹریننگ کے لیے فعال کیمرے" : "Active AI Cameras to Train"}
                  </span>
                  <span className="rounded-md border border-blue-200 bg-white px-2.5 py-0.5 font-bold text-blue-700 dark:border-cyan-400/40 dark:bg-cyan-500/20 dark:text-cyan-300">
                    {effectiveAiCameras}{" "}
                    {isUr
                      ? "AI کیمرے"
                      : effectiveAiCameras === 1
                      ? "AI Camera"
                      : "AI Cameras"}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={maxAiCameras}
                  value={effectiveAiCameras}
                  onChange={(e) => setAiCamerasCount(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 dark:bg-slate-800 accent-blue-600 dark:accent-[#22d3ee]"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#64748B] dark:text-slate-400">
                  <span>1</span>
                  <span>{maxAiCameras}</span>
                </div>
              </div>

              {/* Helper Note */}
              <div className="flex items-start gap-2 rounded-lg bg-white border border-blue-100 dark:border-0 dark:bg-[#080B11]/70 px-3 py-2 text-[11px] text-[#475569] dark:text-slate-300">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-cyan-300" />
                <span>{isUr ? config.aiHelperNoteUr : config.aiHelperNoteEn}</span>
              </div>

              {/* Checkbox: Custom Object / Angle Model Training (+ PKR 7,500) */}
              <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-2.5 text-xs transition-colors hover:border-blue-300 dark:border-white/10 dark:bg-[#080B11]/60 dark:hover:border-cyan-400/40">
                <input
                  type="checkbox"
                  checked={customTrainingChecked}
                  onChange={(e) => setCustomTrainingChecked(e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 accent-blue-600 dark:accent-[#22d3ee]"
                />
                <div className="flex flex-col gap-0.5">
                  <span className="font-medium text-[#0F172A] dark:text-white">
                    {isUr ? config.customTrainingLabelUr : config.customTrainingLabelEn}
                  </span>
                  <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                    {isUr
                      ? `+ ${formatPkr(config.customTrainingPricePkr)} یکمشت`
                      : `+ ${formatPkr(config.customTrainingPricePkr)} one-time`}
                  </span>
                </div>
              </label>
            </div>
          )}
        </div>
      )}

      {/* Type: Cameras Slider (EduGuard / Chakki Farm) */}
      {config.type === "cameras" && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#475569] dark:text-slate-300">
                {isUr ? "فعال AI کیمروں کی تعداد" : "Active AI Cameras"}
              </span>
              <span className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-bold text-blue-700 dark:border-cyan-400/40 dark:bg-cyan-500/15 dark:text-cyan-300">
                {sliderValue}{" "}
                {isUr ? "کیمرے" : sliderValue === 1 ? "Camera" : "Cameras"}
              </span>
            </div>

            <input
              type="range"
              min={config.min}
              max={config.max}
              value={sliderValue}
              onChange={(e) => setSliderValue(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 dark:bg-slate-800 accent-blue-600 dark:accent-[#22d3ee]"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#64748B] dark:text-slate-500">
              <span>{config.min}</span>
              <span>{config.max}</span>
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 transition-colors hover:border-blue-300 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/40">
            <input
              type="checkbox"
              checked={toggleAddOn}
              onChange={(e) => setToggleAddOn(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 bg-white accent-blue-600 dark:border-white/20 dark:bg-slate-900 dark:accent-[#22d3ee]"
            />
            <div className="flex flex-col gap-0.5 text-xs">
              <span className="font-semibold text-[#0F172A] dark:text-white">
                {isUr ? config.addOnLabelUr : config.addOnLabelEn}
              </span>
              <span className="font-mono text-[11px] text-blue-600 dark:text-cyan-300">
                {isUr
                  ? `+ PKR ${config.addOnPricePkr.toLocaleString("en-PK")} یکمشت`
                  : `+ PKR ${config.addOnPricePkr.toLocaleString("en-PK")} one-time`}
              </span>
            </div>
          </label>
        </div>
      )}

      {/* Type: Tiers */}
      {config.type === "tiers" && (
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-1 gap-2.5">
            {config.tiers.map((tier) => {
              const isSelected = tier.id === selectedTierId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-start transition-all ${
                    isSelected
                      ? "border-blue-500 bg-blue-50/70 shadow-sm dark:border-cyan-400 dark:bg-cyan-500/10 dark:shadow-[0_0_18px_rgba(34,211,238,0.18)]"
                      : "border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/25"
                  }`}
                >
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white">
                        {isUr ? tier.nameUr : tier.nameEn}
                      </span>
                      {(tier.badgeEn || tier.badgeUr) && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-300">
                          <Sparkles className="h-2.5 w-2.5" />
                          {isUr ? tier.badgeUr ?? tier.badgeEn : tier.badgeEn}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-[#64748B] dark:text-slate-400">
                      {isUr ? tier.subtitleUr : tier.subtitleEn}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-xs sm:text-sm font-bold text-blue-700 dark:text-cyan-300">
                    {formatPkr(tier.pricePkr)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              {isUr ? "اختیاری ایڈ آنز" : "Optional Add-ons"}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {config.addOns.map((addOn) => {
                const checked = selectedTierAddOns.includes(addOn.id);
                return (
                  <label
                    key={addOn.id}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-2.5 text-xs transition-colors ${
                      checked
                        ? "border-blue-400 bg-blue-50/70 dark:border-cyan-400/60 dark:bg-cyan-500/10"
                        : "border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/25"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleTierAddOn(addOn.id)}
                      className="mt-0.5 h-3.5 w-3.5 accent-blue-600 dark:accent-[#22d3ee]"
                    />
                    <div className="flex flex-col">
                      <span className="font-medium text-[#0F172A] dark:text-white">
                        {isUr ? addOn.labelUr : addOn.labelEn}
                      </span>
                      <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                        {isUr ? addOn.priceLabelUr : addOn.priceLabelEn}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Type: Scope */}
      {config.type === "scope" && (
        <div className="grid grid-cols-1 gap-2.5">
          {config.scopes.map((scope) => {
            const isSelected = scope.id === selectedScopeId;
            return (
              <button
                key={scope.id}
                type="button"
                onClick={() => setSelectedScopeId(scope.id)}
                className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-start transition-all ${
                  isSelected
                    ? "border-blue-500 bg-blue-50/70 shadow-sm dark:border-cyan-400 dark:bg-cyan-500/10 dark:shadow-[0_0_18px_rgba(34,211,238,0.18)]"
                    : "border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/25"
                }`}
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white">
                    {isUr ? scope.nameUr : scope.nameEn}
                  </span>
                  <span className="text-[11px] text-[#64748B] dark:text-slate-400">
                    {isUr ? scope.subtitleUr : scope.subtitleEn}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-xs sm:text-sm font-bold text-blue-700 dark:text-cyan-300">
                  {formatPkr(scope.pricePkr)}
                  {scope.isPlus ? "+" : ""}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Estimate Output Box */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/90 dark:border-emerald-400/40 dark:bg-emerald-500/10 p-3.5">
        <div className="flex items-start gap-2.5 min-w-0">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-700/80 dark:text-slate-300">
              {isUr ? "اندازاً لاگت" : "Estimated Setup"}
            </span>
            <span className="font-mono text-base sm:text-lg font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums">
              {primaryPriceDisplay}
            </span>
            <div className="flex flex-col gap-0.5 pt-0.5">
              {breakdownLines.map((line, i) => (
                <span key={i} className="text-[11px] text-[#0F172A] dark:text-slate-200 leading-snug">
                  • {line}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-emerald-300 bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-400/50 dark:bg-emerald-500/20 dark:text-emerald-300 dark:hover:bg-emerald-500/30"
          >
            {isUr ? "WhatsApp کوٹ لیں" : "WhatsApp Quote"}
          </a>
          <a
            href="#demo-form"
            onClick={handleBookSetupClick}
            className="rounded-full bg-[#0F172A] hover:bg-indigo-600 text-white dark:bg-[#22d3ee] dark:text-[#080B11] dark:hover:bg-[#38bdf8] px-3.5 py-1.5 font-mono text-[11px] font-bold transition-colors"
          >
            {isUr ? "فارم پُر کریں" : "Book Setup"}
          </a>
        </div>
      </div>
    </div>
  );
};
