// Generates the AI-search-optimized prose for each tool page: a direct
// first-sentence answer, HowTo steps, and an FAQ block (with privacy Q&As).

import type { Tool } from "./tools";
import type { LandingPage } from "./seo-map";
import { LANDING_PAGES } from "./seo-map";
import { IMAGE_SIZE_GUIDES, PDF_SIZE_GUIDES, sharpDimensions } from "./size-guides";
import type { ToolGuide } from "./tool-guides";
import { IMAGE_TOOL_GUIDES } from "./tool-guides-image";
import { PDF_TOOL_GUIDES } from "./tool-guides-pdf";
import { PDF_TOOL_GUIDES_2 } from "./tool-guides-pdf2";

const TOOL_GUIDES: Record<string, ToolGuide> = {
  ...IMAGE_TOOL_GUIDES,
  ...PDF_TOOL_GUIDES,
  ...PDF_TOOL_GUIDES_2,
};

export interface QA {
  q: string;
  a: string;
}
export interface Step {
  name: string;
  text: string;
}
export interface Link {
  href: string;
  label: string;
}
/** Page-specific guidance shown under the steps (exact-size pages). */
export interface Guide {
  title: string;
  about?: string;
  usedForTitle: string;
  usedFor: string[];
  tips: string[];
  dims?: { landscape: string; portrait: string };
  guides: Link[];
  otherSizes: Link[];
}
export interface ToolContent {
  answer: string;
  steps: Step[];
  faqs: QA[];
  guide?: Guide;
}

const PRIVACY_FAQS: QA[] = [
  {
    q: "Are my files uploaded to a server?",
    a: "No. Everything runs locally in your browser - your files never leave your device. You can confirm this by opening your browser's Network tab while you use the tool.",
  },
  {
    q: "Is it free? Do I need to sign up?",
    a: "It's completely free with no signup, no email, and no limits. Because the work happens on your own device, there's no server cost and nothing to charge for.",
  },
];

function imageSteps(verb: string): Step[] {
  return [
    { name: "Add your image", text: "Drag a file in, paste it, or click to browse. You can batch multiple at once." },
    { name: "Choose your settings", text: `Pick a target size or format, then ShrinkTo ${verb} instantly in your browser.` },
    { name: "Download", text: "Save the result, or download the whole batch as a ZIP." },
  ];
}

function pdfSteps(verb: string): Step[] {
  return [
    { name: "Add your PDF", text: "Drag a file in or click to browse - it stays on your device." },
    { name: "Set options", text: `Adjust the options if you like, then ShrinkTo ${verb} right in your browser.` },
    { name: "Download", text: "Save your finished file. Nothing was ever uploaded." },
  ];
}

// Tools whose flow isn't "pick a size, download" get their own steps + FAQs.
const OVERRIDES: Record<string, Partial<ToolContent>> = {
  "increase-image-size-in-kb": {
    answer:
      "To increase an image's size in KB, drop it below and pick the size you need (for example 50 KB) - ShrinkTo saves it at top quality and adds invisible padding until it reaches that size, so the picture looks exactly the same.",
    steps: [
      { name: "Add your photo", text: "Drop a JPG, PNG, WebP or iPhone HEIC photo, or paste it." },
      { name: "Pick the size you need", text: "Choose 20, 50, 100 KB or type any size - the minimum your form asks for." },
      { name: "Download", text: "Your photo now meets the minimum size and looks identical. Upload it." },
    ],
    faqs: [
      { q: "How do I increase a photo from 10 KB to 50 KB?", a: "Drop the photo here, choose 50 KB and download. ShrinkTo re-saves it at top quality and, if it is still too small, adds harmless padding data inside the JPEG so it reaches exactly the size you picked." },
      { q: "Does increasing the KB change how the photo looks?", a: "No. The pixels are the same; the extra bytes are a comment block inside the JPEG file that every viewer and upload form ignores." },
      { q: "Why would a form reject a small photo?", a: "Many exam, job and government portals set a size range such as 20-50 KB to make sure photos aren't overly compressed. This tool gets you inside the range in one step." },
      ...PRIVACY_FAQS,
    ],
  },
  "rotate-image": {
    answer: "To rotate or flip an image, drop it below, tap Left, Right, Mirror or Flip, and download - free, in bulk, right in your browser.",
    steps: [
      { name: "Add your photos", text: "Drop one photo or a whole batch." },
      { name: "Rotate or flip", text: "Turn left or right in 90° steps, mirror horizontally or flip vertically. The preview updates instantly." },
      { name: "Download", text: "Save one photo, or the whole batch as a ZIP." },
    ],
  },
  "watermark-image": {
    answer: "To watermark an image, drop it below, type your name or brand, pick a corner or a tiled pattern, and download - free, in bulk, with no upload.",
    steps: [
      { name: "Add your photos", text: "Drop one photo or a whole batch." },
      { name: "Style your watermark", text: "Type your text, choose a position or tile it across the photo, and set size and opacity. You see the result live." },
      { name: "Download", text: "The same watermark is applied to every photo. Save them one by one or as a ZIP." },
    ],
  },
};

export function getToolContent(tool: Tool): ToolContent {
  const base = getGenericContent(tool);
  const o = OVERRIDES[tool.slug];
  const merged = o ? { ...base, ...o, faqs: o.faqs ?? base.faqs } : base;
  return withToolGuide(merged, tool.slug, tool.label);
}

/** Attach the page-specific guide and FAQs, when one is written. */
function withToolGuide(content: ToolContent, slug: string, label: string): ToolContent {
  const tg = TOOL_GUIDES[slug];
  if (!tg) return content;
  return {
    ...content,
    // Page-specific questions first, then the shared privacy answers.
    faqs: [...tg.faqs, ...content.faqs.filter((f) => !tg.faqs.some((g) => g.q === f.q))],
    guide: content.guide ?? {
      title: `${label}: what to know`,
      about: tg.about,
      usedForTitle: "What people use it for",
      usedFor: tg.usedFor,
      tips: tg.tips,
      guides: [
        ...tg.guides.map((g) => ({ href: `/blog/${g.slug}`, label: g.label })),
        { href: "/chrome-extension-shrinkto-pro", label: "Do it from any page: ShrinkTo for Chrome" },
      ],
      otherSizes: [],
    },
  };
}

function getGenericContent(tool: Tool): ToolContent {
  const name = tool.label.toLowerCase();
  const isImage = tool.kind === "image";
  return {
    answer: `To ${name}, drop your ${isImage ? "image" : "file"} below - it's processed instantly in your browser, free, with no upload and no signup.`,
    steps: isImage ? imageSteps("processes it") : pdfSteps("does the rest"),
    faqs: [
      {
        q: `How do I ${name} online?`,
        a: `Open this page, drop your ${isImage ? "image" : "PDF"} into the box, choose any options, and download the result. The whole thing happens in your browser in seconds.`,
      },
      {
        q: `Is the ${name} tool safe to use?`,
        a: `Yes - it's one of the most private options available, because your file is processed entirely on your own device and is never sent to any server.`,
      },
      ...PRIVACY_FAQS,
    ],
  };
}

const sizeLabelOf = (kb: number) => (kb >= 1024 ? `${kb / 1024} MB` : `${kb} KB`);

export function getLandingContent(landing: LandingPage): ToolContent {
  const kb = landing.targetKb;
  const sizeLabel = kb ? sizeLabelOf(kb) : "your target size";
  const isSizePage = !!kb && /^compress-(image|pdf)-to-/.test(landing.slug);
  const sg = isSizePage ? (landing.kind === "pdf" ? PDF_SIZE_GUIDES : IMAGE_SIZE_GUIDES)[kb!] : undefined;
  const dims = sg && landing.kind === "image" ? sharpDimensions(kb!) : undefined;

  const faqs: QA[] = [
    {
      q: `How do I ${landing.h1.toLowerCase()}?`,
      a: `Drop your ${landing.kind === "pdf" ? "PDF" : "image"} into the box on this page. ShrinkTo automatically adjusts quality${landing.kind === "image" ? " (and dimensions if needed)" : ""} to land at ${sizeLabel} on the first try, then you download it.`,
    },
  ];
  if (dims) {
    faqs.push({
      q: `What dimensions should a ${sizeLabel} image be?`,
      a: `As a rule of thumb, a photo stays sharp at ${sizeLabel} up to about ${dims.landscape} pixels (landscape) or ${dims.portrait} pixels (portrait). Bigger dimensions force more blur, so ShrinkTo scales the photo down when it has to.`,
    });
  }
  if (sg) faqs.push(...sg.faqs);
  faqs.push(
    {
      q: landing.kind === "pdf" ? "Will the PDF lose quality?" : "Will the image lose quality?",
      a:
        landing.kind === "pdf"
          ? "Text and vector content stay crisp. Images inside the PDF are recompressed just enough to reach the target, so scanned pages may soften slightly at very small sizes."
          : "ShrinkTo keeps quality as high as possible for your target by tuning the encoder precisely, and only downscales if the size can't be reached otherwise. For most photos the difference is invisible.",
    },
    ...PRIVACY_FAQS,
  );

  let guide: Guide | undefined;
  if (sg) {
    const siblings = LANDING_PAGES.filter(
      (l) => l.kind === landing.kind && l.slug !== landing.slug && /^compress-(image|pdf)-to-/.test(l.slug),
    ).sort((a, b) => (a.targetKb ?? 0) - (b.targetKb ?? 0));
    guide = {
      title: `${landing.kind === "pdf" ? "Compressing a PDF" : "Compressing an image"} to ${sizeLabel}: what to know`,
      usedForTitle: `Where ${sizeLabel} ${landing.kind === "pdf" ? "PDFs are" : "images are"} usually required`,
      usedFor: sg.usedFor,
      tips: sg.tips,
      dims,
      guides: [
        ...sg.guides.map((g) => ({ href: `/blog/${g.slug}`, label: g.label })),
        { href: "/chrome-extension-shrinkto-pro", label: "Do it with one right-click: ShrinkTo for Chrome" },
      ],
      otherSizes: siblings.map((l) => ({
        href: `/${l.slug}`,
        label: `${landing.kind === "pdf" ? "PDF to" : "Image to"} ${sizeLabelOf(l.targetKb!)}`,
      })),
    };
  }

  return withToolGuide({
    answer: `To ${landing.h1.toLowerCase()}, drop your ${landing.kind === "pdf" ? "PDF" : "image"} below - ShrinkTo hits ${sizeLabel} ${landing.kind === "pdf" ? "or close to it" : "exactly"} using a quality binary search, free and entirely in your browser.`,
    steps: landing.kind === "pdf" ? pdfSteps(`compresses it to about ${sizeLabel}`) : imageSteps(`compresses it to ${sizeLabel}`),
    faqs,
    guide,
  }, landing.slug, landing.h1);
}
