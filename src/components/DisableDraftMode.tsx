"use client";

import { useDraftModeEnvironment } from "next-sanity/hooks";

export function DisableDraftMode() {
  const environment = useDraftModeEnvironment();

  // Only show the disable draft mode button when outside of Presentation Tool
  if (environment !== "live" && environment !== "unknown") {
    return null;
  }

  return (
    <a
      href="/api/draft-mode/disable"
      className="fixed bottom-4 left-4 z-50 rounded-full bg-white text-black border border-black/15 shadow-sm px-4 py-2 text-sm font-medium hover:opacity-85 transition-opacity duration-200 focus-dashed"
    >
      Disable Draft Mode
    </a>
  );
}
