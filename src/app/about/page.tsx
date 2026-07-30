import type { Metadata } from "next";
import Image from "next/image";
import { LuArrowUpRight, LuFileText, LuMapPin } from "react-icons/lu";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Timeline } from "@/components/ui/Timeline";
import { education, experience } from "@/data/experience";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: profile.tagline,
};

export default function AboutPage() {
  return (
    // max-w-3xl rather than the 5xl used on Home/Projects: this page is a
    // single text-heavy column (bio + timelines), not a wide grid. At 5xl the
    // header and bio (capped narrower for readability) looked stranded on the
    // left of a much wider box while the timelines stretched to fill it,
    // reading as off-center. One consistent measure fixes that.
    <div className="mx-auto flex max-w-3xl flex-col gap-20 px-5 py-12 sm:px-8 sm:py-20">
      {/* Portrait sits beside the name and short facts only — never beside the
          long bio, which used to leave a tall empty column under the photo.
          The paragraphs then run full width at a comfortable measure. */}
      <header className="flex flex-col gap-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          <Image
            src={profile.avatar}
            alt={profile.avatarAlt}
            width={200}
            height={200}
            priority
            className="size-32 shrink-0 rounded-2xl border border-border object-cover sm:size-40"
          />
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs tracking-[0.2em] text-accent">ABOUT</span>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {profile.name}
            </h1>
            <p className="font-mono text-sm text-muted">{profile.role}</p>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
              <LuMapPin aria-hidden className="size-3.5" />
              {profile.location}
            </span>
          </div>
        </div>

        {/* No max-width here anymore — the page container above already caps
            the whole column at the same measure. */}
        <div className="flex flex-col gap-4">
          {profile.bio.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-muted text-pretty">
              {paragraph}
            </p>
          ))}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-2 inline-flex w-fit items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 font-mono text-xs transition-colors duration-200 hover:border-accent sm:text-sm"
          >
            <LuFileText aria-hidden className="size-4 text-accent" />
            Read my résumé
            <LuArrowUpRight
              aria-hidden
              className="size-3.5 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </header>

      <section aria-labelledby="experience" className="flex flex-col gap-10">
        <SectionHeading number="01">
          <span id="experience">Experience</span>
        </SectionHeading>
        <Timeline entries={experience} />
      </section>

      <section aria-labelledby="education" className="flex flex-col gap-10">
        <SectionHeading number="02">
          <span id="education">Education</span>
        </SectionHeading>
        <Timeline entries={education} />
      </section>
    </div>
  );
}
