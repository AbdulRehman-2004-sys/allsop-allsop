/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optional: Enable React Strict Mode
  reactStrictMode: true,
  // Optional: Configure images if you're using next/image
  images: {
    unoptimized: true, // Required for static exports
  },
};

export default nextConfig;
