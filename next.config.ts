import type { NextConfig } from "next";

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
      // Any other legacy .html URL goes to its extension-less route.
      { source: "/blog/:slug.html", destination: "/blog/:slug", permanent: true },
      { source: "/:slug.html", destination: "/:slug", permanent: true },
      // Retired comparison posts, folded into one roundup.
      {
        source: "/blog/shrinkto-vs-ilovepdf-2026",
        destination: "/blog/best-ilovepdf-smallpdf-tinypng-alternatives-2026",
        permanent: true,
      },
      {
        source: "/blog/pdf24-vs-shrinkto-2026",
        destination: "/blog/best-ilovepdf-smallpdf-tinypng-alternatives-2026",
        permanent: true,
      },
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
