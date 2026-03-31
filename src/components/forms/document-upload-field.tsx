"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  PiUpload,
  PiTrash,
  PiSpinner,
  PiCheckCircle,
  PiWarningCircle,
} from "react-icons/pi";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface UploadedFile {
  file_id: string;
  url: string;
  original_name: string;
}

interface DocumentUploadFieldProps {
  /** Field label */
  label: string;
  /** Helper text below the label */
  hint?: string;
  /** Whether the field is required */
  required?: boolean;
  /** Accepted MIME types (default: images + PDF) */
  accept?: string;
  /** Max file size in bytes (default: 10MB) */
  maxSize?: number;
  /** Currently uploaded file */
  value?: UploadedFile | null;
  /** Called when a file is uploaded successfully */
  onUploaded: (file: UploadedFile) => void;
  /** Called when the file is removed */
  onRemove: () => void;
  /** Upload function — receives FormData, returns file data */
  uploadFn: (formData: FormData) => Promise<{
    success: boolean;
    data?: { file_id: string; url: string; original_name: string };
    message?: string;
  }>;
  /** Error message to display */
  error?: string;
  /** Translation strings */
  t: {
    dropzone: string;
    uploading: string;
    uploadError: string;
    fileTooLarge: string;
    invalidType: string;
    remove: string;
  };
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function DocumentUploadField({
  label,
  hint,
  required,
  accept = "image/*,.pdf",
  maxSize = 10 * 1024 * 1024,
  value,
  onUploaded,
  onRemove,
  uploadFn,
  error,
  t,
}: DocumentUploadFieldProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (file: File) => {
      setUploadError(null);

      // Validate size
      if (file.size > maxSize) {
        setUploadError(t.fileTooLarge);
        return;
      }

      // Validate type
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/heic",
        "image/heif",
        "application/pdf",
      ];
      if (!allowedTypes.includes(file.type)) {
        setUploadError(t.invalidType);
        return;
      }

      setIsUploading(true);
      try {
        const formData = new FormData();
        formData.append("file", file);

        const result = await uploadFn(formData);

        if (result.success && result.data) {
          onUploaded(result.data);
        } else {
          setUploadError(result.message || t.uploadError);
        }
      } catch {
        setUploadError(t.uploadError);
      } finally {
        setIsUploading(false);
      }
    },
    [maxSize, uploadFn, onUploaded, t]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    // Reset so the same file can be re-selected
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleRemove = () => {
    onRemove();
    setUploadError(null);
  };

  const displayError = error || uploadError;

  return (
    <div className="space-y-1.5">
      <Label>
        {label}
        {required && <span className="text-destructive"> *</span>}
      </Label>
      {hint && (
        <p className="text-xs text-muted-foreground">{hint}</p>
      )}

      <AnimatePresence mode="wait">
        {value ? (
          /* ---- Uploaded file preview ---- */
          <motion.div
            key="preview"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="flex items-center gap-3 rounded-lg border border-primary/30 bg-primary/5 p-3"
          >
            <PiCheckCircle className="size-5 shrink-0 text-primary" />
            <span className="min-w-0 flex-1 truncate text-sm text-foreground">
              {value.original_name}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleRemove}
              className="shrink-0 text-muted-foreground hover:text-destructive"
            >
              <PiTrash className="size-4" />
              <span className="sr-only">{t.remove}</span>
            </Button>
          </motion.div>
        ) : (
          /* ---- Dropzone ---- */
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
          >
            <div
              role="button"
              tabIndex={0}
              aria-label={`${label} — ${t.dropzone}`}
              aria-busy={isUploading}
              onClick={() => !isUploading && inputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  if (!isUploading) inputRef.current?.click();
                }
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={cn(
                "flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed p-4 transition-colors",
                isDragging
                  ? "border-primary bg-primary/5"
                  : "border-muted-foreground/20 bg-muted/30 hover:border-primary/30 hover:bg-muted/50",
                isUploading && "pointer-events-none opacity-60",
                displayError && "border-destructive/40"
              )}
            >
              {isUploading ? (
                <>
                  <PiSpinner className="size-5 animate-spin text-primary" />
                  <span className="text-xs text-muted-foreground">
                    {t.uploading}
                  </span>
                </>
              ) : (
                <>
                  <PiUpload className="size-5 text-muted-foreground/50" />
                  <span className="text-xs text-muted-foreground">
                    {t.dropzone}
                  </span>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {displayError && (
        <div role="alert" aria-live="polite" className="flex items-center gap-1.5 text-xs text-destructive">
          <PiWarningCircle className="size-3.5 shrink-0" />
          {displayError}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleInputChange}
        className="hidden"
      />
    </div>
  );
}
