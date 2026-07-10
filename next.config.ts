import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Enable built-in critical CSS optimization for app routes
    optimizeCss: true,
  },
  // Configure Turbopack to handle YAML files
  turbopack: {
    resolveExtensions: ['.ts', '.tsx', '.js', '.jsx', '.json', '.md', '.mdx', '.css', '.scss', '.sass', '.yaml', '.yml'],
  },
  // Configure webpack to handle YAML files for production builds
  webpack: (config) => {
    config.module.rules.push({
      test: /\.yml$/,
      type: 'asset/source',
    });
    return config;
  },
};

export default nextConfig;
