export type UrgencyLevel = "Low" | "Medium" | "High" | "Critical";

export interface InfrastructureAssessment {
  defect_type: string;
  structure_type: string;
  urgency_level: UrgencyLevel;
  confidence_score: number;
  recommended_actions: string[];
  suggested_repair_approach: string;
  eco_friendly_materials?: string[];
  disclaimer: string;
}

export interface PartialAssessment {
  defect_type?: string;
  structure_type?: string;
  urgency_level?: UrgencyLevel;
  confidence_score?: number;
  recommended_actions?: string[];
  suggested_repair_approach?: string;
  eco_friendly_materials?: string[];
  disclaimer?: string;
}

export interface InspectionReport {
  id: string;
  location: string;
  notes: string;
  imagePreviewUrl?: string;
  assessment: InfrastructureAssessment;
  createdAt: string;
}

export interface SampleCase {
  id: string;
  title: string;
  structureLabel: string;
  location: string;
  notes: string;
  imageUrl: string;
  summary: string;
}
