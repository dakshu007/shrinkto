import type { BlogPost } from "../blog";

export const post: BlogPost = {
  slug: "resize-image-for-instagram",
  image: "/blog/resize-image-for-instagram.png",
  title: "Resize Image for Instagram: Post, Portrait and Story Sizes",
  description:
    "Instagram keeps photos up to 1080 px wide in ratios from 1.91:1 to 3:4 and crops the rest. Here's how to resize for posts and Stories, with or without cropping.",
  date: "2026-12-10",
  readMins: 6,
  focus: "extension",
  tags: ["guide", "chrome extension", "instagram", "resize"],
  relatedTools: ["resize-image", "crop-image", "compress-image", "profile-picture-resizer"],
  body: [
    { type: "p", text: "To resize an image for Instagram, make it 1080 pixels wide in a shape Instagram supports. Instagram's help center says a photo between 320 and 1080 pixels wide keeps its resolution when its aspect ratio is between 1.91:1 and 3:4 (1080 wide by 566 to 1440 tall), and a photo outside that range gets cropped. In Chrome, ShrinkTo's **Square post** (1080×1080), **Portrait post** (1080×1350) and **Story** (1080×1920) presets do it in one click by center-cropping; to keep the whole photo, use the **Social post** preset, which scales to 1080 px wide without cropping." },
    { type: "p", text: "Below are the sizes Instagram actually documents, what each preset does to your photo, and how to post without losing the edges." },
    { type: "cta", title: "Get Instagram sizes in one click", text: "Square, portrait and Story presets, or keep the whole photo at 1080 px wide. Works on one photo or a whole batch, on your device.", href: "/chrome-extension-shrinkto-pro", label: "Add ShrinkTo to Chrome, free" },

    { type: "h2", text: "What Size Should an Instagram Post Be?" },
    { type: "p", text: "Instagram's page on [image resolution](https://help.instagram.com/1631821640426723/) gives the rules for feed photos. Photos wider than 1080 pixels are sized down to 1080. Photos narrower than 320 pixels are enlarged to 320. Anything in between keeps its resolution, as long as the shape is between 1.91:1 (landscape) and 3:4 (portrait). If the ratio is not supported, Instagram crops the photo to fit one that is." },
    { type: "table", headers: ["Shape", "Ratio", "Size at 1080 px wide", "Where the number comes from"], rows: [
      ["Square", "1:1", "1080×1080", "Inside Instagram's supported range"],
      ["Portrait", "4:5", "1080×1350", "Inside Instagram's supported range"],
      ["Tallest portrait", "3:4", "1080×1440", "Instagram's upper limit for photos"],
      ["Widest landscape", "1.91:1", "1080×566", "Instagram's lower limit for photos"],
      ["Story", "9:16", "1080×1920", "Not published by Instagram's help center (see below)"],
      ["Reel cover", "1:1.55", "420×654", "Instagram's recommended cover size"],
    ] },
    { type: "p", text: "Two notes on that table. First, 1080×1350 is still a safe portrait size, but it is no longer the tallest: Instagram now documents 3:4, which is 1080×1440. ShrinkTo has no 3:4 preset, so for that shape open **Pixels**, choose **Exact** and type 1080 and 1440. Second, Instagram's help center does not publish a Story photo size. Meta's [Ads Guide for Instagram Stories](https://www.facebook.com/business/ads-guide/update/image/instagram-story) recommends a 9:16 ratio, which is what 1080×1920 is. The reel cover size comes from Instagram's [reel size page](https://help.instagram.com/1038071743007909)." },

    { type: "h2", text: "Do ShrinkTo's Instagram Presets Crop, Pad or Stretch?" },
    { type: "p", text: "They crop. We checked the code: the Square post, Portrait post and Story presets use ShrinkTo's **Exact** mode, which scales the photo until it fills the frame and trims the overflow equally from both sides. It never stretches a face and never adds white or blurred borders." },
    { type: "p", text: "Here is how much each preset keeps from a typical 4000×3000 landscape photo:" },
    { type: "table", headers: ["Preset", "Output", "Part of the original kept", "Trimmed"], rows: [
      ["Square post", "1080×1080", "The central 3000×3000", "500 px from each side"],
      ["Portrait post", "1080×1350", "The central 2400×3000", "800 px from each side"],
      ["Story", "1080×1920", "The central 1688×3000", "About 1156 px from each side"],
      ["Social post", "1080×810", "All of it", "Nothing"],
    ] },
    { type: "p", text: "So a landscape group photo loses its outer people in Portrait or Story. A portrait photo going into Square loses some top and bottom instead. Exact mode also enlarges a photo smaller than the preset to reach 1080 wide, which Instagram does not need, since it keeps anything from 320 to 1080 pixels wide as it is." },

    { type: "h2", text: "How Do You Resize a Photo for Instagram Without Cropping?" },
    { type: "p", text: "Check the shape first. A photo whose ratio already sits between 1.91:1 and 3:4, such as a 4:3 or 3:4 camera photo or a 16:9 landscape, needs no crop at all. Shrink it to 1080 pixels wide and Instagram keeps it whole." },
    { type: "ul", items: [
      "**In ShrinkTo:** use the **Social post** preset (1080 px wide, under 500 KB). It keeps the photo's shape and never enlarges a smaller one. Or open **Pixels**, choose **Fit in**, type 1080 for the width and leave the height empty.",
      "**If the photo is taller than 3:4** (a phone screenshot, for example), something has to give. Instagram will crop it, so it is better to choose the crop yourself with Exact or the freeform [crop tool](/crop-image).",
      "**If you want borders instead of a crop,** use a design app that adds padding. ShrinkTo does not add borders.",
    ] },

    { type: "h2", text: "How Do You Resize Images for Instagram With the Extension?" },
    { type: "ol", items: [
      "**Click the ShrinkTo icon** in your Chrome toolbar.",
      "**Set the file size first.** The Instagram presets set the pixels and keep whatever size target you already have, and the default 100 KB is tight for 1080×1350. Click the **500 KB** or **1 MB** stop on the slider, or type a number into the big readout.",
      "**Pick the preset.** In the popup, click the **…** (More presets) chip to show all of them, then tap **Square post**, **Portrait post**, **Story** or **Social post**.",
      "**Add your photos.** Drop them in, click the drop area to browse, or paste one with **Ctrl+V**. Several photos for a carousel? Drop them all; they get the same size.",
      "**Check the crop.** Click a thumbnail to open the before and after view. If a photo is sideways, use the rotate buttons there.",
      "**Save.** Click **Save image**, or **Save all** for a batch, then move the files to your phone or upload them from your computer.",
    ] },
    { type: "p", text: "For more than a handful of photos, open Studio in a full tab with **Alt+Shift+D**; our [bulk image compressor guide](/blog/bulk-image-compressor-chrome-extension) walks through batches. You may also see a **Print DPI** setting. It only matters for printing; pixels decide how a photo looks on a screen, as our guide to [changing image DPI to 300](/blog/change-image-dpi-to-300) explains." },

    { type: "h2", text: "Can You Resize for Instagram Without Installing Anything?" },
    { type: "p", text: "Yes. On Windows, the Photos editor's **Crop** tool lets you [select an aspect ratio, including options for social media](https://support.microsoft.com/en-us/windows/apps/photos/edit-photos-and-videos-in-windows). On a Mac, Preview can [crop with a selection and change an image's dimensions](https://support.apple.com/guide/preview/prvw2015/mac) through **Adjust Size**. In the browser, the [ShrinkTo resize tool](/resize-image) takes a width and height: one value keeps the shape, both values give an exact, center-cropped size, and there is a one-tap 1080×1080 button." },
    { type: "p", text: "Since Instagram sizes anything wider than 1080 pixels down on its own, the shape is the part you must get right. Resizing to 1080 yourself mainly gives you a smaller file to move to your phone and control over how it is compressed." },
    { type: "table", headers: ["Method", "Sets the shape", "Sets 1080 px wide", "Cost"], rows: [
      ["ShrinkTo extension", "Presets in one tap, or Exact", "Yes", "Free, 5 images a day"],
      ["ShrinkTo Pro", "Same, for unlimited images, plus ZIP", "Yes", "$4.99 once"],
      ["shrinkto.com resize tool", "Type width and height (1080×1080 button)", "Yes", "Free"],
      ["Windows Photos editor", "Crop with aspect ratio options", "Not covered in Microsoft's guide", "Built in"],
      ["Preview on Mac", "Crop by selection", "Yes, with Adjust Size", "Built in"],
    ] },

    { type: "h2", text: "Is the Free Plan Enough for Instagram?" },
    { type: "p", text: "For most people, yes. Every preset, resize mode and the before and after view work on the free plan, for 5 images a day. Pro, a one-time $4.99, is worth it if you post a lot: unlimited images, ZIP downloads, and a **Text watermark** that puts your handle in a corner, the center or tiled across every photo, with its own opacity and size." },
    { type: "p", text: "Whichever plan you use, the photos are processed on your device, and location and camera data is removed from every image ShrinkTo saves. That matters for photos taken at home; see [how to remove location data from photos](/blog/remove-location-data-from-photos)." },

    { type: "cta", title: "Post at the right size, every time", text: "1080×1080, 1080×1350 and 1080×1920 presets, or the whole photo at 1080 px wide. Free for 5 images a day, $4.99 once for unlimited.", href: "/chrome-extension-shrinkto-pro", label: "Get ShrinkTo for Chrome" },
  ],
  faqs: [
    { q: "What is the best image size for an Instagram post?", a: "1080 pixels wide, in a ratio between 1.91:1 and 3:4. That means 1080×1080 for square, 1080×1350 for the common 4:5 portrait, and up to 1080×1440 for the tallest 3:4 portrait, according to Instagram's help center." },
    { q: "Why does Instagram crop my photo?", a: "Instagram crops photos whose aspect ratio falls outside 1.91:1 to 3:4, such as tall phone screenshots. Resize or crop the photo to a supported shape yourself so you decide what is cut." },
    { q: "What size is an Instagram Story?", a: "Instagram's help center does not publish a Story photo size. Meta's ads guide recommends a 9:16 ratio for Stories, and 1080×1920 is 9:16." },
    { q: "How do I post a full photo on Instagram without cropping?", a: "If the photo's ratio is already between 1.91:1 and 3:4, just shrink it to 1080 pixels wide, for example with ShrinkTo's Social post preset. Taller or wider photos need a crop or added borders." },
    { q: "Does ShrinkTo stretch photos to fit 1080×1350?", a: "No. The Instagram presets center-crop: the photo is scaled to fill the frame and the overflow is trimmed equally from both sides, so nothing is stretched or padded." },
  ],
};
