import type { NextConfig } from "next"
import type { RemotePattern } from "next/dist/shared/lib/image-config"

const remotePatterns: RemotePattern[] = [
  {
    protocol: "https",
    hostname: "**.r2.dev",
  },
  {
    protocol: "https",
    hostname: "**.r2.cloudflarestorage.com",
  },
]

const customPublicUrl =
  process.env.NEXT_PUBLIC_R2_PUBLIC_URL ?? process.env.R2_PUBLIC_URL

if (customPublicUrl) {
  try {
    const parsed = new URL(customPublicUrl)
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      remotePatterns.push({
        protocol: parsed.protocol === "http:" ? "http" : "https",
        hostname: parsed.hostname,
      })
    }
  } catch {
    // Ignore malformed custom public URL at build time
  }
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns,
  },
}

export default nextConfig
