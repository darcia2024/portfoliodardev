"use client";

/** Opens the browser's print dialog, where "Save as PDF" turns the page into a file. */
export function PrintButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      {label}
    </button>
  );
}
