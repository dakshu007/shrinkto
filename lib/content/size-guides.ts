// Size-specific guidance for the exact-size landing pages, so each page answers
// the questions people actually have about THAT size instead of repeating a
// template. Limits are phrased as common ranges, never as one portal's rule.

import type { QA } from "./tool-content";

export interface SizeGuide {
  /** Where people are usually asked for this size. */
  usedFor: string[];
  /** Practical tips specific to this size. */
  tips: string[];
  /** Extra questions specific to this size. */
  faqs: QA[];
  /** Blog guides that go deeper on this size. */
  guides: { slug: string; label: string }[];
}

const G = {
  cheatSheet: { slug: "image-upload-size-limits-cheat-sheet", label: "Image upload size limits cheat sheet" },
  reduceKb: { slug: "reduce-image-size-in-kb", label: "How to reduce image size in KB" },
  exact: { slug: "compress-image-to-exact-file-size", label: "Compress an image to an exact file size" },
  photo2050: { slug: "compress-photo-to-20kb-50kb", label: "Compress a photo to 20 KB or 50 KB" },
  signature: { slug: "resize-signature-for-online-form", label: "Resize a signature for an online form" },
  passport: { slug: "passport-photo-size-online", label: "Passport photo size for online applications" },
  kb100: { slug: "compress-image-to-100kb", label: "Compress an image to 100 KB" },
  kb200500: { slug: "compress-image-to-200kb-500kb", label: "Compress an image to 200 KB or 500 KB" },
  quality: { slug: "compress-images-without-losing-quality", label: "Compress images without losing quality" },
  cwv: { slug: "compress-images-for-core-web-vitals", label: "Compress images for Core Web Vitals" },
  formats: { slug: "jpeg-vs-png-vs-webp-vs-avif", label: "JPEG vs PNG vs WebP vs AVIF" },
  pdf100: { slug: "compress-pdf-to-100kb", label: "Compress a PDF to 100 KB" },
  pdfEmail: { slug: "shrink-pdf-for-email-attachment-limits", label: "Shrink a PDF for email attachment limits" },
};

export const IMAGE_SIZE_GUIDES: Record<number, SizeGuide> = {
  10: {
    usedFor: [
      "Signature and thumb-impression uploads on online application forms",
      "Tiny avatars for forums and older web portals",
      "Logos inside email signatures, where every KB slows the email",
    ],
    tips: [
      "Crop tightly around the signature first. Empty white space still costs bytes.",
      "Black ink on a plain white background compresses far better than a shadowy phone photo of paper.",
      "At 10 KB, keep the image small (about 300 × 100 pixels or less). Larger dimensions force heavy blur.",
    ],
    faqs: [
      {
        q: "Can a photo of a face fit in 10 KB?",
        a: "Only at a very small size, around 150 × 200 pixels, and detail will be soft. If a form asks for a face photo, it almost always allows 20 KB or more. Check the limit before going this small.",
      },
    ],
    guides: [G.signature, G.cheatSheet, G.reduceKb],
  },
  15: {
    usedFor: [
      "Signature uploads that must be between 10 KB and 20 KB",
      "Small thumbnails and list icons",
      "Lightweight images for email newsletters",
    ],
    tips: [
      "If a form says 10 to 20 KB, aim for 15 KB. It sits safely inside the window on both sides.",
      "Scan or photograph the signature in good light so the background turns pure white.",
      "Use JPEG for photos and PNG only for flat graphics with few colours.",
    ],
    faqs: [
      {
        q: "My signature is only 6 KB. How do I get it to 15 KB?",
        a: "Use the Increase Image Size in KB tool. It re-saves the image at higher quality and adds harmless padding so the file reaches the size you pick, without changing how it looks.",
      },
    ],
    guides: [G.signature, G.photo2050, G.cheatSheet],
  },
  20: {
    usedFor: [
      "The minimum size for photos on many exam and government application forms (often a 20 to 50 KB range)",
      "The maximum size for signatures on the same forms",
      "Small profile photos on job and college portals",
    ],
    tips: [
      "\"Between 20 and 50 KB\" means a file of 19 KB gets rejected. If you are close to the floor, target 25 to 30 KB instead.",
      "A passport-style photo around 200 × 230 pixels fits comfortably in 20 KB with a clear face.",
      "Remove the background clutter by cropping to head and shoulders before compressing.",
    ],
    faqs: [
      {
        q: "Why does the form reject my photo for being too small?",
        a: "Forms set a minimum so photos are not over-compressed into blur. If your file is under 20 KB, use the Increase Image Size in KB tool to bring it up without changing how it looks.",
      },
    ],
    guides: [G.photo2050, G.passport, G.cheatSheet],
  },
  30: {
    usedFor: [
      "The safest target inside the common 20 to 50 KB photo range on exam and job forms",
      "ID card photos for school, college and employee portals",
      "Small product thumbnails on marketplaces",
    ],
    tips: [
      "30 KB leaves room on both sides of a 20 to 50 KB rule, so a small rounding difference on the portal never gets you rejected.",
      "Photos with plain backgrounds keep more face detail at this size than busy outdoor shots.",
      "Keep dimensions under about 400 × 500 pixels. Bigger photos have to be blurred more to fit.",
    ],
    faqs: [
      {
        q: "Is 30 KB enough for a clear passport-size photo?",
        a: "Yes. At typical form dimensions such as 200 × 230 or 350 × 450 pixels, 30 KB keeps the face sharp and natural.",
      },
    ],
    guides: [G.photo2050, G.passport, G.reduceKb],
  },
  40: {
    usedFor: [
      "Photo uploads on forms with a 50 KB cap where you want a safety margin",
      "Profile pictures on job portals and internal company tools",
      "Scanned stamps, seals and small ID proofs",
    ],
    tips: [
      "If the limit is \"less than 50 KB\", 40 KB gives you a margin for portals that count sizes slightly differently.",
      "For scanned documents, switch to grayscale. Colour costs bytes and adds nothing to a black-and-white page.",
      "Sharpen nothing. Sharpening adds detail that the compressor then has to throw away.",
    ],
    faqs: [
      {
        q: "Why do some sites show my 40 KB file as 41 KB?",
        a: "Some systems count 1 KB as 1,000 bytes and others as 1,024 bytes. ShrinkTo uses 1,024, the stricter of the two, so a file it calls 40 KB is never over 40 KB on a portal.",
      },
    ],
    guides: [G.photo2050, G.exact, G.cheatSheet],
  },
  50: {
    usedFor: [
      "The upper limit for photos on many exam, recruitment and government forms",
      "Avatar and profile photo uploads on community sites",
      "Thumbnails for online stores and listings",
    ],
    tips: [
      "If the rule is \"under 50 KB\", target 48 KB. Hitting exactly 50 KB can fail a strict check.",
      "A 350 × 450 pixel photo looks crisp at 50 KB. Going larger in pixels only makes it blurrier at the same size.",
      "Need the full face-photo recipe (size, background, framing)? See the exam photo resizer.",
    ],
    faqs: [
      {
        q: "What is the best size for a 50 KB photo?",
        a: "For a face photo, 350 × 450 pixels or smaller. For a landscape picture, about 640 × 480. These leave enough bytes per pixel for a clean result.",
      },
    ],
    guides: [G.photo2050, G.passport, G.cheatSheet],
  },
  100: {
    usedFor: [
      "Photo and document uploads on job portals, scholarship and university forms that cap files at 100 KB",
      "Images pasted into emails so they load instantly on phones",
      "Blog thumbnails and small website images",
    ],
    tips: [
      "100 KB is enough for a sharp photo about 1,000 pixels wide. Resize down first if your original is a 4,000-pixel phone shot.",
      "For a scanned certificate, use grayscale and about 150 DPI. Text stays readable well under 100 KB.",
      "WebP looks better than JPEG at 100 KB, but many forms only accept JPG. Check what the form allows.",
    ],
    faqs: [
      {
        q: "How do I compress a phone photo from 3 MB to 100 KB?",
        a: "Drop it in and pick 100 KB. ShrinkTo lowers quality step by step, and if that alone can't reach 100 KB it also scales the photo down, so you get a clean image at the exact size instead of a blocky one.",
      },
    ],
    guides: [G.kb100, G.reduceKb, G.cheatSheet],
  },
  150: {
    usedFor: [
      "Inline images on blogs and content sites that need to load fast",
      "Listing photos on classifieds and marketplace apps",
      "Document photos on portals with a 150 KB limit",
    ],
    tips: [
      "For web pages, 150 KB at about 1,200 pixels wide is a good balance of sharpness and load time.",
      "ShrinkTo re-encodes the pixels, so hidden camera and location data is dropped. That saves bytes and protects your privacy.",
      "If the page will show the image at 600 pixels, resize to 1,200 for sharp retina screens, not 4,000.",
    ],
    faqs: [
      {
        q: "Is 150 KB a good size for website images?",
        a: "Yes, for most inline photos. It keeps pages quick on mobile data, which helps your Core Web Vitals scores.",
      },
    ],
    guides: [G.cwv, G.quality, G.formats],
  },
  200: {
    usedFor: [
      "Scanned ID proofs, certificates and mark sheets on application portals",
      "Product photos on online stores",
      "Images for blog posts and newsletters",
    ],
    tips: [
      "Scans: grayscale, 150 DPI and a tight crop around the page edges usually land well under 200 KB.",
      "Product photos: a white background compresses far better than a textured one.",
      "Aim for about 1,400 pixels on the long edge for a sharp 200 KB photo.",
    ],
    faqs: [
      {
        q: "My scanned document is blurry at 200 KB. What can I do?",
        a: "Convert it to grayscale and crop the margins before compressing. That puts all the bytes into the text, so it stays readable.",
      },
    ],
    guides: [G.kb200500, G.reduceKb, G.cheatSheet],
  },
  300: {
    usedFor: [
      "Large blog and article header images",
      "Detailed product photos for e-commerce",
      "Certificate and document uploads on portals with a 300 KB limit",
    ],
    tips: [
      "300 KB comfortably holds a sharp photo around 1,600 to 1,800 pixels wide.",
      "If the photo will appear full width on a website, also try WebP. It is noticeably cleaner at this size.",
      "Avoid re-compressing an already compressed JPEG repeatedly. Start from the original whenever you can.",
    ],
    faqs: [
      {
        q: "Should I use JPEG or WebP at 300 KB?",
        a: "For websites, WebP gives better quality at the same size. For forms and email, use JPEG, because some systems still reject WebP.",
      },
    ],
    guides: [G.kb200500, G.formats, G.cwv],
  },
  500: {
    usedFor: [
      "Full-width hero images on websites",
      "High-quality product and real-estate listing photos",
      "Document scans on portals that allow up to 500 KB",
    ],
    tips: [
      "500 KB is enough for a sharp photo of about 2,000 pixels on the long edge.",
      "For many photos at once, drop the whole batch. Every file is compressed to 500 KB and you can download them as a ZIP.",
      "If a site shows the image small, a smaller target such as 200 KB will load faster with no visible difference.",
    ],
    faqs: [
      {
        q: "How do I compress many photos to 500 KB at once?",
        a: "Drop them all into the box. ShrinkTo compresses each one to 500 KB in your browser and lets you download them together as a ZIP.",
      },
    ],
    guides: [G.kb200500, G.quality, G.cwv],
  },
  1024: {
    usedFor: [
      "Email attachments and portals with a 1 MB per-file limit",
      "High-resolution photos for sharing without huge downloads",
      "Real-estate, travel and portfolio galleries",
    ],
    tips: [
      "1 MB keeps a 12-megapixel phone photo looking excellent. Most people can't tell it from the original.",
      "iPhone HEIC photos must be converted to JPG for most forms. ShrinkTo does both in one step.",
      "Leave the dimensions alone if the photo may be printed. Quality reduction alone usually reaches 1 MB.",
    ],
    faqs: [
      {
        q: "Will a 1 MB photo still print well?",
        a: "For prints up to about 6 × 4 inches, yes. For bigger prints, keep the full-size original.",
      },
    ],
    guides: [G.quality, G.cheatSheet, G.reduceKb],
  },
  2048: {
    usedFor: [
      "University, visa and job portals that cap uploads at 2 MB",
      "Social media uploads where you want maximum quality without rejection",
      "Sharing full-quality photos over chat apps",
    ],
    tips: [
      "Most phone photos are 3 to 6 MB. Getting to 2 MB usually needs only a small quality change, with no resizing.",
      "If a portal asks for a 2 MB PDF instead of an image, use Compress PDF.",
      "Batch an entire album and download the ZIP in one go.",
    ],
    faqs: [
      {
        q: "Why is my 2 MB photo rejected as too big?",
        a: "Some portals treat 2 MB as 2,000,000 bytes rather than 2,097,152. If you are rejected, try a 1.9 MB target for a safe margin.",
      },
    ],
    guides: [G.cheatSheet, G.quality, G.reduceKb],
  },
};

export const PDF_SIZE_GUIDES: Record<number, SizeGuide> = {
  100: {
    usedFor: [
      "Single-page document uploads such as ID proofs, certificates and letters",
      "Application portals with a strict 100 KB PDF limit",
      "Email attachments that must stay tiny",
    ],
    tips: [
      "One scanned page in grayscale usually fits in 100 KB. Several colour pages may not, so remove the extra pages first.",
      "A PDF made from a phone photo is mostly image data. Crop the photo before turning it into a PDF.",
      "Text-only PDFs exported from Word are usually already small, so a big one is likely full of images.",
    ],
    faqs: [
      {
        q: "Why can't my 10-page PDF reach 100 KB?",
        a: "Every page of a scanned PDF is a picture. Ten pictures rarely fit in 100 KB while staying readable. Split the file or remove pages the portal doesn't need, then compress.",
      },
    ],
    guides: [G.pdf100, G.pdfEmail, G.cheatSheet],
  },
  200: {
    usedFor: [
      "Two- or three-page scans like mark sheets and certificates",
      "University and job application uploads with a 200 KB cap",
      "Invoices and receipts sent by email",
    ],
    tips: [
      "Scan at 150 DPI, not 300 or 600. It is plenty for readable text and a fraction of the size.",
      "Merge only the pages the form asks for. Every extra page eats into the 200 KB budget.",
      "Black-and-white scans compress far better than colour ones.",
    ],
    faqs: [
      {
        q: "Will the text stay readable at 200 KB?",
        a: "For a few pages scanned at 150 DPI, yes. If it looks rough, check the page count first and remove any page you don't need.",
      },
    ],
    guides: [G.pdf100, G.pdfEmail, G.cheatSheet],
  },
  500: {
    usedFor: [
      "Multi-page document sets for applications and visas",
      "Reports and portfolios sent by email",
      "Course assignments with an upload limit",
    ],
    tips: [
      "Around 5 to 10 scanned pages fit in 500 KB when scanned in grayscale at 150 DPI.",
      "Large photos embedded in a report are usually the culprit. Compressing the PDF recompresses them.",
      "If the portal also limits page count, merge only what you must.",
    ],
    faqs: [
      {
        q: "How many pages fit in a 500 KB PDF?",
        a: "Text-only pages: hundreds. Scanned pages: roughly 5 to 10 in grayscale, fewer in colour.",
      },
    ],
    guides: [G.pdfEmail, G.pdf100, G.cheatSheet],
  },
};

/** Rough largest dimensions that stay sharp for a photo at this size (JPEG, about 0.15 bytes per pixel). */
export function sharpDimensions(kb: number): { landscape: string; portrait: string } {
  const pixels = (kb * 1024) / 0.15;
  const round = (n: number) => Math.round(n / 10) * 10;
  const w43 = Math.sqrt((pixels * 4) / 3);
  const h43 = (w43 * 3) / 4;
  const wP = Math.sqrt((pixels * 3.5) / 4.5);
  const hP = (wP * 4.5) / 3.5;
  return {
    landscape: `${round(w43).toLocaleString("en-US")} × ${round(h43).toLocaleString("en-US")}`,
    portrait: `${round(wP).toLocaleString("en-US")} × ${round(hP).toLocaleString("en-US")}`,
  };
}
