/** @type {import('next').NextConfig} */
// eslint-disable-next-line no-undef
const basePath = process.env.BASE_PATH || "";
const nextConfig = {
  output: "standalone",
  basePath: basePath,
  assetPrefix: basePath,
  experimental: {
    optimizeCss: true,
  },
  serverExternalPackages: ["flexmonster", "react-flexmonster"],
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
