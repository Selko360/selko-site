/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Selko Comply is not part of the current public offering. Its code is kept in app/_archive/comply (not routed).
  async redirects() {
    return [{ source: '/comply', destination: '/', permanent: false }];
  },
};

module.exports = nextConfig;
