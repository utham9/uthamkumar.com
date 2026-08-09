import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: __dirname,
  eslint: {
    // No ESLint config is shipped with this project; skip lint during build.
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.uthamkumar.com" }],
        destination: "https://uthamkumar.com/:path*",
        permanent: true,
      },
      {
        source: "/syndicate",
        destination: "https://uthamkumar.com/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
