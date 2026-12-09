import type { ContentBlock, ContentSection } from "@/data/rich-content";
import { cn } from "@/lib/cn";

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p className="text-[17px] leading-[1.85] text-ink/90">{block.text}</p>;

    case "subheading":
      return <h3 className="pt-3 font-heading text-[1.3rem] leading-snug text-navy">{block.text}</h3>;

    case "list": {
      const ListTag = block.style === "numbered" ? "ol" : "ul";
      return (
        <ListTag
          className={cn(
            "space-y-3 pl-6 text-[17px] leading-[1.75] text-ink/90",
            block.style === "numbered"
              ? "list-decimal marker:font-heading marker:text-gold-deep"
              : "list-none [&>li]:relative [&>li]:before:absolute [&>li]:before:-left-5 [&>li]:before:top-[0.7em] [&>li]:before:h-1.5 [&>li]:before:w-1.5 [&>li]:before:rotate-45 [&>li]:before:bg-gold [&>li]:before:content-['']",
          )}
        >
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              {item}
            </li>
          ))}
        </ListTag>
      );
    }

    case "note":
      return (
        <aside className="border-l-2 border-gold bg-ivory px-6 py-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-deep">{block.title}</p>
          <p className="mt-2 text-[16px] leading-[1.75] text-ink/90">{block.text}</p>
        </aside>
      );

    case "quote":
      return (
        <blockquote className="border-l border-navy/30 pl-6 font-heading text-[1.25rem] italic leading-[1.6] text-navy">
          {block.text}
        </blockquote>
      );

    case "table":
      return (
        <figure className="-mx-4 sm:mx-0">
          <div className="overflow-x-auto px-4 sm:px-0" tabIndex={0} role="region" aria-label={block.caption}>
            <table className="w-full min-w-[560px] border-collapse text-left text-[15px] leading-relaxed">
              <caption className="pb-3 text-left text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
                {block.caption}
              </caption>
              <thead>
                <tr className="border-y border-navy/80">
                  {block.headers.map((header) => (
                    <th key={header} scope="col" className="px-3 py-3 font-heading text-[15px] font-medium text-navy first:pl-0">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row.join("|")} className="border-b border-line align-top">
                    {row.map((cell, index) =>
                      index === 0 ? (
                        <th key={cell} scope="row" className="px-3 py-3.5 pl-0 font-medium text-ink">
                          {cell}
                        </th>
                      ) : (
                        <td key={cell} className="px-3 py-3.5 text-ink/85">
                          {cell}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      );
  }
}

interface ContentSectionsProps {
  sections: ContentSection[];
  className?: string;
}

/** Renders structured sections with anchorable H2 headings. */
export default function ContentSections({ sections, className }: ContentSectionsProps) {
  return (
    <div className={cn("space-y-14", className)}>
      {sections.map((section) => (
        <section key={section.id} aria-labelledby={section.id}>
          <h2
            id={section.id}
            className="font-heading text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.2] text-navy"
          >
            {section.heading}
          </h2>
          <div className="mt-6 space-y-6">
            {section.blocks.map((block, index) => (
              <Block key={`${section.id}-${index}`} block={block} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
