import { NavbarBlock } from "@/widgets/blocks/navbar-block";
import { HeroBlock } from "@/widgets/blocks/hero-block";
import { BentoFeaturesBlock } from "@/widgets/blocks/bento-features-block";
import { PricingBlock } from "@/widgets/blocks/pricing-block";
import { FaqBlock } from "@/widgets/blocks/faq-block";
import { FooterBlock } from "@/widgets/blocks/footer-block";

export function HomeView() {
  return (
    <main className="mx-auto max-w-6xl space-y-12 px-6 py-8">
      <NavbarBlock />
      <HeroBlock variant="split" />
      <BentoFeaturesBlock />
      <PricingBlock />
      <FaqBlock />
      <FooterBlock />
    </main>
  );
}
