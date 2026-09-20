const milestones = [
  { year: "2020", title: "The Spark", copy: "Founded in Lagos. Launched the 'Grandparent Meal Program' reaching 50 homes weekly.", side: "left", tone: "bg-primary" },
  { year: "2021", title: "Medical Reach", copy: "Partnered with local clinics to launch mobile health screenings. Treated 2,000+ seniors for age-related conditions.", side: "right", tone: "bg-primary" },
  { year: "2022", title: "Nationwide Expansion", copy: "Opened chapters in Abuja and Ibadan. Established our first Permanent Care Hub for daytime social activities.", side: "left", tone: "bg-tertiary" },
  { year: "Today & Beyond", title: "", copy: "Supporting 15,000+ elders. Launching digital literacy programs to bridge the intergenerational gap.", side: "right", tone: "bg-success" },
];

const RoadmapSection = () => (
  <section className="bg-neutral-background py-16 md:py-20" id="roadmap">
    <div className="mx-auto max-w-300 px-6">
      <div className="mb-10 text-center"><h2 className="font-display text-3xl font-bold">Our Roadmap to Impact</h2><p className="text-[10px] text-foreground/55">From a single volunteer unit to a nationwide network of care.</p></div>
      <div className="relative mx-auto max-w-2xl space-y-8 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-primary md:space-y-4 before:md:left-1/2">
        {milestones.map((item) => <div key={item.year} className={`relative flex items-start pl-12 md:w-1/2 md:pl-0 ${item.side === "right" ? "md:ml-auto md:justify-start md:pr-0 md:pl-10" : "md:justify-end md:pr-10"}`}><span className={`absolute left-0 top-0 z-10 flex h-8 min-w-8 items-center justify-center rounded-full px-1 text-[9px] font-bold text-white ring-4 ring-neutral-background md:left-auto ${item.side === "right" ? "md:-left-4" : "md:-right-4"} ${item.tone}`}>{item.year}</span><div className={item.side === "left" ? "text-left md:text-right" : "text-left"}><h3 className={`text-lg font-semibold ${item.tone.replace("bg-", "text-")}`}>{item.title || item.year}</h3><p className="text-[9px] leading-4 text-foreground/55">{item.copy}</p></div></div>)}
      </div>
    </div>
  </section>
);

export default RoadmapSection;
