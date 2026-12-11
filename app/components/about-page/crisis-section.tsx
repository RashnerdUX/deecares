const stats = [
  ["70%", "of Nigerian seniors live below the poverty line with no pension support."],
  ["1 in 4", "elderly individuals suffer from untreated chronic loneliness or depression."],
  ["15M", "seniors will require specialized geriatric care in Nigeria by 2030."],
];

const CrisisSection = () => (
  <section className="bg-surface py-16 md:py-20" id="crisis">
    <div className="mx-auto grid max-w-300 items-center gap-10 px-6 md:grid-cols-2 md:gap-14">
      <div>
        <h2 className="mb-4 font-display text-headline-md md:text-headline-lg">The Invisible Crisis.</h2>
        <p className="mb-8 max-w-lg text-body-lg text-muted-foreground">Nigeria's elderly population is projected to double by 2050, yet structural support remains insufficient. We exist because the gap between need and availability is widening every day.</p>
        <div className="space-y-3">
          {stats.map(([number, copy]) => <div key={number} className="flex items-center gap-5 rounded-md bg-neutral-background px-5 py-4"><strong className="w-24 shrink-0 font-display text-headline-md font-bold text-primary">{number}</strong><span className="text-body-md text-muted-foreground">{copy}</span></div>)}
        </div>
      </div>
      <div className="relative h-80 overflow-hidden rounded-xl md:h-112">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCiZ-B2rzXMKsPwO_LtbhSwmjq0UFd03rBA9aJ6mQ4bRDm5ZHIZhimmLMcLQ3m40N7Zyk112lkdT4zeUQGI9IM3d9KhHnb2ngYnfzbYuIDeXe9XKLQuOQbPDChP8fs0LCEkJOuXd6BRRLb1C3l0WiS4LVfHbAEa-CAd-nVwGEdM3Pe-ymuRFP4ssiSFVIoBn47LGCKjbrRbr3YB8ZXvCJD8FK64XUAsjKJoRPJlWQ5BdD94gr108b4oXUQ3cIgO2bILOyEnXcFHA" alt="Older adults walking through a city" className="h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-5 pb-5 pt-16 text-primary-foreground"><h3 className="font-display text-headline-md">Protecting the Wisdom</h3><p className="text-label-lg">Our data informs every program we build.</p></div>
      </div>
    </div>
  </section>
);

export default CrisisSection;
