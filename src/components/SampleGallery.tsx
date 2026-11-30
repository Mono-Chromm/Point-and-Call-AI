import React, { useState } from "react";
import { ArrowUpRight, Camera } from "lucide-react";
import { SAMPLE_CASES } from "../data/sampleCases";
import { SampleCase } from "../types/inspection";

interface SampleGalleryProps {
  onSelectSample: (sample: SampleCase) => void;
  activeSampleId: string | null;
  isAnalyzing: boolean;
}

function SampleCard({
  sample,
  isSelected,
  disabled,
  onSelect,
}: {
  sample: SampleCase;
  isSelected: boolean;
  disabled: boolean;
  onSelect: (sample: SampleCase) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-colors ${
        isSelected ? "border-emerald-700 ring-2 ring-emerald-700/15" : "border-[#D8E3D6]"
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAF1E9]">
        {!imgFailed ? (
          <img
            src={sample.imageUrl}
            alt={`${sample.title} at ${sample.location}`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EAF1E9] to-[#DCE9F2] p-4 text-center">
            <Camera className="h-7 w-7 text-emerald-700" aria-hidden="true" />
            <span className="text-xs font-medium text-[#344A3E]">{sample.title}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#55695D]">
            <span>{sample.structureLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{sample.location.replace(", Cebu City", "")}</span>
          </div>
          <h3 className="mt-1 font-display text-base font-semibold text-[#14231A]">
            {sample.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#46594D]">{sample.summary}</p>
        </div>

        <button
          type="button"
          onClick={() => onSelect(sample)}
          disabled={disabled}
          className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#C8D7C6] bg-[#F8FAF7] px-3 py-2 text-xs font-semibold text-[#14231A] transition-colors hover:bg-emerald-700 hover:border-emerald-700 hover:text-white disabled:opacity-50 whitespace-nowrap cursor-pointer"
        >
          <span>{isSelected ? "Loaded in Inspector" : "Load Sample Photo"}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export function SampleGallery({
  onSelectSample,
  activeSampleId,
  isAnalyzing,
}: SampleGalleryProps) {
  return (
    <section id="samples" className="border-t border-[#DCE6DA] pt-10">
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14231A]">
            Try with Cebu City Sample Photos
          </h2>
          <p className="mt-1 text-sm text-[#46594D]">
            Select any sample below to load its image, landmark, and field note into the inspector.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SAMPLE_CASES.map((sample) => (
          <SampleCard
            key={sample.id}
            sample={sample}
            isSelected={activeSampleId === sample.id}
            disabled={isAnalyzing}
            onSelect={onSelectSample}
          />
        ))}
      </div>
    </section>
  );
}
