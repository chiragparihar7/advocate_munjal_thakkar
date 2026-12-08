"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { Scale } from "lucide-react";
import { site } from "@/data/site";

const STORAGE_KEY = "disclaimer-accepted";
const CHANGE_EVENT = "disclaimer-change";

function subscribe(onChange: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function hasAccepted(): boolean {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

/**
 * Bar Council of India disclaimer, shown once per browser session before
 * the visitor continues. It renders nothing on the server, which avoids
 * hydration mismatches, and uses a native <dialog> for focus management.
 */
export default function DisclaimerDialog() {
  const accepted = useSyncExternalStore(subscribe, hasAccepted, () => true);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!accepted && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [accepted]);

  if (accepted) return null;

  const accept = () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Storage may be unavailable (private mode); the dialog still closes.
    }
    dialogRef.current?.close();
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="disclaimer-title"
      aria-describedby="disclaimer-body"
      onCancel={(event) => event.preventDefault()}
      className="m-auto w-[min(100%-32px,620px)] max-w-none bg-white p-0 text-ink shadow-lift backdrop:bg-navy-deep/80 backdrop:backdrop-blur-sm"
    >
      <div className="h-1 bg-gold" aria-hidden="true" />
      <div className="max-h-[80vh] overflow-y-auto p-7 md:p-10">
        <div className="flex items-center gap-3 text-gold-deep">
          <Scale size={22} strokeWidth={1.5} aria-hidden="true" />
          <span className="text-[12px] font-semibold uppercase tracking-eyebrow">Before you continue</span>
        </div>
        <h2 id="disclaimer-title" className="mt-5 font-heading text-[1.9rem] text-navy">
          {site.disclaimer.title}
        </h2>
        <div id="disclaimer-body" className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted">
          {site.disclaimer.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={accept}
            autoFocus
            className="inline-flex h-12 items-center justify-center rounded-[2px] bg-navy px-8 text-[15px] font-medium text-white transition-colors hover:bg-navy-light"
          >
            I Understand and Agree
          </button>
        </div>
      </div>
    </dialog>
  );
}
