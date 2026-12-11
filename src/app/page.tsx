import { SiteFrame } from "@/components/site-frame";
import { Hero } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about-section";
import { SignatureShowcase } from "@/components/sections/signature-showcase";
import { FounderSection } from "@/components/sections/founder-section";
import { CategoriesSection } from "@/components/sections/categories-section";
import { CelebrationsSection } from "@/components/sections/celebrations-section";
import { StorySection } from "@/components/sections/story-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { BirthdaySection } from "@/components/sections/birthday-section";
import { ValuesSection } from "@/components/sections/values-section";
import { StoreLocations } from "@/components/sections/store-locations";
import { FranchiseSection } from "@/components/sections/franchise-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCallToAction } from "@/components/sections/final-call-to-action";

export default function Home() {
  return (
    <SiteFrame>
      <Hero />
      <AboutSection />
      <SignatureShowcase />
      <FounderSection />
      <CategoriesSection />
      <CelebrationsSection />
      <StorySection />
      <ReviewsSection />
      <BirthdaySection />
      <ValuesSection />
      <StoreLocations />
      <FranchiseSection />
      <FaqSection />
      <FinalCallToAction />
    </SiteFrame>
  );
}
