import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  // GitHub Pages serves /work/sheer/ from work/sheer/index.html.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
