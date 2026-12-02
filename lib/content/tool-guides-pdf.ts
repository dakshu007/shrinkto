import type { ToolGuideMap } from "./tool-guides";

export const PDF_TOOL_GUIDES: ToolGuideMap = {
  "merge-pdf": {
    about:
      "Merge PDF joins two or more PDF files into a single document, page for page, in the order you add them. Pages are copied exactly as they are, so text stays selectable and nothing is re-compressed. Bookmarks from the original files are not carried over, and password-protected PDFs need to be unlocked first.",
    usedFor: [
      "Combining a cover letter, CV and certificates into one file for a job or college application",
      "Putting scanned pages from several sessions back into one document",
      "Sending one invoice pack or expense report instead of a dozen attachments",
      "Joining chapters or monthly statements into a single file for archiving",
    ],
    tips: [
      "The output follows the order of the file list. If you need a specific order, add the files one at a time, starting with the one that should come first.",
      "Remove a file from the list with its X button and add it again to move it to the end.",
      "If a file fails to load, it is probably password-protected. Run it through Unlock PDF and then merge.",
      "Merging does not shrink anything. If the combined file is too big to email or upload, run it through Compress PDF afterwards.",
      "Fillable form fields may not stay fillable after merging, so fill and flatten forms before you combine them.",
    ],
    faqs: [
      {
        q: "Can I change the order of the PDFs before merging?",
        a: "There is no drag-to-reorder. The files are merged in the order they appear in the list, so add them in the order you want, or remove one and add it again to send it to the end.",
      },
      {
        q: "Will merging reduce the quality of my pages?",
        a: "No. Each page is copied into the new file as-is, with no re-rendering or re-compression, so text, vector graphics and images look exactly like the originals.",
      },
      {
        q: "Why is my merged PDF so large?",
        a: "The merged file is roughly the sum of the files you added, since nothing is compressed. Use Compress PDF on the result if you need it smaller, for example under the 25 MB attachment limit of a personal Gmail account.",
      },
      {
        q: "Are bookmarks and links kept?",
        a: "Bookmarks (the outline panel) are not copied into the merged file. The pages themselves, including their visible content, are kept intact.",
      },
    ],
    guides: [
      { slug: "how-to-merge-pdf-files-into-one", label: "How to merge PDF files into one" },
      { slug: "shrink-pdf-for-email-attachment-limits", label: "Shrink a PDF for email attachment limits" },
    ],
  },

  "split-pdf": {
    about:
      "Split PDF breaks one PDF into several smaller PDFs. Type page ranges such as 1-3, 4-6, 7 and each range becomes its own file, or leave the box empty to get one PDF per page. Pages are copied without re-compression, so quality does not change.",
    usedFor: [
      "Separating a bundle of scanned documents into individual files",
      "Breaking a large report into chapters that are small enough to upload",
      "Sending each person only the pages that concern them",
      "Turning a multi-page bank statement into one file per month",
    ],
    tips: [
      "Separate ranges with commas. Each comma-separated part becomes a separate PDF, named part-1, part-2 and so on.",
      "A range can be a single page (7) or a span (4-6). A backwards range like 6-4 is read as 4-6.",
      "Ranges can overlap, so 1-5, 3-8 gives you two files that both contain pages 3 to 5.",
      "Page numbers beyond the end of the document are ignored, so check the page count first if a part comes out empty or missing.",
      "When you get several files, use Download all to save them in one ZIP instead of clicking each one.",
    ],
    faqs: [
      {
        q: "What happens if I leave the page ranges box empty?",
        a: "Every page becomes its own PDF. A 12-page document gives you 12 single-page files, which you can download together as a ZIP.",
      },
      {
        q: "What is the difference between Split PDF and Extract Pages?",
        a: "Split PDF can produce several files in one go, one per range. Extract Pages pulls the pages you pick into a single new PDF.",
      },
      {
        q: "Does splitting make each file smaller?",
        a: "Each part only contains its own pages, so it is usually smaller than the original. Fonts and images shared across pages are copied into every part that uses them, so the parts can add up to more than the original.",
      },
    ],
    guides: [
      { slug: "shrink-pdf-for-email-attachment-limits", label: "Get a PDF under email attachment limits" },
    ],
  },

  "remove-pages": {
    about:
      "Remove Pages deletes the pages you list and saves everything else as a new PDF. You type the page numbers to drop, such as 2, 5-7, and the remaining pages keep their original order and quality. There is no thumbnail view, so it helps to know the page numbers before you start.",
    usedFor: [
      "Dropping blank pages that a scanner or printer driver added",
      "Removing a cover sheet, ad page or terms section before sharing a document",
      "Taking out pages with personal details before sending a file on",
      "Trimming a long manual down to the sections you need",
    ],
    tips: [
      "Open the PDF in your viewer first and note the page numbers as the viewer shows them. Printed page numbers in a footer often differ from the real page position.",
      "Combine single pages and ranges in one go, for example 1, 4, 10-12.",
      "If you leave the box empty, no pages are removed and you get an unchanged copy.",
      "Removing a page deletes it from the file, but it does not black out text on the pages you keep. Use Redact PDF for that.",
    ],
    faqs: [
      {
        q: "Can I undo a removal?",
        a: "Your original file is never changed. The result is saved as a new file ending in -edited, so if you removed the wrong page, start again from the original.",
      },
      {
        q: "Should I use Remove Pages or Extract Pages?",
        a: "Use Remove Pages when you want to drop a few pages and keep most of the document. Use Extract Pages when you only want to keep a few pages.",
      },
      {
        q: "Will the page numbers printed on the pages update?",
        a: "No. Numbers printed in headers or footers are part of the page content and stay as they were. Run Add Page Numbers on the result if you need fresh numbering.",
      },
    ],
    guides: [
      { slug: "how-to-merge-pdf-files-into-one", label: "Merging and organizing PDF pages" },
    ],
  },

  "extract-pages": {
    about:
      "Extract Pages copies the pages you choose into a new, separate PDF and leaves the original untouched. Enter pages like 1, 3-5 and you get one file containing just those pages, at full quality. The pages always come out in their original document order, whatever order you type them in.",
    usedFor: [
      "Pulling the signed page out of a contract to send back",
      "Saving one chapter or one chart from a long report",
      "Sending only the relevant pages of a statement as proof of address or income",
      "Making a short handout from a longer set of slides exported to PDF",
    ],
    tips: [
      "Typing 5, 1 still gives you page 1 followed by page 5. To get a different order, extract each page separately and join them with Merge PDF in the order you want.",
      "Leaving the box empty copies every page, which is a quick way to make a clean re-saved copy.",
      "Duplicate numbers are ignored, so 2, 2-4 gives pages 2, 3 and 4 once each.",
      "If you need several separate files instead of one, use Split PDF with comma-separated ranges.",
    ],
    faqs: [
      {
        q: "Does extracting pages remove them from my original PDF?",
        a: "No. Your original stays exactly as it was. The extracted pages are saved as a new file ending in -extracted.",
      },
      {
        q: "Can I extract pages into separate files?",
        a: "This tool makes one file from all the pages you pick. To get one file per page or per range, use Split PDF.",
      },
      {
        q: "Is the text still selectable in the extracted file?",
        a: "Yes. Pages are copied, not converted to images, so text, links on the page and image quality stay the same as in the original.",
      },
    ],
    guides: [
      { slug: "how-to-merge-pdf-files-into-one", label: "Combine extracted pages with Merge PDF" },
    ],
  },

  "organize-pdf": {
    about:
      "Organize PDF does two whole-document fixes: it can reverse the page order, and it can rotate every page by 90, 180 or 270 degrees. You can use either one or both at once. It does not drag pages into a custom order, and it cannot delete or rotate single pages.",
    usedFor: [
      "Fixing a scan where the feeder pulled pages last-to-first",
      "Turning a document that was scanned upside down the right way up in one step",
      "Rotating a landscape document so every page reads sideways correctly",
      "Flipping the order of a document that was printed or collated backwards",
    ],
    tips: [
      "Rotation adds to each page's existing rotation, so a page already turned 90 degrees ends up at 180 if you pick 90 again.",
      "To rotate only some pages, use Rotate PDF, which takes a page list.",
      "To put pages in a custom order, extract them in groups with Extract Pages and join the groups with Merge PDF.",
      "If you only need to drop pages, Remove Pages is quicker.",
    ],
    faqs: [
      {
        q: "Can I drag pages into a new order here?",
        a: "No. Organize PDF only reverses the full order. For a custom order, extract the pages you need in pieces and merge them back together in the sequence you want.",
      },
      {
        q: "Can I rotate just one page?",
        a: "Not with this tool, because the rotation applies to every page. Rotate PDF lets you enter specific pages, such as 3 or 2-4.",
      },
      {
        q: "Does rotating reduce quality?",
        a: "No. The pages are not re-rendered. The PDF just records a new rotation angle for each page, so text and images are untouched.",
      },
    ],
    guides: [
      { slug: "how-to-merge-pdf-files-into-one", label: "How to merge PDF files in the right order" },
    ],
  },

  "scan-to-pdf": {
    about:
      "Scan to PDF turns photos of paper pages into one PDF. On a phone, tap Take photo to use your camera, take one page at a time, and every shot is added to the same document. Each photo becomes a page the size of the photo, as taken, with no automatic cropping, straightening or contrast clean-up.",
    usedFor: [
      "Scanning a signed form to send back without a scanner",
      "Turning receipts into a single PDF for an expense claim",
      "Capturing notes, worksheets or homework pages as one file",
      "Making a PDF copy of an ID or certificate for an online application",
    ],
    tips: [
      "Place the page on a dark, plain surface and fill the frame with it. Since nothing is cropped automatically, whatever is in the photo ends up on the page.",
      "Shoot from straight above in even daylight to avoid shadows and slanted text.",
      "Pages are added in the order you take them. Remove a bad shot with its X button and retake it, but note the retake goes to the end.",
      "Phone photos are large, so the PDF can be several MB. Run it through Compress PDF before uploading to a site with a size limit.",
      "If you need the text to be searchable or copyable, run the finished PDF through OCR PDF.",
    ],
    faqs: [
      {
        q: "Can I scan several pages into one PDF?",
        a: "Yes. Keep tapping Take photo, or add images from your gallery, and every page is collected into one file called scanned-document.pdf.",
      },
      {
        q: "Does it crop or straighten the page automatically?",
        a: "No. Each photo is placed on its own page exactly as captured. Crop the photo on your phone first if you want only the paper in the shot.",
      },
      {
        q: "Can I use photos I already took, including iPhone HEIC photos?",
        a: "Yes. You can pick existing images instead of using the camera. HEIC photos from an iPhone are converted to JPEG in your browser before they go into the PDF.",
      },
    ],
    guides: [
      { slug: "convert-image-to-pdf-online-free-2026", label: "Convert images to PDF" },
      { slug: "compress-pdf-to-100kb", label: "Compress a scanned PDF to 100 KB" },
    ],
  },

  "compress-pdf": {
    about:
      "Compress PDF makes two versions of your file and keeps the smaller one: a lossless rewrite that keeps text selectable, and a version where each page is re-rendered as a JPEG image. If neither is smaller, you get your original back, so the result is never bigger. When the image version wins, the text is no longer selectable or searchable.",
    usedFor: [
      "Getting a PDF under the upload limit of a job, exam or government portal",
      "Fitting a document within the 25 MB attachment limit of a personal Gmail account",
      "Shrinking scanned documents and phone scans, which usually compress the most",
      "Reducing photo-heavy brochures or reports before sharing them",
    ],
    tips: [
      "Scans and photo-heavy PDFs shrink the most. PDFs that are mostly typed text are often already small and may barely change.",
      "Start with Balanced. Use Smallest file only if you still need to go lower, and check that small print is still readable.",
      "If you need to keep text selectable or searchable, compare the result in your viewer. If you cannot select text, the image version was used.",
      "Links, bookmarks and form fields do not survive in the image version, so keep the original for anything interactive.",
      "To combine files and then compress, merge first and compress the merged file once.",
    ],
    faqs: [
      {
        q: "Why did my PDF barely get smaller?",
        a: "Text-only PDFs are already compact, and if neither method beats your original, ShrinkTo returns the original rather than a bigger file. The biggest savings come from scanned pages and large photos.",
      },
      {
        q: "Why can't I select text in the compressed PDF?",
        a: "For scans and image-heavy files the smallest version is usually the one where pages are re-rendered as images. Those pages look the same but contain no text layer. Try Best quality, or keep the original if selectable text matters.",
      },
      {
        q: "What do the three quality settings change?",
        a: "They set the resolution and JPEG quality used for the image version. Smallest file uses lower resolution and stronger compression, Best quality uses higher resolution and lighter compression, and Balanced sits between them.",
      },
      {
        q: "Can I compress a PDF to an exact size like 100 KB?",
        a: "This page picks the best result for the quality you choose. For a specific target, use the Compress PDF to 100 KB, 200 KB or 500 KB pages, which aim for that size.",
      },
    ],
    guides: [
      { slug: "compress-pdf-to-100kb", label: "How to compress a PDF to 100 KB" },
      { slug: "shrink-pdf-for-email-attachment-limits", label: "Shrink a PDF for email attachment limits" },
      { slug: "compress-pdf-without-watermark-2026", label: "Compress a PDF without a watermark" },
    ],
  },

  "repair-pdf": {
    about:
      "Repair PDF opens your file with a lenient parser and saves a fresh, cleanly structured copy. That fixes many PDFs with broken cross-reference tables or non-standard structure that some viewers or upload forms reject. It cannot rebuild pages whose content is missing or truncated, so a file that was cut off mid-download may still not open.",
    usedFor: [
      "Fixing a PDF that opens in one app but shows an error in another",
      "Getting a file past an upload form that says the PDF is invalid or corrupted",
      "Cleaning up PDFs exported by older software or unusual scanners",
      "Re-saving a file so other tools on this site can process it",
    ],
    tips: [
      "If the file came from email or a download, try downloading it again first. A truncated file is the most common cause of a PDF that will not open, and re-saving cannot add back missing data.",
      "Check the repaired copy page by page before you delete the original.",
      "If repair succeeds but the file is still rejected for size, run the repaired copy through Compress PDF.",
      "For a file that is password-protected, use Unlock PDF with the password instead.",
    ],
    faqs: [
      {
        q: "What kind of damage can this fix?",
        a: "It fixes structural problems, such as a broken page index or non-standard formatting, that stop some apps from reading the file. It cannot recover pages or images whose data is missing from the file.",
      },
      {
        q: "Why do I still get an error after repairing?",
        a: "If the parser cannot read the file at all, there is nothing to rebuild. This usually means the file is incomplete or is not really a PDF. Getting a fresh copy from the sender is the best fix.",
      },
      {
        q: "Will repairing change how my pages look?",
        a: "No. The page content is copied as-is into a new file structure. Only the internal organization of the file changes.",
      },
    ],
    guides: [
      { slug: "browser-based-tools-are-more-private", label: "Why browser-based PDF tools are more private" },
    ],
  },

  "ocr-pdf": {
    about:
      "OCR PDF reads the text in a scanned PDF and adds an invisible text layer on top of each page image, so you can search, select and copy the words. It supports English, Spanish, French, German and Portuguese, and everything runs on your device, which means long documents take a while. Every page in the output is an image with hidden text, so any original selectable text is replaced by the OCR result.",
    usedFor: [
      "Making a scanned contract or letter searchable with Ctrl+F",
      "Copying text out of a scanned page instead of retyping it",
      "Making archived paperwork findable by desktop search",
      "Preparing scanned pages so screen readers and other tools can read the text",
    ],
    tips: [
      "Pick the language of the document before you start. The wrong language noticeably lowers accuracy, especially for accented characters.",
      "Clear, straight, high-contrast scans give the best results. Handwriting and stylized fonts are often misread.",
      "Only run OCR on scans. If you can already select text in your PDF, it does not need OCR.",
      "Spot-check the result by searching for a few words you can see on the page.",
      "The output can be larger than the input because each page is re-saved as an image. Use Compress PDF afterwards if needed, then check that text is still selectable.",
    ],
    faqs: [
      {
        q: "How do I know if my PDF needs OCR?",
        a: "Open it and try to select a word. If you can't highlight text, or search finds nothing, the pages are images and OCR will help.",
      },
      {
        q: "Will the PDF look different after OCR?",
        a: "The pages look the same, because the original page image stays visible. The recognized text sits invisibly on top, lined up with the words you see.",
      },
      {
        q: "Why is OCR slow on my file?",
        a: "Text recognition runs on your own device rather than on a server, one page at a time. A long document can take several minutes, and older phones and laptops are slower.",
      },
      {
        q: "Can it recognize documents with mixed languages?",
        a: "You choose one language per run. Text in that language is read best, and words in other languages may come out with errors.",
      },
    ],
    guides: [
      { slug: "browser-based-tools-are-more-private", label: "Why on-device processing keeps documents private" },
    ],
  },

  "jpg-to-pdf": {
    about:
      "JPG to PDF puts one or more images into a single PDF, one image per page, in the order you add them. It takes JPG, PNG, WebP and iPhone HEIC photos. Choose Fit to image for pages exactly the size of each image, or A4 or Letter to center each image on a standard page with a small margin.",
    usedFor: [
      "Submitting photos of documents where a form only accepts PDF",
      "Combining scanned pages or screenshots into one shareable file",
      "Turning a photo of a signed page into a PDF to email back",
      "Making a simple photo booklet or portfolio as a single file",
    ],
    tips: [
      "Use A4 or Letter if the PDF will be printed or the portal expects a standard page size. Fit to image is better for screen viewing.",
      "Images go into the PDF in the order they appear in the list. Add them one at a time if the order matters.",
      "JPG photos are placed as-is with no extra compression, so the PDF is about the size of your images combined. Compress the images first, or run Compress PDF on the result, for small upload limits.",
      "PNG, WebP and HEIC images are converted before embedding, and PNGs can make a large PDF. Convert them to JPG first if size matters.",
      "Crop and rotate photos before converting, since the tool places each image exactly as it is.",
    ],
    faqs: [
      {
        q: "Will my images lose quality in the PDF?",
        a: "JPG files are embedded unchanged, so there is no loss. PNG and WebP images are converted losslessly. iPhone HEIC photos are first converted to a high-quality JPG, which is a very small loss you are unlikely to notice.",
      },
      {
        q: "Can I put several images on one page?",
        a: "No. Each image gets its own page. If you need a collage, combine the images into one picture first.",
      },
      {
        q: "What is the difference between JPG to PDF and Scan to PDF?",
        a: "Both turn images into a PDF. Scan to PDF adds a camera button for phones and always uses pages the size of the photo. JPG to PDF lets you pick A4 or Letter pages.",
      },
    ],
    guides: [
      { slug: "convert-image-to-pdf-online-free-2026", label: "Convert images to PDF online" },
      { slug: "heic-to-jpg-convert-iphone-photos", label: "Working with iPhone HEIC photos" },
    ],
  },

  "word-to-pdf": {
    about:
      "Word to PDF reads a .docx file, lays out its text, headings, lists, tables and images, and saves the result as A4 pages. The pages are saved as images of the document, so text in the PDF is not selectable or searchable. Layout is approximate: fonts, headers and footers, columns and manual page breaks from Word are not kept.",
    usedFor: [
      "Turning a simple letter or CV into a PDF when you don't have Word installed",
      "Making a read-only copy of a document to share",
      "Converting a .docx on a phone or shared computer without installing anything",
      "Sending a document to someone who cannot open Word files",
    ],
    tips: [
      "Use .docx files. Older .doc files from Word 97-2003 are not supported by the converter, so open them in Word or another editor and save as .docx first.",
      "Page breaks are placed automatically every A4 page length, so a line of text can be split across two pages. Check the result before sending.",
      "Simple documents (text, headings, basic tables) convert best. Text boxes, columns and complex layouts may move.",
      "If the PDF must have selectable text, or must match the Word layout exactly, use Save as PDF in Word, Google Docs or LibreOffice.",
    ],
    faqs: [
      {
        q: "Why can't I select or copy text in the PDF?",
        a: "The document is rendered to an image and placed on PDF pages, so the pages contain pictures of text. Run the PDF through OCR PDF if you need searchable text.",
      },
      {
        q: "Will my fonts and formatting be kept?",
        a: "Headings, bold, italics, lists, tables and images come through. Your original fonts, headers, footers, margins and page breaks do not, because the document is re-laid out in a standard style.",
      },
      {
        q: "Can I convert an old .doc file?",
        a: "Not reliably. The converter reads the .docx format, so save the file as .docx in a word processor and convert that.",
      },
    ],
    guides: [
      { slug: "compress-pdf-to-100kb", label: "Make the converted PDF smaller" },
    ],
  },

  "powerpoint-to-pdf": {
    about:
      "PowerPoint to PDF pulls the text and the first image from each slide of a .pptx file and lays them out on landscape A4 pages, one page per slide. The first line of each slide is used as a title and the rest as bullet points. It is not a visual copy of your slides: backgrounds, positions, fonts, shapes, charts and animations are not reproduced.",
    usedFor: [
      "Getting the text of a deck into a PDF handout",
      "Sharing a readable outline of a presentation with someone who has no PowerPoint",
      "Making a quick text reference of slides to print and annotate",
      "Checking the content of a .pptx file on a device without presentation software",
    ],
    tips: [
      "Only .pptx is supported. Save older .ppt files as .pptx in PowerPoint first.",
      "Only JPG and PNG pictures are carried over, and only the first one on each slide. Charts, SmartArt and diagrams do not appear.",
      "Very text-heavy slides can be cut off at the bottom of the page, so keep the original deck for the full content.",
      "If the PDF must look exactly like your slides, export it from PowerPoint, Keynote or Google Slides with Save as PDF.",
    ],
    faqs: [
      {
        q: "Will the PDF look like my slides?",
        a: "No. You get the slide text as a title and bullets, plus one image per slide where available, on a plain white page. Designs, layouts and colours are not recreated.",
      },
      {
        q: "Are speaker notes included?",
        a: "No. Only the text on the slides themselves is read. Speaker notes are skipped.",
      },
      {
        q: "What happens to a slide with no text or pictures?",
        a: "It still gets a page, with a short note saying the slide had no text or images that could be extracted, so the page count matches your deck.",
      },
    ],
    guides: [
      { slug: "best-ilovepdf-smallpdf-tinypng-alternatives-2026", label: "Comparing browser PDF tools" },
    ],
  },

  "excel-to-pdf": {
    about:
      "Excel to PDF reads .xlsx, .xls and .csv files, turns every worksheet into a table with the sheet name above it, and places them one after another on landscape A4 pages. The tables are saved as images, so text in the PDF is not selectable. Charts, images, cell colours and print settings from Excel are not carried over.",
    usedFor: [
      "Sharing a price list, timetable or budget as a read-only file",
      "Turning a CSV export into something easy to view and print",
      "Attaching a spreadsheet to an application that only accepts PDF",
      "Getting a quick printable view of every sheet in a workbook",
    ],
    tips: [
      "The whole table is scaled to fit the page width, so very wide sheets come out with small text. Hide or delete unneeded columns first.",
      "Pages are cut at fixed heights, so a row can be split across two pages, and a new sheet does not always start on a new page.",
      "Cells show their calculated values, not formulas.",
      "Delete empty or helper sheets before converting, since every sheet in the workbook is included.",
      "For exact print layouts with page breaks and headers, use Save as PDF in Excel, Google Sheets or LibreOffice.",
    ],
    faqs: [
      {
        q: "Are all sheets in the workbook converted?",
        a: "Yes. Every worksheet is included in order, each with its name as a heading. Remove sheets you don't want before converting.",
      },
      {
        q: "Will charts and formatting appear?",
        a: "Charts, images and Excel's colours and fonts are not included. You get the cell values as a plain bordered table with the first row shaded as a header.",
      },
      {
        q: "Can I convert a CSV file?",
        a: "Yes. A CSV is treated as a single sheet and turned into a table on landscape pages.",
      },
    ],
    guides: [
      { slug: "shrink-pdf-for-email-attachment-limits", label: "Shrink a PDF for email attachment limits" },
    ],
  },

  "html-to-pdf": {
    about:
      "HTML to PDF converts an HTML file (.html or .htm) or a plain text file that you have on your device into A4 PDF pages. It does not take a web address, so save the page as a file first. Scripts are removed for safety, and the pages are saved as images, so text and links in the PDF are not selectable or clickable.",
    usedFor: [
      "Turning a saved email, receipt or confirmation page into a PDF record",
      "Converting an HTML report or invoice template output into a shareable file",
      "Making a PDF from a plain .txt file such as notes or logs",
      "Archiving a simple static page you saved from the web",
    ],
    tips: [
      "Styles inside a <style> tag in the file are used. External stylesheet links are not loaded, so put the CSS in the file if the look matters.",
      "Images embedded in the file load most reliably. Images from other websites only appear if that site allows it, and relative paths to files on your computer will not load.",
      "Content that is built by JavaScript will not appear, because scripts are stripped. Save the page after it has loaded, or print it from the browser instead.",
      "Plain .txt files are set in a monospace font with line wrapping, which suits code and logs.",
      "Long pages are cut at fixed A4 heights, so a line of text can split across two pages.",
    ],
    faqs: [
      {
        q: "Can I paste a website URL to convert it?",
        a: "No. This tool converts HTML files from your device. Save the web page as an HTML file first, or use your browser's Print and Save as PDF option for a live page.",
      },
      {
        q: "Why is my page missing its styling or images?",
        a: "Linked stylesheets and images with relative paths cannot be loaded from a standalone file. Put the CSS inside a style tag and embed the images in the file.",
      },
      {
        q: "Are links in the HTML clickable in the PDF?",
        a: "No. The page is rendered as an image on each PDF page, so links and text are part of the picture.",
      },
    ],
    guides: [
      { slug: "browser-based-tools-are-more-private", label: "Why browser-based tools are more private" },
    ],
  },

  "pdf-to-jpg": {
    about:
      "PDF to JPG turns every page of a PDF into its own JPG image at 144 DPI. A quality slider from 0.4 to 1 trades file size against sharpness. All pages are converted, and you can save them one at a time or together in a ZIP.",
    usedFor: [
      "Uploading a document to a form that only accepts images",
      "Sharing a page on chat apps or social media, where images preview better than PDFs",
      "Inserting a page into slides or a document as a picture",
      "Turning a one-page certificate or ID scan into a photo for an application",
    ],
    tips: [
      "The default 0.85 suits most uses. Lower it if the images are too large, or raise it to 1 for small print.",
      "If a portal needs an image under a set KB size, convert here first, then use an image compressor on the page you need.",
      "Every page is converted. For just one page, extract it with Extract Pages first to save time on long documents.",
      "Transparent areas become white, since JPG has no transparency.",
      "Choose PDF to PNG instead for pages with sharp line art or text you plan to edit as an image.",
    ],
    faqs: [
      {
        q: "What resolution are the JPG images?",
        a: "Pages are rendered at 144 DPI. An A4 page comes out around 1190 by 1684 pixels, which is clear on screen and fine for most uploads.",
      },
      {
        q: "Can I convert only some pages?",
        a: "The tool converts every page. To get specific pages, use Extract Pages to make a smaller PDF first, then convert that.",
      },
      {
        q: "How are the images named?",
        a: "Each image is named after your PDF plus its page number, for example report-page-3.jpg, so they stay in order.",
      },
    ],
    guides: [
      { slug: "convert-pdf-to-jpg-online-free-2026", label: "Convert PDF to JPG online" },
      { slug: "reduce-image-size-in-kb", label: "Reduce the image size in KB" },
    ],
  },

  "pdf-to-png": {
    about:
      "PDF to PNG renders each page of a PDF as a lossless PNG image, so text and lines stay sharp with no compression artifacts. You can pick 72, 144 or 216 DPI. PNG files are larger than JPG, and pages are rendered on a white background, not a transparent one.",
    usedFor: [
      "Capturing diagrams, floor plans or charts from a PDF with crisp edges",
      "Getting page images for documentation, slides or a website",
      "Saving pages for editing in an image editor without JPEG artifacts",
      "Making clean screenshots of contract clauses or tables to share",
    ],
    tips: [
      "72 DPI matches the page's on-screen size at 100 percent. Use 144 DPI for most purposes and 216 DPI when you need to zoom in or print.",
      "Higher DPI makes files much larger. 144 DPI has four times the pixels of 72 DPI, and 216 DPI has more than twice the pixels of 144 DPI.",
      "For photo-heavy pages or strict upload size limits, PDF to JPG gives much smaller files.",
      "Every page is converted. Extract just the pages you need first for long documents.",
    ],
    faqs: [
      {
        q: "Should I choose PNG or JPG?",
        a: "PNG keeps text and line drawings perfectly sharp and is best for diagrams and screenshots. JPG is much smaller and fine for scanned pages and photos.",
      },
      {
        q: "Will the PNG have a transparent background?",
        a: "No. Each page is rendered on white, so the background is solid white even if the PDF page itself has no background.",
      },
      {
        q: "How big will the images be?",
        a: "At 144 DPI an A4 page is about 1190 by 1684 pixels, and at 216 DPI about 1786 by 2526. File size depends on content: plain text pages are small, scans and photos are much larger.",
      },
    ],
    guides: [
      { slug: "jpeg-vs-png-vs-webp-vs-avif", label: "JPEG vs PNG vs WebP vs AVIF" },
      { slug: "convert-pdf-to-jpg-online-free-2026", label: "Converting PDF pages to images" },
    ],
  },
};
