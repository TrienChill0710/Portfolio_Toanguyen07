/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site: `npm run build` writes plain HTML/CSS/JS to ./out,
  // which Cloudflare serves from its edge (no server needed).
  output: "export",
  // Separate build dir so a production build never disturbs `next dev`.
  distDir: process.env.NEXT_BUILD_DIR || ".next",
  // Folder-style URLs (/work/index.html) so deep links work on static hosting.
  trailingSlash: true,
  // Hide the floating "N" dev badge in local previews.
  devIndicators: false,
};

export default nextConfig;
