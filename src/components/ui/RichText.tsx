import type { ContentBlock } from "@/lib/types";

type Props = {
  blocks: ContentBlock[];
};

export function RichText({ blocks }: Props) {
  return (
    <div className="flex flex-col gap-4 [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-text [&_code]:rounded [&_code]:bg-surface-2 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.9em] [&_em]:italic [&_strong]:font-semibold [&_strong]:text-text">
      {blocks.map((block, i) =>
        block.type === "p" ? (
          <p
            key={i}
            className="text-base leading-relaxed text-pretty"
            dangerouslySetInnerHTML={{ __html: block.text }}
          />
        ) : (
          <ul key={i} className="flex flex-col gap-2">
            {block.items.map((item, j) => (
              <li key={j} className="flex gap-2.5 text-base leading-relaxed text-pretty">
                <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-border-strong" />
                <span dangerouslySetInnerHTML={{ __html: item }} />
              </li>
            ))}
          </ul>
        ),
      )}
    </div>
  );
}
