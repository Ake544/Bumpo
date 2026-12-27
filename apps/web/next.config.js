/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@bumpo/ui-tokens", "@bumpo/domain", "@bumpo/api-client"],
}

module.exports = nextConfig
