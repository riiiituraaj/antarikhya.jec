import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/observatory"].map((path) => ({ url: siteConfig.url + path }));
}
