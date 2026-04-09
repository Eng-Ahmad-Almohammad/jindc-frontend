/** @type {import('next').NextConfig} */
// eslint-disable-next-line no-undef
const basePathEnv = process.env.BASE_PATH || "";
// Convert "/" to empty string as Next.js doesn't allow basePath to be "/"
const basePath = basePathEnv === "/" ? "" : basePathEnv;

const nextConfig = {
  output: "standalone",
  basePath: basePath,
  assetPrefix: basePath,
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "172.16.2.42",
        port: "8000",
        pathname: "/media/**",
      },
    ],
  },
  experimental: {
    optimizeCss: true,
    globalNotFound: true,
    serverActions: {
      bodySizeLimit: "20mb",
    },
    optimizePackageImports: [
      "@workspace/ui",
      "@workspace/hooks",
      "@workspace/utils",
      "@workspace/constants",
      "@js-empire/emperor-ui",
    ],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/ar",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
