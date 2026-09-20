const stats = [
  ["3,488", "Seniors supported"],
  ["3,479+", "Medical visits"],
  ["3,469+", "Care packages"],
  ["1,500", "Active volunteers"],
];

const HeroSection = () => (
  <section className="bg-neutral-background py-12 md:py-16" id="impact-hero">
    <div className="mx-auto max-w-300 px-6 text-center">
      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">Our global footprint</p>
      <h1 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold leading-tight md:text-5xl">Quantifying Care,<br /><span className="text-primary">Measuring Impact</span></h1>
      <p className="mx-auto mt-4 max-w-lg text-[10px] leading-4 text-foreground/60">Transparency is at the heart of our mission. Since 2018, we have touched thousands of lives across Nigeria, providing essential healthcare, social connection, and dignity for our elders.</p>
      <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">{stats.map(([number, label]) => <div key={label}><strong className="block text-2xl text-primary md:text-3xl">{number}</strong><span className="text-[8px] uppercase tracking-wide text-foreground/55">{label}</span></div>)}</div>
    </div>
  </section>
);

export default HeroSection;
