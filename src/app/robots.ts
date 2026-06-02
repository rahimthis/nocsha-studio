// app/robots.ts

import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
            sitemap: "https://noscha-studio.vercel.app/sitemap.xml",
        };
}