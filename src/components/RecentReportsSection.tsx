import React, { useState } from "react";
import { MapPin, Trash2 } from "lucide-react";
import { InspectionReport, UrgencyLevel } from "../types/inspection";
import { UrgencyBadge } from "./UrgencyBadge";

interface RecentReportsSectionProps {
  reports: InspectionReport[];
  onSelectReport: (report: InspectionReport) => void;
  onClearHistory: () => void;
}

const FILTERS: Array<"All" | UrgencyLevel> = ["All", "Critical", "High", "Medium", "Low"];

export function RecentReportsSection({
  reports,
  onSelectReport,
  onClearHistory,
}: RecentReportsSectionProps) {
  const [filter, setFilter] = useState<"All" | UrgencyLevel>("All");

  const filteredReports =
    filter === "All"
      ? reports
      : reports.filter((report) => report.assessment.urgency_level === filter);

  return (
    <section id="reports" className="border-t border-[#DCE6DA] pt-10">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14231A]">
            Recent Maintenance Triage Queue
          </h2>
          <p className="mt-1 text-sm text-[#46594D]">
            Compare analyzed reports across locations to prioritize barangay or campus repairs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Filter reports by urgency"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#D8E3D6] bg-white p-1"
          >
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  filter === item
                    ? "bg-emerald-700 text-white"
                    : "text-[#46594D] hover:bg-[#F3F7F2] hover:text-[#14231A]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {reports.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D8E3D6] bg-white px-3 py-1.5 text-xs font-medium text-[#55695D] hover:border-rose-200 hover:bg-rose-50 hover:text-rose-800 whitespace-nowrap cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear Queue</span>
            </button>
          )}
        </div>
      </div>

      {reports.length === 0 ? (
        <div className="rounded-2xl border border-[#D8E3D6] bg-white p-6 text-center">
          <p className="text-sm font-medium text-[#14231A]">No inspected reports yet</p>
          <p className="mt-1 text-xs text-[#55695D]">
            Analyzed photos will appear here automatically so you can review urgency levels side by
            side.
          </p>
        </div>
      ) : filteredReports.length === 0 ? (
        <div className="rounded-2xl border border-[#D8E3D6] bg-white p-6 text-center">
          <p className="text-sm text-[#46594D]">
            No reports match the {filter} urgency filter.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[#E4ECE2] overflow-hidden rounded-2xl border border-[#D8E3D6] bg-white">
          {filteredReports.map((report) => (
            <button
              key={report.id}
              type="button"
              onClick={() => onSelectReport(report)}
              className="flex w-full flex-col gap-3 px-4 py-4 text-left transition-colors hover:bg-[#F7FAF6] sm:flex-row sm:items-center sm:justify-between sm:px-6 cursor-pointer"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#55695D]">
                  <span>{report.assessment.structure_type}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#25382D]">
                    <MapPin className="h-3 w-3 text-sky-700" aria-hidden="true" />
                    <span className="truncate">{report.location || "Location not specified"}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {report.assessment.confidence_score}/100 confidence
                  </span>
                </div>
                <p className="mt-1 font-display text-base font-semibold text-[#14231A]">
                  {report.assessment.defect_type}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <UrgencyBadge level={report.assessment.urgency_level} size="sm" />
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
