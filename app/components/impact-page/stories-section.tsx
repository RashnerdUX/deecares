import { Link } from "react-router";
type story = {
  year: string,
  title: string,
  copy: string,
  image: string,
  side: string,
  quote: string,
}


const stories: story[] = [
  { year: "OSOGBO, 2026", title: "Mama Adebayo: Reconnecting with Life", copy: "After losing her husband and seeing her children relocate abroad, Mama Adebayo lived in isolation for three years. Through DeeCares' 'Tech for Seniors' program, she learned to use digital tools, reconnecting her with her grandchildren and a community of local elders.", image: "https://vsrcjtowcixvisnzlzyv.supabase.co/storage/v1/object/public/outreach-images/30-05-2026/DSC_0127.jpg", side: "left", quote: "I felt like the world had forgotten me. Today, I'm teaching others how to use their phones. DeeCares didn't just give me medicine; they gave me a voice."},
  { year: "LAGOS, 2026", title: "Pa Okoro: Healthcare at the Doorstep", copy: "Living in a remote village with mobility issues, Pa Okoro struggled to manage his hypertension. Our mobile health team now visits him monthly, providing medication and physical therapy right at his home.", image: "https://vsrcjtowcixvisnzlzyv.supabase.co/storage/v1/object/public/outreach-images/30-05-2026/DSC_0183.jpg", side: "right", quote: "Living in a remote village with mobility issues, Pa Okoro struggled to manage his hypertension. Our mobile health clinic now visits him monthly, providing medication and physical therapy right in his living room." },
];

const StoriesSection = () => (
  <section className="bg-surface-container-low py-12 md:py-16" id="stories">

    {/* Heading */}
    <div className="mx-auto max-w-300 px-6">
      <div className="mb-16 text-center">
        <h2 className="font-display text-4xl font-semibold mb-4">Stories of Transformation</h2>
        <p className="text-base font-normal text-foreground/55 max-w-2xl mx-auto">Behind every number is a real life touched. Meet some of the individuals whose lives are now a little brighter.</p>
      </div>

      {/* Stories section */}
      <div className="space-y-16">
        {stories.map((story) => 
          <article key={story.title} className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 md:gap-10">
            {story.side === "right" ? (
              <>
                <div className="order-1 lg:order-0 p-6">
                  <p className="text-primary font-semibold text-md uppercase tracking-widest mb-4 block">{story.year}</p>
                  <h3 className="mb-6 font-display text-5xl font-bold leading-tight">{story.title}</h3>
                  <p className="mb-10 text-[18px] font-normal text-foreground/60">{story.copy}</p>
                  <div className="border-l-4 border-primary pl-6 py-2 italic text-base font-normal text-foreground mb-10">{story.quote}</div>
                  <Link to="/resources" className="inline-flex bg-primary text-primary-foreground px-10 py-4 rounded-full font-semibold text-base hover:shadow-lg transition-all">View Full Case Study</Link>
                </div>
                <div className="order-2 lg:order-0 rounded-4xl overflow-hidden aspect-4/5 md:aspect-video lg:aspect-auto shadow-xl group">
                  <img src={story.image} alt={story.title} className="h-full w-full rounded-xl object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
              </>
            ) : (
              <>
                <div className="order-2 lg:order-0 rounded-4xl overflow-hidden aspect-4/5 md:aspect-video lg:aspect-auto shadow-xl group">
                  <img src={story.image} alt={story.title} className="h-full w-full rounded-xl object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="order-1 lg:order-0 p-6">
                  <p className="text-primary font-semibold text-md uppercase tracking-widest mb-4 block">{story.year}</p>
                  <h3 className="mb-6 font-display text-5xl font-bold leading-tight">{story.title}</h3>
                  <p className="mb-10 text-[18px] font-normal text-foreground/60">{story.copy}</p>
                  <div className="border-l-4 border-primary pl-6 py-2 italic text-base font-normal text-foreground mb-10">{story.quote}</div>
                  <Link to="/resources" className="inline-flex bg-primary text-primary-foreground px-10 py-4 rounded-full font-semibold text-base hover:shadow-lg transition-all">View Full Case Study</Link>
                </div>
              </>
            )}
          </article>
        )}
      </div>
    </div>
  </section>
);

export default StoriesSection;
