import type { Metadata } from "next";
import { useIntlayer } from "next-intlayer";

import { AgentPrompt } from "@/components/agent-prompt";
import { CommandBox } from "@/components/command-box";
import { HomeCtas } from "@/components/home-ctas";
import { HomePdfShowcase } from "@/components/home-pdf-showcase";
import { PageHero } from "@/components/page-hero";
import { PageTransition } from "@/components/page-transition";
import { ROUTES } from "@/constants/routes";
import { localizeHref } from "@/lib/locale-href";
import { BreadcrumbJsonLd } from "@/seo/json-ld";
import { baseMetadata } from "@/seo/metadata";

export const revalidate = false;
export const dynamic = "force-static";
export const dynamicParams = false;

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;

  return {
    alternates: {
      ...baseMetadata.alternates,
      canonical: localizeHref(ROUTES.HOME, locale),
    },
  };
};

const IndexPage = () => {
  const content = useIntlayer("home-page");

  return (
    <>
      <BreadcrumbJsonLd
        items={[{ name: content.breadcrumbHome.value, path: ROUTES.HOME }]}
      />
      <PageTransition>
        <section className="container-wrapper relative">
          <div className="container flex flex-col items-center gap-4 py-16 text-center md:py-20 lg:py-24">
            <PageHero
              showAnnouncement
              title={content.title}
              titleClassName="max-w-7xl"
              description={
                <>
                  {content.descriptionLine1}
                  <br className="hidden sm:block" />
                  {content.descriptionLine2}
                </>
              }
              descriptionClassName="max-w-2xl text-lg sm:text-xl"
            />

            <CommandBox className="mt-4 w-full max-w-xl" />

            <HomeCtas className="mt-4" />

            <AgentPrompt />
          </div>
        </section>
      </PageTransition>

      <HomePdfShowcase />
    </>
  );
};
export default IndexPage;
