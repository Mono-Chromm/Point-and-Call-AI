import React, { useRef, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  Camera,
  ImagePlus,
  Loader2,
  MapPin,
  SearchCheck,
  Trash2,
  Upload,
  X,
} from "lucide-react";

interface UploadPanelProps {
  previewUrl: string | null;
  fileName: string | null;
  fileSizeBytes: number | null;
  location: string;
  notes: string;
  validationError: string | null;
  isAnalyzing: boolean;
  hasStreamChunks: boolean;
  onSelectFile: (file: File) => void;
  onClearImage: () => void;
  onDismissValidation: () => void;
  onLocationChange: (value: string) => void;
  onNotesChange: (value: string) => void;
  onAnalyze: () => void;
}

const CEBU_LANDMARKS = [
  "Osmeña Blvd, Cebu City",
  "Colon Street, Cebu City",
  "IT Park, Lahug, Cebu City",
  "Fuente Osmeña Circle",
];

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function UploadPanel({
  previewUrl,
  fileName,
  fileSizeBytes,
  location,
  notes,
  validationError,
  isAnalyzing,
  hasStreamChunks,
  onSelectFile,
  onClearImage,
  onDismissValidation,
  onLocationChange,
  onNotesChange,
  onAnalyze,
}: UploadPanelProps) {
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onSelectFile(file);
    }
    event.target.value = "";
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onSelectFile(file);
    }
  };

  return (
    <section
      aria-label="Upload infrastructure photo"
      className="rounded-2xl border border-[#D8E3D6] bg-white p-5 sm:p-6"
    >
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="font-display text-lg font-semibold text-[#14231A]">
          1. Capture or Upload Damage Photo
        </h2>
        <span className="text-xs text-[#55695D] whitespace-nowrap">
          JPG, PNG, WEBP · Max 10 MB
        </span>
      </div>

      {/* Hidden inputs: one with capture="environment" for mobile camera, one standard for gallery/desktop */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        capture="environment"
        onChange={handleFileInputChange}
        className="sr-only"
        aria-label="Take a photo with your camera"
      />
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileInputChange}
        className="sr-only"
        aria-label="Choose a photo from your device gallery"
      />

      {validationError && (
        <div
          role="alert"
          className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
            <p className="leading-relaxed">{validationError}</p>
          </div>
          <button
            type="button"
            onClick={onDismissValidation}
            aria-label="Dismiss validation alert"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-rose-700 hover:bg-rose-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {!previewUrl ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${
            isDragging
              ? "border-sky-500 bg-sky-50/70"
              : "border-[#C6D6C4] bg-[#F8FAF7] hover:border-emerald-600/60"
          }`}
        >
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
            <Camera className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold text-[#14231A]">
            Drop an infrastructure photo here, or use your camera
          </p>
          <p className="mt-1 text-xs text-[#55695D]">
            Works best in daylight with the cracked road, sidewalk, wall, or bridge clearly visible.
          </p>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              <span>Take Photo</span>
            </button>
            <button
              type="button"
              onClick={() => galleryInputRef.current?.click()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#C8D7C6] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E3327] transition-colors hover:bg-[#EFF5EE] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <ImagePlus className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <span>Choose from Gallery</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#D8E3D6] bg-[#F8FAF7]">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9EFE7]">
            <img
              src={previewUrl}
              alt="Selected infrastructure damage preview"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D8E3D6] bg-white px-4 py-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[#14231A]">
                {fileName || "Infrastructure photo"}
              </p>
              {fileSizeBytes !== null && (
                <p className="text-xs text-[#55695D] tabular-nums">
                  {formatFileSize(fileSizeBytes)} · Ready for inspection
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => galleryInputRef.current?.click()}
                disabled={isAnalyzing}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D8E3D6] bg-white px-3 py-1.5 text-xs font-semibold text-[#1E3327] hover:bg-[#F3F7F2] disabled:opacity-50 whitespace-nowrap cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                <span>Replace</span>
              </button>
              <button
                type="button"
                onClick={onClearImage}
                disabled={isAnalyzing}
                aria-label="Remove selected image"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100 disabled:opacity-50 whitespace-nowrap cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Location & Context Inputs */}
      <div className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="location-input"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#14231A]"
          >
            <MapPin className="h-4 w-4 text-sky-700" aria-hidden="true" />
            <span>Location / landmark</span>
          </label>
          <input
            id="location-input"
            type="text"
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            maxLength={200}
            placeholder="e.g., Osmeña Blvd corner Colon St, Cebu City"
            className="min-h-[44px] w-full rounded-xl border border-[#C8D7C6] bg-white px-3.5 py-2.5 text-sm text-[#14231A] placeholder:text-[#788A7E] focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
          />
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#55695D]">
            <span>Quick Cebu landmarks:</span>
            {CEBU_LANDMARKS.map((landmark, index) => (
              <React.Fragment key={landmark}>
                <button
                  type="button"
                  onClick={() => onLocationChange(landmark)}
                  className="text-sky-700 hover:text-sky-900 hover:underline underline-offset-2 cursor-pointer"
                >
                  {landmark.replace(", Cebu City", "")}
                </button>
                {index < CEBU_LANDMARKS.length - 1 && (
                  <span aria-hidden="true" className="text-[#A8B8AC]">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="details-input"
            className="mb-1.5 block text-sm font-semibold text-[#14231A]"
          >
            Details note <span className="font-normal text-[#55695D]">(optional)</span>
          </label>
          <textarea
            id="details-input"
            rows={3}
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            maxLength={1000}
            placeholder="Add context such as heavy foot traffic, school crossing nearby, water pooling, or recent storm impact..."
            className="w-full rounded-xl border border-[#C8D7C6] bg-white px-3.5 py-2.5 text-sm text-[#14231A] placeholder:text-[#788A7E] focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
          />
        </div>
      </div>

      {/* Single Primary Analyze CTA */}
      <div className="mt-6">
        <button
          type="button"
          onClick={onAnalyze}
          disabled={!previewUrl || isAnalyzing}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-[#B8C9B7] disabled:text-[#4E6054] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>{hasStreamChunks ? "Receiving Assessment..." : "Analyzing Photo..."}</span>
            </>
          ) : (
            <>
              <SearchCheck className="h-5 w-5" aria-hidden="true" />
              <span>Analyze</span>
            </>
          )}
        </button>

        <div
          role="note"
          className="mt-3 flex items-start gap-2.5 rounded-xl border border-amber-200/90 bg-amber-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-[#4A3B16]"
        >
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
            aria-hidden="true"
          />
          <p>
            AI scans can make mistakes. Results are a first opinion only—check with a civil
            engineer or local public works office before making repairs.
          </p>
        </div>
      </div>
    </section>
  );
}
