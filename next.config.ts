import type { NextConfig } from "next";

// The app's sign-in and data calls go to Supabase directly. Some networks (seen on ACT broadband and a phone hotspot
// in India, Dec 2026) answer supabase.co with a wrong address, so those players cannot sign in. When that happens the
// app retries the same call here, and Vercel forwards it to Supabase. Only the two paths the app uses are forwarded.
const SUPABASE_URL = "https://uxfqmiyfoguioaknbmru.supabase.co";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async rewrites() {
    return [
      { source: "/sb/auth/v1/:path*", destination: `${SUPABASE_URL}/auth/v1/:path*` },
      { source: "/sb/rest/v1/:path*", destination: `${SUPABASE_URL}/rest/v1/:path*` },
    ];
  },
};

export default nextConfig;
