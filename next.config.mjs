/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: {
    formats: ['image/webp', 'image/avif'],
  },
};

export default nextConfig;
