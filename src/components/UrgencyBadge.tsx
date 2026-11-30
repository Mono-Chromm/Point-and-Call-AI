import React from "react";
import { AlertOctagon, AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";
import { UrgencyLevel } from "../types/inspection";

interface UrgencyBadgeProps {
  level: UrgencyLevel;
  size?: "sm" | "md";
}

const URGENCY_STYLES: Record<
  UrgencyLevel,
  {
    bg: string;
    text: string;
    border: string;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  Low: {
    bg: "bg-emerald-50",
    text: "text-emerald-800",
    border: "border-emerald-200",
    label: "Low Urgency",
    Icon: CheckCircle2,
  },
  Medium: {
    bg: "bg-amber-50",
    text: "text-amber-800",
    border: "border-amber-200",
    label: "Medium Urgency",
    Icon: AlertTriangle,
  },
  High: {
    bg: "bg-orange-50",
    text: "text-orange-800",
    border: "border-orange-200",
    label: "High Urgency",
    Icon: ShieldAlert,
  },
  Critical: {
    bg: "bg-rose-50",
    text: "text-rose-800",
    border: "border-rose-200",
    label: "Critical Urgency",
    Icon: AlertOctagon,
  },
};

export function UrgencyBadge({ level, size = "md" }: UrgencyBadgeProps) {
  const style = URGENCY_STYLES[level] ?? URGENCY_STYLES.Medium;
  const Icon = style.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border font-semibold whitespace-nowrap shrink-0 ${style.bg} ${style.text} ${style.border} ${
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm"
      }`}
    >
      <Icon className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} aria-hidden="true" />
      <span>{style.label}</span>
    </span>
  );
}
