/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Optional: Add a trailing slash to all paths
  trailingSlash: true,
  // Optional: Enable React Strict Mode
  reactStrictMode: true,
  // Optional: Configure images if you're using next/image
  images: {
    unoptimized: true, // Required for static exports
  },
};

export default nextConfig;
