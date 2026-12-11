const milestones = [
  ["2018", "The Foundation Begins", "Launched our first community center in Lagos with 50 elders."],
  ["2020", "COVID-19 Response", "Pivoted to home-based healthcare, reaching 500 households during lockdown."],
  ["2022", "National Expansion", "Officially registered in 10 additional Nigerian states."],
  ["2024", "Digital Leap", "Scaling impact via telehealth and remote assistance for senior citizens."],
];

const GrowthSection = () => (
  <section className="bg-surface py-16 md:py-20" id="growth"><div className="mx-auto max-w-4xl px-6"><div className="mb-12 text-center"><h2 className="font-display text-headline-md">Our Journey of Growth</h2></div><div className="relative space-y-6 before:absolute before:left-3 before:top-0 before:h-full before:w-px before:bg-primary/30 md:before:left-1/2">{milestones.map(([year, title, copy], index) => <div key={year} className={`relative flex items-center pl-10 md:pl-0 ${index % 2 ? "md:justify-end" : "md:justify-start"}`}><div className="w-full rounded-lg bg-card p-6 shadow-sm ring-1 ring-border md:w-[44%]"><strong className="block font-display text-headline-md text-primary">{year}</strong><h3 className="mt-1 text-label-lg">{title}</h3><p className="mt-2 text-body-sm text-muted-foreground">{copy}</p></div><span className="absolute left-3 h-3 w-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-surface md:left-1/2" /></div>)}</div></div></section>
);

export default GrowthSection;
