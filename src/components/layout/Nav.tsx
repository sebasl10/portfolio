"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-20 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        {/* whitespace-nowrap + a smaller mobile size: at 390px the desktop
            size wrapped onto two lines and collided with the links. */}
        <Link
          href="/"
          className="font-display whitespace-nowrap text-base font-semibold tracking-tight transition-colors duration-200 hover:text-accent sm:text-xl lg:text-2xl"
        >
          {profile.name}
          <span className="text-accent">.</span>
        </Link>

        <ul className="flex items-center gap-0.5 sm:gap-2">
          {links.map((link) => {
            // "/" must match exactly or it would light up on every route.
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-lg px-2 py-2 font-mono text-xs transition-colors duration-200 hover:text-text sm:px-3 sm:text-sm lg:px-4 lg:text-base ${
                    active ? "text-text" : "text-muted"
                  }`}
                >
                  {link.label}
                  {active ? (
                    <span
                      aria-hidden
                      className="absolute inset-x-2 -bottom-px h-px bg-accent sm:inset-x-3 lg:inset-x-4"
                    />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
