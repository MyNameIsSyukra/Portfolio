// Static export: `npm run build` writes a plain HTML site to ./out
// For GitHub Pages on a project repo (username.github.io/repo-name),
// set NEXT_PUBLIC_BASE_PATH=/repo-name when building.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
