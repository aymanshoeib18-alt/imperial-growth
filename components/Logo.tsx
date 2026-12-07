import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";

/**
 * White wordmark on black. Swap /public/logo.png to change it.
 * mix-blend-lighten drops the file's black background into whatever black it sits on.
 */
export default function Logo({
  priority = false,
  onLight = false,
}: {
  priority?: boolean;
  /** On white: invert to black; brightness pushes the grey box to pure white, multiply drops it. */
  onLight?: boolean;
}) {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
    >
      <Image
        src={logo}
        alt="Imperial Growth"
        priority={priority}
        sizes="160px"
        className={`h-6 w-auto sm:h-8 ${onLight ? "invert brightness-110 contrast-125 mix-blend-multiply" : "mix-blend-lighten"}`}
      />
    </Link>
  );
}
