const milestones = [
  ["2018", "The Foundation Begins", "Launched our first community center in Lagos with 50 elders."],
  ["2020", "COVID-19 Response", "Pivoted to home-based healthcare, reaching 500 households during lockdown."],
  ["2022", "National Expansion", "Officially registered in 10 additional Nigerian states."],
  ["2024", "Digital Leap", "Scaling impact via telehealth and remote assistance for senior citizens."],
];

const GrowthSection = () => (
  <section className="bg-surface py-12 md:py-16" id="growth"><div className="mx-auto max-w-3xl px-6"><div className="mb-8 text-center"><h2 className="font-display text-xl font-semibold">Our Journey of Growth</h2></div><div className="relative space-y-4 before:absolute before:left-1/2 before:top-0 before:h-full before:w-px before:bg-primary/30">{milestones.map(([year, title, copy], index) => <div key={year} className={`relative flex items-center ${index % 2 ? "justify-end" : "justify-start"}`}><div className="w-[44%] rounded-lg bg-card p-4 shadow-sm ring-1 ring-border"><strong className="block text-lg font-normal text-primary">{year}</strong><h3 className="text-[8px] font-semibold">{title}</h3><p className="mt-1 text-[7px] leading-3 text-foreground/55">{copy}</p></div><span className="absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-primary ring-4 ring-surface" /></div>)}</div></div></section>
);

export default GrowthSection;
