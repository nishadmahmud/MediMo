import React from "react";

export function PixelCross({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 8 8"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="1" width="2" height="6" fill="currentColor" />
      <rect x="1" y="3" width="6" height="2" fill="currentColor" />
    </svg>
  );
}

export function ScanCorners({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4" />
    </svg>
  );
}
