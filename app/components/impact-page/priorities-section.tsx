import { Link } from "react-router";

const priorities = [
  ["2024 Budget Goal", "Target: $1.5M", "78% Achieved"],
  ["Outreach Goal", "Target: 25,000 Elders", "86% Achieved"],
  ["Sustainability", "Target: 65% Retention", "90% Tracked"],
];

const PrioritiesSection = () => (
  <section className="bg-primary py-16 text-primary-foreground md:py-20" id="priorities"><div className="mx-auto max-w-300 px-6 text-center"><h2 className="font-display text-headline-md">Transparency &amp; Strategic Priorities</h2><p className="mx-auto mt-4 max-w-2xl text-body-md text-primary-foreground/90">We are committed to the highest standards of accountability. Every donation is tracked and reported to our community and dedicated to measurable results.</p><div className="mt-10 grid gap-6 text-left md:grid-cols-3">{priorities.map(([title, target, result]) => <div key={title} className="rounded-lg bg-primary-container p-6 ring-1 ring-primary-foreground/15"><h3 className="text-label-lg">{title}</h3><div className="mt-4 flex justify-between gap-4 text-body-sm text-primary-foreground/90"><span>{target}</span><span>{result}</span></div><div className="mt-3 h-1.5 rounded-full bg-primary-foreground/20"><div className="h-1.5 w-4/5 rounded-full bg-secondary-container" /></div></div>)}</div><div className="mt-10 flex flex-wrap justify-center gap-4"><Link to="/resources" className="inline-flex rounded-full bg-surface px-8 py-4 text-label-lg text-primary">Annual Report 2023</Link><Link to="/resources" className="inline-flex rounded-full border border-primary-foreground/60 px-8 py-4 text-label-lg text-primary-foreground">Financial Audit</Link></div></div></section>
);

export default PrioritiesSection;
