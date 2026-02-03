/** @type {import('next').NextConfig} */
// eslint-disable-next-line no-undef
const basePathEnv = process.env.BASE_PATH || "";
// Convert "/" to empty string as Next.js doesn't allow basePath to be "/"
const basePath = basePathEnv === "/" ? "" : basePathEnv;

const nextConfig = {
  output: "standalone",
  basePath: basePath,
  assetPrefix: basePath,
  experimental: {
    optimizeCss: true,
    globalNotFound: true,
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
