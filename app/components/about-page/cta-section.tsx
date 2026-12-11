import { Link } from "react-router";

const CTASection = () => (
  <section className="bg-neutral-background px-6 py-12 md:py-16">
    <div className="mx-auto max-w-300 rounded-2xl bg-primary px-6 py-16 text-center text-primary-foreground shadow-sm md:px-10"><h2 className="font-display text-headline-md md:text-headline-lg">Ready to make a difference?</h2><p className="mx-auto mt-4 max-w-2xl text-body-lg text-primary-foreground/90">Whether you contribute your time as a volunteer or your resources as a partner, you are helping us build a more compassionate future for Nigeria's elderly.</p><div className="mt-8 flex flex-wrap justify-center gap-4"><Link to="/volunteer" className="inline-flex rounded-full bg-surface px-8 py-4 text-label-lg text-primary shadow-md hover:opacity-90">Volunteer With Us</Link><Link to="/volunteer" className="inline-flex rounded-full border border-primary-foreground/70 px-8 py-4 text-label-lg text-primary-foreground hover:bg-primary-foreground/10">Become a Partner</Link></div></div>
  </section>
);

export default CTASection;
