import React from "react";
import { UrgencyLevel } from "../types/inspection";
import { UrgencyBadge } from "./UrgencyBadge";

const GUIDE_ITEMS: Array<{
  level: UrgencyLevel;
  window: string;
  guidance: string;
}> = [
  {
    level: "Low",
    window: "Routine schedule (30+ days)",
    guidance: "Minor surface wear or hairline cracks with no immediate pedestrian or traffic hazard.",
  },
  {
    level: "Medium",
    window: "Planned repair (1–4 weeks)",
    guidance:
      "Noticeable pavement raveling, drainage blockage, or uneven edges that could worsen with rain.",
  },
  {
    level: "High",
    window: "Priority dispatch (48–72 hours)",
    guidance:
      "Deep potholes, lifted sidewalk slabs, or exposed steel rebar creating active safety risks.",
  },
  {
    level: "Critical",
    window: "Immediate cordoning & engineer review",
    guidance:
      "Severe structural fractures, wall bulging, or bridge pier distress threatening collapse or injury.",
  },
];

export function TriageGuideSection() {
  return (
    <section id="guide" className="border-t border-[#DCE6DA] pt-10">
      <div className="mb-5">
        <h2 className="font-display text-2xl font-bold text-[#14231A]">
          Urgency Triage Guide
        </h2>
        <p className="mt-1 text-sm text-[#46594D]">
          How barangay maintenance teams and campus facilities interpret Point&amp;Call urgency
          levels.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {GUIDE_ITEMS.map((item) => (
          <div
            key={item.level}
            className="flex flex-col justify-between rounded-2xl border border-[#D8E3D6] bg-white p-5"
          >
            <div>
              <UrgencyBadge level={item.level} size="sm" />
              <p className="mt-3 text-xs font-semibold text-[#14231A]">{item.window}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#46594D]">{item.guidance}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
