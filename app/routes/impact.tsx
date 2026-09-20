import type { Route } from "./+types/impact";
import HeroSection from "~/components/impact-page/hero-section";
import OutreachSection from "~/components/impact-page/outreach-section";
import SuccessSection from "~/components/impact-page/success-section";
import StoriesSection from "~/components/impact-page/stories-section";
import GrowthSection from "~/components/impact-page/growth-section";
import PrioritiesSection from "~/components/impact-page/priorities-section";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Impact | DeeCares Foundation" },
    { name: "description", content: "See the measurable impact of DeeCares Foundation across Nigeria." },
  ];
}

export default function Impact() {
  return (
    <main className="pt-20">
      <HeroSection />
      <OutreachSection />
      <SuccessSection />
      <StoriesSection />
      <GrowthSection />
      <PrioritiesSection />
    </main>
  );
}
