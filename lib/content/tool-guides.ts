// Page-specific content for each tool page, so every tool answers the
// questions people have about THAT tool instead of repeating a template.
// Entries live in tool-guides-image.ts and tool-guides-pdf.ts.

import type { QA } from "./tool-content";

export interface ToolGuide {
  /** 2-3 sentences: exactly what this tool does and its honest limits. */
  about: string;
  /** Situations people use this tool for. 3-5 items. */
  usedFor: string[];
  /** Practical tips for a good result with THIS tool. 4-5 items. */
  tips: string[];
  /** Questions specific to this tool (not privacy/price). 3-4 items. */
  faqs: QA[];
  /** Blog posts that go deeper (slugs from lib/content/blog.ts). 1-3 items. */
  guides: { slug: string; label: string }[];
}

export type ToolGuideMap = Record<string, ToolGuide>;
