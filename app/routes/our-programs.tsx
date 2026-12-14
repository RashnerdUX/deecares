import HeroSection from "~/components/programs-page/hero-section";
import type { Route } from "./+types/our-programs";
import CoreProgramsSection from "~/components/programs-page/programs-section";
import CTASection from "~/components/programs-page/cta-section";

export function meta ({}:Route.MetaArgs){
    return [
        { title: "Our Programs | DeeCares Foundation"},
        {
            name: "description",
            content: "Explore DeeCares Foundation's four programs: preventive health, wellness and socialization, home care, and advocacy for Nigeria's elderly."
        }
    ];
}

const Programs = () => {
  return (
    <>
        <main className="pt-20">
            {/* Hero section */}
            <HeroSection />
            {/* Core Programs Grid */}
            <CoreProgramsSection />
            {/* Call to Action - Donate/Volunteer */}
            <CTASection />
        </main>
    </>
  );
}

export default Programs;