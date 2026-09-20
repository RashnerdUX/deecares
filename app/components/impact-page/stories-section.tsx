const stories = [
  { year: "LAGOS, 2023", title: "Mama Adebayo: Reconnecting with Life", copy: "After losing her husband and seeing her children relocate abroad, Mama Adebayo lived in isolation for three years. Through DeeCares' 'Tech for Seniors' program, she learned to use digital tools, reconnecting her with her grandchildren and a community of local elders.", image: "https://vsrcjtowcixvisnzlzyv.supabase.co/storage/v1/object/public/outreach-images/30-05-2026/DSC_0127.jpg", side: "left" },
  { year: "ENUGU, 2024", title: "Pa Okoro: Healthcare at the Doorstep", copy: "Living in a remote village with mobility issues, Pa Okoro struggled to manage his hypertension. Our mobile health team now visits him monthly, providing medication and physical therapy right at his home.", image: "https://vsrcjtowcixvisnzlzyv.supabase.co/storage/v1/object/public/outreach-images/30-05-2026/DSC_0183.jpg", side: "right" },
];

const StoriesSection = () => (
  <section className="bg-neutral-background py-12 md:py-16" id="stories">
    <div className="mx-auto max-w-300 px-6"><div className="mb-10 text-center"><h2 className="font-display text-xl font-semibold">Stories of Transformation</h2><p className="text-[9px] text-foreground/55">Behind every number is a real life touched. Meet some of the individuals whose lives are now a little brighter.</p></div><div className="space-y-10">{stories.map((story) => <article key={story.title} className={`grid items-center gap-6 md:grid-cols-2 md:gap-10 ${story.side === "right" ? "md:[&>img]:order-2" : ""}`}><img src={story.image} alt={story.title} className="h-56 w-full rounded-xl object-cover md:h-72" /><div className="max-w-md"><p className="text-[8px] font-semibold uppercase tracking-wide text-primary">{story.year}</p><h3 className="mt-2 font-display text-2xl font-bold leading-tight">{story.title}</h3><p className="mt-4 text-[9px] leading-4 text-foreground/60">{story.copy}</p><button className="mt-4 rounded-full bg-primary px-4 py-2 text-[8px] font-semibold text-primary-foreground">View Full Case Study</button></div></article>)}</div></div>
  </section>
);

export default StoriesSection;
