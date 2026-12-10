import type { BlogPost } from "../blog";

export const post: BlogPost = {
  slug: "bulk-image-compressor-chrome-extension",
  image: "/blog/bulk-image-compressor-chrome-extension.png",
  title: "Bulk Image Compressor for Chrome: Shrink Many Photos at Once",
  description:
    "A bulk image compressor shrinks a whole batch to one size target in a single pass. Here's how to do it in Chrome, what's free, and when a ZIP is worth Pro.",
  date: "2026-12-07",
  readMins: 7,
  focus: "extension",
  tags: ["guide", "chrome extension", "compression", "batch"],
  relatedTools: ["compress-image", "heic-to-jpg", "resize-image", "convert-image"],
  body: [
    { type: "p", text: "To compress multiple images at once, use a bulk image compressor that applies one size target to every file in the batch. In Chrome, the quickest way is ShrinkTo Studio: set one target such as 200 KB, drop all your photos in, and click **Save all** (free for 5 images a day) or **Download ZIP** (Pro, $4.99 once). If you need more than 5 a day without paying, the [ShrinkTo web compressor](/compress-image) also batches and zips, with no daily cap." },
    { type: "p", text: "This guide shows the exact clicks, how the free allowance is counted, how to handle a whole folder or iPhone photos, and when a no-install tool is all you need." },
    { type: "cta", title: "Shrink a whole batch to one size in Studio", text: "Pick 100 KB, 200 KB or any number, drop in your photos, save them all. Runs on your device, free for 5 images a day.", href: "/chrome-extension-shrinkto-pro", label: "Add ShrinkTo to Chrome, free" },

    { type: "h2", text: "What Does a Bulk Image Compressor Actually Do?" },
    { type: "p", text: "A bulk (or batch) image compressor takes many files and runs the same settings on each one, so you are not repeating the same steps 30 times. The setting that matters most is the size target. A quality slider gives you a different file size for every photo, while a target like \"under 200 KB\" gives you files that all pass the same upload limit." },
    { type: "p", text: "ShrinkTo's engine searches for the highest quality that still fits the target, image by image, and only trims pixels when quality alone can't get there. Results usually land a little under the number you picked, and a file is never made bigger than the original when the format and dimensions stay the same. The extension works on several images in parallel (up to four, depending on your computer's processor), so a batch finishes faster than one-by-one tools. For the details of target-size compression, see [how to compress an image to an exact file size](/blog/compress-image-to-exact-file-size)." },

    { type: "h2", text: "How Do You Compress Multiple Images at Once in Chrome?" },
    { type: "p", text: "The popup handles batches too, but Studio is built for them: it opens in a full tab with the settings on the left and an image card for each file on the right." },
    { type: "ol", items: [
      "**Open Studio.** Click the ShrinkTo icon in your toolbar, then the **Open Studio in a tab** button at the top. You can also press **Alt+Shift+D**, or right-click the toolbar icon and choose **Open ShrinkTo Studio**.",
      "**Set one target for the whole batch.** Click a stop on the size slider (20 KB, 50 KB, 100 KB, 200 KB, 500 KB or 1 MB) or type any number into the big size readout. Click the **KB** label to switch to MB.",
      "**Pick dimensions and format if you need them.** Under **Dimensions**, choose **Original**, **Fit in** (shrink to fit inside a box), **Exact** (exact pixels, center-cropped) or **Scale** (a percentage). Under **Format**, **Auto** keeps each image's own format, or choose **JPG**, **WebP** or **PNG** for all of them.",
      "**Add the images.** Drop files anywhere on the page, click the drop area to browse and select several at once, or paste a copied image with **Ctrl+V** (Cmd+V on a Mac).",
      "**Check the results.** Each card shows the old size, the new size and the pixel dimensions. A card that says **smallest possible** could not reach the target at its current dimensions. Click a thumbnail to open the before and after slider with Fit, 2× and 4× zoom.",
      "**Save.** Click **Save all** to download every file, or **Download ZIP** to get one archive (Pro). Changed your mind about the target? Pick a new one and click **Re-shrink all**.",
    ] },

    { type: "h2", text: "How Do You Compress a Whole Folder of Images?" },
    { type: "p", text: "Studio has no folder picker, and if you drag the folder itself onto the page, ShrinkTo ignores it because a folder is not an image. Open the folder in your file manager instead, select the photos inside it, and drag the selection onto Studio. You can also click the drop area and select many files in the browse dialog." },
    { type: "p", text: "The extension reads JPG, PNG, WebP, GIF, BMP and AVIF. It can't read iPhone HEIC photos, and it tells you to export them as JPG first. The [HEIC to JPG converter](/heic-to-jpg) on shrinkto.com handles that in the browser, and the web compressor converts HEIC on its own when you drop it in." },

    { type: "h2", text: "What Is Free, and What Needs Pro?" },
    { type: "table", headers: ["Batch feature", "Free plan", "Pro ($4.99 once)"], rows: [
      ["Images per day", "5, resets at midnight your time", "Unlimited"],
      ["One target size for the whole batch", "Yes", "Yes"],
      ["Resize, format, presets, print DPI", "Yes", "Yes"],
      ["Save all (separate files)", "Yes", "Yes"],
      ["Rename one file before saving", "Yes, edit the name on its card", "Yes"],
      ["File name pattern for every file", "No", "Yes"],
      ["Download ZIP", "No", "Yes"],
      ["Combine the batch into one PDF", "No", "Yes"],
    ] },
    { type: "p", text: "Here is how the 5-a-day limit plays out with a batch. Each image takes one of today's slots when it starts. If you drop 12 photos on the free plan, the first 5 are compressed and the other 7 show **Daily free limit reached** and wait, with a button to go Pro. Re-shrinking images you have already done, with a new target or new dimensions, does not use more slots, and an image that fails is not counted. So you can try 200 KB, then 150 KB, on the same five photos without losing your allowance." },

    { type: "h2", text: "Save All or ZIP: Which Should You Use?" },
    { type: "p", text: "**Save all** downloads each image as its own file into your usual downloads folder, named like `beach-shrinkto.jpg`. If a file with that name already exists, Chrome adds a number instead of overwriting it. One tip: if you turned on **Ask where to save** in ShrinkTo's settings, you will get a save dialog for every file, so switch it off before a big batch." },
    { type: "p", text: "**Download ZIP** (Pro) puts the whole batch into one archive named with the date and count, for example `shrinkto-2026-12-07-24-images.zip`. That is easier to attach to an email, upload to a shared drive or hand to a client." },
    { type: "h3", text: "Custom File Names With Pro" },
    { type: "p", text: "Pro adds a **File name pattern** in Settings, applied to every image. It accepts `{name}` (the original name), `{kb}` (the new size), `{w}` and `{h}` (the new pixels) and `{date}`. The pattern `{name}-{w}x{h}` turns `beach.jpg` into `beach-1920x1080.jpg`. On the free plan you can still rename any single file by editing the name on its card before you save it." },

    { type: "h2", text: "Is a Free Web Tool Enough for Batch Compression?" },
    { type: "p", text: "Often, yes. The [ShrinkTo web compressor](/compress-image) runs in your browser too, has no daily limit, batches as many files as you drop in, and its **Download all** button makes one ZIP for free whenever there are two or more results. It also reads iPhone HEIC and can save AVIF. What it does not have: it works through the images one at a time rather than in parallel, it lives in a tab you have to open, and it has no right-click menu, print DPI setting or Square, Portrait and Story presets." },
    { type: "p", text: "Your computer may already have a batch resizer. On a Mac, Preview can [resize or reduce the file size of several images at once](https://support.apple.com/guide/preview/prvw2015/mac): open them in one window, select them in the sidebar and choose Tools > Adjust Size. On Windows, Microsoft's free PowerToys app adds [Image Resizer](https://learn.microsoft.com/en-us/windows/powertoys/image-resizer), which resizes a selection from the File Explorer right-click menu with **Resize with Image Resizer**. Both change pixels or quality, but neither lets you type a KB target." },
    { type: "table", headers: ["Method", "Exact KB target", "Batch limit", "One-file ZIP", "Cost"], rows: [
      ["ShrinkTo extension, free", "Yes", "5 images a day", "No (Save all)", "Free"],
      ["ShrinkTo extension, Pro", "Yes", "Unlimited", "Yes", "$4.99 once"],
      ["shrinkto.com compressor", "Yes", "No daily limit", "Yes", "Free"],
      ["Preview on Mac", "No", "Many files", "No", "Built in"],
      ["PowerToys Image Resizer", "No", "Many files", "No", "Free download"],
    ] },
    { type: "p", text: "Pick the extension when batches are a habit: it sits in your toolbar, remembers your last target, opens Studio with one shortcut and also shrinks images straight from web pages. Pick the website when you batch once in a while." },

    { type: "h2", text: "Tips for Large Batches" },
    { type: "ul", items: [
      "**Choose the target from the upload rule, not by feel.** Our [image upload size limits cheat sheet](/blog/image-upload-size-limits-cheat-sheet) lists common caps.",
      "**Set the pixels when you know where the photos are going.** The engine trims pixels on its own when it has to, but choosing **Fit in** with a width such as 2048 gives every file in the batch predictable dimensions. The **Email** preset does this for you (max 2048 px, under 1 MB).",
      "**Leave Format on Auto for mixed folders.** Photos stay JPG, and transparent PNGs stay PNG with their transparency kept. A PNG photo becomes JPG only when that is the only way to fit the target.",
      "**Making social posts?** The Square post, Portrait post and Story presets work on a whole batch. Our guide to [resizing images for Instagram](/blog/resize-image-for-instagram) explains how they crop.",
      "**Your files stay private.** Everything runs on your device, and location and camera data is removed from every image ShrinkTo saves. More in [removing location data from photos](/blog/remove-location-data-from-photos).",
    ] },

    { type: "cta", title: "Compress your next folder in one pass", text: "Studio, one target for every file, Save all for free. Go unlimited with ZIP downloads and file name patterns for $4.99, once.", href: "/chrome-extension-shrinkto-pro", label: "Get ShrinkTo for Chrome" },
  ],
  faqs: [
    { q: "How do I compress multiple images at once for free?", a: "Open ShrinkTo Studio in Chrome, set one target size, drop in your photos and click Save all. The free plan covers 5 images a day; for bigger batches without paying, the shrinkto.com compressor has no daily limit and zips the results." },
    { q: "Can I compress a whole folder of images?", a: "Yes, but select the photos inside the folder and drag them in, because dropping the folder itself is ignored. Any mix of JPG, PNG, WebP, GIF, BMP and AVIF works." },
    { q: "Does re-compressing the same images use up my free images?", a: "No. Each image counts once when it is first compressed, so changing the target and clicking Re-shrink all on the same images does not use more of your 5 daily images. Failed images are not counted either." },
    { q: "Is the ZIP download free?", a: "In the extension, Download ZIP is a Pro feature ($4.99 one time); free users can use Save all to download each file separately. The shrinkto.com web compressor makes a ZIP for free." },
    { q: "Does batch compression upload my photos?", a: "Not with ShrinkTo. The extension and the website both compress on your own device, and the extension removes location and camera data from every image it saves." },
  ],
};
