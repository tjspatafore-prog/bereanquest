"use client";

import React, { useState } from "react";
import { Download, Loader2 } from "lucide-react";

interface PdfDownloadButtonProps {
  href: string;
  label: string;
  loadingLabel?: string;
  fallbackFilename?: string;
  className?: string;
}

export function PdfDownloadButton({
  href,
  label,
  loadingLabel = "Building PDF...",
  fallbackFilename = "BereanQuest-Study.pdf",
  className = "btn-outline px-3.5 py-1.5 text-xs inline-flex items-center gap-1.5",
}: PdfDownloadButtonProps) {
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    setError(null);
    try {
      const res = await fetch(href);
      if (!res.ok) {
        throw new Error(`Download failed (${res.status})`);
      }
      const blob = await res.blob();
      const disposition = res.headers.get("Content-Disposition") ?? "";
      const match = disposition.match(/filename="?([^";]+)"?/i);
      const filename = match?.[1] || fallbackFilename;

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => window.URL.revokeObjectURL(url), 1500);
    } catch {
      setError("Could not generate PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleDownload}
        disabled={downloading}
        className={`${className} disabled:opacity-60`}
      >
        {downloading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
        ) : (
          <Download className="h-3.5 w-3.5 shrink-0" />
        )}
        <span>{downloading ? loadingLabel : label}</span>
      </button>
      {error && <span className="text-[11px] text-[var(--terracotta)]">{error}</span>}
    </span>
  );
}
