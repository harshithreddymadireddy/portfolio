/**
 * =========================================================================
 * THE RESEARCH SHOWCASE: DUAL-EXHIBIT INTERACTIVE SCIENTIFIC CONTROLLER
 * =========================================================================
 * Interactive 4-stage visual walkthrough of both pillars in:
 * "Empirical Evaluation of a Dual-Pillar DDoS Detection Framework:
 *  Temporal Causality, Feature Representations, and Operational Trade-Offs"
 * Zenodo Preprint (2026) · DOI: 10.5281/zenodo.24361829
 * =========================================================================
 */

(function () {
  // Expose global component initializer and setup functions for main.js
  window.setupWaveletExplorer = setupWaveletExplorer;
  window.setupOdeSimulator = setupOdeSimulator;
  window.initResearchShowcaseComponents = function () {
    setupWaveletExplorer();
    setupOdeSimulator();
  };

  function initScreens() {
    if (document.getElementById("waveletInspectorScreen") || document.getElementById("odeSimulationScreen")) {
      window.initResearchShowcaseComponents();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScreens);
  } else {
    initScreens();
  }

  /* =========================================================================
   * EXHIBIT 2 (INVESTIGATION 02 / PILLAR 2): CROSS-DAY FLOW CLASSIFICATION & 2D HAAR
   * Pipeline: 87→58 Cleaning -> 8×8 + 2D Haar DWT -> 12-Model Benchmark -> FPR & 0.1% Prevalence
   * ========================================================================= */
  const waveletStages = [
    {
      stage: "01",
      stepName: "87 → 58 Cleaning",
      stageLabel: "Stage 01 · Deterministic Cleaning & Cross-Day Split",
      title: "87 → 58 Continuous Features Across 70.4M Flows",
      mathContext: "Deterministic Filtering & Cross-Day CICDDoS2019 Partitions",
      mathRole: "Preprocessing",
      renderedEquation: "87 CICFlowMeter Cols − (6 Socket + 3 String + 12 Zero-Var + 8 |r|=1.0) = 58 Continuous Features",
      desc: "Pruned 87 CICFlowMeter columns to 58 continuous attributes across CICDDoS2019 (50.06M Training-Day flows across 11 attack families; 20.36M Testing-Day flows across 7 partitions including unseen Portmap). Trained 12 classifiers on 399,997 Training-Day flows and tested across four 50/50 shared-benign Testing-Day views (D1–D4, 112,611 flows each).",
      outcomeText: "58 pruned features evaluated across 4 shared-benign Testing-Day views and cross-day distribution shift.",
      outcomeFlow: `
        <div class="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
          <span class="px-2 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold shrink-0">87 CICFLOWMETER COLS</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="px-2 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold shrink-0">PRUNED TO 58</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="px-2 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold shrink-0">399,997 TRAIN / 4 SHARED-BENIGN TEST</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-50 border-2 border-sky-400 text-sky-950 font-mono font-bold shrink-0 shadow-2xs"><span class="w-1.5 h-1.5 rounded-full bg-sky-600"></span>58 CONTINUOUS FEATURES</span>
        </div>
      `,
      variables: [
        { symbol: "x ∈ ℝ⁵⁸", definition: "Pruned continuous flow vector", meaning: "58 attributes remaining after removing NaN/Inf rows, 6 socket IDs, 3 strings, 12 zero-variance, and 8 |r|=1.0 columns" },
        { symbol: "Train (399,997)", definition: "Training-Day sample", meaning: "All 56,863 benign flows (14.22%) + 31,194 sampled per 11 attack families (343,134 attack, 85.78%)" },
        { symbol: "D1 – D4 Views", definition: "4 shared-benign Testing-Day views", meaning: "112,611 cleaned flows each sharing the 56,306 valid benign flows alongside resampled attack subsets" },
        { symbol: "Ablation Motivation", definition: "Shared-benign & fused design", meaning: "Shared benign records explain narrow variance across D1–D4, motivating stage/permutation ablations" }
      ],
      leftBadge: `
        <div class="p-1 px-2.5 rounded-lg bg-sky-50/70 border border-sky-100 text-[10.5px] font-mono text-slate-700 flex items-center justify-between">
          <span><strong class="text-sky-950">Corpus:</strong> 50.06M Train / 20.36M Test</span>
          <span class="text-sky-800 font-bold">58 Features · D1–D4</span>
        </div>
      `,
      visual: `
        <div class="h-[155px] w-full rounded-xl bg-white p-2.5 sm:p-3 flex flex-col justify-between font-mono text-[11px] shadow-sm border border-slate-200/70">
          <div class="flex justify-between text-slate-500 text-[10px] border-b border-slate-100 pb-1">
            <span>CICDDoS2019 Cross-Day Split</span>
            <span class="text-sky-700 font-bold">87 → 58 Features</span>
          </div>
          <div class="grid grid-cols-2 gap-1.5 text-[9.5px] my-auto">
            <div class="p-1.5 rounded bg-slate-50 border border-slate-200/70">
              <div class="text-slate-400 text-[8.5px] uppercase">Training Day</div>
              <div class="font-bold text-slate-900">50,063,112 flows</div>
              <div class="text-slate-500 text-[8.5px]">11 attacks + 56,863 benign</div>
            </div>
            <div class="p-1.5 rounded bg-sky-50/70 border border-sky-200/70">
              <div class="text-sky-700 text-[8.5px] uppercase font-semibold">Testing Day</div>
              <div class="font-bold text-slate-900">20,364,525 flows</div>
              <div class="text-sky-800 text-[8.5px]">7 attacks + 56,965 benign (Portmap)</div>
            </div>
          </div>
          <div class="text-[9px] text-slate-500 font-sans border-t border-slate-100 pt-1 flex items-center justify-between">
            <span>Removed: 6 ID, 3 str, 12 zero-var, 8 |r|=1.0</span>
            <span class="text-sky-700 font-mono font-semibold">4×112,611 Views</span>
          </div>
        </div>
      `
    },
    {
      stage: "02",
      stepName: "8×8 + 2D Haar DWT",
      stageLabel: "Stage 02 · Fused Level-1 2D Haar Pipeline",
      title: "6-Feature Duplication → [0, 255] Rescaling → CSV-Order 8×8 2D Haar",
      mathContext: "Fused Level-1 2D Haar Pipeline (Motivating Stage/Permutation Ablations)",
      mathRole: "Wavelet Representation",
      renderedEquation: "x̃ = [x₁…x₅₈, x₁…x₆]ᵀ ∈ [0,255]⁶⁴ ⟶ CSV-order M₈ₓ₈ ⟶ vec([LL₄ₓ₄, LH₄ₓ₄, HL₄ₓ₄, HH₄ₓ₄]) ∈ ℝ⁶⁴",
      desc: "A fused Level-1 2D Haar pipeline maps each 58-attribute vector through four deterministic stages: (1) 6-feature duplication (appending Flow Duration through Fwd Pkt Len Max to reach 64 values); (2) [0, 255] rescaling and CSV-order row-major 8×8 reshape; (3) Level-1 2D Haar DWT (LL, LH, HL, HH subbands); (4) Min-Max scaling. Because these stages are fused, results motivate controlled stage and permutation ablations.",
      outcomeText: "Fused Level-1 2D Haar representation (64 subband coefficients) motivating controlled stage/permutation ablations.",
      outcomeFlow: `
        <div class="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
          <span class="px-2 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold shrink-0">6-FEATURE DUPLICATION</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="px-2 py-1 rounded bg-amber-50 border border-amber-200 text-amber-800 font-semibold shrink-0">[0, 255] · CSV-ORDER 8×8</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="px-2 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold shrink-0">LEVEL-1 2D HAAR</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-50 border-2 border-sky-400 text-sky-950 font-mono font-bold shrink-0 shadow-2xs"><span class="w-1.5 h-1.5 rounded-full bg-sky-600"></span>64 COEFFS (ABLATION TARGET)</span>
        </div>
      `,
      variables: [
        { symbol: "x̃ ∈ [0,255]⁶⁴", definition: "6-feature duplication & rescaling", meaning: "58 pruned features + first 6 attributes duplicated, rescaled into [0, 255]" },
        { symbol: "M ∈ ℝ⁸ˣ⁸", definition: "CSV-order row-major 8×8 reshape", meaning: "Tabular CSV column order lacks natural spatial neighborhoods, motivating permutation & zero-pad ablations" },
        { symbol: "LL ∈ ℝ⁴ˣ⁴", definition: "Low-Low approximation subband", meaning: "Coarse spatial-average coefficients across 2×2 neighborhoods" },
        { symbol: "LH, HL, HH", definition: "Directional detail subbands", meaning: "Horizontal, vertical, and diagonal Haar differences flattened with LL into 64 Min-Max scaled features" }
      ],
      leftBadge: `
        <div class="grid grid-cols-2 gap-x-2.5 gap-y-1 p-1 px-2.5 rounded-lg bg-sky-50/70 border border-sky-100 text-[10px] font-mono text-slate-700">
          <div class="truncate"><strong class="text-sky-950 font-bold">LL (4×4):</strong> Approximation</div>
          <div class="truncate"><strong class="text-amber-950 font-bold">LH (4×4):</strong> Horizontal Diff</div>
          <div class="truncate"><strong class="text-indigo-950 font-bold">HL (4×4):</strong> Vertical Diff</div>
          <div class="truncate"><strong class="text-rose-950 font-bold">HH (4×4):</strong> Diagonal Diff</div>
        </div>
      `,
      visual: `
        <div class="h-[155px] w-full rounded-xl bg-white p-2.5 sm:p-3 flex flex-col justify-between font-mono text-[11px] shadow-sm border border-slate-200/70">
          <div class="flex items-center justify-between text-slate-500 text-[10px] pb-1 border-b border-slate-100">
            <span class="font-bold text-slate-700">8×8 MATRIX → 2D HAAR DWT</span>
            <span class="text-sky-700 font-bold">Four 4×4 Subbands</span>
          </div>

          <div class="flex items-center justify-around gap-2 my-auto">
            <div class="flex flex-col items-center">
              <div class="grid grid-cols-8 gap-0.5 w-[58px] h-[58px] p-0.5 bg-slate-50 rounded border border-slate-200/80 shadow-inner">
                ${Array.from({length: 58}, (_, k) => {
                  const bg = (k % 3 === 0) ? 'bg-sky-600' : (k % 2 === 0) ? 'bg-sky-400' : 'bg-sky-300';
                  return `<div class="w-1 h-1 ${bg} rounded-[1px]"></div>`;
                }).join('')}
                ${Array.from({length: 6}, () => '<div class="w-1 h-1 bg-amber-500 rounded-[1px]"></div>').join('')}
              </div>
              <span class="text-[7.5px] text-slate-400 mt-0.5 font-mono">58 + 6 Dup ([0,255])</span>
            </div>

            <div class="text-center font-mono text-[8px] text-sky-800 font-bold">
              <span>Haar</span><br/>
              <span class="text-sky-600 text-xs">→</span>
            </div>

            <div class="grid grid-cols-2 gap-1 w-[124px]">
              <div class="p-0.5 rounded bg-sky-50 border border-sky-300 text-center">
                <span class="text-[8px] font-bold text-sky-950 font-mono block">LL (Approx)</span>
                <div class="grid grid-cols-4 gap-0.5 justify-center mx-auto w-fit py-0.5">
                  ${[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1].map(() => '<div class="w-1 h-1 bg-sky-500 rounded-[1px]"></div>').join('')}
                </div>
              </div>
              <div class="p-0.5 rounded bg-amber-50 border border-amber-300 text-center">
                <span class="text-[8px] font-bold text-amber-950 font-mono block">LH (Horiz)</span>
                <div class="grid grid-cols-4 gap-0.5 justify-center mx-auto w-fit py-0.5">
                  ${[0,1,0,1,1,0,1,0,0,1,0,1,1,0,1,0].map(v => `<div class="w-1 h-1 ${v ? 'bg-amber-500' : 'bg-amber-200'} rounded-[1px]"></div>`).join('')}
                </div>
              </div>
              <div class="p-0.5 rounded bg-indigo-50 border border-indigo-300 text-center">
                <span class="text-[8px] font-bold text-indigo-950 font-mono block">HL (Vert)</span>
                <div class="grid grid-cols-4 gap-0.5 justify-center mx-auto w-fit py-0.5">
                  ${[1,0,1,0,0,1,0,1,1,0,1,0,0,1,0,1].map(v => `<div class="w-1 h-1 ${v ? 'bg-indigo-500' : 'bg-indigo-200'} rounded-[1px]"></div>`).join('')}
                </div>
              </div>
              <div class="p-0.5 rounded bg-rose-50 border border-rose-300 text-center">
                <span class="text-[8px] font-bold text-rose-950 font-mono block">HH (Diag)</span>
                <div class="grid grid-cols-4 gap-0.5 justify-center mx-auto w-fit py-0.5">
                  ${[0,1,1,0,1,0,0,1,1,0,0,1,0,1,1,0].map(v => `<div class="w-1 h-1 ${v ? 'bg-rose-500' : 'bg-rose-200'} rounded-[1px]"></div>`).join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="text-[9px] text-slate-500 font-sans border-t border-slate-100 pt-1 flex items-center justify-between">
            <span>Flattened 64 coeffs + Min-Max scaling</span>
            <span class="text-sky-700 font-mono font-semibold">16 Coeffs / Band</span>
          </div>
        </div>
      `
    },
    {
      stage: "03",
      stepName: "12-Model Benchmark",
      stageLabel: "Stage 03 · Normalization & Matched 2D Haar Comparison",
      title: "12 Classifiers × 3 Normalizers vs. Combined 2D Haar",
      mathContext: "Cross-Day Normalization Sensitivity & Haar Recall Peak",
      mathRole: "Benchmark Results",
      renderedEquation: "Matched Min-Max Gains:  ET +0.032–0.043 pp (99.255%, 99.996% Rec)  |  MLP +0.277–0.523 pp  |  XGB +0.594–0.607 pp",
      desc: "Across 12 raw classifiers (Table V), Min-Max leads on 10/12 models (peaking at 99.680% SVM, 99.433% RF), Z-Score leads on MLP (98.831%) and XGBoost (99.026%—exceeding Min-Max Haar XGBoost 98.845%), and Quantile degrades nearly every model (QDA drops to 81.63–81.97%). Combined 2D Haar improves all three matched Min-Max baselines and achieves the highest attack recall: 99.970–99.996% (only 2 missed attacks of 56,305 on D1).",
      outcomeText: "Combined 2D Haar + Extra Trees achieves study-high attack recall (99.996% D1), while normalization choice heavily governs raw accuracy.",
      outcomeFlow: `
        <div class="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
          <span class="px-2 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold shrink-0">12 MODELS × 3 NORMS</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="px-2 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold shrink-0">MIN-MAX WINS 10/12</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-50 border-2 border-sky-400 text-sky-950 font-mono font-bold shrink-0 shadow-2xs"><span class="w-1.5 h-1.5 rounded-full bg-sky-600"></span>HAAR+ET: 99.996% RECALL (99.255% ACC)</span>
        </div>
      `,
      variables: [
        { symbol: "Min-Max (MM)", definition: "Best normalizer for 10/12 models", meaning: "Peaks at 99.680% Raw SVM, 99.433% Raw RF, 99.212% Raw ET (tied with Z-Score on LDA)" },
        { symbol: "Z-Score (ZS)", definition: "Best for MLP & XGBoost", meaning: "Raw Z-Score MLP (98.831%) and XGBoost (99.026%) outperform Min-Max counterparts" },
        { symbol: "Quantile", definition: "Degrades cross-day accuracy", meaning: "Drops QDA from 95.86–96.11% down to 81.63–81.97% and Random Forest by 3.4–4.2 pp" },
        { symbol: "Haar + ET", definition: "Highest attack recall in study", meaning: "99.996% recall on D1 (2 FN / 56,305), 99.973% on D4 (15 FN), 99.242–99.255% acc, 1.487% FPR" }
      ],
      leftBadge: `
        <div class="p-1 px-2.5 rounded-lg bg-sky-50/70 border border-sky-100 text-[10.5px] font-mono text-slate-700 flex items-center justify-between">
          <div class="flex items-center gap-1.5">
            <span class="text-[8.5px] uppercase font-bold tracking-wider text-sky-900 bg-sky-100 px-1.5 py-0.5 rounded">INEX 2024</span>
            <span class="font-serif font-bold text-slate-900">Silver Medal</span>
            <span class="text-slate-400">·</span>
            <span class="text-sky-800 font-bold">Haar+ET 99.996% Rec</span>
          </div>
          <span class="text-[10px] text-slate-500 font-sans font-medium">Table IV & V</span>
        </div>
      `,
      visual: `
        <div class="h-[155px] w-full rounded-xl bg-white p-2.5 sm:p-3 flex flex-col justify-between font-mono text-[11px] shadow-sm border border-slate-200/70">
          <div class="flex justify-between text-slate-500 text-[10px] border-b border-slate-100 pb-1">
            <span>Cross-Day FPR (Table IV · 0–2.0%)</span>
            <span class="text-emerald-700 font-bold">Lower FPR = Better</span>
          </div>

          <div class="space-y-1.5 text-[9.5px] my-auto">
            <div>
              <div class="flex justify-between text-slate-800 font-bold mb-0.5">
                <span>Raw SVM (MM, 58)</span><span class="text-emerald-700">0.508% FPR · 99.680% D1</span>
              </div>
              <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div class="bg-emerald-600 h-1.5 rounded-full" style="width: 25.4%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-slate-800 font-bold mb-0.5">
                <span>Lasso + LR (12 feat)</span><span class="text-emerald-700">0.554% FPR · 99.652% D4</span>
              </div>
              <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div class="bg-emerald-500 h-1.5 rounded-full" style="width: 27.7%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-sky-900 font-bold mb-0.5">
                <span>2D Haar + ET (64)</span><span class="text-sky-700">1.487% FPR · 99.996% Rec</span>
              </div>
              <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div class="bg-sky-600 h-1.5 rounded-full" style="width: 74.4%"></div>
              </div>
            </div>
          </div>

          <div class="pt-1 border-t border-slate-100 flex items-center justify-between text-[10px]">
            <span class="text-slate-500 font-sans">Full Tables IV &amp; V</span>
            <button type="button" id="toggleAllModelsBtn" class="font-mono font-bold text-sky-700 hover:text-sky-900 hover:underline cursor-pointer">
              View all 12 models →
            </button>
          </div>
        </div>
      `
    },
    {
      stage: "04",
      stepName: "FPR & 0.1% Trade-Off",
      stageLabel: "Stage 04 · Feature Selection & Prevalence-Adjusted Precision",
      title: "Compact 12-Feature Lasso & Real-World 0.1% Prevalence",
      mathContext: "Bayes' Theorem Precision Under Benign-Heavy Traffic",
      mathRole: "Operational Trade-Off",
      renderedEquation: "PPV(π) = (Rec · π) / [Rec · π + FPR · (1 − π)]   ⟹   At π = 0.1%:  Lasso LR 15.28%  vs.  Haar+ET 6.31%",
      desc: "With only 12 features (a 79% reduction from 58), Lasso Logistic Regression outperforms Combined Haar + Extra Trees across every view (99.544–99.652% vs. 99.242–99.255%) and cuts false positives by 62.7% (0.554% vs. 1.487% FPR); Raw Min-Max SVM cuts FP by 65.8% (0.508% FPR). Under realistic 0.1% attack prevalence, Haar + ET precision drops from 98.53% (50/50) to 6.31%, while 12-feature Lasso LR more than doubles precision to 15.28%.",
      outcomeText: "Reducing FPR delivers far larger operational precision gains at realistic prevalence than headline balanced-test accuracy.",
      outcomeFlow: `
        <div class="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
          <span class="px-2 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold shrink-0">7 SELECTORS (12-FEAT LASSO)</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="px-2 py-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold shrink-0">−62.7% TO −65.8% FP</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border-2 border-emerald-400 text-emerald-950 font-mono font-bold shrink-0 shadow-2xs"><span class="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>2.4× PPV AT π = 0.1% (15.28% vs 6.31%)</span>
        </div>
      `,
      variables: [
        { symbol: "Lasso + LR (12)", definition: "79% feature reduction (58 → 12)", meaning: "99.652% D4 acc, 312 FP (0.554% FPR ≈ 5.5 FA/1k benign), 80 FN (99.858% recall)" },
        { symbol: "Raw SVM (MM)", definition: "Highest D1/D2 accuracy", meaning: "99.680% D1 acc, 286 FP (0.508% FPR), 74 FN (99.869% recall) — 65.8% fewer FP than Haar+ET" },
        { symbol: "Haar + ET", definition: "Highest attack recall", meaning: "99.243% D4 acc, 837 FP (1.487% FPR ≈ 14.9 FA/1k benign), 15 FN (99.973% D4 / 99.996% D1 recall)" },
        { symbol: "π = 0.1% PPV", definition: "Prevalence-adjusted precision", meaning: "Haar+ET drops 98.53% (50%) → 88.20% (10%) → 40.45% (1%) → 6.31% (0.1%); Lasso LR achieves 15.28%" }
      ],
      leftBadge: `
        <div class="p-1 px-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200/80 text-[10.5px] font-mono text-slate-700 flex items-center justify-between">
          <span><strong class="text-emerald-950">7 Selectors:</strong> Lasso 99.65% · Fwd 99.65% · RFE 99.47%</span>
          <span class="text-emerald-800 font-bold">−62.7% FP</span>
        </div>
      `,
      visual: `
        <div class="h-[155px] w-full rounded-xl bg-white p-2.5 sm:p-3 flex flex-col justify-between font-mono text-[11px] shadow-sm border border-slate-200/70">
          <div class="flex justify-between text-slate-500 text-[10px] border-b border-slate-100 pb-1">
            <span>Prevalence-Adjusted Precision (D4)</span>
            <span class="text-emerald-700 font-bold">π = 0.1% Regime</span>
          </div>

          <div class="grid grid-cols-2 gap-2 my-auto text-[9.5px]">
            <div class="p-2 rounded-lg bg-emerald-50/80 border border-emerald-200 flex flex-col justify-between">
              <div>
                <div class="text-[8.5px] uppercase text-emerald-800 font-bold">12-Feat Lasso LR</div>
                <div class="text-xl font-serif font-black text-emerald-950 leading-tight mt-0.5">15.28%</div>
              </div>
              <div class="space-y-1 mt-1">
                <div class="w-full bg-emerald-100/90 h-1.5 rounded-full overflow-hidden">
                  <div class="bg-emerald-600 h-1.5 rounded-full" style="width: 76.4%"></div>
                </div>
                <div class="text-[8.5px] text-emerald-800">0.554% FPR (~5.5/1k)</div>
              </div>
            </div>
            <div class="p-2 rounded-lg bg-sky-50/70 border border-sky-200 flex flex-col justify-between">
              <div>
                <div class="text-[8.5px] uppercase text-sky-800 font-bold">2D Haar + ET</div>
                <div class="text-xl font-serif font-black text-slate-900 leading-tight mt-0.5">6.31%</div>
              </div>
              <div class="space-y-1 mt-1">
                <div class="w-full bg-sky-100/90 h-1.5 rounded-full overflow-hidden">
                  <div class="bg-sky-600 h-1.5 rounded-full" style="width: 31.6%"></div>
                </div>
                <div class="text-[8.5px] text-slate-600">1.487% FPR (~14.9/1k)</div>
              </div>
            </div>
          </div>

          <div class="pt-1 border-t border-slate-100 flex items-center justify-between text-[10px]">
            <span class="text-slate-500 font-sans">Bayes projection · D4</span>
            <button type="button" id="toggleAllModelsBtn" class="font-mono font-bold text-sky-700 hover:text-sky-900 hover:underline cursor-pointer">
              Full 12-model table →
            </button>
          </div>
        </div>
      `
    }
  ];

  function setupWaveletExplorer() {
    const screen = document.getElementById("waveletInspectorScreen");
    if (!screen) return;

    let currentWaveletStage = (window.researchState && typeof window.researchState.waveletStage === "number")
      ? window.researchState.waveletStage
      : 0;

    function buildWaveletStageContent(idx, data) {
      const isMathOpen = !!window.isWaveletMathOpen;
      const pipelineBar = `
        <div class="w-full mb-3 pb-2.5 border-b border-slate-200/80">
          <div class="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold mb-2">
            Pillar 2 Evaluation Pipeline: 87→58 Cleaning → 8×8 + 2D Haar DWT → 12-Model Benchmark → FPR & 0.1% Prevalence
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            ${waveletStages.map((st, i) => {
              const isCur = (i === idx);
              return `
                <button class="wavelet-pipeline-node text-left p-2.5 rounded-xl border transition cursor-pointer flex flex-col justify-between ${isCur ? 'bg-sky-50 border-sky-500 text-sky-950 shadow-sm ring-1 ring-sky-400/40' : 'bg-white border-slate-200/80 text-slate-600 hover:bg-slate-50'}" data-stage="${i}">
                  <div class="flex items-center justify-between">
                    <span class="text-[9px] font-mono font-bold ${isCur ? 'text-sky-700' : 'text-slate-400'}">0${i + 1}</span>
                    <span class="w-2 h-2 rounded-full ${isCur ? 'bg-sky-600' : 'bg-slate-300'}"></span>
                  </div>
                  <span class="text-xs font-mono font-semibold truncate mt-1 ${isCur ? 'text-slate-900 font-bold' : 'text-slate-700'}">${st.stepName}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `;

      return `
        <div class="w-full flex flex-col justify-start space-y-2.5 px-0 sm:px-1">
          ${pipelineBar}

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch w-full min-h-[155px]">
            <div class="lg:col-span-7 flex flex-col justify-between space-y-1 h-full">
              <div>
                <div class="text-[10.5px] font-mono text-sky-800 font-bold uppercase tracking-wider">${data.stageLabel || `Stage ${data.stage}`}</div>
                <h4 class="font-serif font-bold text-base sm:text-lg text-slate-900 leading-snug mt-0.5">${data.title}</h4>
                <p class="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-0.5 font-sans">${data.desc}</p>
              </div>
              ${data.leftBadge ? `<div class="mt-1">${data.leftBadge}</div>` : ''}
            </div>
            <div class="lg:col-span-5 w-full flex items-center justify-center">
              ${data.visual}
            </div>
          </div>

          <!-- Stage Outcome & Workflow Progression -->
          <div class="p-2.5 sm:p-3 rounded-xl bg-slate-100/70 border border-slate-200/80 shadow-2xs space-y-1">
            <div class="flex items-center gap-2">
              <span class="text-[9.5px] font-mono uppercase font-bold tracking-wider text-sky-900 bg-sky-100/90 px-1.5 py-0.5 rounded">
                OUTCOME
              </span>
              <span class="text-xs sm:text-[13px] font-sans font-semibold text-slate-800">
                ${data.outcomeText}
              </span>
            </div>
            ${data.outcomeFlow ? `
              <div class="pt-1 border-t border-slate-200/60 flex items-center gap-1.5 overflow-x-auto text-[10px] font-mono">
                ${data.outcomeFlow}
              </div>
            ` : ''}
          </div>

          <!-- Collapsible Technical Formulation Accordion -->
          <div class="rounded-xl bg-white border border-slate-200/80 shadow-xs overflow-hidden transition-all">
            <button type="button" class="wavelet-math-toggle w-full p-2.5 sm:p-3 flex items-center justify-between text-left hover:bg-slate-50/70 transition cursor-pointer font-mono" data-stage="${idx}" aria-expanded="${isMathOpen ? 'true' : 'false'}">
              <div class="flex items-center gap-2">
                <span class="text-[10px] text-slate-400 uppercase tracking-wider font-bold">TECHNICAL FORMULATION</span>
                <span class="text-slate-300">·</span>
                <span class="text-[11px] font-semibold text-slate-800">${data.mathContext}</span>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="text-[10px] text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100 font-semibold hidden sm:inline-block">
                  ${data.mathRole}
                </span>
                <span class="w-5 h-5 rounded flex items-center justify-center bg-slate-100 text-slate-600 text-xs font-mono font-bold hover:bg-sky-100 hover:text-sky-800 transition">
                  ${isMathOpen ? '−' : '+'}
                </span>
              </div>
            </button>

            <div class="wavelet-math-drawer ${isMathOpen ? '' : 'hidden'} p-3.5 sm:p-4 pt-1 border-t border-slate-100 space-y-2.5">
              <div class="py-2 px-3 rounded-lg bg-slate-50/70 border border-slate-200/60 font-mono text-xs sm:text-sm text-slate-900 overflow-x-auto text-center font-medium min-h-[40px] flex items-center justify-center">
                ${data.renderedEquation}
              </div>

              <div class="overflow-x-auto pt-0.5">
                <table class="w-full text-left text-[11px] font-sans border-collapse table-fixed">
                  <thead>
                    <tr class="text-[10px] font-mono uppercase tracking-wider text-slate-400 border-b border-slate-100">
                      <th class="pb-1 pr-3 font-semibold w-[22%]">Term / Symbol</th>
                      <th class="pb-1 px-3 font-semibold w-[32%]">Formal Definition</th>
                      <th class="pb-1 pl-3 font-semibold w-[46%]">Empirical / Operational Meaning</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 text-slate-600">
                    ${data.variables.map(v => `
                      <tr class="h-[38px]">
                        <td class="py-1 pr-3 font-mono font-semibold text-slate-800 whitespace-nowrap align-middle">${v.symbol}</td>
                        <td class="py-1 px-3 font-mono text-slate-700 align-middle">${v.definition}</td>
                        <td class="py-1 pl-3 text-slate-600 align-middle">${v.meaning}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderWaveletStage(idx, animate = false) {
      currentWaveletStage = idx;
      if (window.researchState) {
        window.researchState.waveletStage = idx;
      }
      if (window.updateResearchUrlHash) {
        window.updateResearchUrlHash(2, idx);
      }
      const data = waveletStages[idx];

      const isFirst = (idx === 0);
      const isLast = (idx === waveletStages.length - 1);

      const stageTitles = [
        "87 → 58 Cleaning",
        "8×8 + 2D Haar DWT",
        "12-Model Benchmark",
        "FPR & 0.1% Trade-Off"
      ];
      const prevTitle = idx > 0 ? `Prev: ${stageTitles[idx - 1]}` : "";
      const nextTitle = idx < waveletStages.length - 1 ? `Next: ${stageTitles[idx + 1]}` : "";

      const prevArrowBtn = isFirst ? '' : `
        <button id="stagePrevBtn" aria-label="Previous Stage: ${prevTitle}" title="← ${prevTitle}" class="stage-nav-arrow stage-nav-prev absolute -left-4 sm:-left-[18px] top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-slate-700 border border-slate-300 shadow-md hover:shadow-lg hover:text-sky-700 hover:border-sky-400 flex items-center justify-center transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none">
          <i data-lucide="chevron-left" class="w-4 h-4 sm:w-5 sm:h-5"></i>
        </button>
      `;

      const nextArrowBtn = isLast ? '' : `
        <button id="stageNextBtn" aria-label="Next Stage: ${nextTitle}" title="${nextTitle} →" class="stage-nav-arrow stage-nav-next absolute -right-4 sm:-right-[18px] top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-slate-700 border border-slate-300 shadow-md hover:shadow-lg hover:text-sky-700 hover:border-sky-400 flex items-center justify-center transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none">
          <i data-lucide="chevron-right" class="w-4 h-4 sm:w-5 sm:h-5"></i>
        </button>
      `;

      const content = `
        ${prevArrowBtn}
        ${buildWaveletStageContent(idx, data)}
        ${nextArrowBtn}
      `;

      if (animate) {
        screen.style.opacity = "0.2";
        screen.style.transform = "translateY(4px)";
        setTimeout(() => {
          screen.innerHTML = content;
          screen.style.opacity = "1";
          screen.style.transform = "translateY(0)";
          attachPipelineNodeListeners();
          if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
          }
        }, 80);
      } else {
        screen.innerHTML = content;
        attachPipelineNodeListeners();
        if (window.lucide && typeof window.lucide.createIcons === "function") {
          window.lucide.createIcons();
        }
      }

      const counterEl = document.getElementById("viewerSlideCounter");
      if (counterEl) {
        counterEl.textContent = `Stage 0${idx + 1} / 04`;
      }
      const stickyInd = document.getElementById("stickyStageIndicator");
      if (stickyInd) {
        stickyInd.textContent = `Stage 0${idx + 1} / 04`;
      }

      const stepperBtns = document.querySelectorAll(".wavelet-step-btn");
      stepperBtns.forEach((btn, i) => {
        const isCurrent = (i === idx);
        btn.classList.toggle("active", isCurrent);
        btn.setAttribute("aria-selected", isCurrent ? "true" : "false");
        if (isCurrent) {
          btn.className = "wavelet-step-btn px-3 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer bg-sky-600 text-white font-semibold border border-sky-600 shadow-sm focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none";
        } else {
          btn.className = "wavelet-step-btn px-3 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer border border-slate-200/80 bg-white text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none";
        }
      });

      const stickyBtns = document.querySelectorAll("#stickyStageButtons .sticky-stage-btn");
      stickyBtns.forEach((btn, i) => {
        const isCurrent = (i === idx);
        if (isCurrent) {
          btn.className = "sticky-stage-btn px-2 py-0.5 rounded text-[10px] font-mono border transition cursor-pointer bg-sky-600 text-white font-semibold border-sky-600 shadow-2xs";
        } else {
          btn.className = "sticky-stage-btn px-2 py-0.5 rounded text-[10px] font-mono border transition cursor-pointer border-slate-200/80 bg-white text-slate-600 hover:bg-slate-50";
        }
      });
    }

    function attachPipelineNodeListeners() {
      const nodes = screen.querySelectorAll(".wavelet-pipeline-node");
      nodes.forEach(node => {
        node.addEventListener("click", () => {
          const idx = parseInt(node.dataset.stage, 10);
          renderWaveletStage(idx, true);
        });
      });

      const mathToggle = screen.querySelector(".wavelet-math-toggle");
      if (mathToggle) {
        mathToggle.onclick = (e) => {
          e.stopPropagation();
          window.isWaveletMathOpen = !window.isWaveletMathOpen;
          renderWaveletStage(currentWaveletStage, false);
        };
      }

      // Full 12-Model + Combined 2D Haar + Feature Selection Modal (Exact Preprint Tables IV & V)
      function showAllModelsModal() {
        let modal = document.getElementById("waveletAllModelsModal");
        if (!modal) {
          modal = document.createElement("div");
          modal.id = "waveletAllModelsModal";
          modal.className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs transition-opacity";
          modal.innerHTML = `
            <div class="bg-white rounded-2xl shadow-2xl border border-slate-200/90 max-w-2xl w-full max-h-[88vh] overflow-y-auto p-4 sm:p-6 font-mono space-y-4">
              <div class="flex items-center justify-between pb-2 border-b border-slate-100">
                <div>
                  <div class="text-[9.5px] uppercase tracking-wider text-sky-700 font-bold">Cross-Day CICDDoS2019 (D1–D4 · 112,611 Flows Each)</div>
                  <h4 class="font-serif font-bold text-lg text-slate-900">Pillar 2 Complete Benchmark (Preprint Tables IV &amp; V)</h4>
                </div>
                <button type="button" id="closeAllModelsModalBtn" aria-label="Close" class="w-7 h-7 rounded-lg bg-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-200 flex items-center justify-center cursor-pointer transition text-xs font-bold">
                  ✕
                </button>
              </div>

              <div>
                <div class="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1.5">Key Trade-Off Models (Table IV — Accuracy, Recall &amp; FPR)</div>
                <div class="overflow-x-auto">
                  <table class="w-full text-left text-[10.5px] border-collapse">
                    <thead>
                      <tr class="border-b border-slate-200 text-slate-400">
                        <th class="py-1 pr-2">Pipeline / Model</th>
                        <th class="py-1 px-2">Feats</th>
                        <th class="py-1 px-2">D1–D4 Acc (%)</th>
                        <th class="py-1 px-2">Recall (%)</th>
                        <th class="py-1 pl-2">FPR (%)</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 text-slate-700">
                      <tr class="font-bold text-emerald-900 bg-emerald-50/40">
                        <td class="py-1.5 pr-2">Raw SVM (Min-Max)</td>
                        <td class="py-1.5 px-2">58 raw</td>
                        <td class="py-1.5 px-2">99.578–99.680</td>
                        <td class="py-1.5 px-2">99.869 (D1)</td>
                        <td class="py-1.5 pl-2">0.508 (286 FP)</td>
                      </tr>
                      <tr class="font-bold text-emerald-900 bg-emerald-50/40">
                        <td class="py-1.5 pr-2">Lasso + Logistic Reg. (MM)</td>
                        <td class="py-1.5 px-2">12 sel.</td>
                        <td class="py-1.5 px-2">99.544–99.652</td>
                        <td class="py-1.5 px-2">99.858 (D4)</td>
                        <td class="py-1.5 pl-2">0.554 (312 FP)</td>
                      </tr>
                      <tr class="font-bold text-sky-900 bg-sky-50/40">
                        <td class="py-1.5 pr-2">Combined 2D Haar + ET (MM)</td>
                        <td class="py-1.5 px-2">64 DWT</td>
                        <td class="py-1.5 px-2">99.242–99.255</td>
                        <td class="py-1.5 px-2">99.970–99.996</td>
                        <td class="py-1.5 pl-2">1.487 (837 FP)</td>
                      </tr>
                      <tr>
                        <td class="py-1.5 pr-2">Combined 2D Haar + MLP (MM)</td>
                        <td class="py-1.5 px-2">64 DWT</td>
                        <td class="py-1.5 px-2">98.932–99.163</td>
                        <td class="py-1.5 px-2">99.833 (D4)</td>
                        <td class="py-1.5 pl-2">1.506 (848 FP)</td>
                      </tr>
                      <tr>
                        <td class="py-1.5 pr-2">Combined 2D Haar + XGB (MM)</td>
                        <td class="py-1.5 px-2">64 DWT</td>
                        <td class="py-1.5 px-2">98.831–98.845</td>
                        <td class="py-1.5 px-2">99.966 (D4)</td>
                        <td class="py-1.5 pl-2">2.302 (1,296 FP)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <div class="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1.5">All 12 Raw Classifiers — Best Normalizer on D1 (Table V)</div>
                <div class="grid grid-cols-2 gap-x-4 gap-y-1 text-[10.5px] text-slate-700">
                  <div class="flex justify-between py-1 border-b border-slate-100 font-bold text-emerald-900"><span>01. SVM (MM)</span><span>99.680%</span></div>
                  <div class="flex justify-between py-1 border-b border-slate-100 font-semibold"><span>02. Random Forest (MM)</span><span>99.433%</span></div>
                  <div class="flex justify-between py-1 border-b border-slate-100 font-semibold"><span>03. Extra Trees (MM)</span><span>99.212%</span></div>
                  <div class="flex justify-between py-1 border-b border-slate-100 font-semibold"><span>04. XGBoost (ZS)</span><span>99.026%</span></div>
                  <div class="flex justify-between py-1 border-b border-slate-100"><span>05. MLP (ZS)</span><span>98.831%</span></div>
                  <div class="flex justify-between py-1 border-b border-slate-100"><span>06. KNN (MM)</span><span>98.791%</span></div>
                  <div class="flex justify-between py-1 border-b border-slate-100"><span>07. Logistic Reg. (MM)</span><span>98.680%</span></div>
                  <div class="flex justify-between py-1 border-b border-slate-100"><span>08. AdaBoost (MM)</span><span>98.487%</span></div>
                  <div class="flex justify-between py-1 border-b border-slate-100"><span>09. Decision Tree (MM)</span><span>97.449%</span></div>
                  <div class="flex justify-between py-1 border-b border-slate-100"><span>10. LDA (MM / ZS)</span><span>97.355%</span></div>
                  <div class="flex justify-between py-1 border-b border-slate-100"><span>11. Naive Bayes (MM)</span><span>95.984%</span></div>
                  <div class="flex justify-between py-1 border-b border-slate-100"><span>12. QDA (MM)</span><span>95.916%</span></div>
                </div>
              </div>

              <div class="text-[10px] text-slate-500 font-sans pt-1 border-t border-slate-100 leading-relaxed">
                Source: Zenodo Preprint (<a href="https://doi.org/10.5281/zenodo.24361829" target="_blank" rel="noopener noreferrer" class="text-sky-700 underline font-mono">10.5281/zenodo.24361829</a>). Raw SVM FP/FN/Rec are on D1 (TP=56,231, TN=56,020); Lasso LR and Haar FP/FN/Rec are on D4 (Haar+ET achieved FP=837 across all views and FN=2 / 99.996% Rec on D1; Haar+MLP shifted from 1,115 FP on D1–D3 to 848 FP on D4). Quantile normalization degraded nearly every classifier (e.g., QDA fell to 81.63–81.97%). At π = 0.1% prevalence, 12-feature Lasso LR achieves 15.28% precision vs. 6.31% for Haar + Extra Trees.
              </div>
            </div>
          `;
          document.body.appendChild(modal);
          modal.addEventListener("click", (e) => {
            if (e.target === modal || e.target.closest("#closeAllModelsModalBtn")) {
              modal.classList.add("hidden");
              document.body.style.overflow = "";
            }
          });
        }
        modal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
      }

      const allModelsBtn = screen.querySelector("#toggleAllModelsBtn");
      if (allModelsBtn) {
        allModelsBtn.onclick = (e) => {
          e.stopPropagation();
          showAllModelsModal();
        };
      }

      const prevBtn = screen.querySelector("#stagePrevBtn");
      const nextBtn = screen.querySelector("#stageNextBtn");
      if (prevBtn) {
        prevBtn.onclick = (e) => {
          e.stopPropagation();
          if (currentWaveletStage > 0) {
            renderWaveletStage(currentWaveletStage - 1, true);
          }
        };
      }
      if (nextBtn) {
        nextBtn.onclick = (e) => {
          e.stopPropagation();
          if (currentWaveletStage < waveletStages.length - 1) {
            renderWaveletStage(currentWaveletStage + 1, true);
          }
        };
      }
    }

    const stepperBtns = document.querySelectorAll(".wavelet-step-btn");
    stepperBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.stage, 10);
        renderWaveletStage(idx, true);
      });
    });

    function syncWaveletBoxHeight() {
      if (!screen) return;
      screen.style.minHeight = "";
    }

    let resizeTimer;
    window.removeEventListener("resize", window._waveletResizeHandler);
    window._waveletResizeHandler = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        syncWaveletBoxHeight();
        renderWaveletStage(currentWaveletStage, false);
      }, 150);
    };
    window.addEventListener("resize", window._waveletResizeHandler);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        syncWaveletBoxHeight();
        renderWaveletStage(currentWaveletStage, false);
      });
    }

    window.renderWaveletStage = renderWaveletStage;
    window.setupWaveletExplorer = setupWaveletExplorer;
    syncWaveletBoxHeight();
    renderWaveletStage(currentWaveletStage, false);
  }

  /* =========================================================================
   * EXHIBIT 1 (INVESTIGATION 01 / PILLAR 1): ODE-INSPIRED RESIDUAL EWS AUDIT
   * 4-Stage Temporal Causality & Scoring Diagnostics Pipeline:
   * 01 Signals (Populated-row packet & byte rates; causal backward vs. non-causal central diff)
   * 02 Residual (Zero-intercept OLS residual model & frozen Table I parameters/moments)
   * 03 Causality (Label-concatenated illusion vs. chronological reality + ROC-AUC artifact)
   * 04 Benchmark (Chronological residual transfer vs. Volume Z-Score, EWMA & Resetting CUSUM)
   * ========================================================================= */
  const odeStages = [
    {
      stage: "01",
      stepName: "01 Signals",
      stageLabel: "Stage 01 · Populated-Row Rates & Differencing",
      title: "Flow-Initiation Rates: Central vs. Causal Backward Diff",
      mathContext: "Discrete Index-Domain Differencing (Eq. 2 & Eq. 3)",
      mathRole: "Causality Control",
      renderedEquation: "Non-Causal: δp_t = (p_{t+1} − p_{t−1})/2   |   Causal Backward: δ_b p_t = p_t − p_{t−1},  δ_b² p_t = p_t − 2p_{t−1} + p_{t−2}",
      desc: "Pillar 1 aggregates flow-initiation packet rate p_t and byte rate b_t across N = 12,224 Testing-Day populated observations (5,242 BENIGN, 6,982 DDOS; 09:18–17:36, nominal 29,880 s). All differences operate over consecutive populated-row indices without dividing by Δt; because central differences inspect step t+1, chronological evaluation substitutes strictly causal backward differences (t ≥ 3).",
      outcomeText: "Replacing non-causal central differences with backward differences eliminates future look-ahead from step t+1.",
      outcomeFlow: `
        <div class="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
          <span class="px-2 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold shrink-0">N = 12,224 POPULATED ROWS</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="px-2 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold shrink-0">(p_t, b_t) RATE PROXY</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 border-2 border-amber-400 text-amber-950 font-mono font-bold shrink-0 shadow-2xs"><span class="w-1.5 h-1.5 rounded-full bg-amber-600"></span>CAUSAL BACKWARD DIFF (δ_b, δ_b²)</span>
        </div>
      `,
      variables: [
        { symbol: "p_t, b_t", definition: "Populated-row packet & byte rates", meaning: "Aggregated flow-initiation rate proxies over N = 12,224 Testing-Day observations (09:18–17:36)" },
        { symbol: "δp_t, δ²p_t", definition: "Non-causal central differences", meaning: "Initial protocol operator inspecting future observation t+1 with zero endpoint padding" },
        { symbol: "δ_b p_t, δ_b² p_t", definition: "Causal backward differences", meaning: "Observation-order causal substitute (t ≥ 3) using only {t−2, t−1, t} without dividing by Δt" },
        { symbol: "Silent Gaps", definition: "Omitted silent intervals", meaning: "Series indexes populated timestamp groups (457 mixed minutes, 3,121 adjacent-row label transitions)" }
      ],
      leftBadge: `
        <div class="space-y-1">
          <div class="p-1.5 px-2 rounded-lg bg-slate-50 border border-slate-200/80 font-mono text-[10px] space-y-0.5">
            <div class="text-rose-700 font-semibold truncate">Non-Causal: δp<sub>t</sub> = (p<sub>t+1</sub> − p<sub>t−1</sub>)/2  [uses t+1]</div>
            <div class="text-emerald-800 font-semibold truncate">Causal: δ<sub>b</sub>p<sub>t</sub> = p<sub>t</sub> − p<sub>t−1</sub>,  δ<sub>b</sub><sup>2</sup>p<sub>t</sub> = p<sub>t</sub> − 2p<sub>t−1</sub> + p<sub>t−2</sub></div>
          </div>
          <div class="p-1 px-2.5 rounded-lg bg-amber-50/70 border border-amber-100 text-[10px] font-mono text-slate-700 flex items-center justify-between">
            <span><strong class="text-amber-950">Series:</strong> 5,242 Benign · 6,982 DDoS</span>
            <span class="text-amber-800 font-bold">N = 12,224 Rows</span>
          </div>
        </div>
      `,
      visual: `
        <div class="h-[210px] sm:h-[215px] w-full rounded-xl bg-white p-2.5 sm:p-3 flex flex-col justify-between font-mono text-[11px] shadow-sm border border-slate-200/80">
          <div class="flex items-center justify-between text-slate-500 text-[10px] border-b border-slate-100 pb-1.5 shrink-0">
            <span class="font-bold text-slate-700 truncate">Causal Backward vs. Non-Causal Look-Ahead</span>
            <span class="text-amber-800 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200/60 shrink-0">09:18–17:36</span>
          </div>
          <div class="relative w-full my-auto py-1">
            <svg class="w-full h-[120px]" viewBox="0 0 380 118" preserveAspectRatio="xMidYMid meet">
              <line x1="20" y1="24" x2="368" y2="24" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="2 2"/>
              <line x1="20" y1="58" x2="368" y2="58" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="2 2"/>
              <line x1="20" y1="95" x2="368" y2="95" stroke="#e2e8f0" stroke-width="1"/>
              <line x1="20" y1="12" x2="20" y2="95" stroke="#cbd5e1" stroke-width="1"/>

              <!-- Causal Window [t-2, t-1, t] -->
              <rect x="98" y="14" width="96" height="81" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1" rx="3"/>
              <text x="146" y="25" font-size="7" fill="#047857" font-family="'IBM Plex Mono', monospace" font-weight="bold" text-anchor="middle">Causal {t−2, t−1, t}</text>

              <!-- Non-Causal Future Window [t+1] -->
              <rect x="198" y="14" width="60" height="81" fill="#fff1f2" stroke="#fda4af" stroke-width="1" stroke-dasharray="3 2" rx="3"/>
              <text x="228" y="25" font-size="7" fill="#be123c" font-family="'IBM Plex Mono', monospace" font-weight="bold" text-anchor="middle">t+1 Leak</text>

              <!-- Traffic rate curve with burst at t+1 -->
              <path d="M 26 84 L 68 82 L 116 79 L 150 78 L 184 76 L 228 33 L 270 80 L 320 73 L 364 78" fill="none" stroke="#d97706" stroke-width="2" stroke-linecap="round"/>
              <circle cx="116" cy="79" r="3" fill="#059669"/>
              <circle cx="150" cy="78" r="3" fill="#059669"/>
              <circle cx="184" cy="76" r="3.5" fill="#047857"/>
              <circle cx="228" cy="33" r="3.5" fill="#e11d48"/>

              <text x="264" y="36" font-size="7" fill="#be123c" font-family="'IBM Plex Mono', monospace" font-weight="bold" text-anchor="start">2.80 GB/s</text>
              <text x="116" y="109" font-size="7" fill="#047857" text-anchor="middle" font-family="'IBM Plex Mono', monospace">t−2</text>
              <text x="150" y="109" font-size="7" fill="#047857" text-anchor="middle" font-family="'IBM Plex Mono', monospace">t−1</text>
              <text x="184" y="109" font-size="7.5" fill="#047857" font-weight="bold" text-anchor="middle" font-family="'IBM Plex Mono', monospace">t</text>
              <text x="228" y="109" font-size="7.5" fill="#be123c" font-weight="bold" text-anchor="middle" font-family="'IBM Plex Mono', monospace">t+1</text>
            </svg>
          </div>
          <div class="text-[9px] text-slate-500 font-sans border-t border-slate-100 pt-1.5 flex items-center justify-between shrink-0">
            <span>Example: Index 304 (51.4 KB/s) fired via t+1 burst (2.80 GB/s)</span>
            <span class="text-amber-800 font-mono font-semibold">Eq. (2) vs (3)</span>
          </div>
        </div>
      `
    },
    {
      stage: "02",
      stepName: "02 Residual",
      stageLabel: "Stage 02 · Zero-Intercept OLS Residual Model",
      title: "Second-Order Residual Formulation & Frozen Moments",
      mathContext: "Constrained Zero-Intercept AR(2) Residual & Channel Weighting",
      mathRole: "Table I Parameters",
      renderedEquation: "δ²p_t + a₁δp_t + b₁p_t = f_{1,t},  δ²b_t + a₂δb_t + b₂b_t = f_{2,t}  ⟹  CR_t = f_{1,t}/a₁ + f_{2,t}/a₂,  z_t = (CR_t − μ_CR)/σ_CR",
      desc: "Motivated by a damped oscillator (ẍ + aẋ + bx = f(t)) and algebraically analogous to a constrained zero-intercept AR(2) equation over populated rows, two OLS residual models estimate packet- and byte-rate forcing terms (f<sub>1,t</sub>, f<sub>2,t</sub>). Frozen Training-Day parameters yield byte multiplier 1/a₂ ≈ 72.27× packet multiplier 1/a₁, evaluated via symmetric standardized tiers Low (1<|z_t|≤2), Medium (2<|z_t|≤3), and High (|z_t|>3).",
      outcomeText: "Frozen Training-Day coefficients & calibration moments (Table I) transferred across both differencing operators.",
      outcomeFlow: `
        <div class="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
          <span class="px-2 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold shrink-0">ZERO-INTERCEPT OLS</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="px-2 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold shrink-0">CR_t = f₁/a₁ + f₂/a₂</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 border-2 border-amber-400 text-amber-950 font-mono font-bold shrink-0 shadow-2xs"><span class="w-1.5 h-1.5 rounded-full bg-amber-600"></span>STANDARDIZED TIERS |z_t| &gt; k</span>
        </div>
      `,
      variables: [
        { symbol: "a₁, b₁ (Pkt)", definition: "Frozen packet OLS params", meaning: "a₁ = 5.1268 × 10⁻⁵, b₁ = 1.5223 (fit on Training-Day benign central-difference dynamics)" },
        { symbol: "a₂, b₂ (Byte)", definition: "Frozen byte OLS params", meaning: "a₂ = 7.0943 × 10⁻⁷, b₂ = 1.6160 (multiplier 1/a₂ ≈ 72.27 × 1/a₁)" },
        { symbol: "μ_CR, σ_CR", definition: "Frozen calibration moments", meaning: "μ_CR = 1.6415 × 10¹⁴, σ_CR = 7.2342 × 10¹⁴ (Table I Training-Day reference)" },
        { symbol: "z_t (Opt. A)", definition: "Symmetric standardized score", meaning: "z_t = (CR_t − μ_CR)/σ_CR with warning tiers Low (1<|z_t|≤2), Medium (2<|z_t|≤3), High (|z_t|>3)" }
      ],
      leftBadge: `
        <div class="space-y-1">
          <div class="p-1.5 px-2 rounded-lg bg-amber-50/50 border border-amber-200/70 font-mono text-[9.5px] space-y-0.5">
            <div class="text-slate-900 font-bold truncate">a₁ = 5.1268×10⁻⁵ · b₁ = 1.5223  |  a₂ = 7.0943×10⁻⁷ · b₂ = 1.6160</div>
            <div class="text-slate-700 truncate">μ_CR = 1.6415×10¹⁴ · σ_CR = 7.2342×10¹⁴  (1/a₂ ≈ 72.27 × 1/a₁)</div>
          </div>
          <div class="p-1 px-2.5 rounded-lg bg-amber-50/70 border border-amber-100 text-[10px] font-mono text-slate-700 flex items-center justify-between">
            <span><strong class="text-amber-950">Formulation:</strong> Constrained AR(2) OLS</span>
            <span class="text-amber-800 font-bold">Table I Exact</span>
          </div>
        </div>
      `,
      visual: `
        <div class="h-[210px] sm:h-[215px] w-full rounded-xl bg-white p-2.5 sm:p-3 flex flex-col justify-between font-mono text-[11px] shadow-sm border border-slate-200/80">
          <div class="flex items-center justify-between text-slate-500 text-[10px] border-b border-slate-100 pb-1.5 shrink-0">
            <span class="font-bold text-slate-700 truncate">Table I Frozen Parameters &amp; Scoring Flow</span>
            <span class="text-amber-800 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200/60 shrink-0">Eq. (1), (4), (5)</span>
          </div>
          <div class="space-y-1.5 my-auto text-[9.5px]">
            <div class="grid grid-cols-2 gap-1.5">
              <div class="p-1.5 rounded bg-slate-50 border border-slate-200/70">
                <div class="text-[8.5px] text-slate-400 font-bold"><span class="uppercase">Packet Channel</span> (f<sub>1,t</sub>)</div>
                <div class="text-slate-900 font-bold">a₁ = 5.1268×10⁻⁵</div>
                <div class="text-slate-600">b₁ = 1.5223</div>
              </div>
              <div class="p-1.5 rounded bg-amber-50/60 border border-amber-200/70">
                <div class="text-[8.5px] text-amber-800 font-bold"><span class="uppercase">Byte Channel</span> (72.27×)</div>
                <div class="text-slate-900 font-bold">a₂ = 7.0943×10⁻⁷</div>
                <div class="text-slate-600">b₂ = 1.6160</div>
              </div>
            </div>
            <div class="p-1.5 rounded bg-slate-50 border border-slate-200/80 text-center space-y-0.5 leading-tight">
              <div class="text-slate-900 font-bold">CR<sub>t</sub> = f<sub>1,t</sub>/a₁ + f<sub>2,t</sub>/a₂</div>
              <div class="text-[8.5px] text-slate-700">z<sub>t</sub> = (CR<sub>t</sub> − μ<sub>CR</sub>) / σ<sub>CR</sub> · μ=1.6415×10<sup>14</sup>, σ=7.2342×10<sup>14</sup></div>
            </div>
            <div class="grid grid-cols-3 gap-1 text-center text-[8.5px]">
              <div class="p-1 rounded bg-slate-100 text-slate-700 font-semibold">Low: 1 &lt; |z<sub>t</sub>| ≤ 2</div>
              <div class="p-1 rounded bg-amber-100/80 text-amber-900 font-semibold">Med: 2 &lt; |z<sub>t</sub>| ≤ 3</div>
              <div class="p-1 rounded bg-rose-100/80 text-rose-900 font-bold">High: |z<sub>t</sub>| &gt; 3</div>
            </div>
          </div>
          <div class="text-[9px] text-slate-500 font-sans border-t border-slate-100 pt-1.5 flex items-center justify-between gap-2 shrink-0">
            <span class="truncate">Frozen Table I moments (both operators)</span>
            <span class="text-amber-800 font-mono font-semibold shrink-0">Zero-Intercept OLS</span>
          </div>
        </div>
      `
    },
    {
      stage: "03",
      stepName: "03 Causality",
      stageLabel: "Stage 03 · Temporal Ordering & ROC-AUC Diagnostics",
      title: "Label-Concatenated Illusion vs. Chronological Reality",
      mathContext: "Fig. 1 Index Mapping & Mean-Shifted ROC-AUC Artifact",
      mathRole: "Diagnostic Audit",
      renderedEquation: "Concat. {287, 289, 304} ↦ Chron. {468, 470, 500} (09:44–09:45)  &gt;  1st Burst (Row 432, 09:43)",
      desc: "Placing all 5,242 benign rows before 6,982 attack rows with central differences produces apparent warnings at indices 287, 289, and 304 (4,956 rows before boundary 5,243; 6,440 before peak 6,727). In true chronological time, attack labels start by row 3 and high-rate bursts (>10⁷ pkts/s) start at row 432—so mapped rows 468, 470, and 500 occur AFTER attack onset, driven by 2.09–2.80 GB/s benign bursts and t+1 look-ahead. Subtracting non-zero μ_CR also inflates ROC-AUC (+0.1315 concat; +0.0562 chron) without lowering active FPR.",
      outcomeText: "Restoring chronological backward differences lowers accuracy (75.86% → 71.58%) and raises FPR (12.69% → 22.43% at |z_t|>1).",
      outcomeFlow: `
        <div class="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
          <span class="px-2 py-1 rounded bg-white border border-slate-200 text-slate-700 font-semibold shrink-0">CONCAT INDICES {287,289,304}</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="px-2 py-1 rounded bg-rose-50 border border-rose-200 text-rose-800 font-semibold shrink-0">CHRON ROWS {468,470,500} &gt; 432</span>
          <span class="text-slate-400 font-bold">→</span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 border-2 border-amber-400 text-amber-950 font-mono font-bold shrink-0 shadow-2xs"><span class="w-1.5 h-1.5 rounded-full bg-amber-600"></span>BENIGN BURSTS + LOOK-AHEAD</span>
        </div>
      `,
      variables: [
        { symbol: "Row 3 / Row 432", definition: "True chronological attack onset", meaning: "Inherited attack labels begin by row 3; first high-rate DDoS burst (>10⁷ pkts/s) at row 432 (09:43); peak at row 2,387 (10:34)" },
        { symbol: "287, 289, 304", definition: "Concatenated High Warnings", meaning: "Map chronologically to rows 468 (2.09 GB/s benign burst), 470, and 500 (51.4 KB/s looking ahead to 2.80 GB/s burst at 503)" },
        { symbol: "ROC-AUC Artifact", definition: "Score-reordering via μ_CR", meaning: "Subtracting μ_CR = 1.64×10¹⁴ shifts quiet CR_t ≈ 0 attack rows to |z_t| ≈ 0.227 above near-zero benign values (+0.1315 / +0.0562 AUC)" },
        { symbol: "Acc / FPR Shift", definition: "Concatenated → Chronological", meaning: "At |z_t| > 1: Accuracy drops 75.86% → 71.58%, FPR rises 12.69% → 22.43% (Table III)" }
      ],
      leftBadge: `
        <div class="space-y-1">
          <div class="p-1.5 px-2 rounded-lg bg-rose-50/70 border border-rose-200/80 font-mono text-[9.5px] space-y-0.5">
            <div class="text-rose-900 font-bold truncate">Concat → Chron (|z_t|&gt;1): Acc 75.86% → 71.58% · FPR 12.69% → 22.43%</div>
            <div class="text-slate-700 truncate">Score-Reordering Artifact: +0.1315 concat / +0.0562 chron ROC-AUC (no FPR gain)</div>
          </div>
          <div class="p-1 px-2.5 rounded-lg bg-amber-50/70 border border-amber-100 text-[10px] font-mono text-slate-700 flex items-center justify-between">
            <span><strong class="text-amber-950">Diagnostic:</strong> Preprint Fig. 1 Audit</span>
            <span class="text-amber-800 font-bold">True Chronology</span>
          </div>
        </div>
      `,
      visual: `
        <div class="h-[210px] sm:h-[215px] w-full rounded-xl bg-white p-2.5 sm:p-3 flex flex-col justify-between font-mono text-[11px] shadow-sm border border-slate-200/80">
          <div class="flex items-center justify-between text-slate-500 text-[10px] border-b border-slate-100 pb-1.5 shrink-0">
            <span class="font-bold text-slate-700 truncate">Fig. 1 Summary: Chronological vs. Concatenated</span>
            <span class="text-rose-700 font-bold bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200/60 shrink-0">Audit</span>
          </div>
          <div class="relative w-full my-auto py-0.5">
            <svg class="w-full h-[126px]" viewBox="0 0 380 128" preserveAspectRatio="xMidYMid meet">
              <!-- Top Panel: Chronological (Common scale: x(t) = 22 + (t/12224)*342) -->
              <rect x="22" y="3" width="342" height="50" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.8" rx="3"/>
              <text x="27" y="13" font-size="6.4" fill="#0f172a" font-family="'IBM Plex Mono', monospace" font-weight="bold">(a) Chronological (Backward Diff): Interleaved Benign &amp; DDoS</text>
              <!-- Faint threshold |z_t|=3 & stylized activity profile matching Fig 1a -->
              <line x1="22" y1="44" x2="364" y2="44" stroke="#fca5a5" stroke-width="0.7" stroke-dasharray="2 2"/>
              <path d="M 22 49 L 34.1 39 L 36 47 L 42 40 L 48 48 L 62 39 L 70 46 L 88.8 29 L 94 46 L 110 41 L 122 48 L 155 47 L 195 43 L 220 48 L 285 46 L 340 43 L 364 48" fill="none" stroke="#94a3b8" stroke-width="0.8" opacity="0.65"/>
              <!-- 1st High-Rate Burst (row 432 -> x=34.1) -->
              <line x1="34.1" y1="16" x2="34.1" y2="52" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="2 2"/>
              <text x="37.5" y="23" font-size="6.1" fill="#0369a1" font-family="'IBM Plex Mono', monospace">Burst (432)</text>
              <!-- Mapped Warnings 468,470,500 (~row 479 -> x=35.4) -->
              <polygon points="35.4,31 32,37 38.8,37" fill="#d97706"/>
              <text x="41" y="36.5" font-size="6.1" fill="#b45309" font-family="'IBM Plex Mono', monospace" font-weight="bold">468,470,500</text>
              <!-- Volumetric Peak (row 2,387 -> x=88.8) -->
              <line x1="88.8" y1="16" x2="88.8" y2="52" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="2 2"/>
              <text x="92.5" y="23" font-size="6.1" fill="#be123c" font-family="'IBM Plex Mono', monospace">Peak (2,387)</text>

              <!-- Bottom Panel: Concatenated (Boundary 5,243 -> x=168.7; Peak 6,727 -> x=210.2) -->
              <rect x="22" y="58" width="146.7" height="52" fill="#fffbeb" stroke="#fde68a" stroke-width="0.8" rx="2"/>
              <rect x="168.7" y="58" width="195.3" height="52" fill="#fff1f2" stroke="#fecdd3" stroke-width="0.8" rx="2"/>
              <text x="27" y="68" font-size="6.4" fill="#92400e" font-family="'IBM Plex Mono', monospace" font-weight="bold">(b) Label-Concatenated (Central Diff): Benign 1–5,242 | DDoS 5,243–12,224</text>
              <line x1="168.7" y1="71" x2="168.7" y2="109" stroke="#0f172a" stroke-width="1.3"/>
              <text x="165" y="79" font-size="6.1" fill="#0f172a" font-family="'IBM Plex Mono', monospace" text-anchor="end">Boundary (5,243)</text>
              <line x1="210.2" y1="71" x2="210.2" y2="109" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="2 2"/>
              <text x="214" y="79" font-size="6.1" fill="#be123c" font-family="'IBM Plex Mono', monospace" text-anchor="start">Peak (6,727)</text>
              <!-- Warnings 287,289,304 (~row 293 -> x=30.2) -->
              <polygon points="30.2,85 26.8,91 33.6,91" fill="#d97706"/>
              <text x="36" y="89.5" font-size="6.1" fill="#b45309" font-family="'IBM Plex Mono', monospace" font-weight="bold">287,289,304</text>
              <line x1="33" y1="103" x2="165.5" y2="103" stroke="#d97706" stroke-width="1.1" stroke-dasharray="2.5 2"/>
              <text x="99" y="99" font-size="6.1" fill="#b45309" font-family="'IBM Plex Mono', monospace" font-weight="bold" text-anchor="middle">Illusory 4,956-row gap</text>

              <!-- Shared x-axis ticks over [0, 12224] -->
              <line x1="22" y1="114" x2="364" y2="114" stroke="#cbd5e1" stroke-width="0.9"/>
              <line x1="22" y1="114" x2="22" y2="117" stroke="#94a3b8" stroke-width="0.8"/>
              <text x="22" y="124" font-size="6" fill="#64748b" font-family="'IBM Plex Mono', monospace" text-anchor="middle">0</text>
              <line x1="78.0" y1="114" x2="78.0" y2="117" stroke="#94a3b8" stroke-width="0.8"/>
              <text x="78.0" y="124" font-size="6" fill="#64748b" font-family="'IBM Plex Mono', monospace" text-anchor="middle">2k</text>
              <line x1="133.9" y1="114" x2="133.9" y2="117" stroke="#94a3b8" stroke-width="0.8"/>
              <text x="133.9" y="124" font-size="6" fill="#64748b" font-family="'IBM Plex Mono', monospace" text-anchor="middle">4k</text>
              <line x1="189.9" y1="114" x2="189.9" y2="117" stroke="#94a3b8" stroke-width="0.8"/>
              <text x="189.9" y="124" font-size="6" fill="#64748b" font-family="'IBM Plex Mono', monospace" text-anchor="middle">6k</text>
              <line x1="245.8" y1="114" x2="245.8" y2="117" stroke="#94a3b8" stroke-width="0.8"/>
              <text x="245.8" y="124" font-size="6" fill="#64748b" font-family="'IBM Plex Mono', monospace" text-anchor="middle">8k</text>
              <line x1="301.8" y1="114" x2="301.8" y2="117" stroke="#94a3b8" stroke-width="0.8"/>
              <text x="301.8" y="124" font-size="6" fill="#64748b" font-family="'IBM Plex Mono', monospace" text-anchor="middle">10k</text>
              <line x1="357.7" y1="114" x2="357.7" y2="117" stroke="#94a3b8" stroke-width="0.8"/>
              <text x="357.7" y="124" font-size="6" fill="#64748b" font-family="'IBM Plex Mono', monospace" text-anchor="middle">12k</text>
            </svg>
          </div>
          <div class="text-[9px] text-slate-500 font-sans border-t border-slate-100 pt-1.5 flex items-center justify-between shrink-0">
            <span>Multi-thousand-row lead times vanish under true chronology</span>
            <span class="text-amber-800 font-mono font-semibold">Fig. 1 (a) vs (b)</span>
          </div>
        </div>
      `
    },
    {
      stage: "04",
      stepName: "04 Benchmark",
      stageLabel: "Stage 04 · Chronological Reference Monitor Benchmark",
      title: "Residual Transfer vs. Volume Z-Score, EWMA & CUSUM",
      mathContext: "Table III Chronological Comparison (N = 12,224)",
      mathRole: "Reference Monitors",
      renderedEquation: "Chron. Residual (|z_t|>1..3): 12.19–22.43% FPR   vs.   Resetting CUSUM: 1.37% FPR (97.55% Prec)   |   Vol Z-Score: 3.82% FPR",
      desc: "Compared the ODE-inspired monitor (61–67% recall [exact 60.78–67.09%], 12.19–22.43% FPR) against exploratory reference monitors calibrated on the first 1,000 benign rows (B₁₀₀₀): Raw Volume Z-Score (3.82% FPR, 0.7778 AUC) and Resetting CUSUM (1.37% FPR, 97.55% prec) at 41–45% recall—representing unmatched operating points rather than iso-recall comparisons.",
      outcomeText: "At 41–45% recall (unmatched operating points), CUSUM (1.37% FPR) & z-score (3.82% FPR) incur far lower false alarms than residual transfer (12.19–22.43% FPR @ 61–67% recall).",
      outcomeFlow: `
        <div class="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
          <span class="px-2 py-1 rounded bg-rose-50 border border-rose-200 text-rose-800 font-semibold shrink-0">RESIDUAL: 12.19–22.43% FPR</span>
          <span class="text-slate-400 font-bold">vs.</span>
          <span class="px-2 py-1 rounded bg-amber-50 border border-amber-200 text-amber-900 font-semibold shrink-0">VOL Z-SCORE: 3.82% FPR</span>
          <span class="text-slate-400 font-bold">·</span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border-2 border-emerald-400 text-emerald-950 font-mono font-bold shrink-0 shadow-2xs"><span class="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>CUSUM: 1.37% FPR · 97.55% PREC</span>
        </div>
      `,
      variables: [
        { symbol: "Resetting CUSUM", definition: "Two-sided CUSUM (C_t > 5, k_s = 0.5)", meaning: "1.37% FPR, 97.55% Precision, 41.11% Recall, 0.7520 ROC-AUC (reset C⁺/C⁻ to 0 on alarm)" },
        { symbol: "Vol Z-Score", definition: "Raw Volume Combined Z-Score (|z^vol| > 2)", meaning: "3.82% FPR, 94.02% Precision, 45.06% Recall, 0.7778 ROC-AUC (highest unartifacted AUC)" },
        { symbol: "EWMA (λ=0.2)", definition: "EWMA Packet Z-Score (|z^ewma| > 2)", meaning: "0.23% FPR, 99.52% Precision, 35.76% Recall, 0.6790 ROC-AUC" },
        { symbol: "Causal Direct", definition: "Standardized f₁,t + f₂,t (omitting 1/a_i)", meaning: "0.78% FPR, 98.47% Precision, 37.71% Recall, 0.7189 ROC-AUC (exploratory B₁₀₀₀ calibration)" }
      ],
      leftBadge: `
        <div class="space-y-1">
          <div class="p-1.5 px-2 rounded-lg bg-gradient-to-r from-amber-500/10 via-amber-50 to-emerald-50/50 border border-amber-300 font-mono text-[10px] space-y-0.5 shadow-2xs">
            <div class="flex items-center justify-between">
              <span class="text-[8.5px] uppercase tracking-wider text-amber-900 font-bold">Chronological FPR Comparison (Table III)</span>
              <span class="text-amber-800 font-bold text-[8.5px]">Zenodo Preprint · 2026</span>
            </div>
            <div class="flex items-baseline gap-2 pt-0.5">
              <span class="text-xl sm:text-2xl font-serif font-black text-emerald-800 leading-none">1.37–3.82%</span>
              <span class="text-[10px] text-slate-700 font-semibold">CUSUM / Vol Z-Score FPR vs. 12.19–22.43% Residual</span>
            </div>
          </div>
          <div class="p-1 px-2.5 rounded-lg bg-amber-50/70 border border-amber-200/80 text-[10px] font-mono text-slate-700 flex items-center justify-between">
            <span><strong class="text-amber-950">Note:</strong> Group 2 calibrated on B₁₀₀₀ (exploratory)</span>
            <span class="text-amber-800 font-bold">N = 12,224</span>
          </div>
        </div>
      `,
      visual: `
        <div class="h-[210px] sm:h-[215px] w-full rounded-xl bg-white p-2.5 sm:p-3 flex flex-col justify-between font-mono text-[11px] shadow-sm border border-slate-200/80">
          <div class="flex items-center justify-between text-slate-500 text-[10px] border-b border-slate-100 pb-1.5 shrink-0 gap-2">
            <span class="font-bold text-slate-800 truncate">Table III · Chron. FPR (0–25%)</span>
            <button id="openOdeTrajectoryModalBtn" type="button" title="View Full Table III Benchmark" class="text-amber-900 font-bold bg-amber-50 hover:bg-amber-100 px-2 py-0.5 rounded border border-amber-300 shadow-2xs shrink-0 cursor-pointer flex items-center gap-1 transition">
              <span>Full Table III</span>
              <i data-lucide="maximize-2" class="w-2.5 h-2.5 text-amber-700"></i>
            </button>
          </div>
          <div class="space-y-2 my-auto text-[9.5px]">
            <div>
              <div class="flex justify-between text-rose-800 font-bold mb-0.5">
                <span>Chron. Residual (|z_t|&gt;1)</span><span>FPR 22.43% · Rec 67.1%</span>
              </div>
              <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div class="bg-rose-500 h-2 rounded-full" style="width: 89.7%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-amber-800 font-bold mb-0.5">
                <span>Chron. Residual (|z_t|&gt;3)</span><span>FPR 12.19% · Rec 60.8%</span>
              </div>
              <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div class="bg-amber-500 h-2 rounded-full" style="width: 48.8%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-sky-800 font-bold mb-0.5">
                <span>Raw Volume Z-Score (B₁₀₀₀)</span><span>FPR 3.82% · Rec 45.1%</span>
              </div>
              <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div class="bg-sky-600 h-2 rounded-full" style="width: 15.3%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-emerald-800 font-bold mb-0.5">
                <span>Resetting CUSUM (B₁₀₀₀)</span><span>FPR 1.37% · Rec 41.1%</span>
              </div>
              <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div class="bg-emerald-600 h-2 rounded-full" style="width: 5.5%"></div>
              </div>
            </div>
          </div>
          <div class="text-[9px] text-slate-500 font-sans border-t border-slate-100 pt-1.5 flex items-center justify-between shrink-0">
            <span>Unmatched recall (61–67% vs 41–45%)</span>
            <span class="text-emerald-700 font-bold font-mono">EWMA: 0.23% FPR</span>
          </div>
        </div>
      `
    }
  ];

  function setupOdeSimulator() {
    const screen = document.getElementById("odeSimulationScreen");
    if (!screen) return;

    let currentOdeStage = (window.researchState && typeof window.researchState.odeStage === "number")
      ? window.researchState.odeStage
      : 0;

    if (window.researchState && typeof window.researchState.odeStage === "string") {
      const modeMap = { baseline: 0, precursor: 1, saturation: 3 };
      currentOdeStage = modeMap[window.researchState.odeStage] ?? 0;
    }

    function buildOdeStageContent(idx, data) {
      const isMathOpen = !!window.isOdeMathOpen;
      const pipelineBar = `
        <div class="w-full mb-3 pb-2.5 border-b border-slate-200/80">
          <div class="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold mb-2">
            Pillar 1 Audit Pipeline: Populated-Row Rates → ODE Residual Model → Causality &amp; Scoring Audit → Reference Benchmark
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            ${odeStages.map((st, i) => {
              const isCur = (i === idx);
              return `
                <button class="ode-pipeline-node text-left p-2.5 rounded-xl border transition cursor-pointer flex flex-col justify-between ${isCur ? 'bg-amber-50 border-amber-500 text-amber-950 shadow-sm ring-1 ring-amber-400/40' : 'bg-white border-slate-200/80 text-slate-600 hover:bg-slate-50'}" data-stage="${i}">
                  <div class="flex items-center justify-between">
                    <span class="text-[9px] font-mono font-bold ${isCur ? 'text-amber-700' : 'text-slate-400'}">0${i + 1}</span>
                    <span class="w-2 h-2 rounded-full ${isCur ? 'bg-amber-600' : 'bg-slate-300'}"></span>
                  </div>
                  <span class="text-xs font-mono font-semibold truncate mt-1 ${isCur ? 'text-slate-900 font-bold' : 'text-slate-700'}">${st.stepName}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `;

      return `
        <div class="w-full flex flex-col justify-start space-y-2.5 px-0 sm:px-1">
          ${pipelineBar}

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch w-full min-h-[215px]">
            <div class="lg:col-span-7 flex flex-col justify-between space-y-1 h-full min-h-[215px]">
              <div>
                <div class="text-[10.5px] font-mono text-amber-800 font-bold uppercase tracking-wider">${data.stageLabel || `Stage ${data.stage}`}</div>
                <h4 class="font-serif font-bold text-base sm:text-lg text-slate-900 leading-snug mt-0.5">${data.title}</h4>
                <p class="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-0.5 font-sans">${data.desc}</p>
              </div>
              ${data.leftBadge ? `<div class="mt-1">${data.leftBadge}</div>` : ''}
            </div>
            <div class="lg:col-span-5 w-full flex items-center justify-center">
              ${data.visual}
            </div>
          </div>

          <!-- Stage Outcome & Workflow Progression -->
          <div class="p-2.5 sm:p-3 rounded-xl bg-slate-100/70 border border-slate-200/80 shadow-2xs space-y-1">
            <div class="flex items-center gap-2">
              <span class="text-[9.5px] font-mono uppercase font-bold tracking-wider text-amber-900 bg-amber-100/90 px-1.5 py-0.5 rounded">
                OUTCOME
              </span>
              <span class="text-xs sm:text-[13px] font-sans font-semibold text-slate-800">
                ${data.outcomeText}
              </span>
            </div>
            ${data.outcomeFlow ? `
              <div class="pt-1 border-t border-slate-200/60 flex items-center gap-1.5 overflow-x-auto text-[10px] font-mono">
                ${data.outcomeFlow}
              </div>
            ` : ''}
          </div>

          <!-- Collapsible Technical Formulation Accordion -->
          <div class="rounded-xl bg-white border border-slate-200/80 shadow-xs overflow-hidden transition-all">
            <button type="button" class="ode-math-toggle w-full p-2.5 sm:p-3 flex items-center justify-between text-left hover:bg-slate-50/70 transition cursor-pointer font-mono" data-stage="${idx}" aria-expanded="${isMathOpen ? 'true' : 'false'}">
              <div class="flex items-center gap-2">
                <span class="text-[10px] text-slate-400 uppercase tracking-wider font-bold">TECHNICAL FORMULATION</span>
                <span class="text-slate-300">·</span>
                <span class="text-[11px] font-semibold text-slate-800">${data.mathContext}</span>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-100 font-semibold hidden sm:inline-block">
                  ${data.mathRole}
                </span>
                <span class="w-5 h-5 rounded flex items-center justify-center bg-slate-100 text-slate-600 text-xs font-mono font-bold hover:bg-amber-100 hover:text-amber-800 transition">
                  ${isMathOpen ? '−' : '+'}
                </span>
              </div>
            </button>

            <div class="ode-math-drawer ${isMathOpen ? '' : 'hidden'} p-3.5 sm:p-4 pt-1 border-t border-slate-100 space-y-2.5">
              <div class="py-2.5 px-3 rounded-lg bg-slate-50/70 border border-slate-200/60 font-mono text-xs sm:text-sm text-slate-900 overflow-x-auto text-center font-medium min-h-[40px] flex items-center justify-center">
                <span class="inline-block leading-normal">${data.renderedEquation}</span>
              </div>

              <div class="overflow-x-auto pt-0.5">
                <table class="w-full text-left text-[11px] font-sans border-collapse table-fixed">
                  <thead>
                    <tr class="text-[10px] font-mono uppercase tracking-wider text-slate-400 border-b border-slate-100">
                      <th class="pb-1 pr-3 font-semibold w-[22%]">Term / Symbol</th>
                      <th class="pb-1 px-3 font-semibold w-[32%]">Formal Definition</th>
                      <th class="pb-1 pl-3 font-semibold w-[46%]">Empirical / Operational Meaning</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 text-slate-600">
                    ${data.variables.map(v => `
                      <tr class="h-[38px]">
                        <td class="py-1 pr-3 font-mono font-semibold text-slate-800 whitespace-nowrap align-middle">${v.symbol}</td>
                        <td class="py-1 px-3 font-mono text-slate-700 align-middle">${v.definition}</td>
                        <td class="py-1 pl-3 text-slate-600 align-middle">${v.meaning}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // Complete Table III Modal (Stage 04)
    function showOdeTrajectoryModal() {
      let modal = document.getElementById("odeTrajectoryModal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "odeTrajectoryModal";
        modal.className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs transition-opacity";
        modal.innerHTML = `
          <div class="bg-white rounded-2xl shadow-2xl border border-slate-200/90 max-w-2xl w-full max-h-[88vh] overflow-y-auto p-4 sm:p-6 font-mono space-y-4">
            <div class="flex items-center justify-between pb-2 border-b border-slate-100">
              <div>
                <div class="text-[9.5px] uppercase tracking-wider text-amber-800 font-bold">Testing-Day EWS Trace (N = 12,224 · Inherited Row Labels)</div>
                <h4 class="font-serif font-bold text-lg text-slate-900">Pillar 1 Complete Evaluation (Preprint Table III)</h4>
              </div>
              <button type="button" id="closeOdeTrajectoryModalBtn" aria-label="Close" class="w-7 h-7 rounded-lg bg-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-200 flex items-center justify-center cursor-pointer transition text-xs font-bold">
                ✕
              </button>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left text-[10px] border-collapse">
                <thead>
                  <tr class="border-b border-slate-200 text-slate-400">
                    <th class="py-1.5 pr-2">Protocol / Monitor</th>
                    <th class="py-1.5 px-1.5">Cutoff</th>
                    <th class="py-1.5 px-1.5">Acc(%)</th>
                    <th class="py-1.5 px-1.5">Prec(%)</th>
                    <th class="py-1.5 px-1.5">Rec(%)</th>
                    <th class="py-1.5 px-1.5">FPR(%)</th>
                    <th class="py-1.5 px-1.5">ROC</th>
                    <th class="py-1.5 pl-1.5">PR</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-slate-700">
                  <tr class="bg-slate-50/80"><td colspan="8" class="py-1 font-bold text-slate-500 text-[9px] uppercase">Group 1: Residual-Monitor Evaluation (Frozen Training-Day Moments)</td></tr>
                  <tr><td class="py-1 pr-2">Concat. Central Diff. (|CR_t|)</td><td class="px-1.5">k=1</td><td class="px-1.5">76.07</td><td class="px-1.5">88.45</td><td class="px-1.5">66.83</td><td class="px-1.5">11.62</td><td class="px-1.5">0.7244</td><td class="pl-1.5">0.8540</td></tr>
                  <tr><td class="py-1 pr-2">Concat. Central Diff. (|z_t|)</td><td class="px-1.5">k=1</td><td class="px-1.5">75.86</td><td class="px-1.5">87.60</td><td class="px-1.5">67.26</td><td class="px-1.5">12.69</td><td class="px-1.5 text-amber-800 font-semibold align-middle" rowspan="3">0.8559*</td><td class="pl-1.5 align-middle" rowspan="3">0.9016</td></tr>
                  <tr><td class="py-1 pr-2">Concat. Central Diff. (|z_t|)</td><td class="px-1.5">k=2</td><td class="px-1.5">75.23</td><td class="px-1.5">91.57</td><td class="px-1.5">62.37</td><td class="px-1.5">7.65</td></tr>
                  <tr><td class="py-1 pr-2">Concat. Central Diff. (|z_t|)</td><td class="px-1.5">k=3</td><td class="px-1.5">74.21</td><td class="px-1.5">94.47</td><td class="px-1.5">58.25</td><td class="px-1.5">4.54</td></tr>
                  <tr><td class="py-1 pr-2">Chron. Backward Transfer (|CR_t|)</td><td class="px-1.5">k=1</td><td class="px-1.5">71.78</td><td class="px-1.5">80.62</td><td class="px-1.5">66.60</td><td class="px-1.5 text-rose-700 font-bold">21.33</td><td class="px-1.5">0.7345</td><td class="pl-1.5">0.8478</td></tr>
                  <tr><td class="py-1 pr-2">Chron. Backward Transfer (|z_t|)</td><td class="px-1.5">k=1</td><td class="px-1.5">71.58</td><td class="px-1.5">79.93</td><td class="px-1.5">67.09</td><td class="px-1.5 text-rose-700 font-bold">22.43</td><td class="px-1.5 text-amber-800 font-semibold align-middle" rowspan="3">0.7907*</td><td class="pl-1.5 align-middle" rowspan="3">0.8669</td></tr>
                  <tr><td class="py-1 pr-2">Chron. Backward Transfer (|z_t|)</td><td class="px-1.5">k=2</td><td class="px-1.5">72.23</td><td class="px-1.5">83.49</td><td class="px-1.5">64.04</td><td class="px-1.5 text-amber-800">16.86</td></tr>
                  <tr><td class="py-1 pr-2">Chron. Backward Transfer (|z_t|)</td><td class="px-1.5">k=3</td><td class="px-1.5">72.37</td><td class="px-1.5">86.91</td><td class="px-1.5">60.78</td><td class="px-1.5 text-amber-800">12.19</td></tr>
                  <tr class="bg-emerald-50/70"><td colspan="8" class="py-1 font-bold text-emerald-800 text-[9px] uppercase">Group 2: Exploratory Reference Monitors (Calibrated on First 1,000 Benign Rows B₁₀₀₀)</td></tr>
                  <tr><td class="py-1 pr-2">Causal Direct Forcing (|z^std|)</td><td class="px-1.5">&gt;2</td><td class="px-1.5">64.09</td><td class="px-1.5">98.47</td><td class="px-1.5">37.71</td><td class="px-1.5 text-emerald-700 font-bold">0.78</td><td class="px-1.5">0.7189</td><td class="pl-1.5">0.8190</td></tr>
                  <tr class="font-semibold text-sky-950 bg-sky-50/40"><td class="py-1 pr-2">Raw Volume Combined Z-Score</td><td class="px-1.5">&gt;2</td><td class="px-1.5">66.98</td><td class="px-1.5">94.02</td><td class="px-1.5">45.06</td><td class="px-1.5 text-emerald-700 font-bold">3.82</td><td class="px-1.5 font-bold">0.7778</td><td class="pl-1.5 font-bold">0.8540</td></tr>
                  <tr><td class="py-1 pr-2">EWMA (λ=0.2) Packet Z-Score</td><td class="px-1.5">&gt;2</td><td class="px-1.5">63.21</td><td class="px-1.5">99.52</td><td class="px-1.5">35.76</td><td class="px-1.5 text-emerald-700 font-bold">0.23</td><td class="px-1.5">0.6790</td><td class="pl-1.5">0.8033</td></tr>
                  <tr class="font-semibold text-emerald-950 bg-emerald-50/40"><td class="py-1 pr-2">Resetting Two-Sided CUSUM</td><td class="px-1.5">&gt;5</td><td class="px-1.5">65.77</td><td class="px-1.5">97.55</td><td class="px-1.5">41.11</td><td class="px-1.5 text-emerald-700 font-bold">1.37</td><td class="px-1.5 font-bold">0.7520</td><td class="pl-1.5 font-bold">0.8189</td></tr>
                </tbody>
              </table>
            </div>

            <div class="text-[10px] text-slate-500 font-sans leading-relaxed pt-1 border-t border-slate-100">
              *Score-reordering artifact: pre-abs non-zero calibration-mean subtraction (μ_CR = 1.64×10¹⁴) shifts quiet CR_t ≈ 0 attack rows to |z_t| ≈ 0.227 above positive benign values near zero, inflating ROC-AUC (+0.1315 concat / +0.0562 chron) with no active-cutoff FPR drop. Note: Group 1 (61–67% recall) vs. Group 2 (41–45% recall for z-score & CUSUM) reflect unmatched operating points. Source: Zenodo Preprint (<a href="https://doi.org/10.5281/zenodo.24361829" target="_blank" rel="noopener noreferrer" class="text-sky-700 underline font-mono">10.5281/zenodo.24361829</a>).
            </div>
          </div>
        `;
        document.body.appendChild(modal);
        modal.addEventListener("click", (e) => {
          if (e.target === modal || e.target.closest("#closeOdeTrajectoryModalBtn")) {
            modal.classList.add("hidden");
            document.body.style.overflow = "";
          }
        });
      }
      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    }

    function renderOdeStage(idx, animate = false) {
      currentOdeStage = idx;
      if (window.researchState) {
        window.researchState.odeStage = idx;
      }
      if (window.updateResearchUrlHash) {
        window.updateResearchUrlHash(1, idx);
      }
      const data = odeStages[idx];

      const isFirst = (idx === 0);
      const isLast = (idx === odeStages.length - 1);

      const stageTitles = [
        "Populated-Row Rates",
        "Residual Model",
        "Causality Audit",
        "Reference Benchmark"
      ];
      const prevTitle = idx > 0 ? `Prev: ${stageTitles[idx - 1]}` : "";
      const nextTitle = idx < odeStages.length - 1 ? `Next: ${stageTitles[idx + 1]}` : "";

      const prevArrowBtn = isFirst ? '' : `
        <button id="odeStagePrevBtn" aria-label="Previous Stage: ${prevTitle}" title="← ${prevTitle}" class="stage-nav-arrow stage-nav-prev absolute -left-4 sm:-left-[18px] top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-slate-700 border border-slate-300 shadow-md hover:shadow-lg hover:text-amber-700 hover:border-amber-400 flex items-center justify-center transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none">
          <i data-lucide="chevron-left" class="w-4 h-4 sm:w-5 sm:h-5"></i>
        </button>
      `;

      const nextArrowBtn = isLast ? '' : `
        <button id="odeStageNextBtn" aria-label="Next Stage: ${nextTitle}" title="${nextTitle} →" class="stage-nav-arrow stage-nav-next absolute -right-4 sm:-right-[18px] top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-slate-700 border border-slate-300 shadow-md hover:shadow-lg hover:text-amber-700 hover:border-amber-400 flex items-center justify-center transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none">
          <i data-lucide="chevron-right" class="w-4 h-4 sm:w-5 sm:h-5"></i>
        </button>
      `;

      const content = `
        ${prevArrowBtn}
        ${buildOdeStageContent(idx, data)}
        ${nextArrowBtn}
      `;

      if (animate) {
        screen.style.opacity = "0.2";
        screen.style.transform = "translateY(4px)";
        setTimeout(() => {
          screen.innerHTML = content;
          screen.style.opacity = "1";
          screen.style.transform = "translateY(0)";
          attachOdeListeners();
          if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
          }
        }, 80);
      } else {
        screen.innerHTML = content;
        attachOdeListeners();
        if (window.lucide && typeof window.lucide.createIcons === "function") {
          window.lucide.createIcons();
        }
      }

      function attachOdeListeners() {
        const pipelineNodes = screen.querySelectorAll(".ode-pipeline-node");
        pipelineNodes.forEach((node) => {
          node.onclick = () => {
            const stIdx = parseInt(node.dataset.stage, 10);
            renderOdeStage(stIdx, true);
          };
        });

        const prevBtn = screen.querySelector("#odeStagePrevBtn");
        const nextBtn = screen.querySelector("#odeStageNextBtn");
        if (prevBtn) {
          prevBtn.onclick = (e) => {
            e.stopPropagation();
            if (currentOdeStage > 0) {
              renderOdeStage(currentOdeStage - 1, true);
            }
          };
        }
        if (nextBtn) {
          nextBtn.onclick = (e) => {
            e.stopPropagation();
            if (currentOdeStage < odeStages.length - 1) {
              renderOdeStage(currentOdeStage + 1, true);
            }
          };
        }

        const mathToggle = screen.querySelector(".ode-math-toggle");
        if (mathToggle) {
          mathToggle.onclick = (e) => {
            e.stopPropagation();
            window.isOdeMathOpen = !window.isOdeMathOpen;
            renderOdeStage(currentOdeStage, false);
          };
        }

        const trajectoryModalBtn = screen.querySelector("#openOdeTrajectoryModalBtn");
        if (trajectoryModalBtn) {
          trajectoryModalBtn.onclick = (e) => {
            e.stopPropagation();
            showOdeTrajectoryModal();
          };
        }
      }

      const counterEl = document.getElementById("viewerSlideCounter");
      if (counterEl) {
        counterEl.textContent = `Stage 0${idx + 1} / 04`;
      }
      const stickyInd = document.getElementById("stickyStageIndicator");
      if (stickyInd) {
        stickyInd.textContent = `Stage 0${idx + 1} / 04`;
      }

      const stickyBtns = document.querySelectorAll("#stickyStageButtons .sticky-stage-btn");
      stickyBtns.forEach((btn, i) => {
        const isCur = (i === idx);
        if (isCur) {
          btn.className = "sticky-stage-btn px-2 py-0.5 rounded text-[10px] font-mono border transition cursor-pointer bg-amber-600 text-white font-semibold border-amber-600 shadow-2xs";
        } else {
          btn.className = "sticky-stage-btn px-2 py-0.5 rounded text-[10px] font-mono border transition cursor-pointer border-slate-200/80 bg-white text-slate-600 hover:bg-slate-50";
        }
      });
    }

    function handlePipelineKeydown(e) {
      if (e.target && e.target.matches("input, textarea, select, [contenteditable]")) return;
      const cvModal = document.getElementById("cvModal");
      const odeModal = document.getElementById("odeTrajectoryModal");
      const wavModal = document.getElementById("waveletAllModelsModal");
      if ((cvModal && !cvModal.classList.contains("hidden")) ||
          (odeModal && !odeModal.classList.contains("hidden")) ||
          (wavModal && !wavModal.classList.contains("hidden"))) {
        return;
      }

      const featuredSec = document.getElementById("featured-research");
      if (!featuredSec) return;
      const rect = featuredSec.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.85 && rect.bottom > 120;
      if (!inView) return;

      const activeInv = (window.researchState && window.researchState.investigation) ? window.researchState.investigation : 1;
      if (activeInv === 1 && document.getElementById("odeSimulationScreen")) {
        if (e.key === "ArrowRight" && currentOdeStage < odeStages.length - 1) {
          renderOdeStage(currentOdeStage + 1, true);
        } else if (e.key === "ArrowLeft" && currentOdeStage > 0) {
          renderOdeStage(currentOdeStage - 1, true);
        } else if (["1", "2", "3", "4"].includes(e.key)) {
          renderOdeStage(parseInt(e.key, 10) - 1, true);
        }
      } else if (activeInv === 2 && document.getElementById("waveletInspectorScreen") && typeof window.renderWaveletStage === "function") {
        const curWav = (window.researchState && typeof window.researchState.waveletStage === "number") ? window.researchState.waveletStage : 0;
        if (e.key === "ArrowRight" && curWav < waveletStages.length - 1) {
          window.renderWaveletStage(curWav + 1, true);
        } else if (e.key === "ArrowLeft" && curWav > 0) {
          window.renderWaveletStage(curWav - 1, true);
        } else if (["1", "2", "3", "4"].includes(e.key)) {
          window.renderWaveletStage(parseInt(e.key, 10) - 1, true);
        }
      }
    }
    window.removeEventListener("keydown", window._odeKeyHandler);
    window._odeKeyHandler = handlePipelineKeydown;
    window.addEventListener("keydown", window._odeKeyHandler);

    window.renderOdeStage = renderOdeStage;
    window.showOdeTrajectoryModal = showOdeTrajectoryModal;
    window.renderOdeMode = function (modeOrIdx, anim) {
      if (typeof modeOrIdx === "number") {
        renderOdeStage(modeOrIdx, anim);
      } else {
        const modeMap = { baseline: 0, precursor: 1, saturation: 3 };
        renderOdeStage(modeMap[modeOrIdx] ?? 0, anim);
      }
    };
    window.setupOdeSimulator = setupOdeSimulator;

    renderOdeStage(currentOdeStage, false);
  }
})();
