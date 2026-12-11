import { MdFavoriteBorder, MdFlag, MdVisibility } from "react-icons/md";

const values = [
  { title: "Our Mission", icon: <MdFlag />, copy: "To provide holistic care, medical support, and emotional companionship to vulnerable elderly Nigerians, ensuring their twilight years are spent in comfort and honor." },
  { title: "Our Vision", icon: <MdVisibility />, copy: "A Nigeria where every senior citizen has access to quality healthcare, social inclusion, and the essential resources needed to age with grace and dignity." },
  { title: "Core Values", icon: <MdFavoriteBorder />, copy: "Respect\nEmpathy\nIntegrity\nCommunity" },
];

const ValuesSection = () => (
  <section className="bg-neutral-background py-16 md:py-20" id="values">
    <div className="mx-auto grid max-w-300 gap-5 px-6 md:grid-cols-3">
      {values.map((value) => (
        <article key={value.title} className="rounded-xl bg-card p-6 shadow-sm ring-1 ring-border/50">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-secondary-container/30 text-2xl text-primary">{value.icon}</div>
          <h2 className="mb-3 font-display text-headline-md">{value.title}</h2>
          <p className="whitespace-pre-line text-body-md text-muted-foreground">{value.copy}</p>
        </article>
      ))}
    </div>
  </section>
);

export default ValuesSection;
