import Logo from "./Logo";
import ApplyButton from "./ApplyButton";

/**
 * `bare` = no background of its own: rendered inside the black hero so header
 * and hero are one continuous surface (one grain layer, no seam, and the
 * logo's blend mode sees the hero's black). role="banner" keeps the landmark.
 */
export default function Header({
  showCta = true,
  bare = false,
  ctaTo = "page",
  light = false,
  ctaLabel = "Install the system",
}: {
  showCta?: boolean;
  bare?: boolean;
  /** "section" on landing pages, where the form is embedded on the page. */
  ctaTo?: "page" | "section";
  /** Black logo and button, for the white hero. */
  light?: boolean;
  ctaLabel?: string;
}) {
  return (
    <header role="banner" className={bare ? (light ? "text-ink" : "text-paper") : "grain bg-ink text-paper"}>
      {/* Logo centered; the button sits in the right-hand column. */}
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-5 sm:h-20 sm:px-8">
        <span aria-hidden="true" />
        <Logo priority onLight={light} />
        {/* Hidden on phones: the label is too long beside the centered logo,
            and phones already get the hero button and the sticky bottom bar. */}
        <div className="hidden justify-end sm:flex">
          {showCta && (
            <ApplyButton variant={light ? "dark" : "light"} size="small" to={ctaTo}>
              {ctaLabel}
            </ApplyButton>
          )}
        </div>
      </div>
    </header>
  );
}
