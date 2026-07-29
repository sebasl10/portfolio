import { getTech } from "@/lib/tech";
import { stack } from "@/data/stack";
import type { TechSlug } from "@/lib/types";

/**
 * Skills gets real room: large brand-coloured logos on their own tiles, four
 * category rows separated by hairlines rather than boxed into cards.
 */
export function Skills() {
  return (
    <div className="flex flex-col divide-y divide-border">
      {stack.map((category) => (
        <section key={category.name} className="grid gap-5 py-8 first:pt-0 last:pb-0 md:grid-cols-[10rem_1fr] md:gap-8">
          <h3 className="font-display text-xl font-semibold tracking-tight md:pt-1">
            {category.name}
          </h3>
          {/* A fixed grid rather than flex-wrap: eight columns fits the whole
              Languages row on desktop, and the columns line up across every
              category instead of each one wrapping at its own point. */}
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
            {category.items.map((slug) => (
              <li key={slug}>
                <TechTile slug={slug} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function TechTile({ slug }: { slug: TechSlug }) {
  const { label, Icon, color, selfColored } = getTech(slug);

  return (
    <div className="group flex h-full flex-col items-center justify-center gap-2.5 rounded-xl border border-border bg-surface px-2 py-4 transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-border-strong">
      <Icon
        aria-hidden
        className="size-9 shrink-0 sm:size-10"
        color={selfColored ? undefined : color}
      />
      <span className="text-center font-mono text-[0.6875rem] leading-tight text-muted transition-colors duration-200 group-hover:text-text">
        {label}
      </span>
    </div>
  );
}
