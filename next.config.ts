import type { NextConfig } from "next";

const ALTERNATIVES = "/blog/best-ilovepdf-smallpdf-tinypng-alternatives-2026";
const PRIVACY_POST = "/blog/browser-based-tools-are-more-private";
const EXAM_PHOTO = "/blog/compress-photo-to-20kb-50kb";
const ID_PHOTO = "/blog/passport-photo-size-online";
const WEB_SPEED = "/blog/compress-images-for-core-web-vitals";

/** Retired URL -> closest live page. Each also matches with ".html" appended. */
const LEGACY_MOVES: Record<string, string> = {
  // Tools that were renamed or never moved over.
  "/tools/page-numbers": "/add-page-numbers",
  "/tools/remove-background": "/all-tools",
  // Old hubs and pages.
  "/compress-to-1mb": "/compress-image-to-1mb",
  "/compress-to-2mb": "/compress-image-to-2mb",
  "/passport-photo-compressor": "/passport-photo-resizer",
  "/pdf-converts": "/convert",
  "/all-types": "/all-tools",
  "/partner": "/partners",
  "/demosite": "/",
  "/wordpress/pricing": "/chrome-extension-shrinkto-pro",
  // Exam and ID photo posts.
  "/blog/rbi-grade-b-nabard-photo-signature-size-2026": EXAM_PHOTO,
  "/blog/neet-photo-signature-size-2026": EXAM_PHOTO,
  "/blog/sbi-clerk-photo-rejected-fixes-2026": EXAM_PHOTO,
  "/blog/aadhaar-card-photo-size-format-2026": ID_PHOTO,
  "/blog/make-aadhaar-pan-passport-photo-at-home": ID_PHOTO,
  "/blog/indian-driving-licence-photo-size-2026": ID_PHOTO,
  // Comparison and alternative posts, folded into one roundup.
  "/blog/shrinkto-vs-ilovepdf-2026": ALTERNATIVES,
  "/blog/pdf24-vs-shrinkto-2026": ALTERNATIVES,
  "/blog/sejda-vs-shrinkto-2026": ALTERNATIVES,
  "/blog/tinypng-vs-shrinkto-2026": ALTERNATIVES,
  "/blog/ilovepdf-alternative-free": ALTERNATIVES,
  "/blog/ilovepdf-alternative-no-upload-2026": ALTERNATIVES,
  "/blog/ilovepdf-premium-worth-it-2026": ALTERNATIVES,
  "/blog/ilovepdf-free-limits-2026": ALTERNATIVES,
  "/blog/smallpdf-alternative-2026": ALTERNATIVES,
  "/blog/smallpdf-free-limits-2026": ALTERNATIVES,
  "/blog/tinypng-alternative-2026": ALTERNATIVES,
  "/blog/tinypng-alternative-no-upload-2026": ALTERNATIVES,
  "/blog/adobe-acrobat-alternative-2026": ALTERNATIVES,
  "/blog/best-pdf-tools-2026": ALTERNATIVES,
  "/blog/is-smallpdf-safe-2026": PRIVACY_POST,
  "/blog/is-ilovepdf-safe-2026": PRIVACY_POST,
  "/blog/best-privacy-tools-no-upload-2026": PRIVACY_POST,
  // How-to posts that merged into newer guides or tools.
  "/blog/best-image-compressors-2026": "/blog/best-image-compressor-chrome-extension",
  "/blog/compress-image-to-100kb-without-quality-loss": "/blog/compress-image-to-100kb",
  "/blog/compress-pdf-without-watermark-2026": "/compress-pdf",
  "/blog/convert-image-to-pdf-online-free-2026": "/jpg-to-pdf",
  "/blog/convert-pdf-to-jpg-online-free-2026": "/pdf-to-jpg",
  "/blog/remove-background-from-photo-free": "/all-tools",
  "/blog/google-apps-script-form-tutorial": "/blog",
  // Retired WordPress plugin posts.
  "/blog/shrinkto-wordpress-plugin-coming-soon-2026": WEB_SPEED,
  "/blog/how-to-use-shrinkto-wordpress-plugin-image-compression": WEB_SPEED,
  "/blog/wordpress-image-plugin-vs-external-tool-speed-test-2026": WEB_SPEED,
  "/blog/wordpress-image-core-web-vitals-2025": WEB_SPEED,
  "/blog/shortpixel-vs-smush-vs-imagify-vs-shrinkto-2026": WEB_SPEED,
  "/blog/best-wordpress-image-compressor-plugins-2025": WEB_SPEED,
  "/blog/wordpress-lossless-image-compression-guide-2025": WEB_SPEED,
};

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pin the workspace root (multiple lockfiles exist on this machine).
  outputFileTracingRoot: __dirname,
  // jSquash codecs are WebAssembly modules loaded lazily in a Web Worker.
  // asyncWebAssembly lets webpack handle their dynamic `import()` of `.wasm`.
  webpack(config, { webpack }) {
    config.experiments = { ...config.experiments, asyncWebAssembly: true };
    // Some conversion libs (pptxgenjs, xlsx, docx) reference Node built-ins for
    // their server-side code paths we never call client-side. Stub them so the
    // browser bundle builds. Rewrite the `node:` scheme to bare specifiers first.
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(/^node:/, (resource: { request: string }) => {
        resource.request = resource.request.replace(/^node:/, "");
      }),
    );
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
      https: false,
      http: false,
      url: false,
      zlib: false,
      stream: false,
      crypto: false,
      os: false,
    };
    return config;
  },
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "@jsquash/jpeg",
      "@jsquash/png",
      "@jsquash/webp",
      "@jsquash/avif",
      "@jsquash/oxipng",
      "@jsquash/resize",
    ],
  },
  async redirects() {
    // Old static-site URLs Google still shows (e.g. /compress-to-100kb.html).
    const legacyKb = [10, 15, 20, 30, 40, 50, 100, 150, 200, 300, 500].flatMap((kb) => [
      { source: `/compress-to-${kb}kb.html`, destination: `/compress-image-to-${kb}kb`, permanent: true },
      { source: `/compress-to-${kb}kb`, destination: `/compress-image-to-${kb}kb`, permanent: true },
    ]);
    return [
      ...legacyKb,
      { source: "/compress-to-1mb.html", destination: "/compress-image-to-1mb", permanent: true },
      { source: "/compress-to-2mb.html", destination: "/compress-image-to-2mb", permanent: true },
      { source: "/compress-to-:size.html", destination: "/compress-image", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/faq.html", destination: "/faq", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/privacy.html", destination: "/privacy", permanent: true },
      { source: "/terms.html", destination: "/terms", permanent: true },
      { source: "/blog.html", destination: "/blog", permanent: true },
      // Old URLs from earlier versions of the site (Search Console 404 report),
      // each sent to the closest live page. Matches with and without ".html".
      ...Object.entries(LEGACY_MOVES).flatMap(([from, to]) => [
        { source: from, destination: to, permanent: true },
        { source: `${from}.html`, destination: to, permanent: true },
      ]),
      // Old /tools/<slug> URLs: the tools now live at /<slug>.
      { source: "/tools/:slug.html", destination: "/:slug", permanent: true },
      { source: "/tools/:slug", destination: "/:slug", permanent: true },
      // Any other legacy .html URL goes to its extension-less route.
      { source: "/blog/:slug.html", destination: "/blog/:slug", permanent: true },
      { source: "/:slug.html", destination: "/:slug", permanent: true },
      // Post renamed to match its focus keyword (jpeg vs jpg).
      {
        source: "/blog/jpg-vs-png-vs-webp-vs-avif",
        destination: "/blog/jpeg-vs-png-vs-webp-vs-avif",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
