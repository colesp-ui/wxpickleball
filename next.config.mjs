const nextConfig = {
  async rewrites() {
    return [{ source: "/kings-court", destination: "/kings-court/index.html" }];
  },
};

export default nextConfig;
