import { Link, useLocation } from "react-router";
import type { Route } from "./+types/coming-soon";

const pageTitles: Record<string, string> = {
  "/donate": "Donate",
  "/volunteer": "Volunteer & Partner",
  "/resources": "Resources",
  "/blog": "Blog",
  "/gallery": "Gallery",
  "/programs/preventive-health": "Preventive Health Access",
  "/programs/wellness-socialization": "Wellness & Socialization",
  "/programs/home-visit-care": "Home & Visit Care",
  "/programs/advocacy-rights": "Advocacy & Rights",
  "/privacy": "Privacy Policy",
  "/terms": "Terms of Service",
};

const titleFor = (pathname: string) => pageTitles[pathname.replace(/\/$/, "")] ?? "Coming Soon";

export function meta({ location }: Route.MetaArgs) {
  return [
    { title: `${titleFor(location.pathname)} | DeeCares Foundation` },
    { name: "robots", content: "noindex" },
  ];
}

export default function ComingSoon() {
  const { pathname } = useLocation();

  return (
    <main className="pt-20">
      <section className="bg-neutral-background py-24 md:py-32">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <p className="text-label-lg uppercase tracking-[0.2em] text-primary">Coming soon</p>
          <h1 className="mt-4 font-display text-headline-display-mobile text-foreground md:text-headline-lg">
            {titleFor(pathname)}
          </h1>
          <p className="mt-6 text-body-lg text-muted-foreground">
            We're still putting this page together. In the meantime, learn more about our work or reach us at{" "}
            <a className="font-semibold text-primary underline" href="mailto:Deecaresfoundation2026@gmail.com">
              Deecaresfoundation2026@gmail.com
            </a>
            .
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/" className="primary-button pill-button">Back to Home</Link>
            <Link to="/programs" className="secondary-button pill-button">Explore Our Programs</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
