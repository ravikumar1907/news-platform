/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: { appDir: true },
  images: {
    remotePatterns: [{ protocol: 'http', hostname: 'localhost', port: '4000', pathname: '/**' }]
  }
}
module.exports = nextConfig
