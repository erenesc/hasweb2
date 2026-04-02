/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // TypeScript hataları olsa bile yayına almayı durdurma
    ignoreBuildErrors: true,
  },
  eslint: {
    // ESLint (yazım kuralları) hataları olsa bile yayına almayı durdurma
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
