/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000', '*.vercel.app']
    }
  },
  images: {
    domains: ['blob.v0.dev'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'blob.v0.dev',
        port: '',
        pathname: '/**',
      },
    ],
    unoptimized: true,
  },
  async rewrites() {
    return [
      // Static, self-contained guide served at its canonical URL (no iframe, so crawlers read the full text here).
      { source: '/resources/ai-search', destination: '/resources/ai-search/index.html' },
    ]
  },
  async redirects() {
    return [
      { source: '/studio', destination: '/', permanent: true },
      { source: '/focus', destination: '/', permanent: true },
      { source: '/ventures', destination: '/', permanent: true },
      { source: '/services', destination: '/#engagements', permanent: true },
      { source: '/services/:path*', destination: '/#engagements', permanent: true },
      { source: '/investor-services', destination: '/', permanent: true },
      { source: '/book-consultation', destination: 'https://cal.com/beneficialtech', permanent: true, basePath: false },
      { source: '/reserve-sprint', destination: 'https://cal.com/beneficialtech', permanent: true, basePath: false },
      { source: '/contact', destination: 'https://cal.com/beneficialtech', permanent: true, basePath: false },
      { source: '/start-your-venture-journey', destination: '/', permanent: true },
      { source: '/enterprise-ai-strategy-sprint', destination: '/#engagements', permanent: true },
      { source: '/tokenization', destination: '/resources/tokenization-report', permanent: true },
      { source: '/beneficial-technology-services.pdf', destination: '/beneficial-technology-executive-brief.pdf', permanent: true },
    ]
  },
}

export default nextConfig
