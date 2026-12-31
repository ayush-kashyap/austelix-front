/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // One address for search engines: austelix.in goes to www.austelix.in
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "austelix.in" }],
        destination: "https://www.austelix.in/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
