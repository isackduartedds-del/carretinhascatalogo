import { HeroSection } from "@/components/hero-section";
import { CatalogSection } from "@/components/catalog-section";
import { AccessNotice } from "@/components/access-notice";
import { HowItWorks } from "@/components/how-it-works";
import { FutureExpansion } from "@/components/future-expansion";
import { PaymentInfo } from "@/components/payment-info";
import { SiteFooter } from "@/components/site-footer";

export default function CarretinhasPage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <CatalogSection />
      <AccessNotice />
      <HowItWorks />
      <FutureExpansion />
      <PaymentInfo />
      <SiteFooter />
    </main>
  );
}
