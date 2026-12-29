/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Optimized images were cached for 60 seconds, so phones and the edge re-fetched and re-encoded them often. The source files are static and
  // versioned by name; a week keeps repeat visits fast and avoids repeated optimizations. Replacing an image under the same name can show the
  // old one for up to a week: give a changed image a new file name (Dec 29, 2026).
  images: { minimumCacheTTL: 604800 },
};

module.exports = nextConfig;
