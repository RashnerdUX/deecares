const milestones = [
  { year: "2020", badge: "20", title: "The Spark", copy: "Founded in Lagos. Launched the 'Grandparent Meal Program' reaching 50 homes weekly.", side: "left", tone: "bg-primary" },
  { year: "2021", badge: "21", title: "Medical Reach", copy: "Partnered with local clinics to launch mobile health screenings. Treated 2,000+ seniors for age-related conditions.", side: "right", tone: "bg-primary" },
  { year: "2022", badge: "22", title: "Nationwide Expansion", copy: "Opened chapters in Abuja and Ibadan. Established our first Permanent Care Hub for daytime social activities.", side: "left", tone: "bg-tertiary" },
  { year: "Today & Beyond", badge: "Now", title: "", copy: "Supporting 15,000+ elders. Launching digital literacy programs to bridge the intergenerational gap.", side: "right", tone: "bg-success" },
];

const RoadmapSection = () => (
  <section className="bg-neutral-background py-16 md:py-20" id="roadmap">
    <div className="mx-auto max-w-300 px-6">
      <div className="mb-12 text-center"><h2 className="font-display text-headline-md md:text-headline-lg">Our Roadmap to Impact</h2><p className="mt-2 text-body-md text-muted-foreground">From a single volunteer unit to a nationwide network of care.</p></div>
      <div className="relative mx-auto max-w-4xl space-y-10 before:absolute before:left-5 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-primary md:space-y-6 before:md:left-1/2">
        {milestones.map((item) => <div key={item.year} className={`relative flex items-start pl-16 md:w-1/2 md:pl-0 ${item.side === "right" ? "md:ml-auto md:justify-start md:pr-0 md:pl-12" : "md:justify-end md:pr-12"}`}><span className={`absolute left-5 top-0 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full text-label-sm text-white ring-4 ring-neutral-background ${item.side === "right" ? "md:left-0" : "md:left-auto md:right-0 md:translate-x-1/2"} ${item.tone}`}>{item.badge}</span><div className={item.side === "left" ? "text-left md:text-right" : "text-left"}><h3 className={`font-display text-2xl font-semibold md:text-headline-md ${item.tone.replace("bg-", "text-")}`}>{item.title ? `${item.year}: ${item.title}` : item.year}</h3><p className="mt-2 text-body-md text-muted-foreground">{item.copy}</p></div></div>)}
      </div>
    </div>
  </section>
);

export default RoadmapSection;
