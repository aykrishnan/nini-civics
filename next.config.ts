import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Locale lives in the first path segment (/en, /es, /hi). The bare root
  // has no locale, so send it to English; the language picker handles the rest.
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
};

export default nextConfig;
