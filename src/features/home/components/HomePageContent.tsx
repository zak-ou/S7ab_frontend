import { CallToAction } from "./CallToAction";
import { FeaturedListings } from "./FeaturedListings";
import { HeroSection } from "./HeroSection";
import { HowItWorksSection } from "./HowItWorksSection";
import { SearchSection } from "./SearchSection";
import { WhyS7habSection } from "./WhyS7habSection";

export function HomePageContent() {
  return <div className="space-y-16 sm:space-y-20">
    <div><HeroSection /><SearchSection /></div>
    <FeaturedListings />
    <WhyS7habSection />
    <HowItWorksSection />
    <CallToAction />
  </div>;
}
