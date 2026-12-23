/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Two root layouts (English and localized) need a standalone 404 page.
    globalNotFound: true,
  },
  async redirects() {
    return [
      {
        source: "/rental",
        destination: "/suspended-platform-rental-africa-europe",
        permanent: true,
      },
      // Leftover of the old single-page app, served as a duplicate home page.
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/en", destination: "/", permanent: true },
    ];
  },
};

module.exports = nextConfig;
