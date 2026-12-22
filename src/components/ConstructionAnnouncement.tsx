import { useLayoutEffect, useRef, useState } from "react";

const dismissalKey = "silent-horde:construction-dismissed";

export function ConstructionAnnouncement() {
  const announcementRef = useRef<HTMLElement>(null);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem(dismissalKey) === "true";
    } catch {
      return false;
    }
  });

  useLayoutEffect(() => {
    const announcement = announcementRef.current;
    const layout = announcement?.parentElement;
    if (!announcement || !layout) return;

    const updateHeight = () => {
      layout.style.setProperty("--announcement-height", `${announcement.getBoundingClientRect().height}px`);
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(announcement, { box: "border-box" });

    return () => {
      observer.disconnect();
      layout.style.removeProperty("--announcement-height");
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <aside ref={announcementRef} aria-label="Site announcement" className="horde-announcement z-50 border-b">
      <div className="horde-shell flex min-h-10 items-center justify-between gap-2 py-1.5">
        <p className="flex min-w-0 items-start gap-2 text-sm leading-snug">
          <span aria-hidden="true" className="shrink-0 text-[var(--announcement-gold)]">⚠</span>
          <span><strong>Under Construction</strong> — This site is actively being updated. Some features, pages, and content are still in progress.</span>
        </p>
        <button
          type="button"
          aria-label="Dismiss announcement"
          className="horde-announcement-dismiss grid size-8 shrink-0 place-items-center rounded text-xl leading-none transition-colors"
          onClick={() => {
            setDismissed(true);
            try {
              window.sessionStorage.setItem(dismissalKey, "true");
            } catch {
              return;
            }
          }}
        >
          ×
        </button>
      </div>
    </aside>
  );
}
