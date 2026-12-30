import { getMultilingualUrls } from "intlayer";
import type { MetadataRoute } from "next";

import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { i18n } from "@/lib/i18n";
import { source } from "@/lib/source";

const sitemap = (): MetadataRoute.Sitemap => {
  const staticPages: MetadataRoute.Sitemap = [
    {
      changeFrequency: "monthly",
      lastModified: new Date(),
      priority: 1,
      url: SITE.URL,
    },
    {
      changeFrequency: "monthly",
      lastModified: new Date(),
      priority: 0.5,
      url: `${SITE.URL}${ROUTES.SPONSOR}`,
    },
    {
      changeFrequency: "weekly",
      lastModified: new Date(),
      priority: 0.8,
      url: `${SITE.URL}${ROUTES.THEME_BUILDER_BLOODPDF}`,
    },
    {
      changeFrequency: "weekly",
      lastModified: new Date(),
      priority: 0.8,
      url: `${SITE.URL}${ROUTES.THEME_BUILDER_FORME}`,
    },
    {
      changeFrequency: "weekly",
      lastModified: new Date(),
      priority: 0.8,
      url: `${SITE.URL}${ROUTES.THEME_BUILDER_TAKUMI}`,
    },
  ];

  const docPages: MetadataRoute.Sitemap = source
    .getPages(i18n.defaultLanguage)
    .map((page) => ({
      changeFrequency: "weekly" as const,
      lastModified: new Date(),
      priority: page.url === ROUTES.DOCS ? 0.9 : 0.8,
      url: `${SITE.URL}${page.url}`,
    }));

  return [...staticPages, ...docPages].map((page) => ({
    ...page,
    alternates: { languages: getMultilingualUrls(page.url) },
  }));
};

export default sitemap;
