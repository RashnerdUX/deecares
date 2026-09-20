const priorities = [
  ["2024 Budget Goal", "Target: $1.5M", "78% Achieved"],
  ["Outreach Goal", "Target: 25,000 Elders", "86% Achieved"],
  ["Sustainability", "Target: 65% Retention", "90% Tracked"],
];

const PrioritiesSection = () => (
  <section className="bg-primary py-12 text-primary-foreground md:py-16" id="priorities"><div className="mx-auto max-w-300 px-6 text-center"><h2 className="font-display text-xl font-semibold">Transparency &amp; Strategic Priorities</h2><p className="mx-auto mt-2 max-w-xl text-[8px] leading-3 text-primary-foreground/75">We are committed to the highest standards of accountability. Every donation is tracked and reported to our community and dedicated to measurable results.</p><div className="mt-7 grid gap-3 text-left md:grid-cols-3">{priorities.map(([title, target, result]) => <div key={title} className="rounded-lg bg-primary-container p-4 ring-1 ring-primary-foreground/15"><h3 className="text-[9px] font-semibold">{title}</h3><div className="mt-3 flex justify-between text-[8px] text-primary-foreground/75"><span>{target}</span><span>{result}</span></div><div className="mt-2 h-1 rounded-full bg-primary-foreground/20"><div className="h-1 w-4/5 rounded-full bg-secondary-container" /></div></div>)}</div><div className="mt-6 flex justify-center gap-3"><button className="rounded-full bg-surface px-5 py-2 text-[8px] font-semibold text-primary">Annual Report 2023</button><button className="rounded-full border border-primary-foreground/60 px-5 py-2 text-[8px] font-semibold text-primary-foreground">Financial Audit</button></div></div></section>
);

export default PrioritiesSection;
