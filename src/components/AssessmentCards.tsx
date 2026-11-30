import React, { useState } from "react";
import {
  AlertTriangle,
  Check,
  ClipboardCopy,
  Info,
  Leaf,
  Loader2,
  MapPin,
  RefreshCw,
  Wrench,
} from "lucide-react";
import { InfrastructureAssessment, PartialAssessment } from "../types/inspection";
import { UrgencyBadge } from "./UrgencyBadge";

interface AssessmentCardsProps {
  assessment: PartialAssessment | InfrastructureAssessment | null;
  location: string;
  isAnalyzing: boolean;
  errorMessage: string | null;
  onRetryPhoto: () => void;
}

export function AssessmentCards({
  assessment,
  location,
  isAnalyzing,
  errorMessage,
  onRetryPhoto,
}: AssessmentCardsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopySummary = async () => {
    if (!assessment) return;
    const lines = [
      "Point&Call Infrastructure Assessment",
      `Location: ${location.trim() || "Not specified"}`,
      `Structure Type: ${assessment.structure_type ?? "Pending"}`,
      `Defect Type: ${assessment.defect_type ?? "Pending"}`,
      `Urgency Level: ${assessment.urgency_level ?? "Pending"}`,
      `Confidence Score: ${
        assessment.confidence_score !== undefined ? `${assessment.confidence_score}/100` : "Pending"
      }`,
      "",
      "Recommended Actions:",
      ...(assessment.recommended_actions ?? []).map((a, i) => `${i + 1}. ${a}`),
      "",
      `Suggested Repair Approach: ${assessment.suggested_repair_approach ?? ""}`,
      ...(assessment.eco_friendly_materials?.length
        ? [
            "",
            "Eco-Friendly Material Options:",
            ...assessment.eco_friendly_materials.map((m) => `- ${m}`),
          ]
        : []),
      "",
      `Disclaimer: ${assessment.disclaimer ?? ""}`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  if (errorMessage) {
    return (
      <section
        aria-live="polite"
        className="flex h-full flex-col justify-center rounded-2xl border border-rose-200 bg-white p-6 sm:p-8"
      >
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-700">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-lg font-semibold text-[#14231A]">
            Inspection could not be completed
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#46594D]">{errorMessage}</p>
          <button
            type="button"
            onClick={onRetryPhoto}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#C8D7C6] bg-white px-4 py-2 text-sm font-semibold text-[#14231A] hover:bg-[#F3F7F2] cursor-pointer"
          >
            <RefreshCw className="h-4 w-4 text-sky-700" aria-hidden="true" />
            <span>Adjust Photo or Retry</span>
          </button>
        </div>
      </section>
    );
  }

  if (!assessment && !isAnalyzing) {
    return (
      <section className="flex h-full flex-col justify-between rounded-2xl border border-[#D8E3D6] bg-white p-6 sm:p-8">
        <div>
          <p className="text-xs font-semibold tracking-wide text-sky-700">
            Assessment Output Preview
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#14231A] text-balance">
            Ready to inspect roads, sidewalks, walls, and bridges
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#46594D]">
            Upload a clear photo on the left or choose one of the Cebu City sample cases below, then
            select Analyze to generate a structured maintenance report.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E6EEE4] pt-6 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-[#14231A]">Defect &amp; Structure Triage</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#55695D]">
                Identifies surface potholes, concrete spalling, rebar corrosion, slab buckling, or
                bridge pier cracking with an urgency rating.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#14231A]">Field-Ready Next Steps</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#55695D]">
                Provides immediate safety steps for citizens, repair guidance for barangay or campus
                staff, and low-carbon material alternatives.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-[#DCE7DA] bg-[#F4F8F3] px-4 py-3 text-xs leading-relaxed text-[#46594D]">
          Non-infrastructure photos, very dark frames, or blurry shots automatically receive a
          confidence score of 0 and prompt for a clearer image.
        </div>
      </section>
    );
  }

  const confidence = assessment?.confidence_score;
  const isUnclearOrNonInfra = confidence === 0 && !isAnalyzing;
  const locationDisplay = location.trim() || "Location not specified";

  return (
    <section aria-live="polite" className="space-y-4">
      {/* Primary Assessment Card */}
      <div className="rounded-2xl border border-[#D8E3D6] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#55695D]">
              <span>{assessment?.structure_type || "Identifying structure..."}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#1E3327]">
                <MapPin className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                <span>{locationDisplay}</span>
              </span>
            </div>

            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#14231A] text-balance">
              {assessment?.defect_type || "Inspecting visible surface damage..."}
            </h2>
          </div>

          {assessment?.urgency_level ? (
            <UrgencyBadge level={assessment.urgency_level} />
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E3D6] bg-[#F6F8F5] px-3 py-1.5 text-xs font-medium text-[#55695D]">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-emerald-700" aria-hidden="true" />
              <span>Grading urgency...</span>
            </span>
          )}
        </div>

        {/* Confidence Score Bar */}
        <div className="mt-5 border-t border-[#E8EFE6] pt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#46594D]">Visual Assessment Confidence</span>
            <span className="font-mono font-semibold text-[#14231A] tabular-nums">
              {confidence !== undefined ? `${confidence} / 100` : "Calculating..."}
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E8EFE6]">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                confidence === 0
                  ? "bg-amber-500"
                  : confidence !== undefined && confidence >= 70
                    ? "bg-emerald-600"
                    : "bg-sky-600"
              }`}
              style={{ width: `${confidence ?? 12}%` }}
            />
          </div>
        </div>

        {isUnclearOrNonInfra && (
          <div className="mt-4 flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 sm:flex-row sm:items-center sm:justify-between">
            <p className="leading-relaxed">
              This image looks blurry, too dark, or outside civil infrastructure. Try capturing a
              brighter, closer view of the damaged road, wall, sidewalk, or bridge.
            </p>
            <button
              type="button"
              onClick={onRetryPhoto}
              className="min-h-[40px] shrink-0 rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer whitespace-nowrap"
            >
              Upload Clearer Photo
            </button>
          </div>
        )}
      </div>

      {/* Recommended Actions Card */}
      {(assessment?.recommended_actions?.length || isAnalyzing) && (
        <div className="rounded-2xl border border-[#D8E3D6] bg-white p-5 sm:p-6">
          <h3 className="font-display text-base font-semibold text-[#14231A]">
            Recommended Actions
          </h3>
          {assessment?.recommended_actions?.length ? (
            <ol className="mt-3 space-y-2.5">
              {assessment.recommended_actions.map((action, index) => (
                <li key={`${index}-${action.slice(0, 16)}`} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-sky-700 tabular-nums">
                    {String(index + 1).padStart(2, "0")}.
                  </span>
                  <span className="leading-relaxed text-[#25382D]">{action}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-2 text-sm text-[#55695D]">Drafting prioritized safety and repair steps...</p>
          )}
        </div>
      )}

      {/* Suggested Repair Approach Card */}
      {(assessment?.suggested_repair_approach || isAnalyzing) && (
        <div className="rounded-2xl border border-[#D8E3D6] bg-white p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-sky-700" aria-hidden="true" />
            <h3 className="font-display text-base font-semibold text-[#14231A]">
              Suggested Repair Approach
            </h3>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-[#25382D]">
            {assessment?.suggested_repair_approach ||
              "Evaluating practical repair method for this structure..."}
          </p>
        </div>
      )}

      {/* Optional Eco-Friendly Materials Card */}
      {assessment?.eco_friendly_materials && assessment.eco_friendly_materials.length > 0 && (
        <div className="rounded-2xl border border-[#C6DEC4] bg-[#EFF6EE] p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <Leaf className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <h3 className="font-display text-base font-semibold text-[#14231A]">
              Eco-Friendly Material Suggestions
            </h3>
          </div>
          <ul className="mt-2.5 space-y-1.5 text-sm text-[#223A2B]">
            {assessment.eco_friendly_materials.map((material, idx) => (
              <li key={`${idx}-${material.slice(0, 16)}`} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-emerald-700">
                  •
                </span>
                <span className="leading-relaxed">{material}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Disclaimer & Copy Report Action */}
      {(assessment?.disclaimer || !isAnalyzing) && (
        <div className="rounded-2xl border border-[#D8E3D6] bg-[#F8FAF7] p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#46594D]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
              <p>
                {assessment?.disclaimer ||
                  "AI assessment is preliminary only. A qualified civil engineer should inspect and confirm before repair work."}
              </p>
            </div>
            {!isAnalyzing && assessment && (
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#C8D7C6] bg-white px-3.5 py-2 text-xs font-semibold text-[#14231A] transition-colors hover:bg-[#EDF3EC] whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Copied Summary</span>
                  </>
                ) : (
                  <>
                    <ClipboardCopy className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                    <span>Copy Report Summary</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
