import { notFound } from "next/navigation";
import { HeroSection } from "@/components/hero/hero-section";
import { PageDarknessController } from "@/components/compare/page-darkness-controller";
import { AdaptiveNavbar } from "@/components/navigation/adaptive-navbar";
import { ProcessWhyChooseReveal } from "@/components/process/process-why-choose-reveal";
import { SiteFooter } from "@/components/footer/site-footer";
import { TestimonialsSection } from "@/components/testimonials/testimonials-section";
import { ToolsStackSection } from "@/components/tools/tools-stack-section";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = await getDictionary(locale);

  return (
    <PageDarknessController>
      <AdaptiveNavbar
        locale={locale as Locale}
        nav={dictionary.nav}
        productsMenu={dictionary.productsMenu}
      />
      <main>
        <HeroSection dictionary={dictionary} />
        <ToolsStackSection tools={dictionary.tools} />
        <ProcessWhyChooseReveal
          process={dictionary.process}
          compare={dictionary.compare}
        />
        <TestimonialsSection testimonials={dictionary.testimonials} />
      </main>
      <SiteFooter locale={locale as Locale} footer={dictionary.footer} />
    </PageDarknessController>
  );
}
