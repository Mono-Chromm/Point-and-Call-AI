import React, { useEffect, useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { UploadPanel } from "./components/UploadPanel";
import { AssessmentCards } from "./components/AssessmentCards";
import { SampleGallery } from "./components/SampleGallery";
import { RecentReportsSection } from "./components/RecentReportsSection";
import { TriageGuideSection } from "./components/TriageGuideSection";
import {
  InfrastructureAssessment,
  InspectionReport,
  PartialAssessment,
  SampleCase,
} from "./types/inspection";
import { extractPartialAssessment } from "./utils/partialJson";

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const STORAGE_KEY = "pointandcall_reports_v1";

function inferMimeType(file: File): string | null {
  if (ALLOWED_MIME_TYPES.has(file.type)) {
    return file.type;
  }
  const lower = file.name.toLowerCase();
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  return null;
}

function readBlobAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Could not read image data."));
      }
    };
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.readAsDataURL(blob);
  });
}

export function App() {
  const inspectRef = useRef<HTMLDivElement>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSizeBytes, setFileSizeBytes] = useState<number | null>(null);
  const [activeSampleId, setActiveSampleId] = useState<string | null>(null);

  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  const [validationError, setValidationError] = useState<string | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasStreamChunks, setHasStreamChunks] = useState(false);
  const [assessment, setAssessment] = useState<
    PartialAssessment | InfrastructureAssessment | null
  >(null);

  const [reports, setReports] = useState<InspectionReport[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const compact = reports.slice(0, 12).map((item) => ({
        id: item.id,
        location: item.location,
        notes: item.notes,
        assessment: item.assessment,
        createdAt: item.createdAt,
      }));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota issues
    }
  }, [reports]);

  const scrollToInspect = () => {
    inspectRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleReset = () => {
    setPreviewUrl(null);
    setImageBase64(null);
    setMimeType(null);
    setFileName(null);
    setFileSizeBytes(null);
    setActiveSampleId(null);
    setLocation("");
    setNotes("");
    setValidationError(null);
    setAnalysisError(null);
    setAssessment(null);
    scrollToInspect();
  };

  const handleSelectFile = async (file: File) => {
    setValidationError(null);
    setAnalysisError(null);

    const detectedMime = inferMimeType(file);
    if (!detectedMime) {
      setValidationError(
        `Unsupported file format (${file.name}). Please choose a JPG, PNG, or WEBP image.`
      );
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
      setValidationError(
        `This photo is ${sizeMb} MB, which exceeds the 10 MB limit. Please upload a smaller JPG, PNG, or WEBP image.`
      );
      return;
    }

    try {
      const dataUrl = await readBlobAsDataUrl(file);
      const base64 = dataUrl.split(",")[1] ?? "";
      if (!base64) {
        setValidationError("Unable to read image contents. Please try another photo.");
        return;
      }

      setPreviewUrl(dataUrl);
      setImageBase64(base64);
      setMimeType(detectedMime);
      setFileName(file.name);
      setFileSizeBytes(file.size);
      setActiveSampleId(null);
      setAssessment(null);
    } catch {
      setValidationError("We could not load that image file. Please try another photo.");
    }
  };

  const handleSelectSample = async (sample: SampleCase) => {
    setValidationError(null);
    setAnalysisError(null);

    try {
      const response = await fetch(sample.imageUrl);
      if (!response.ok) {
        throw new Error("Sample photo unavailable");
      }
      const blob = await response.blob();
      const dataUrl = await readBlobAsDataUrl(blob);
      const base64 = dataUrl.split(",")[1] ?? "";

      setPreviewUrl(sample.imageUrl);
      setImageBase64(base64);
      setMimeType(blob.type && ALLOWED_MIME_TYPES.has(blob.type) ? blob.type : "image/jpeg");
      setFileName(`${sample.id}.jpg`);
      setFileSizeBytes(blob.size);
      setLocation(sample.location);
      setNotes(sample.notes);
      setActiveSampleId(sample.id);
      setAssessment(null);
      scrollToInspect();
    } catch {
      setValidationError("Could not load the sample image. Please upload a photo from your device.");
    }
  };

  const handleClearImage = () => {
    setPreviewUrl(null);
    setImageBase64(null);
    setMimeType(null);
    setFileName(null);
    setFileSizeBytes(null);
    setActiveSampleId(null);
    setAssessment(null);
    setAnalysisError(null);
  };

  const handleAnalyze = async () => {
    if (!imageBase64 || !mimeType || isAnalyzing) {
      return;
    }

    setIsAnalyzing(true);
    setHasStreamChunks(false);
    setAnalysisError(null);
    setValidationError(null);
    setAssessment(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          location: location.trim(),
          notes: notes.trim(),
        }),
      });

      if (!response.ok) {
        let message = "Unable to complete the analysis right now. Please try again.";
        try {
          const errData = (await response.json()) as { error?: string };
          if (errData?.error) message = errData.error;
        } catch {
          // Use default friendly message
        }
        setAnalysisError(message);
        setIsAnalyzing(false);
        return;
      }

      if (!response.body) {
        setAnalysisError("Streaming response unavailable from server. Please try again.");
        setIsAnalyzing(false);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let sseBuffer = "";
      let accumulatedJson = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        sseBuffer += decoder.decode(value, { stream: true });
        const events = sseBuffer.split("\n\n");
        sseBuffer = events.pop() ?? "";

        for (const rawEvent of events) {
          const dataLines = rawEvent
            .split("\n")
            .filter((line) => line.startsWith("data:"))
            .map((line) => line.slice(5).trim());

          if (dataLines.length === 0) continue;

          try {
            const payload = JSON.parse(dataLines.join("\n")) as {
              type: "delta" | "done" | "error";
              delta?: string;
              assessment?: InfrastructureAssessment;
              message?: string;
            };

            if (payload.type === "delta" && payload.delta) {
              setHasStreamChunks(true);
              accumulatedJson += payload.delta;
              const partial = extractPartialAssessment(accumulatedJson);
              setAssessment(partial);
            } else if (payload.type === "done" && payload.assessment) {
              setAssessment(payload.assessment);
              const newReport: InspectionReport = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                location: location.trim() || "Location not specified",
                notes: notes.trim(),
                imagePreviewUrl: previewUrl ?? undefined,
                assessment: payload.assessment,
                createdAt: new Date().toISOString(),
              };
              setReports((prev) => [newReport, ...prev].slice(0, 12));
            } else if (payload.type === "error") {
              setAnalysisError(
                payload.message || "An error occurred during analysis. Please try again."
              );
            }
          } catch {
            // Ignore incomplete SSE fragment
          }
        }
      }
    } catch {
      setAnalysisError(
        "Network connection interrupted while analyzing the photo. Please check your connection and try again."
      );
    } finally {
      setIsAnalyzing(false);
      setHasStreamChunks(false);
    }
  };

  const handleSelectSavedReport = (report: InspectionReport) => {
    setAssessment(report.assessment);
    setLocation(report.location === "Location not specified" ? "" : report.location);
    setNotes(report.notes);
    setAnalysisError(null);
    setValidationError(null);
    if (report.imagePreviewUrl) {
      setPreviewUrl(report.imagePreviewUrl);
    }
    scrollToInspect();
  };

  return (
    <div className="min-h-screen bg-[#F6F8F5] text-[#14231A]">
      <Navbar onNewReport={handleReset} />

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 sm:py-10">
        {/* Hero Intro */}
        <section className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-800">
            SDG 9 Civic Infrastructure Triage · Starting in Cebu City, usable anywhere
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#14231A] text-balance sm:text-4xl lg:text-5xl">
            Point your camera at damage. Call it in.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#46594D] sm:text-lg">
            Snap a damaged road, sidewalk, retaining wall, or footbridge to get an instant
            AI-assisted defect assessment, urgency rating, and repair guidance.
          </p>
        </section>

        {/* Inspection Workbench */}
        <div
          id="inspect"
          ref={inspectRef}
          className="grid scroll-mt-20 grid-cols-1 items-start gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <UploadPanel
              previewUrl={previewUrl}
              fileName={fileName}
              fileSizeBytes={fileSizeBytes}
              location={location}
              notes={notes}
              validationError={validationError}
              isAnalyzing={isAnalyzing}
              hasStreamChunks={hasStreamChunks}
              onSelectFile={handleSelectFile}
              onClearImage={handleClearImage}
              onDismissValidation={() => setValidationError(null)}
              onLocationChange={setLocation}
              onNotesChange={setNotes}
              onAnalyze={handleAnalyze}
            />
          </div>

          <div className="lg:col-span-7">
            <AssessmentCards
              assessment={assessment}
              location={location}
              isAnalyzing={isAnalyzing}
              errorMessage={analysisError}
              onRetryPhoto={() => {
                setAnalysisError(null);
                scrollToInspect();
              }}
            />
          </div>
        </div>

        {/* Sample Cases */}
        <SampleGallery
          onSelectSample={handleSelectSample}
          activeSampleId={activeSampleId}
          isAnalyzing={isAnalyzing}
        />

        {/* Maintenance Triage Queue */}
        <RecentReportsSection
          reports={reports}
          onSelectReport={handleSelectSavedReport}
          onClearHistory={() => setReports([])}
        />

        {/* Urgency Triage Guide */}
        <TriageGuideSection />
      </main>

      <footer className="mt-12 border-t border-[#DCE6DA] bg-white/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-[#55695D] sm:px-6 md:flex-row md:items-center md:justify-between md:gap-6">
          <p className="font-medium text-[#1E3327] shrink-0">
            Point&amp;Call · AI Infrastructure Defect Assistant · SDG 9 Resilient Infrastructure
          </p>
          <p className="flex items-start gap-2 leading-relaxed text-[#46594D]">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <span>
              AI scans can make mistakes. Results are a first opinion only—check with a civil
              engineer or local public works office before making repairs.
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
