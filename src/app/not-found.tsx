import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start gap-6 px-4 py-24 sm:px-6 sm:py-32">
      <span className="font-mono text-sm text-accent">404</span>
      <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        This page doesn&rsquo;t exist
      </h1>
      <p className="text-base leading-relaxed text-muted text-pretty">
        The link may be out of date, or the page may have moved. The work is all still here.
      </p>
      <Link
        href="/"
        className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-mono text-sm font-medium text-accent-ink transition-transform duration-200 hover:-translate-y-0.5"
      >
        <LuArrowLeft
          aria-hidden
          className="size-4 transition-transform duration-200 group-hover:-translate-x-1"
        />
        Back home
      </Link>
    </div>
  );
}
