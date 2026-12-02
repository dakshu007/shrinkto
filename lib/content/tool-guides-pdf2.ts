import type { ToolGuideMap } from "./tool-guides";

export const PDF_TOOL_GUIDES_2: ToolGuideMap = {
  "pdf-to-word": {
    about:
      "PDF to Word reads the selectable text in your PDF and rebuilds it as an editable .docx file. Each line of the PDF becomes its own paragraph, with a page break between pages. The original layout is not kept: fonts, columns, tables, images and headers are not recreated, so you get the words in editable form rather than a copy of the page.",
    usedFor: [
      "Getting the wording of a report, letter or contract into Word so you can edit or reuse it",
      "Recovering text when you only have the PDF and the original document is lost",
      "Moving text into Word or Google Docs for proofreading, translation or a word count",
      "Updating an old CV or cover letter that only exists as a PDF",
    ],
    tips: [
      "Expect to reformat. Line breaks follow the PDF, so a paragraph that wrapped over five lines arrives as five short paragraphs. Word's Find and Replace on paragraph marks can join them.",
      "Pages with two or more columns are read straight across, so text from side-by-side columns can end up on the same line. Check those pages first.",
      "If you see a \"no selectable text\" message, the PDF is a scan. Run it through OCR PDF to add a text layer, then convert the result.",
      "Tables come through as lines of text with cells separated by spaces. If you need rows and columns, PDF to Excel keeps more of the grid.",
    ],
    faqs: [
      {
        q: "Why doesn't the Word file look like my PDF?",
        a: "A PDF stores text as positioned pieces on a page, not as paragraphs and styles. This converter collects the text in reading order but does not try to rebuild fonts, columns, tables or spacing. You get clean editable text and add the formatting yourself.",
      },
      {
        q: "Are images and logos from the PDF included?",
        a: "No. Only text is extracted. Photos, logos, charts and signatures are left out, so copy them separately if you need them in the Word file.",
      },
      {
        q: "Can it convert a scanned PDF to Word?",
        a: "Not directly, because a scan is a picture of text with nothing to extract. Use OCR PDF first (it supports English, Spanish, French, German and Portuguese), then convert that file. OCR makes mistakes on blurry or skewed scans, so proofread the result.",
      },
      {
        q: "Do I get a .doc or a .docx file?",
        a: "A .docx file. It opens in Microsoft Word, Google Docs, LibreOffice and Apple Pages.",
      },
    ],
    guides: [
      { slug: "best-ilovepdf-smallpdf-tinypng-alternatives-2026", label: "Free alternatives to iLovePDF and Smallpdf" },
    ],
  },

  "pdf-to-powerpoint": {
    about:
      "PDF to PowerPoint puts each page of your PDF on its own slide in a .pptx file. Every page is rendered as a picture (about 144 dpi) and centered on a 16:9 slide, so the slides look exactly like the original. The trade-off is that text, charts and shapes on the slides are not editable in PowerPoint.",
    usedFor: [
      "Presenting a PDF report or brochure from PowerPoint, Keynote or Google Slides",
      "Adding your own title, agenda or closing slides around existing PDF pages",
      "Handing in material when a teacher or client asks specifically for a .pptx file",
      "Drawing or typing over pages with PowerPoint's own tools during a talk",
    ],
    tips: [
      "Landscape PDFs, such as exported slide decks, fill the slide best. Portrait pages like A4 or Letter documents sit in the middle with empty space on both sides.",
      "To change the wording, edit the source document or pull the text out with PDF to Word. Each slide here is a single image.",
      "You can still add text boxes, arrows and highlights on top of a slide in PowerPoint to point at parts of the page.",
      "Long PDFs make large .pptx files because every page is an image. Remove pages you don't need first with Remove Pages, or use PowerPoint's Compress Pictures option afterwards.",
      "Very small print can look soft on a big projector screen. Zoom in on the PDF itself if the audience needs fine detail.",
    ],
    faqs: [
      {
        q: "Can I edit the text on the slides?",
        a: "No. Each slide holds one picture of the page, which is why the layout matches the PDF exactly. You can type new text on top, but you can't change the original words in PowerPoint.",
      },
      {
        q: "Why is there blank space beside my pages?",
        a: "Slides are 16:9 and pages keep their own proportions, so a portrait page is fitted to the slide height and centered. Change the slide background color in PowerPoint if the bars stand out.",
      },
      {
        q: "Do links and animations from the PDF carry over?",
        a: "No. Because the page becomes an image, links in the PDF are no longer clickable. Add new links in PowerPoint if you need them.",
      },
    ],
    guides: [
      { slug: "convert-pdf-to-jpg-online-free-2026", label: "PDF pages as images: resolution and file size" },
    ],
  },

  "pdf-to-excel": {
    about:
      "PDF to Excel reads the text in your PDF and lays it out in a spreadsheet, with one worksheet per page. Rows are grouped by vertical position and columns by where each piece of text starts, so it works best on simple, neatly aligned tables. It is a best-effort layout guess, not true table detection, and every value arrives as text.",
    usedFor: [
      "Sorting and filtering transactions from a bank or credit card statement",
      "Pulling line items out of invoices, price lists or purchase orders",
      "Charting numbers from a report that was only shared as a PDF",
      "Reusing data exported from accounting or school software as PDF",
    ],
    tips: [
      "Numbers come in as text. Select the column and use Excel's Convert to Number option (the small warning icon) before adding them up.",
      "Each page becomes its own sheet named Page 1, Page 2 and so on. For a multi-page statement, copy the rows into one sheet and delete the repeated header rows.",
      "Titles, paragraphs and footers on the same page are placed in the grid too and can create extra columns. Pull out only the table pages first with Extract Pages, or delete the extra rows afterwards.",
      "A cell that wraps over two lines in the PDF becomes two rows. Join those by hand.",
      "For a scanned statement, run OCR PDF first so there is text to read, then convert.",
    ],
    faqs: [
      {
        q: "Why are some columns shifted or split?",
        a: "Columns are found by grouping text that starts at roughly the same horizontal position, within about 12 points (4 mm). Right-aligned numbers of different lengths start at different points, so amounts like 5.00 and 1,250.00 can land in neighbouring columns. A quick cut and paste usually fixes it.",
      },
      {
        q: "Does it keep formatting, borders or formulas?",
        a: "No. Only the text values are copied into cells. PDFs don't store formulas, and cell colors, borders and merged cells are not recreated.",
      },
      {
        q: "Can it convert a scanned PDF?",
        a: "Not directly. A scan has no text layer, so the tool stops with a message. Run OCR PDF first, then convert the searchable file, and check the numbers carefully because OCR can misread digits.",
      },
    ],
    guides: [
      { slug: "best-ilovepdf-smallpdf-tinypng-alternatives-2026", label: "Free alternatives to iLovePDF and Smallpdf" },
    ],
  },

  "pdf-to-pdfa": {
    about:
      "This tool re-saves your PDF with a rewritten file structure and updated creator and producer fields. It does not make a true PDF/A file: it does not embed missing fonts, add the PDF/A identification metadata or a color profile, or validate the result, so it does not produce any PDF/A level (PDF/A-1, 2, 3 or 4). If a portal or archive requires PDF/A, use a dedicated converter and check the file with a validator.",
    usedFor: [
      "Re-saving a PDF with a clean, rewritten structure",
      "Replacing the creator and producer fields left by the app that made the file",
      "A tidy-up step before you run the file through a converter that can certify PDF/A",
    ],
    tips: [
      "The easiest route to real PDF/A is at export time. Word and LibreOffice both offer a PDF/A option when you save or export a document as PDF.",
      "PDF/A requires every font to be embedded. Files made by scanning apps or old software often fail this, and this tool does not fix it.",
      "PDF/A does not allow encryption. Password-protected files fail here too, so remove the password first with Unlock PDF if you own the file.",
      "To check whether a file really conforms, use a validator such as the open-source veraPDF rather than trusting a file name or a converter's label.",
      "Ask the portal which version it expects. PDF/A-1, 2, 3 and 4 allow different features, for example PDF/A-3 permits embedded file attachments.",
    ],
    faqs: [
      {
        q: "Is the output a validated PDF/A file?",
        a: "No. The file is re-saved, but nothing is checked against the PDF/A standard and the PDF/A identification is not written. A validator or a portal that checks for PDF/A will not recognise it as PDF/A.",
      },
      {
        q: "What does PDF/A actually require?",
        a: "PDF/A (ISO 19005) is a restricted form of PDF for long-term archiving. The Library of Congress format description lists the core rules: all fonts must be embedded, encryption is not allowed, and XMP metadata identifying the file is mandatory. Each version adds further rules.",
      },
      {
        q: "My application portal rejected the file. What should I do?",
        a: "Go back to the source document and export it with the PDF/A option in Word or LibreOffice, or use a converter that states which PDF/A level it produces and validates the result. Renaming the file or re-saving it here will not make it pass a PDF/A check.",
      },
    ],
    guides: [
      { slug: "best-ilovepdf-smallpdf-tinypng-alternatives-2026", label: "Comparing other free PDF tool sites" },
    ],
  },

  "rotate-pdf": {
    about:
      "Rotate PDF turns pages 90 degrees clockwise, 180 degrees or 90 degrees counter-clockwise, either the whole document or only the pages you list. It changes each page's rotation setting instead of redrawing it, so text stays selectable, nothing is recompressed and the file size stays about the same.",
    usedFor: [
      "Fixing scanned pages that came out sideways or upside down",
      "Turning a landscape table or chart in a portrait report so it reads correctly",
      "Correcting the upside-down back sides from a double-sided scan",
      "Straightening phone photos that became sideways pages after converting them to PDF",
    ],
    tips: [
      "List pages with commas and ranges, such as 2, 5-7. Leave the box blank to rotate every page.",
      "Pages count from the first page of the file, not from page numbers printed on the paper. Numbers beyond the last page are ignored.",
      "If some pages need clockwise and others counter-clockwise, do two passes: rotate one set, download, then load that file and rotate the other set.",
      "Rotation adds to any rotation already saved in the file. If a page is still wrong, rotate it again rather than starting from the original.",
    ],
    faqs: [
      {
        q: "Does rotating reduce the quality?",
        a: "No. Only the page's rotation setting changes. Text, images and vector graphics are left exactly as they were, so nothing is re-rendered or compressed.",
      },
      {
        q: "Will the rotation stay when I email or print the file?",
        a: "Yes. The rotation is saved inside the PDF, so every PDF viewer, printer and upload portal shows the pages the new way.",
      },
      {
        q: "How is this different from Organize PDF?",
        a: "Organize PDF rotates all pages at once and can reverse the page order. Rotate PDF lets you choose exactly which pages to turn, which is what you need when only a few pages are wrong.",
      },
    ],
    guides: [
      { slug: "convert-image-to-pdf-online-free-2026", label: "Turning photos and scans into a PDF" },
      { slug: "how-to-merge-pdf-files-into-one", label: "How to merge PDF files into one" },
    ],
  },

  "add-page-numbers": {
    about:
      "Add Page Numbers prints a plain number on every page in dark grey Helvetica, at the bottom center, bottom left, bottom right or top center. You pick the starting number and a font size from 6 to 48. It adds numbers only: there is no \"Page 1 of 10\" format, no prefix such as \"Annexure\", and no option to skip pages.",
    usedFor: [
      "Numbering a merged application packet or document bundle so pages can be referenced",
      "Adding page numbers to a report, thesis draft or manual before sharing it for review",
      "Numbering printed handouts so loose pages can be put back in order",
      "Continuing the numbering of a second volume by starting at the right number",
    ],
    tips: [
      "Merge first, then number, so the count runs across the whole packet instead of restarting in each file.",
      "To leave a cover page unnumbered, split the cover off, number the rest starting at 2, then merge the cover back in front.",
      "The number sits 24 points (about 8.5 mm) from the page edge. If the document already has a footer there, choose top center to avoid overlap.",
      "Landscape pages that were rotated inside the file get their number placed relative to the page's original orientation, so check them after numbering.",
    ],
    faqs: [
      {
        q: "Can I use \"Page X of Y\" or Roman numerals?",
        a: "No. The tool writes Arabic numerals only (1, 2, 3) with no extra words. If you need a specific format, add numbers in the source document before exporting it to PDF.",
      },
      {
        q: "Can I number only some pages?",
        a: "Not in one step, because every page is numbered. Split off the pages you want numbered, add numbers to that file with the right starting number, then merge the parts back together.",
      },
      {
        q: "Can the numbers be removed later?",
        a: "They are drawn into the page content, so there's no switch to turn them off. Keep your original file if you might need an unnumbered copy.",
      },
    ],
    guides: [
      { slug: "how-to-merge-pdf-files-into-one", label: "How to merge PDF files into one" },
    ],
  },

  "watermark-pdf": {
    about:
      "Watermark PDF stamps one line of text, CONFIDENTIAL by default, diagonally across the middle of every page in bold grey Helvetica. You choose the text, the font size (8 to 200) and the opacity. It is a visible label, not copy protection: anyone with a PDF editor can cover or remove it.",
    usedFor: [
      "Marking working documents as DRAFT before sending them for comments",
      "Labelling internal reports CONFIDENTIAL",
      "Writing the purpose on a copy of an ID or certificate you share, so it is harder to reuse elsewhere",
      "Sending SAMPLE or PREVIEW versions of work to a client before final delivery",
    ],
    tips: [
      "Opacity between 0.15 and 0.3 keeps the text underneath readable. Go higher when the stamp must be impossible to miss.",
      "The text starts near the center and runs diagonally upward, so long phrases at large sizes can run off the page. Shorten the text or lower the size.",
      "Only Western European characters work, including accented letters like é and ü. The built-in font can't draw scripts such as Hindi, Chinese or Arabic, and the tool will show an error.",
      "The same text, color and position are used on every page. There is no image or logo watermark and no page selection.",
      "When watermarking an ID copy, include the recipient and date, for example \"For XYZ Bank KYC only, Dec 2026\".",
    ],
    faqs: [
      {
        q: "Can someone remove the watermark?",
        a: "Yes, with a PDF editor that can select and delete page content. To make removal harder, convert the watermarked file with PDF to JPG and back with JPG to PDF so the text becomes part of the page image. The pages will no longer have selectable text.",
      },
      {
        q: "Can I use my logo as the watermark?",
        a: "Not with this tool, which adds text only. Edit PDF can place an image on a page, though it does that one page at a time.",
      },
      {
        q: "Does the watermark change the file size much?",
        a: "Barely. It adds one line of text per page and reuses one embedded font, so the file grows only slightly.",
      },
    ],
    guides: [
      { slug: "browser-based-tools-are-more-private", label: "Why in-browser tools are more private" },
    ],
  },

  "crop-pdf": {
    about:
      "Crop PDF trims the same margin from all four sides of every page. You enter the margin in points (72 points is one inch, or 25.4 mm; the default 36 is half an inch) and the visible page area is made smaller. The trimmed content is hidden, not deleted, and there is no drag-to-select crop box or per-page setting.",
    usedFor: [
      "Removing wide white margins so pages read better on a phone or e-reader",
      "Trimming dark borders that a scanner or photocopier added around pages",
      "Tightening slides or reports exported with large empty edges",
      "Getting content to print larger by cutting away unused margin",
    ],
    tips: [
      "Handy conversions: 18 pt is about 6 mm, 36 pt is about 12.7 mm and 72 pt is 25.4 mm.",
      "The margin is equal on every side and every page. If only one side needs trimming, or pages differ, this tool can't do it.",
      "Start with a small value and check the result. If text near the edge is cut, go back and lower the margin.",
      "Cropping does not make the file smaller because nothing is removed. Use Compress PDF if you need a smaller file.",
    ],
    faqs: [
      {
        q: "Is the cropped-out content really gone?",
        a: "No. The page boundary is moved, but everything outside it stays in the file and can be revealed by anyone who resets the page size in an editor. To remove private details, use Redact PDF instead.",
      },
      {
        q: "Can I crop only one page or a custom area?",
        a: "Not directly. You can pull out a single page with Extract Pages, crop it, and merge it back, but the crop is still an equal margin on all sides.",
      },
      {
        q: "What unit is the margin in?",
        a: "PDF points, the unit PDFs use for page sizes. One point is 1/72 of an inch, so an A4 page is about 595 by 842 points.",
      },
    ],
    guides: [
      { slug: "best-ilovepdf-smallpdf-tinypng-alternatives-2026", label: "Comparing other free PDF tool sites" },
    ],
  },

  "edit-pdf": {
    about:
      "Edit PDF lets you add things on top of your pages: text boxes, freehand drawing, rectangle outlines and images, in any color. It cannot change or delete text that is already in the PDF. When you save, your additions are merged into one image layer on each edited page, so added text is not selectable or searchable, while the original content underneath stays as it was.",
    usedFor: [
      "Typing your details onto a form that has printed lines but no fillable fields",
      "Adding notes or circling and marking corrections on a draft",
      "Placing a stamp, logo or photo on a page",
      "Ticking boxes on a scanned form with the pen tool",
    ],
    tips: [
      "If the form has real fillable fields, use PDF Forms instead. It writes your answers into the fields, which portals and readers expect.",
      "Rectangles are outlines, not filled boxes, so they can't white out or hide text. To hide content permanently, use Redact PDF.",
      "Images are placed at about 40% of the page width and can be moved but not resized, so crop and size the image before adding it.",
      "Additions are saved at about 144 dpi. Use a font size of 12 or more so added text stays sharp when someone zooms in.",
      "Select an item to move it, change its color or delete it. Press Escape to return to the select tool.",
    ],
    faqs: [
      {
        q: "Can I change the existing text in my PDF?",
        a: "No. This tool only adds content on top. To change existing wording, edit the source document, or extract the text with PDF to Word, edit it, and export a new PDF.",
      },
      {
        q: "Will text I add be searchable?",
        a: "No. Your additions are saved as an image layer over the page, so they can't be selected, searched or copied. The PDF's original text remains searchable.",
      },
      {
        q: "Can I undo changes after downloading?",
        a: "Not in the downloaded file, because the additions are merged into each edited page. Before you save you can select and delete any item, and your original file is never changed.",
      },
    ],
    guides: [
      { slug: "best-ilovepdf-smallpdf-tinypng-alternatives-2026", label: "Comparing other free PDF tool sites" },
    ],
  },

  "pdf-forms": {
    about:
      "PDF Forms finds the interactive fields already built into a PDF (text boxes, checkboxes, dropdowns, radio buttons and multi-select lists) and lists them next to a preview so you can fill them in. You can also flatten the form so the answers become part of the page. It cannot add new fields, and PDFs without built-in fields, or forms made only with Adobe's older XFA format, can't be filled here.",
    usedFor: [
      "Completing application or registration forms that are distributed as fillable PDFs",
      "Filling in onboarding, claim or enrolment forms on a computer instead of printing them",
      "Saving a completed copy of a form for your records",
      "Flattening a finished form so the answers can't be changed before you submit it",
    ],
    tips: [
      "Fields are listed by their internal names, which are sometimes codes like Text1 or Check Box3. Use the preview beside the list to work out which box is which.",
      "The preview shows the blank form. Your answers appear in the downloaded file, so open it to check before submitting.",
      "Flatten the form for a final copy. Leave it unflattened if someone else still needs to fill in their part.",
      "Signature fields show as unsupported. Sign with Sign PDF after filling the form.",
      "If no fields are found, the PDF is a flat scan or a printed layout. Use Edit PDF to type on top of it instead.",
    ],
    faqs: [
      {
        q: "Can I create new form fields?",
        a: "No. This tool fills fields that already exist in the PDF. Adding new fields needs a form editor in a desktop PDF application.",
      },
      {
        q: "What does flattening do?",
        a: "It turns each field and its answer into ordinary page content. The values can no longer be edited, and the file looks the same in every viewer, which some portals prefer.",
      },
      {
        q: "Why does it say there are no fillable fields?",
        a: "The PDF has no interactive form layer. That happens with scanned forms, forms saved from a printer driver, and forms built only with Adobe's XFA technology, which this tool can't read.",
      },
      {
        q: "Can I type in Hindi, Chinese or other non-Latin scripts?",
        a: "Possibly not. Answers are drawn with the form's standard font, which covers Western European characters, so other scripts may fail to save. Edit PDF can place text in any script on top of the page instead.",
      },
    ],
    guides: [
      { slug: "compress-pdf-to-100kb", label: "Compress a filled form for portal size limits" },
      { slug: "browser-based-tools-are-more-private", label: "Why in-browser tools are more private" },
    ],
  },

  "unlock-pdf": {
    about:
      "Unlock PDF removes password protection from a PDF when you know the password. Enter the password used to open the file, or its owner password, and you get a copy with the encryption removed that opens and prints without a prompt. It does not guess, recover or crack passwords: with a wrong password it stops with an error.",
    usedFor: [
      "Removing the open password from your own bank, card or salary statements before uploading or archiving them",
      "Preparing a protected file for tools that can't read encrypted PDFs, such as merging or compressing",
      "Taking the password prompt off documents you open often",
      "Lifting print or copy restrictions from a document you own",
    ],
    tips: [
      "Passwords are case-sensitive. Statement passwords are often built from personal details in a set format, so check the email or letter that came with the file.",
      "If the PDF opens without a password but blocks printing or copying, leave the field blank and the tool will save an unrestricted copy. Only do this for documents you own or are allowed to change.",
      "The unlocked copy has no protection at all. Store it carefully, and add a password again with Protect PDF once you've finished merging or compressing.",
      "Files protected with 128-bit RC4, 128-bit AES and 256-bit AES encryption can all be unlocked, as long as you have the password.",
    ],
    faqs: [
      {
        q: "Can it unlock a PDF if I forgot the password?",
        a: "No. You need the correct password. The tool does not try to guess or break it. Ask the sender for the password or request a new copy of the document.",
      },
      {
        q: "Which password do I enter, the open password or the owner password?",
        a: "Either works. The open password (the one you type to view the file) is enough to remove the protection, and so is the owner password if you have it.",
      },
      {
        q: "Does unlocking change the content?",
        a: "No. Pages, text and images stay the same, and only the encryption is removed. If the PDF carried a certificate-based digital signature, that signature will no longer validate in the unlocked copy.",
      },
    ],
    guides: [
      { slug: "how-to-merge-pdf-files-into-one", label: "Merging PDFs, including protected ones" },
      { slug: "compress-pdf-to-100kb", label: "Compress a PDF to 100 KB" },
    ],
  },

  "protect-pdf": {
    about:
      "Protect PDF encrypts your PDF with a password you choose, so it can't be opened without it. It uses standard PDF password encryption with 128-bit AES, which every common PDF viewer can open. One password is used for everything; there is no separate permissions password.",
    usedFor: [
      "Emailing payslips, statements, medical reports or tax papers",
      "Sending a contract or quote to a client so only they can open it",
      "Storing scans of ID documents in cloud storage or on a shared computer",
      "Re-protecting a file after unlocking it to merge or compress",
    ],
    tips: [
      "Share the password through a different channel from the file, for example by text message when the PDF goes by email.",
      "Use a long passphrase. A short password can be guessed by programs that try many combinations on a copy of the file.",
      "The file is re-saved as PDF 1.7 before it is encrypted, so older files and PDF 2.0 files get the same 128-bit AES protection as new ones.",
      "A file that already has a password can't be protected again directly. Unlock it first, then protect it with the new password.",
    ],
    faqs: [
      {
        q: "How strong is the encryption?",
        a: "128-bit AES. ShrinkTo re-saves every file as PDF 1.7 first, so the version of your original file doesn't matter. 256-bit AES is not used.",
      },
      {
        q: "Can I let people open the file but stop them editing or copying?",
        a: "No. The same password opens the file and controls its permissions, so anyone who has it can open it and, in most PDF apps, remove the protection. Printing is allowed once the file is open.",
      },
      {
        q: "What if I forget the password?",
        a: "ShrinkTo never sees or stores it, so it can't be recovered. Keep the unprotected original somewhere safe, or write the password down before you send the file.",
      },
    ],
    guides: [
      { slug: "browser-based-tools-are-more-private", label: "Why in-browser tools are more private" },
      { slug: "shrink-pdf-for-email-attachment-limits", label: "Shrink a PDF for email attachment limits" },
    ],
  },

  "sign-pdf": {
    about:
      "Sign PDF places an image of your signature on the page. Draw it with a mouse or finger, type your name in one of three script styles, or upload a photo of your handwritten signature, then place it on as many pages as you need and move or resize it. This is a visual signature, not a certificate-based digital signature: it adds no cryptographic seal, does not prove who signed, and does not detect later changes to the document.",
    usedFor: [
      "Signing offer letters, rental agreements and consent forms you return by email",
      "Signing school permission slips and everyday forms without printing them",
      "Adding initials to each page of a contract",
      "Approving invoices, timesheets or delivery notes",
    ],
    tips: [
      "For an uploaded signature, sign with a dark pen on plain white paper and photograph it in even light. Near-white pixels are made transparent, but shadows and grey paper will show as a box.",
      "Typed signatures use script fonts installed on your device, so the style can look different on a phone and a computer.",
      "Every placement uses the current signature. To add both a full signature and initials, sign and download, then load the signed file and place your initials in a second pass.",
      "Click a page to place the signature, drag it to move and drag the corner to resize. With a keyboard, arrow keys move it and Delete removes it.",
      "If a form asks for a digital signature certificate (DSC) or a specific e-sign service, this tool can't produce that kind of signature.",
    ],
    faqs: [
      {
        q: "Is this a legally valid signature?",
        a: "It depends on where you are and what you're signing. Image signatures are widely used for everyday agreements, but some documents need a certificate-based digital signature or a handwritten one. If you're unsure, ask the person or organisation receiving the document what they accept.",
      },
      {
        q: "What's the difference between this and a digital signature?",
        a: "A digital signature uses a certificate to cryptographically seal the file, so readers can see who signed and whether anything changed afterwards. This tool adds a picture of your signature to the page, which looks like a signature but carries none of that verification.",
      },
      {
        q: "Can I add the date next to my signature?",
        a: "Not in this tool. After signing, open the file in Edit PDF and add a text box with the date.",
      },
    ],
    guides: [
      { slug: "resize-signature-for-online-form", label: "Getting a clean signature image" },
      { slug: "browser-based-tools-are-more-private", label: "Why in-browser tools are more private" },
    ],
  },

  "redact-pdf": {
    about:
      "Redact PDF permanently removes what you cover. You draw black boxes over sensitive content, and when you apply, every page is turned into an image (about 144 dpi) with the boxes burned into the pixels, then rebuilt as a new PDF. The text under the boxes is gone, not just hidden, but selectable text is also lost on every page, including pages without boxes.",
    usedFor: [
      "Hiding account numbers and balances before sharing a statement",
      "Removing ID numbers, addresses or phone numbers from documents you send or publish",
      "Sharing a contract or invoice with prices or names blacked out",
      "Preparing documents for a public filing or a records request",
    ],
    tips: [
      "Draw boxes slightly larger than the text so no edges of letters peek out.",
      "There is no search. Go through every page yourself, including headers, footers and small print where names and numbers repeat.",
      "Links, bookmarks, form fields and document properties such as title and author are not copied to the redacted file.",
      "The output pages are images, so text can't be searched or copied. Run OCR PDF afterwards if you need a searchable copy; OCR can't bring back what you redacted.",
      "Keep the unredacted original separately. The redacted file can't be undone, and its size may go up or down compared with the original.",
    ],
    faqs: [
      {
        q: "Is the hidden text really removed?",
        a: "Yes. Many editors only draw a black shape over the text, which can still be selected and copied from under the box. Here each page is rebuilt from an image with the black box baked in, so the covered text is not in the file at all.",
      },
      {
        q: "Why can't I select any text after redacting?",
        a: "Every page is converted to an image so nothing hidden can survive underneath. That also removes the text layer from the rest of the page. OCR PDF can add a searchable layer again.",
      },
      {
        q: "Can it find and redact a word or number automatically?",
        a: "No. You draw each box by hand on the page preview. Check every page, since the same detail often appears more than once.",
      },
    ],
    guides: [
      { slug: "aadhaar-card-photo-size-format-2026", label: "When to mask your Aadhaar number" },
      { slug: "browser-based-tools-are-more-private", label: "Why in-browser tools are more private" },
    ],
  },

  "compare-pdf": {
    about:
      "Compare PDF renders two versions of a document and compares them page by page, pixel by pixel. Changed areas are tinted red, each page shows the percentage of pixels that changed, and you can switch between side by side, a 50% overlay and the difference view, or download the difference images as a ZIP. It compares how the pages look, not the text, so it can't list which words were added or removed.",
    usedFor: [
      "Checking a revised contract or agreement for changes nobody mentioned",
      "Proofing a print-ready file against the version you approved",
      "Confirming a compressed or re-exported PDF still looks the same as the original",
      "Spotting changed figures in a revised invoice, drawing or price list",
    ],
    tips: [
      "Put the older version in A (Original) and the newer one in B (Changed).",
      "Page 1 is compared with page 1, page 2 with page 2 and so on. If a page was inserted or deleted, every later page will show big changes, so line the files up first with Remove Pages or Extract Pages.",
      "When the files have different page counts, the extra pages are marked as added or removed instead of compared.",
      "A small wording change can reflow a whole paragraph, so the red area may be much bigger than the edit. Use side by side to read what actually changed.",
      "Pages under 0.1% changed are marked \"No visible change\". Faint scattered red usually means a difference in rendering or compression, not content.",
    ],
    faqs: [
      {
        q: "Does it show which words changed?",
        a: "No. It compares the rendered pages as images and highlights where they differ. You then read those areas yourself, using side by side or overlay view.",
      },
      {
        q: "What does the percentage mean?",
        a: "It is the share of pixels on that page whose color differs between the two versions by more than a small threshold. 0% means the pages look identical; a high number usually means content moved.",
      },
      {
        q: "Can I compare two scans of a paper document?",
        a: "You can, but results are noisy. Two scans never line up pixel for pixel, so most of the page will show as changed. It works best on PDFs exported from the same software.",
      },
    ],
    guides: [
      { slug: "best-ilovepdf-smallpdf-tinypng-alternatives-2026", label: "Comparing other free PDF tool sites" },
    ],
  },
};
