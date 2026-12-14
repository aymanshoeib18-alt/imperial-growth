"use client";

import { useEffect, useState } from "react";
import ApplyButton from "./ApplyButton";

/**
 * Mobile-only bottom bar. Appears once the hero has scrolled out of view,
 * and hides again while the embedded form or the final CTA band is on screen.
 * Tapping it scrolls to the form on the page.
 */
export default function StickyCta({
  heroId,
  endId,
  formId,
  label,
}: {
  heroId: string;
  endId: string;
  formId?: string;
  /** Button text; defaults to ApplyButton's own label. */
  label?: string;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    if (!hero || !("IntersectionObserver" in window)) return;
    const watched = [hero, document.getElementById(endId), formId ? document.getElementById(formId) : null].filter(
      (el): el is HTMLElement => el !== null,
    );
    const visible = new Map<Element, boolean>(watched.map((el) => [el, el === hero]));
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) visible.set(e.target, e.isIntersecting);
      setShow(![...visible.values()].some(Boolean));
    });
    for (const el of watched) io.observe(el);
    return () => io.disconnect();
  }, [heroId, endId, formId]);

  return (
    <div
      data-show={show}
      aria-hidden={!show}
      inert={!show}
      className="sticky-cta fixed inset-x-0 bottom-0 z-40 border-t border-line-dark bg-ink/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden"
    >
      <ApplyButton variant="light" className="h-12! w-full" to={formId ? "section" : "page"}>
        {label}
      </ApplyButton>
    </div>
  );
}
