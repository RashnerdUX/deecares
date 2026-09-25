const stats = [
  ["200+", "Seniors supported"],
  ["2+", "Medical visits"],
  ["150+", "Care packages"],
  ["20+", "Active volunteers"],
];

const HeroSection = () => (
  <section className="bg-neutral-background py-12 md:py-16" id="impact-hero">
    <div className="mx-auto max-w-300 px-6 text-center">
      <p className="text-base font-semibold uppercase tracking-[0.12em] text-primary">Our global footprint</p>
      <h1 className="mx-auto mt-3 max-w-2xl font-display text-[40px] font-bold leading-[1.1] md:text-[64px]">Quantifying Care,<br /><span className="text-primary">Measuring Impact</span></h1>
      <p className="mx-auto mt-4 max-w-lg text-[18px] leading-[1.7] text-foreground/60">Transparency is at the heart of our mission. Since 2018, we have touched thousands of lives across Nigeria, providing essential healthcare, social connection, and dignity for our elders.</p>
      <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">{stats.map(([number, label]) => <div key={label}><strong className="block text-[28px] text-primary md:text-[36px]">{number}</strong><span className="text-[14px] font-semibold uppercase tracking-wide text-foreground/55">{label}</span></div>)}</div>
    </div>
  </section>
);

export default HeroSection;
