import type { Route } from "./+types/about-us";
import HeroSection from "~/components/about-page/hero-section";
import ValuesSection from "~/components/about-page/values-section";
import CrisisSection from "~/components/about-page/crisis-section";
import RoadmapSection from "~/components/about-page/roadmap-section";
import LeadershipSection from "~/components/about-page/leadership-section";
import CTASection from "~/components/about-page/cta-section";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About Us | DeeCares Foundation" },
    {
      name: "description",
      content: "Learn how DeeCares Foundation is building a healthier, more connected future for Nigeria's elderly.",
    },
  ];
}

export default function AboutUs() {
  return (
    <main className="pt-20">
      <HeroSection />
      <ValuesSection />
      <CrisisSection />
      <RoadmapSection />
      <LeadershipSection />
      <CTASection />
    </main>
  );
}
