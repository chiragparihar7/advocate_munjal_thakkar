/**
 * Structured long-form content, shared by legal articles and policy pages.
 * Content is plain data; rendering lives in components/content.
 */

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; style: "bulleted" | "numbered"; items: string[] }
  | { type: "note"; title: string; text: string }
  | { type: "quote"; text: string }
  | {
      type: "table";
      caption: string;
      headers: string[];
      rows: string[][];
    };

export interface ContentSection {
  /** Used as the heading id and table-of-contents anchor. Must be unique per page. */
  id: string;
  heading: string;
  blocks: ContentBlock[];
}

/** Counts the words in a set of sections (used for reading-time estimates). */
export function countWords(sections: ContentSection[], extra: string[] = []): number {
  const texts: string[] = [...extra];
  for (const section of sections) {
    texts.push(section.heading);
    for (const block of section.blocks) {
      switch (block.type) {
        case "list":
          texts.push(...block.items);
          break;
        case "table":
          texts.push(block.caption, ...block.headers, ...block.rows.flat());
          break;
        case "note":
          texts.push(block.title, block.text);
          break;
        default:
          texts.push(block.text);
      }
    }
  }
  return texts.join(" ").split(/\s+/).filter(Boolean).length;
}
