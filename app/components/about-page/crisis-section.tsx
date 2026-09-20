const stats = [
  ["70%", "of Nigerian seniors live below the poverty line with no pension support."],
  ["1 in 4", "elderly individuals suffer from untreated chronic loneliness or depression."],
  ["15M", "seniors will require specialized geriatric care in Nigeria by 2030."],
];

const CrisisSection = () => (
  <section className="bg-surface py-16 md:py-20" id="crisis">
    <div className="mx-auto grid max-w-300 items-center gap-10 px-6 md:grid-cols-2 md:gap-14">
      <div>
        <h2 className="mb-3 font-display text-3xl font-bold md:text-4xl">The Invisible Crisis.</h2>
        <p className="mb-7 max-w-lg text-xs leading-5 text-foreground/65">Nigeria's elderly population is projected to double by 2050, yet structural support remains insufficient. We exist because the gap between need and availability is widening every day.</p>
        <div className="space-y-2">
          {stats.map(([number, copy]) => <div key={number} className="flex items-center gap-5 rounded-md bg-neutral-background px-4 py-3"><strong className="w-14 shrink-0 text-xl font-normal text-primary">{number}</strong><span className="text-[10px] leading-4 text-foreground/60">{copy}</span></div>)}
        </div>
      </div>
      <div className="relative h-64 overflow-hidden rounded-xl md:h-80">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCiZ-B2rzXMKsPwO_LtbhSwmjq0UFd03rBA9aJ6mQ4bRDm5ZHIZhimmLMcLQ3m40N7Zyk112lkdT4zeUQGI9IM3d9KhHnb2ngYnfzbYuIDeXe9XKLQuOQbPDChP8fs0LCEkJOuXd6BRRLb1C3l0WiS4LVfHbAEa-CAd-nVwGEdM3Pe-ymuRFP4ssiSFVIoBn47LGCKjbrRbr3YB8ZXvCJD8FK64XUAsjKJoRPJlWQ5BdD94gr108b4oXUQ3cIgO2bILOyEnXcFHA" alt="Older adults walking through a city" className="h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-5 pb-5 pt-16 text-primary-foreground"><h3 className="text-xl font-semibold">Protecting the Wisdom</h3><p className="text-[9px]">Our data informs every program we build.</p></div>
      </div>
    </div>
  </section>
);

export default CrisisSection;
