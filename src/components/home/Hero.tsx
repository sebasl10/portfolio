import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuFileText, LuLinkedin } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { EmailActions } from "@/components/ui/EmailActions";
import { profile } from "@/data/profile";

const links = [
  { label: "GitHub", href: profile.githubUrl, Icon: SiGithub },
  { label: "LinkedIn", href: profile.linkedinUrl, Icon: LuLinkedin },
  { label: "Résumé", href: profile.resumeUrl, Icon: LuFileText },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-name" className="flex flex-col gap-10">
      {/* Portrait and role on the left, name and description on the right.
          Stacks to a single column below md. */}
      <div className="grid gap-8 md:grid-cols-[minmax(15rem,18rem)_1fr] md:gap-12">
        <div className="flex flex-col gap-5">
          {/* Capped on mobile so the portrait does not run the full bleed and
              push everything else below the fold. */}
          <div className="relative aspect-square w-full max-w-[16rem] overflow-hidden rounded-2xl border border-border bg-surface md:max-w-none">
            <Image
              src={profile.avatar}
              alt={profile.avatarAlt}
              fill
              sizes="(min-width: 768px) 18rem, 16rem"
              priority
              className="object-cover"
            />
          </div>
          <p className="font-mono text-lg font-semibold tracking-tight text-accent sm:text-xl lg:text-xl">
            {profile.role}
          </p>
        </div>

        <div className="flex flex-col gap-6 md:pt-2">
          <h1
            id="hero-name"
            className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted text-pretty sm:text-lg">
            {profile.introGreeting}
            <br />
            {profile.intro}
          </p>
        </div>
      </div>

      {/* Contact row: profile links, the email block, then the About CTA. */}
      <div className="flex flex-wrap items-center gap-3 border-t border-border pt-8">
        {links.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 font-mono text-xs transition-colors duration-200 hover:border-accent sm:text-sm"
          >
            <Icon aria-hidden className="size-4 text-accent" />
            {label}
          </a>
        ))}

        <EmailActions email={profile.email} />

        <Link
          href="/about"
          className="group ml-auto inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-mono text-xs font-medium text-accent-ink transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm"
        >
          More about me
          <LuArrowRight
            aria-hidden
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}
