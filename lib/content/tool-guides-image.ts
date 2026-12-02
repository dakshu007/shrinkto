import type { ToolGuideMap } from "./tool-guides";

// Page-specific content for the image tool and image landing pages.
// Every capability described here is checked against the code
// (components/compressor/*, components/image-tools/*, lib/compress/*,
// lib/content/use-cases.ts and the landing definitions in seo-map.ts).

export const IMAGE_TOOL_GUIDES: ToolGuideMap = {
  "compress-image": {
    about:
      "Compress Image shrinks JPG, PNG, WebP and AVIF photos to a file size you choose, such as 50 KB or 200 KB. It searches for the highest quality that still fits under your target and only scales the photo down in pixels when quality alone can't get there. iPhone HEIC photos are converted to JPG first, and batches are processed one image at a time on your device.",
    usedFor: [
      "Getting a photo under the upload limit of a job, exam or government form",
      "Shrinking phone photos before emailing them or sending them in a chat",
      "Making website images lighter so pages load faster",
      "Bringing a batch of product or event photos down to one consistent size",
    ],
    tips: [
      "Pick a target a little under the limit you were given. ShrinkTo counts 1 KB as 1,024 bytes, while some portals count 1,000, so 95 KB is a safer choice for a 100 KB cap.",
      "If your upload matches one of the What's it for? buttons (Exam form photo, Signature, Passport / Visa, WhatsApp, Email, Website, Instagram), tap it to set the size, format and dimensions in one go.",
      "Read the line under each result. 'Scaled 70%' means the photo was made smaller in pixels to fit; 'smallest possible' means the target couldn't be reached. Raise the target, or switch PNG to JPEG or WebP.",
      "Press 1 to 6 to jump between the quick sizes and D to download everything. You can also paste an image straight from your clipboard.",
    ],
    faqs: [
      {
        q: "How close to my target will the file size be?",
        a: "Never over it, and usually close: the quality search stops once the file is within about 6% of your target, so 100 KB typically lands between 94 and 100 KB. Simple images such as flat screenshots can finish well under it.",
      },
      {
        q: "Can the compressed file end up bigger than my original?",
        a: "Not when you keep the same format and dimensions. If your photo is already under the target, or re-encoding wouldn't make it smaller, you get your original file back unchanged. Converting to another format or resizing can produce a larger file, for example turning a JPG photo into PNG.",
      },
      {
        q: "Which output format should I pick?",
        a: "Auto keeps the format you uploaded. JPEG is the safe choice for forms and email. WebP and AVIF give smaller files for websites, but some portals only accept JPG. PNG suits screenshots and graphics, and is reduced to a smaller colour palette to hit tight sizes.",
      },
    ],
    guides: [
      { slug: "compress-image-to-exact-file-size", label: "How exact-size compression works" },
      { slug: "compress-images-without-losing-quality", label: "Compress images without visible quality loss" },
      { slug: "reduce-image-size-in-kb", label: "Ways to reduce image size in KB" },
    ],
  },

  "resize-image": {
    about:
      "Resize Image changes a photo's width and height in pixels. Fill in only the width or only the height to scale in proportion, or fill in both for exact dimensions, in which case the photo is trimmed from the centre to the new shape rather than stretched. Sizes are set in pixels only (there is no percentage option), and the result is also kept under a target file size, 1 MB unless you change it.",
    usedFor: [
      "Fitting a photo to a fixed size such as 1920x1080 for a slideshow or 1080x1080 for a square post",
      "Shrinking a 4000-pixel camera photo before putting it on a website or in a document",
      "Meeting a form that asks for exact pixel dimensions",
      "Giving a batch of photos the same width",
    ],
    tips: [
      "To keep the whole picture, fill in one side and leave the other on Auto. Filling in both trims the edges whenever the new shape differs from the original.",
      "If the centre trim cuts off something important, tap the crop icon on the result card, choose the area yourself, and your new size is applied to that crop.",
      "If the result line says 'scaled', the photo was reduced further to stay under the KB target. Raise the target to keep your exact dimensions.",
      "Making a small photo bigger works, but it can't add detail, so upscaled photos look soft. Start from the largest original you have.",
      "Changed the numbers after adding photos? Press Apply new settings to re-run the batch.",
    ],
    faqs: [
      {
        q: "How do I resize without cropping anything?",
        a: "Enter only the width or only the height and leave the other box on Auto. ShrinkTo works out the other side from your photo's proportions, so nothing is cut off.",
      },
      {
        q: "Can I resize by percentage?",
        a: "Not directly. Work out the pixel value instead: for 50% of a photo that is 4000 pixels wide, type 2000 in the width box and leave the height on Auto.",
      },
      {
        q: "Does resizing also reduce the file size?",
        a: "Usually. Fewer pixels means fewer bytes, and the result is also capped at the target size shown. If you only want new dimensions, set a target big enough that no extra compression is needed. Downscaling uses Lanczos3 resampling, which keeps edges sharper than a basic browser resize.",
      },
    ],
    guides: [
      { slug: "compress-images-for-core-web-vitals", label: "Sizing images for faster web pages" },
      { slug: "compress-images-without-losing-quality", label: "Keep photos sharp while making them smaller" },
    ],
  },

  "crop-image": {
    about:
      "Crop Image opens an editor as soon as you add a photo. Drag across the picture to draw a crop box, drag the box to move it, or pull its corners, and optionally set the output width and height. The box is freeform (there are no ratio buttons such as 1:1 or 16:9), and the cropped photo is then compressed to a target size, 500 KB by default.",
    usedFor: [
      "Cutting a stranger, a cluttered background or your thumb out of a photo",
      "Trimming a screenshot down to the part that matters",
      "Framing head and shoulders before sizing a photo for a form",
      "Removing borders or black bars from a scan or video still",
    ],
    tips: [
      "The readout shows the source size and your crop in real pixels, so you can see how much resolution you're keeping. Whole image resets the box.",
      "Lock aspect ratio keeps the output width and height in the shape of your crop box. Turn it off only if you really want to stretch the result.",
      "Adding several photos? The editor opens for each one in turn. Close it to keep a photo's original framing and move to the next.",
      "iPhone HEIC photos are converted to JPG before the editor opens, so they crop like any other photo.",
      "To keep as much detail as possible, raise the 500 KB target before you crop.",
    ],
    faqs: [
      {
        q: "Can I crop to an exact ratio like 1:1 or 4:5?",
        a: "The crop box is freeform, with no ratio presets. For a precise shape, crop loosely here, then use Resize Image with both width and height filled in (for example 1080 and 1350 for 4:5). It trims the photo from the centre to that exact shape.",
      },
      {
        q: "What happens if I close the editor without cropping?",
        a: "The photo is still compressed to the target size with its original framing. You can reopen the editor at any time with the crop icon on its card.",
      },
      {
        q: "Does cropping lower the quality?",
        a: "Cropping only removes pixels. The crop is saved as a high-quality JPG or WebP (matching your file), or as PNG for other formats, and then compressed to the target size. A larger target keeps more detail.",
      },
    ],
    guides: [
      { slug: "compress-screenshot-file-size", label: "Make screenshots smaller" },
      { slug: "passport-photo-size-online", label: "Cropping a photo for a passport or visa form" },
    ],
  },

  "convert-image": {
    about:
      "Convert Image re-saves a picture as JPEG, PNG, WebP or AVIF. It opens anything your browser can read, plus iPhone HEIC files, and uses dedicated encoders: MozJPEG for JPEG, libwebp for WebP, libaom for AVIF and a palette plus oxipng pipeline for PNG. Each converted file is also kept under a target size, 200 KB by default, so raise it for a higher-quality copy.",
    usedFor: [
      "Turning photos into WebP or AVIF for a faster website",
      "Converting an AVIF or WebP download into JPG for an app or form that won't accept it",
      "Getting a PNG for software that only takes PNG",
      "Switching a mixed folder of images to one format",
    ],
    tips: [
      "The page starts on WebP. Tap JPEG for forms, email and anything older software must open.",
      "Auto keeps each file in its own format, which is useful when you only want to compress a mixed batch.",
      "JPEG has no transparency, so transparent areas turn white. Choose PNG, WebP or AVIF to keep them.",
      "Animation isn't kept: animated GIFs and WebPs come out as a single still frame.",
      "AVIF gives the smallest files but takes the longest to encode, so large batches need some patience.",
    ],
    faqs: [
      {
        q: "WebP or AVIF: which should I convert to?",
        a: "Both are much smaller than JPEG at similar quality. AVIF usually produces the smaller file, while WebP encodes faster and is supported by more software. For a website either works in current browsers; for forms and older apps, use JPEG.",
      },
      {
        q: "Why does my converted image look softer than the original?",
        a: "Every conversion is also compressed to the target size. If the target is tight, quality is lowered and the image may be scaled down. Type a larger number in the KB box, such as 2000, and press Apply new settings.",
      },
      {
        q: "Does converting a JPG to PNG make it lossless?",
        a: "No. PNG keeps the pixels it's given without further loss, but detail the JPG already discarded can't come back. Convert to PNG only when an app needs it or you'll be editing and re-saving the image many times.",
      },
    ],
    guides: [
      { slug: "jpeg-vs-png-vs-webp-vs-avif", label: "JPEG vs PNG vs WebP vs AVIF" },
      { slug: "compress-images-for-core-web-vitals", label: "Choosing image formats for faster pages" },
    ],
  },

  "heic-to-jpg": {
    about:
      "HEIC to JPG converts the HEIC/HEIF photos an iPhone saves by default into JPG files that open everywhere. A HEIC decoder loads in your browser only when a HEIC file arrives, then each photo is saved as JPG and compressed to a target size, 200 KB by default. Because the JPG is rebuilt from the image pixels, the location and camera details stored in the HEIC are not carried over.",
    usedFor: [
      "Uploading iPhone photos to job, exam or government portals that only accept JPG",
      "Opening iPhone photos on a Windows PC or another device that can't read HEIC",
      "Sending photos to a print shop or a relative who can't open HEIC",
      "Sharing a photo without its GPS location attached",
    ],
    tips: [
      "200 KB suits forms and email, but a full-size iPhone photo usually has to be scaled down to fit. For printing or editing, type a bigger target, such as 3000 KB, before adding your photos.",
      "Drop a whole set from your camera roll at once; several photos download together as one ZIP.",
      "Need a form's exact KB or pixel size? Compress Image and Exam Photo Resizer accept HEIC directly, so you can skip this step.",
      "Only the still photo is converted. The motion part of a Live Photo is a separate video file.",
      "To stop getting HEIC files, set Settings > Camera > Formats to Most Compatible on your iPhone and new photos save as JPG.",
    ],
    faqs: [
      {
        q: "Why does my iPhone save photos as HEIC?",
        a: "HEIC uses newer compression that takes less storage than JPG for similar quality. The catch is support: many websites, upload portals and Windows apps still can't open it, which is when converting to JPG helps.",
      },
      {
        q: "Is the location data removed when I convert?",
        a: "Yes. The JPG is created from the image pixels only, so GPS location and camera details in the HEIC aren't copied. Keep your original HEIC if you want that information.",
      },
      {
        q: "Will the JPG look worse than the HEIC?",
        a: "At a generous target the difference is hard to see. At the default 200 KB, the photo is reduced in resolution to fit, which looks fine on a phone or in a form but not in a large print. Raise the target if quality matters more than size.",
      },
    ],
    guides: [
      { slug: "heic-to-jpg-convert-iphone-photos", label: "Convert iPhone HEIC photos to JPG" },
      { slug: "what-is-heic-convert-heic-to-jpg", label: "What HEIC is and when to convert it" },
    ],
  },

  "png-to-jpg": {
    about:
      "PNG to JPG turns PNG images into JPG files, which are usually far smaller for photos. JPG can't store transparency, so transparent areas are filled with white. The JPG is encoded with MozJPEG and kept under a target size, 200 KB by default.",
    usedFor: [
      "Shrinking PNG photos and phone screenshots that are several MB",
      "Meeting a form that accepts only JPG or JPEG",
      "Making images small enough to email",
      "Converting design exports for sites that reject PNG",
    ],
    tips: [
      "Convert photos freely, but think twice about logos, icons and text-heavy graphics: JPG can leave fuzzy halos around sharp edges, and PNG often stays smaller for flat colours.",
      "For screenshots with small text, raise the target to 300 or 500 KB to keep letters crisp.",
      "Transparent backgrounds become white. If you need another colour behind your image, add it in an editor before converting.",
      "Uploading to a form? Type the form's limit into the KB box, a little under the maximum.",
    ],
    faqs: [
      {
        q: "Why is my PNG so much bigger than a JPG?",
        a: "PNG is lossless: it stores every pixel exactly, which is ideal for flat graphics but costly for photos with millions of slightly different colours. JPG discards detail the eye barely notices, so a photo usually ends up a fraction of the size.",
      },
      {
        q: "What happens to a transparent background?",
        a: "It's filled with white, because JPG has no transparency. Soft, semi-transparent edges are blended onto white too, so a logo looks right on a white page but shows a light fringe on dark backgrounds. Keep it as PNG or WebP if you need transparency.",
      },
      {
        q: "Can I get my original PNG back by converting the JPG again?",
        a: "No. The conversion to JPG is lossy, so keep your original PNG if you might need it later.",
      },
    ],
    guides: [
      { slug: "convert-png-to-jpg-without-losing-quality", label: "Convert PNG to JPG without losing quality" },
      { slug: "jpeg-vs-png-vs-webp-vs-avif", label: "When to use JPG, PNG or WebP" },
    ],
  },

  "jpg-to-png": {
    about:
      "JPG to PNG saves a JPG as a PNG file. PNG is lossless from here on, but it can't restore detail the JPG already lost, and a photo stored as PNG is normally several times larger. To fit the default 200 KB target, ShrinkTo reduces the PNG to a palette of up to 256 colours and may scale it down, so raise the target if you want a full-colour, full-size PNG.",
    usedFor: [
      "Apps and upload forms that only accept PNG",
      "Editing an image many times without adding new JPG compression on every save",
      "Importing into a design tool or game engine that expects PNG",
      "Preparing an image you'll later give a transparent background in another editor",
    ],
    tips: [
      "For a true lossless copy at full resolution, type a large target such as 10000 KB. A full-colour PNG is only saved when it fits the target.",
      "Watch the result line: a 'scaled' percentage, or a file much smaller than you expected, means the target was too low for a lossless PNG.",
      "The PNG won't have a transparent background. The JPG had none, and this tool doesn't remove backgrounds.",
      "If all you need is a smaller file, stay with JPG or try WebP; PNG is rarely the smaller choice for photos.",
    ],
    faqs: [
      {
        q: "Will converting to PNG improve the picture?",
        a: "No. JPG blockiness or blur is already baked into the pixels, and PNG simply preserves them. What PNG does give you is no further loss each time you edit and save.",
      },
      {
        q: "Is the PNG really lossless?",
        a: "Only when the target size allows it. With a big enough target every pixel is kept exactly. At small targets the colours are reduced to a 256-colour palette with dithering, which is fine for graphics but can show banding in smooth skies or skin.",
      },
      {
        q: "Why is the PNG so much larger than my JPG?",
        a: "JPG throws away fine detail to save space, while PNG stores every pixel exactly. For photos, that usually makes the PNG several times bigger.",
      },
    ],
    guides: [
      { slug: "jpeg-vs-png-vs-webp-vs-avif", label: "JPEG vs PNG vs WebP vs AVIF" },
      { slug: "compress-images-without-losing-quality", label: "Lossy vs lossless compression explained" },
    ],
  },

  "webp-converter": {
    about:
      "WebP Converter turns JPG, PNG and other images into WebP, and turns WebP files back into JPG or PNG. Output starts on WebP; tap JPEG or PNG in the format row to convert the other way. WebP is encoded with libwebp, keeps transparency, and is held under a target size, 200 KB by default.",
    usedFor: [
      "Making website images lighter without visible quality loss",
      "Opening a WebP saved from a website in an app that doesn't support it",
      "Uploading a WebP to a form that only accepts JPG",
      "Turning PNG cut-outs and logos into much smaller WebP files",
    ],
    tips: [
      "WebP keeps transparency, so it can replace PNG for logos and product cut-outs on a website.",
      "For site images, the Website button on Compress Image sets WebP, a 1920 px maximum width and 150 KB in one tap.",
      "Converting WebP to JPG fills transparent areas with white.",
      "Animated WebP files come out as a single still frame.",
    ],
    faqs: [
      {
        q: "How do I convert a WebP to JPG?",
        a: "Drop the WebP file, tap JPEG in the Output format row, and download. If the file was already processed as WebP, tap Apply new settings after switching.",
      },
      {
        q: "Can every browser and app open WebP?",
        a: "Current versions of Chrome, Edge, Firefox and Safari all display WebP. Some older desktop software, email setups and upload portals still don't, which is why converting back to JPG is useful.",
      },
      {
        q: "Is the WebP lossy or lossless?",
        a: "This converter uses lossy WebP with a quality search to hit your target size, which suits photos. Transparency is preserved.",
      },
    ],
    guides: [
      { slug: "jpeg-vs-png-vs-webp-vs-avif", label: "WebP compared with JPEG, PNG and AVIF" },
      { slug: "compress-images-for-core-web-vitals", label: "Use WebP to speed up your site" },
    ],
  },

  "increase-image-size-in-kb": {
    about:
      "This tool makes a photo's file bigger in KB without changing how it looks, for forms that reject files below a minimum. It first re-saves the photo as a top-quality JPG; if that is still under the size you picked, it adds padding inside a JPEG comment block, which image viewers ignore. The output is always JPG and the pixel dimensions stay the same.",
    usedFor: [
      "Exam and recruitment forms with a range such as 20-50 KB when your photo is only 12 KB",
      "Signatures that shrink to a few KB because they are mostly white paper",
      "Scanned thumb impressions or small ID images below a portal's minimum",
      "Photos that came through a chat app and are now under an upload floor",
    ],
    tips: [
      "Aim for the middle of the allowed range, for example 30 KB for a 20-50 KB form, rather than right on the edge.",
      "Sort out the pixel dimensions first. If the form also wants something like 200x230 pixels, resize before increasing the KB, because resizing afterwards undoes the extra size.",
      "Don't stretch a small photo to gain kilobytes. Upscaling makes it blurry, and an unclear face or signature can still get the application rejected.",
      "PNG and other formats are saved as JPG here, so transparent areas turn white.",
    ],
    faqs: [
      {
        q: "Why is my file a little larger than the number I picked?",
        a: "ShrinkTo counts 1 KB as 1,024 bytes, so 50 KB means about 51,200 bytes. Some portals count 1 KB as 1,000 bytes, so when a form also has a maximum, pick a size comfortably below it.",
      },
      {
        q: "What if my photo is already bigger than the size I choose?",
        a: "Then it's compressed down to that size instead, still as a JPG. The same page works in both directions.",
      },
      {
        q: "Is the padded file still a normal JPG?",
        a: "Yes. Comment blocks are part of the JPEG standard, so the file opens like any other JPG and the picture data is untouched.",
      },
    ],
    guides: [
      { slug: "compress-photo-to-20kb-50kb", label: "Photos for 20 KB and 50 KB form limits" },
      { slug: "sbi-clerk-photo-rejected-fixes-2026", label: "Photo or signature rejected? Common fixes" },
      { slug: "resize-signature-for-online-form", label: "Resize a signature for an online form" },
    ],
  },

  "rotate-image": {
    about:
      "Rotate & Flip turns photos left or right in 90-degree steps, mirrors them left to right, or flips them upside down. The same change is applied to every photo you add. PNG files stay lossless, JPG and WebP are re-saved at high quality, and other formats such as HEIC are saved as JPG.",
    usedFor: [
      "Fixing a phone photo or scan that came out sideways",
      "Mirroring a selfie so writing in the background reads the right way",
      "Turning scanned pages that went through the scanner upside down",
      "Flipping a product shot so it faces into a page layout",
    ],
    tips: [
      "The rotation applies to the whole batch. Group photos that need the same fix, download them, then press Clear and add the next group.",
      "Mirror swaps left and right; Flip turns the picture upside down. Two presses of Right equal a 180-degree turn.",
      "The preview already respects each photo's camera orientation, so rotate until the preview looks right.",
      "Download stays greyed out until you change something. Batches download as one ZIP with '-rotated' added to each name.",
    ],
    faqs: [
      {
        q: "Why does a photo look upright on my phone but sideways after uploading?",
        a: "Phones often store the picture sideways with an orientation tag that tells apps how to turn it, and some websites ignore that tag. When you rotate or flip here, the new file has its pixels physically turned, so it shows the same way everywhere.",
      },
      {
        q: "Does rotating a JPG reduce its quality?",
        a: "The JPG is re-saved at 92% quality, so one rotation looks unchanged, but repeated rotate-and-save cycles add up. Rotate once, starting from the original. PNG files are saved losslessly.",
      },
      {
        q: "Can I rotate by a custom angle, like 5 degrees?",
        a: "No. This tool turns photos in 90-degree steps, which is what sideways and upside-down pictures need. Straightening a slightly tilted horizon needs a photo editor.",
      },
    ],
    guides: [{ slug: "browser-based-tools-are-more-private", label: "Why browser-based tools are more private" }],
  },

  "watermark-image": {
    about:
      "Watermark Image stamps a line of text, such as your name, website or 'Sample', onto your photos. Place it in one of nine positions or tile it diagonally across the whole picture, then set its size, opacity and white or dark style. The same watermark goes on every photo in the batch; logo and image watermarks aren't supported.",
    usedFor: [
      "Marking photography or artwork before posting it online",
      "Labelling product photos with your shop name for marketplace listings",
      "Stamping copies of ID documents with the purpose and date, such as 'For KYC only'",
      "Marking property or rental photos before sharing them",
    ],
    tips: [
      "Use the tiled option when you're worried about copying. A corner mark can be cropped off in seconds; a tiled one covers the subject.",
      "Size is relative to each photo's width, so the mark looks the same in proportion on large and small photos in one batch.",
      "White works on dark or busy photos and Dark on bright ones. Both have a soft shadow to stay readable.",
      "For document copies, a tiled mark at around 30-40% opacity keeps the details readable while making misuse obvious.",
      "The preview shows only your first photo. If your batch mixes portrait and landscape shots, check one of each shape first.",
    ],
    faqs: [
      {
        q: "Can I add a logo instead of text?",
        a: "No, this tool adds text only, up to 60 characters. Symbols such as © work, so '© Your Name 2026' is fine.",
      },
      {
        q: "Can someone remove my watermark?",
        a: "Any visible watermark can be edited out with enough effort, especially a small corner mark. A tiled watermark across the subject is much harder to remove cleanly. Keep your unmarked originals: downloads are new copies with '-watermarked' in the name.",
      },
      {
        q: "What format are the watermarked files?",
        a: "JPG, PNG and WebP files keep their format. JPG and WebP are re-saved at high quality, and other formats such as HEIC come out as JPG.",
      },
    ],
    guides: [{ slug: "browser-based-tools-are-more-private", label: "Why browser-based tools are more private" }],
  },

  "exam-photo-resizer": {
    about:
      "Exam Photo Resizer is set up for the photo spec common on bank exam forms: 200x230 pixels, JPG, 20 to 50 KB, as listed in IBPS, SBI and RBI recruitment notices. Your photo is trimmed from the centre to that shape (never stretched), resized, and compressed to at most 48 KB. If it comes out under 20 KB, it is padded up to the minimum without changing the picture.",
    usedFor: [
      "IBPS, SBI and RBI applications that ask for a 200x230 photo at 20-50 KB",
      "Other recruitment and exam forms with a 20-50 KB JPG photo limit",
      "Fixing a 'photo size invalid' error on an application portal",
      "Turning a 3 MB phone photo into an upload-ready exam photo",
    ],
    tips: [
      "Check your own exam's notice first, because specs differ. NEET UG 2026, for example, asks for a 10-200 KB photo with no pixel size.",
      "The crop is taken from the centre, so start with a portrait photo where your face sits in the middle. If your head gets cut off, use the crop icon on the result card to frame head and shoulders yourself.",
      "Use a plain light or white background and even light on your face. The file size is easy to fix; an unclear face is a common reason for rejection.",
      "Keep the exact file you upload. Many exams ask for printed copies of the same photo at later stages.",
    ],
    faqs: [
      {
        q: "Why does it aim for 48 KB instead of 50 KB?",
        a: "Portals don't all count a kilobyte the same way (1,000 or 1,024 bytes). 48 KB is 49,152 bytes, which stays under a 50 KB limit whichever way the portal counts.",
      },
      {
        q: "My exam asks for different numbers. Can I still use this page?",
        a: "Yes, but changing the KB target switches off the 200x230 preset, so the photo keeps its own dimensions. For a different pixel size, use Resize Image, where you can enter the width, height and KB limit together.",
      },
      {
        q: "What is 200x230 pixels in centimetres?",
        a: "Bank exam notices pair 200x230 pixels with a 4.5 x 3.5 cm passport-size photo. Pixels only become centimetres when printed, so the portal checks the pixel size and KB, not centimetres.",
      },
    ],
    guides: [
      { slug: "compress-photo-to-20kb-50kb", label: "Compress a photo to 20-50 KB" },
      { slug: "sbi-clerk-photo-rejected-fixes-2026", label: "SBI Clerk photo rejected? Fixes" },
      { slug: "rbi-grade-b-nabard-photo-signature-size-2026", label: "RBI Grade B and NABARD photo sizes" },
    ],
  },

  "signature-resizer": {
    about:
      "Signature Resizer prepares a scanned or photographed signature at 140x60 pixels, JPG, 10 to 20 KB, the spec common for bank exam forms such as IBPS, SBI and RBI. It trims the image from the centre to that wide shape, compresses it to at most 19 KB, and pads it just over 10 KB when it comes out smaller, which signatures on white paper often do. It doesn't clean up or whiten the background.",
    usedFor: [
      "Bank exam applications that ask for a 140x60 signature at 10-20 KB",
      "Fixing a signature a portal rejects as too small in KB",
      "Turning a phone photo of your signature into an upload-ready file",
      "Preparing a signature for other forms with a 10-20 KB limit",
    ],
    tips: [
      "Sign in black ink on plain white paper in your normal running hand. SBI, for example, doesn't accept a signature in capital letters.",
      "Crop tightly first. The centre trim takes a wide strip from the middle of the image, so if you photographed a whole page, use the crop icon on the result card to draw a box around just the signature.",
      "Photograph from directly above in even light. Grey shadows on the paper stay in the final image.",
      "Zoom in on the result before uploading. Faint strokes can break up at 140x60; re-sign with a darker pen if they do.",
      "If your form's limits differ (NEET UG 2026 allows 10-100 KB with no pixel size), type the maximum into the KB box. This switches off the 140x60 crop.",
    ],
    faqs: [
      {
        q: "Why does my signature come out below 10 KB?",
        a: "A signature is mostly plain white, which compresses extremely well, so at 140x60 pixels it can be only a few KB. When that happens, ShrinkTo adds padding inside the JPG to bring it just over 10 KB, without changing the image.",
      },
      {
        q: "Can I use a signature drawn on my phone or computer?",
        a: "Only if your form allows it. Bank exam notices such as SBI's ask for a signature in black ink on white paper, so sign on paper and photograph or scan it.",
      },
      {
        q: "Why does the result look so small?",
        a: "140x60 pixels is tiny on a modern screen, about the size of a word or two of text. That's the size the form asks for; zoom in to check the strokes are clear.",
      },
    ],
    guides: [
      { slug: "resize-signature-for-online-form", label: "Resize a signature for an online form" },
      { slug: "sbi-clerk-photo-rejected-fixes-2026", label: "Why signatures get rejected and how to fix it" },
    ],
  },

  "passport-photo-resizer": {
    about:
      "Passport Photo Resizer trims your photo to a square from the centre, resizes it to 600x600 pixels and compresses it to at most 100 KB by default. 600x600 is the digital version of the US 2x2 inch (51x51 mm) photo, but passport rules differ by country and by portal, so check the official numbers and adjust the target. The tool doesn't change the background or check your photo against the rules.",
    usedFor: [
      "US Diversity Visa entries, which require a square 600x600 JPEG of 240 kB or less",
      "Online passport and visa forms that ask for a square photo under a KB limit",
      "Turning a phone portrait into a square photo with your face centred",
      "Shrinking a photo studio's high-resolution digital file for an upload",
    ],
    tips: [
      "Check the minimum as well as the maximum. US online passport renewal accepts files from 54 KB to 10 MB and lets you crop during upload, so keep the target at 54 KB or above (the default here is 100 KB), or upload your original.",
      "For a US visa or Diversity Visa photo, tap the Passport / Visa button: it sets 600x600 pixels, JPEG and a 230 KB target, just under the 240 kB limit.",
      "The US rules put head height at 1 to 1 3/8 inches on the 2-inch photo, roughly half to two-thirds of the frame. Use the crop icon on the result card to frame your head and shoulders if the centre crop is off.",
      "Skip filters, beauty modes and background-removal apps. US guidance rejects digitally altered photos, including cut-out backgrounds; shoot against a plain white or off-white wall instead.",
      "Starting from a PNG? Tap JPEG in the Output format row, because Auto keeps PNG files as PNG.",
    ],
    faqs: [
      {
        q: "Is 600x600 pixels right for every country?",
        a: "No. It's the US digital size, 2x2 inches at 300 pixels per inch. Many countries use rectangular photos and set their own pixel and KB limits, so check your government's official photo page.",
      },
      {
        q: "Can I get a size other than 600x600 here?",
        a: "This page always produces a square 600x600 crop, though you can change the KB target. For other dimensions, such as a rectangular passport photo, use Resize Image and fill in the width, height and KB limit.",
      },
      {
        q: "Will this make my photo meet passport rules?",
        a: "It handles shape, pixel size and file size. Background, lighting, expression, head size and glasses are judged by the passport office, so follow your government's guidance when you take the photo.",
      },
    ],
    guides: [
      { slug: "passport-photo-size-online", label: "Passport photo size in pixels, inches and KB" },
      { slug: "make-aadhaar-pan-passport-photo-at-home", label: "Take a passport-style photo at home" },
    ],
  },

  "resume-photo-compressor": {
    about:
      "Resume Photo Compressor turns a portrait into a 413x531 pixel headshot, the pixel size of a 35x45 mm photo at 300 pixels per inch, and compresses it to at most 100 KB. The photo is trimmed from the centre to that upright 7:9 shape, ready to drop into a CV template or a job portal without making your resume file heavy.",
    usedFor: [
      "Adding a headshot to a CV in Word, Google Docs or Canva",
      "Job portals that ask for a candidate photo under a size limit",
      "Internship, scholarship and university applications that want a portrait photo",
      "Keeping a resume PDF small enough to email or upload",
    ],
    tips: [
      "Compress the photo before inserting it. A phone photo straight from the camera is often several MB; a 100 KB headshot looks the same at resume size and keeps the document light.",
      "Use a head-and-shoulders shot with a plain background and your face near the middle, since the crop is taken from the centre.",
      "Whether to include a photo at all depends on the country, industry and employer. Follow the job posting.",
      "If a portal sets a lower limit, such as 50 KB, type it into the KB box. The 413x531 crop stays in place.",
      "Rename the download on the result card, for example firstname-lastname-photo, before saving.",
    ],
    faqs: [
      {
        q: "Why 413x531 pixels?",
        a: "It's a 35x45 mm portrait at 300 pixels per inch, so the photo prints sharply at that size and looks crisp on screen in a CV template.",
      },
      {
        q: "Is 100 KB enough for a printed resume?",
        a: "Yes. At 413x531 pixels, 100 KB leaves room for high JPG quality, and a resume photo is printed small, around 3.5 x 4.5 cm.",
      },
      {
        q: "Can I get a square headshot instead?",
        a: "Use Profile Picture Resizer for a square 400x400 photo, or Resize Image for any custom size.",
      },
    ],
    guides: [
      { slug: "compress-image-to-100kb", label: "Compress an image to 100 KB" },
      { slug: "image-upload-size-limits-cheat-sheet", label: "Image upload size limits cheat sheet" },
    ],
  },

  "profile-picture-resizer": {
    about:
      "Profile Picture Resizer trims a photo to a centred square, resizes it to 400x400 pixels and keeps it under 200 KB. A square is the safe shape for avatars on LinkedIn, X, Instagram and workplace apps, which mostly show profile photos as a circle or rounded square, and 400x400 is large enough to stay sharp at the sizes avatars are displayed.",
    usedFor: [
      "Updating a LinkedIn, X or Instagram profile photo",
      "Workplace avatars on Slack, Microsoft Teams, Google or Zoom",
      "Forum, GitHub and Discord accounts that ask for a square image",
      "Sites that reject photos over a file size limit",
    ],
    tips: [
      "Profile photos are usually shown as a circle, which cuts off the corners. Keep your face centred with some space around your head.",
      "Crop close first: tap the crop icon on the result card, draw a box around your head and shoulders, and that area becomes the 400x400 square.",
      "Choose a clear, front-facing shot with an uncluttered background. Avatars are often shown at a small size next to comments and chats, where detail disappears.",
      "If a site asks for PNG, tap PNG in the Output format row. Otherwise JPEG gives the smallest file for photos.",
    ],
    faqs: [
      {
        q: "Why does my profile picture look blurry after uploading?",
        a: "Usually the original was small or heavily cropped, so the site had to enlarge it. Start from a sharp photo where your face fills a good part of the frame, then let this tool scale it down to 400x400.",
      },
      {
        q: "Why was part of my photo cut off?",
        a: "The photo is trimmed to a square from the centre so it's never stretched. If the trim cut off your head, open the crop icon on the result card and choose the area yourself.",
      },
      {
        q: "Can I make a bigger or non-square image here?",
        a: "This page is fixed at a 400x400 square. For a different size, such as a wide cover image or a larger square, use Resize Image.",
      },
    ],
    guides: [
      { slug: "image-upload-size-limits-cheat-sheet", label: "Image upload size limits cheat sheet" },
      { slug: "compress-image-to-200kb-500kb", label: "Compress an image to 200-500 KB" },
    ],
  },
};
