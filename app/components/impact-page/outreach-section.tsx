
type statesReached = {
  name: string
}

const states: statesReached[] = [
  {name: "Lagos Urban Hubs"},
  {name: "Osogbo Rural areas"}
]

const OutreachSection = () => (
  <section className="bg-surface py-12 md:py-16" id="outreach">
    <div className="max-w-300 mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        <div className="lg:col-span-4">
          <h2 className="text-4xl font-semibold mb-4">Our Outreach Reach</h2>
          
          <p className="text-[16px] font-normal text-foreground/60 mb-6">We currently operate in 2 states across Nigeria, prioritizing underserved rural communities where access to elderly care is most critical.</p>
          
          <ul className="space-y-4">
            {states.map((state) =>
              <li key={state.name} className="flex items-center gap-4">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                <span className="font-semibold text-[16px]">{state.name}</span>
              </li>
            )}
          </ul>
        </div>

        {/* The Image of South West */}
        <div className="lg:col-span-8">
          <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg border border-outline-variant relative group">
            <div className="absolute inset-0 bg-neutral-background flex items-center justify-center">
              <img src="https://vsrcjtowcixvisnzlzyv.supabase.co/storage/v1/object/public/deecares-assets/south-west-map.jpg" alt="A map showing the two states that we are currently able to reach" className="w-full h-full object-cover filter grayscale-[0.5] contrast-[1.1]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default OutreachSection;
