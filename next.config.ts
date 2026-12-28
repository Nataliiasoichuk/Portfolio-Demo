import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Keystatic's GitHub setup opens the local admin on 127.0.0.1, not on localhost.
  allowedDevOrigins: ["127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
  // Styled 404 for unknown addresses (app/global-not-found.tsx).
  experimental: { globalNotFound: true },
  // The case files are read from disk when a cached page is refreshed on Vercel, so they must
  // travel with the deployed functions. Without this the refresh finds no cases.
  outputFileTracingIncludes: {
    "/": ["./content/work/**/*", "./public/images/work/**/*"],
    "/work": ["./content/work/**/*", "./public/images/work/**/*"],
    "/work/[slug]": ["./content/work/**/*", "./public/images/work/**/*"],
    "/404-preview/[variant]": ["./content/work/**/*", "./public/images/work/**/*"],
  },
  // Storybook is built into public/storybook (see the build script). Next.js does not
  // serve a folder's index.html, so send /storybook there. Storybook needs the
  // /storybook/ folder in the address, because it loads its files by relative paths.
  async redirects() {
    return [{ source: "/storybook", destination: "/storybook/index.html", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
