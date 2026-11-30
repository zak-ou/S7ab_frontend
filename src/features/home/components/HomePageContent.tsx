import { CallToAction } from "./CallToAction";
import { FeaturedListings } from "./FeaturedListings";
import { HeroSection } from "./HeroSection";
import { HowItWorksSection } from "./HowItWorksSection";
import { SearchSection } from "./SearchSection";
import { WhyS7habSection } from "./WhyS7habSection";

export function HomePageContent() {
  return <div className="space-y-10 sm:space-y-14">
    <div className="overflow-hidden rounded-panel border border-border bg-white"><HeroSection /><SearchSection /></div>
    <FeaturedListings />
    <div className="space-y-10 border-y border-border py-8 sm:space-y-14 sm:py-10"><WhyS7habSection /><HowItWorksSection /></div>
    <CallToAction />
  </div>;
}
