import type { BlogPost } from "../blog";

export const post: BlogPost = {
  slug: "make-signature-background-white",
  image: "/blog/make-signature-background-white.png",
  title: "Make Signature Background White: Clean a Photo of Your Signature",
  description:
    "To make a signature background white, turn the gray paper pure white, darken the ink and crop close. Free ways on your phone or PC, plus a one-click cleaner.",
  date: "2026-12-08",
  readMins: 7,
  focus: "extension",
  tags: ["guide", "chrome extension", "signature", "online forms"],
  relatedTools: ["signature-resizer", "crop-image", "increase-image-size-in-kb", "compress-image"],
  body: [
    { type: "p", text: "To make a signature background white, you have to push the gray, shadowy paper in your photo to pure white while keeping the ink dark, then crop close to the signature. You can do it free with your phone's document scanner or the brightness and levels tools in Windows Photos or Photos on Mac. The fastest way in Chrome is ShrinkTo's **Signature cleaner** (Pro, $4.99 once), which whitens the paper, darkens the ink and trims the margins in one switch, and the free **Signature** preset then sizes it to 140×60 pixels at 10 to 20 KB." },
    { type: "p", text: "Below: why signature photos come out gray, the free methods step by step, exactly what the cleaner does (and does not do), and how to meet the size rules on your form." },
    { type: "cta", title: "Turn a gray signature photo white in one switch", text: "White or transparent paper, darker ink, trimmed edges, then the right pixels and KB for your form. On your device, nothing uploaded.", href: "/chrome-extension-shrinkto-pro", label: "Add ShrinkTo to Chrome, free" },

    { type: "h2", text: "Why Does My Signature Photo Have a Gray Background?" },
    { type: "p", text: "A camera sets its exposure for the whole scene, so a sheet of white paper usually comes out light gray. Your phone also casts a soft shadow, and window light falls off from one side, so the paper is often brighter in one corner than another. Upload portals and the people who check them want a dark signature on a plain white background, and a gray, uneven one can get your form sent back." },
    { type: "p", text: "Simply raising the brightness rarely fixes it. The bright side of the paper turns white first, the shadowed side stays gray, and by the time the whole sheet is white, thin pen strokes have faded too. A good cleanup treats the paper and the ink separately." },

    { type: "h2", text: "How Do You Make a Signature Background White for Free?" },
    { type: "h3", text: "Start with a clean capture" },
    { type: "ul", items: [
      "Sign on blank white paper with a dark pen. Ruled or grid paper adds lines you then have to remove.",
      "Shoot in daylight from directly above, holding the phone so its shadow does not fall on the page.",
      "Fill most of the frame with the signature, but leave a little paper around it.",
    ] },
    { type: "h3", text: "On an Android phone: scan it with Google Drive" },
    { type: "p", text: "The Google Drive app has a built-in scanner. Tap the **Camera** button, photograph the signature, then use **Filter** to adjust the colors or make it grayscale and **Clean** to erase stains or stray marks. When you save, Google's [Drive scanning guide](https://support.google.com/drive/answer/3145835?hl=en&co=GENIE.Platform%3DAndroid) says you can choose .pdf or .jpg. Pick .jpg, because upload forms want an image." },
    { type: "h3", text: "On Windows: the Photos editor" },
    { type: "p", text: "Open the photo, select **Edit**, then **Enhance**. Under **Light**, raise **Exposure** or **Brightness** and add **Contrast** until the paper turns white. Microsoft's [Photos editing guide](https://support.microsoft.com/en-us/windows/apps/photos/edit-photos-and-videos-in-windows) also describes a **Background** tool that can **Replace** the background with a solid color (pick white) or **Remove** it to make it transparent, saved as PNG. It detects the background automatically, so zoom in and check that thin strokes were not swallowed." },
    { type: "h3", text: "On a Mac: Levels in Photos, or Preview" },
    { type: "p", text: "In the Photos app, open the image, click **Edit**, then **Adjust** and **Levels**. The **white point** handle sets the point at which light areas become completely white, according to Apple's [Levels guide](https://support.apple.com/guide/photos/apply-levels-adjustments-pht362f9034f/mac), so move it until the gray paper turns white while the ink stays dark. For a transparent signature, Preview has a **Remove Background** button that converts the image to PNG ([Apple's steps](https://support.apple.com/guide/preview/prvw15636/mac))." },
    { type: "p", text: "Then crop and size it. The free [Signature Resizer](/signature-resizer) on shrinkto.com sets 140×60 pixels and a 10 to 20 KB target in your browser, with no daily limit. If your form uses other numbers, the [crop tool](/crop-image) and [resize tool](/resize-image) take any size." },

    { type: "h2", text: "What Does ShrinkTo's Signature Cleaner Actually Do?" },
    { type: "p", text: "We read our own code for this, so here is precisely what happens when the **Signature cleaner** is on:" },
    { type: "ul", items: [
      "**It measures the paper locally.** The image is split into a grid of small blocks, and the brightest values in each block (and its neighbors) are taken as the paper there. A shadow in one corner or light falling off across the page is treated as paper, not as ink.",
      "**Paper becomes pure white or transparent.** Each pixel is compared with the paper around it. Anything close to paper brightness turns pure white (or fully transparent in **Transparent** mode), with a smooth blend at stroke edges so the lines don't look jagged.",
      "**Ink gets darker.** Ink colors are corrected against the paper and then darkened for contrast. Blue ink stays blue, just deeper. Add the free **Black and white** switch if your form wants a gray or black signature.",
      "**Margins are trimmed.** Empty space around the signature is cut away, ignoring a stray speck or two, and a small even border is kept.",
      "**Exact sizes never cut the ink.** With the **Signature** preset (140×60) or any exact size, the trimmed signature is padded with clean paper to the right shape before resizing, so the center crop can't clip a stroke.",
    ] },
    { type: "p", text: "What it does not do: it does not straighten a tilted signature, and it is not AI that redraws your strokes. Faint ruled lines usually disappear with the paper, but dark lines can be kept as ink, so blank paper still gives the best result. If no ink is found, the image is left uncropped." },

    { type: "h2", text: "How Do You Clean a Signature With ShrinkTo, Step by Step?" },
    { type: "ol", items: [
      "Click the ShrinkTo icon in your Chrome toolbar.",
      "Tap the **Signature** preset chip (140×60 px, 10 to 20 KB, saved as JPG). If your form gives other numbers, open the **Pixels** pill, choose **Exact** and type the width and height, then type the KB limit into the big size readout.",
      "Open the **More** pill and turn on **Signature cleaner**. Leave it on **White paper**, or choose **Transparent**.",
      "Optional: turn on **Black and white** in the same panel.",
      "Drop in your signature photo, click the drop area to browse, or paste it with **Ctrl+V**.",
      "Click the result's thumbnail to compare before and after. Zoom to 2× or 4× and check the thinnest strokes, then click **Save image**.",
    ] },
    { type: "p", text: "Two details worth knowing. **Transparent** needs a format that supports it: with the Signature preset selected, the panel warns that JPG can't be transparent, so switch **Format** to **Auto** or **PNG**, and check that your form accepts PNG first. And if a form demands a minimum size, such as at least 10 KB, the preset pads a JPG that came out too small up to that floor. Image viewers ignore the padding." },
    { type: "p", text: "On the free plan, turning on the cleaner opens the Pro sheet instead. You can still use the Signature preset, **Black and white**, cropping by exact pixels and the KB target, for 5 images a day." },

    { type: "h2", text: "Which Method Should You Use?" },
    { type: "table", headers: ["Method", "Whitens gray, uneven paper", "Sets pixels and KB", "Cost"], rows: [
      ["Google Drive scan (Android)", "Filters, results vary", "No, resize after", "Free"],
      ["Windows Photos editor", "Manual sliders or Background tool", "No, resize after", "Built in"],
      ["Photos or Preview on Mac", "Manual Levels, or remove background", "No, resize after", "Built in"],
      ["shrinkto.com Signature Resizer", "No", "Yes, 140×60 and 10 to 20 KB", "Free, unlimited"],
      ["ShrinkTo extension, free plan", "No (Black and white only)", "Yes", "Free, 5 a day"],
      ["ShrinkTo Signature cleaner", "Yes, shadow-aware, plus trim", "Yes, in the same step", "Pro, $4.99 once"],
    ] },
    { type: "p", text: "If your photo is already bright and even, a free method plus the Signature Resizer is enough. The cleaner pays off when the photo has shadows, when you redo signatures for several applications or family members, or when you just want it done in one step." },

    { type: "h2", text: "What Signature Size Do Online Forms Usually Ask For?" },
    { type: "p", text: "Each form sets its own rules, and the instructions on your application always win. Most ask for a small, wide image, a tight file size range (sometimes with a minimum as well as a maximum), JPG format, a white background and dark ink. Our guide to [resizing a signature for an online form](/blog/resize-signature-for-online-form) covers the whole process, and the [image upload size limits cheat sheet](/blog/image-upload-size-limits-cheat-sheet) lists common caps. If your finished file is below a form's minimum, the [increase image size in KB](/increase-image-size-in-kb) tool raises it." },

    { type: "h2", text: "Is It Safe to Clean Your Signature With an Online Tool?" },
    { type: "p", text: "A signature next to your name and photo is exactly what a fraudster wants, so think twice before uploading it to an unfamiliar site. ShrinkTo processes the image on your own device, works offline, and removes location and camera data from every image it saves. Our article on [why browser-based tools are more private](/blog/browser-based-tools-are-more-private) shows how to check any tool yourself." },

    { type: "cta", title: "Clean, crop and size your signature in one go", text: "Signature cleaner with Pro ($4.99 once, on up to 3 browsers), plus the free Signature preset for 140×60 px at 10 to 20 KB.", href: "/chrome-extension-shrinkto-pro", label: "Get ShrinkTo for Chrome" },
  ],
  faqs: [
    { q: "How do I make the background of my signature white for free?", a: "Scan it with the Google Drive app and use Filter, or raise exposure and contrast in Windows Photos, or drag the white point in the Levels tool of Photos on Mac. Then crop and resize it with a free tool such as the ShrinkTo Signature Resizer." },
    { q: "Should my signature have a white or transparent background?", a: "Upload forms usually want a JPG with a white background, and JPG can't be transparent anyway. Use a transparent PNG only when you place the signature on top of a document or design." },
    { q: "Why does my signature look gray after I brighten it?", a: "Uneven light means one part of the paper turns white before the rest, and the ink fades along with it. A tool that measures the paper locally, like ShrinkTo's Signature cleaner, whitens the paper without washing out the strokes." },
    { q: "Does the Signature cleaner make blue ink black?", a: "No. It darkens the ink but keeps its color. Turn on the free Black and white switch as well if your form needs a gray or black signature." },
    { q: "Is the ShrinkTo Signature cleaner free?", a: "No, it is part of Pro, a one-time $4.99 payment. The free plan includes the Signature preset (140×60 px, 10 to 20 KB) and Black and white for 5 images a day." },
  ],
};
