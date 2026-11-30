import { PartialAssessment, UrgencyLevel } from "../types/inspection";

const VALID_URGENCY = new Set<UrgencyLevel>(["Low", "Medium", "High", "Critical"]);

function unescapeJsonString(raw: string): string {
  return raw
    .replace(/\\n/g, "\n")
    .replace(/\\r/g, "\r")
    .replace(/\\t/g, "\t")
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, "\\");
}

function extractStringField(buffer: string, key: string): string | undefined {
  const keyPattern = new RegExp(`"${key}"\\s*:\\s*"`, "m");
  const match = keyPattern.exec(buffer);
  if (!match) return undefined;

  let i = match.index + match[0].length;
  let result = "";
  let escaped = false;

  while (i < buffer.length) {
    const ch = buffer[i];
    if (escaped) {
      result += "\\" + ch;
      escaped = false;
    } else if (ch === "\\") {
      escaped = true;
    } else if (ch === '"') {
      return unescapeJsonString(result);
    } else {
      result += ch;
    }
    i += 1;
  }

  // Return partial string while streaming
  return unescapeJsonString(result);
}

function extractIntegerField(buffer: string, key: string): number | undefined {
  const pattern = new RegExp(`"${key}"\\s*:\\s*(\\d+)(?=[,\\s}])`, "m");
  const match = pattern.exec(buffer);
  if (!match) return undefined;
  const parsed = Number.parseInt(match[1], 10);
  if (!Number.isFinite(parsed)) return undefined;
  return Math.max(0, Math.min(100, parsed));
}

function extractStringArrayField(buffer: string, key: string): string[] | undefined {
  const keyPattern = new RegExp(`"${key}"\\s*:\\s*\\[`, "m");
  const match = keyPattern.exec(buffer);
  if (!match) return undefined;

  const items: string[] = [];
  let i = match.index + match[0].length;
  let inString = false;
  let escaped = false;
  let current = "";

  while (i < buffer.length) {
    const ch = buffer[i];
    if (!inString) {
      if (ch === '"') {
        inString = true;
        current = "";
      } else if (ch === "]") {
        break;
      }
    } else {
      if (escaped) {
        current += "\\" + ch;
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        const cleaned = unescapeJsonString(current).trim();
        if (cleaned) items.push(cleaned);
        inString = false;
      } else {
        current += ch;
      }
    }
    i += 1;
  }

  if (inString && current.trim()) {
    items.push(unescapeJsonString(current));
  }

  return items.length > 0 ? items : undefined;
}

export function extractPartialAssessment(buffer: string): PartialAssessment {
  const trimmed = buffer.trim();
  if (!trimmed) return {};

  try {
    const full = JSON.parse(trimmed) as PartialAssessment;
    return full;
  } catch {
    const partial: PartialAssessment = {};

    const defectType = extractStringField(trimmed, "defect_type");
    if (defectType) partial.defect_type = defectType;

    const structureType = extractStringField(trimmed, "structure_type");
    if (structureType) partial.structure_type = structureType;

    const urgencyRaw = extractStringField(trimmed, "urgency_level");
    if (urgencyRaw && VALID_URGENCY.has(urgencyRaw as UrgencyLevel)) {
      partial.urgency_level = urgencyRaw as UrgencyLevel;
    }

    const confidence = extractIntegerField(trimmed, "confidence_score");
    if (confidence !== undefined) partial.confidence_score = confidence;

    const actions = extractStringArrayField(trimmed, "recommended_actions");
    if (actions) partial.recommended_actions = actions;

    const repair = extractStringField(trimmed, "suggested_repair_approach");
    if (repair) partial.suggested_repair_approach = repair;

    const eco = extractStringArrayField(trimmed, "eco_friendly_materials");
    if (eco) partial.eco_friendly_materials = eco;

    const disclaimer = extractStringField(trimmed, "disclaimer");
    if (disclaimer) partial.disclaimer = disclaimer;

    return partial;
  }
}
