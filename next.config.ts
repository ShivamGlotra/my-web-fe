import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Hack to silence deprecation warnings from Sass
  sassOptions: {
    quietDeps: true, // hides warnings from node_modules (Bootstrap's own files)
    silenceDeprecations: [
      "import", // your @import lines in main.scss
      "global-builtin", // mix(), unit() and friends
      "color-functions", // red(), green(), blue()
      "if-function",
    ],
  },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.ctfassets.net",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
