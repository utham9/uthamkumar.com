/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // No ESLint config is shipped with this project; skip lint during build.
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      // /syndicate was merged into /contact. The URL is already indexed by
      // Google, so redirect permanently rather than letting it 404.
      { source: "/syndicate", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
