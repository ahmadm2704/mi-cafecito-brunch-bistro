/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'instagram.fisb5-1.fna.fbcdn.net',
        pathname: '/**',
      },
    ],
  },
}

export default nextConfig
