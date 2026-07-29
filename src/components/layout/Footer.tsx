import { LuFileText, LuLinkedin } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { EmailActions } from "@/components/ui/EmailActions";
import { profile } from "@/data/profile";

const items = [
  { label: "GitHub", href: profile.githubUrl, Icon: SiGithub },
  { label: "LinkedIn", href: profile.linkedinUrl, Icon: LuLinkedin },
  { label: "Résumé", href: profile.resumeUrl, Icon: LuFileText },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3">
          <p className="font-display text-base font-medium">Let&rsquo;s build something.</p>
          <EmailActions email={profile.email} size="sm" />
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <ul className="flex items-center gap-2">
            {items.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors duration-200 hover:border-accent hover:text-text"
                >
                  <Icon aria-hidden className="size-4" />
                </a>
              </li>
            ))}
          </ul>
          <p className="font-mono text-xs text-muted">
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
