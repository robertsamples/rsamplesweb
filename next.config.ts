import type { NextConfig } from "next";

/** Vercel deployment of github.com/robertsamples/antismashtablewrite. */
const ANTISMASH_TOOL = "https://antismashtableconverter.robertsamples.com";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },

  // The tool's page submits to a relative `api/table`, so it only works when
  // served from a trailing-slash URL. Next would otherwise redirect
  // /antismashtableconverter/ -> /antismashtableconverter and break the form.
  skipTrailingSlashRedirect: true,

  async rewrites() {
    return [
      {
        source: "/antismashtableconverter/:path*",
        destination: `${ANTISMASH_TOOL}/:path*`,
      },
    ];
  },
};

export default nextConfig;
