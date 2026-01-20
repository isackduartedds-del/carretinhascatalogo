import { WorkshopHero } from "@/components/workshop-hero";
import { CategoriesSection } from "@/components/categories-section";
import { HomeFeatures } from "@/components/home-features";
import { HomeFooter } from "@/components/home-footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <WorkshopHero />
      <CategoriesSection />
      <HomeFeatures />
      <HomeFooter />
    </main>
  );
}
