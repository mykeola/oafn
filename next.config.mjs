/** @type {import('next').NextConfig} */
const nextConfig = {
  // Tells Next.js to output a static folder
  output: 'export', 
  trailingSlash: true,
  
  // Optional: If you use the <Image /> component, you must disable the default optimization for static exports
  images: {
    unoptimized: true,
  },
  
  // Ignore typescript/eslint errors during build just in case
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;