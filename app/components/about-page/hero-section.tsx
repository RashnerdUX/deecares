const HeroSection = () => {
  return (
    <section className="bg-surface py-16 md:py-24" id="about-hero">
      <div className="mx-auto grid max-w-300 items-center gap-12 px-6 md:grid-cols-2 md:gap-20">
        <div className="space-y-5">
          <p className="text-label-lg uppercase tracking-[0.2em] text-primary">Our origin story</p>
          <h1 className="font-display text-headline-display-mobile text-foreground md:text-headline-display">Founded on Compassion.</h1>
          <p className="max-w-xl text-body-lg text-muted-foreground">
            In 2020, amidst the global uncertainty, a small group of volunteers in Lagos noticed a silent crisis: the neglect of our elderly community. What started as a local meal delivery service in Surulere has grown into a nationwide movement dedicated to restoring dignity to those who raised us.
          </p>
          <div className="flex gap-10 pt-1">
            <div><strong className="block font-display text-headline-md text-primary">15k+</strong><span className="text-label-md text-muted-foreground">Seniors Reached</span></div>
            <div><strong className="block font-display text-headline-md text-primary">12</strong><span className="text-label-md text-muted-foreground">Care Hubs</span></div>
          </div>
        </div>
        <div className="relative mx-auto h-72 w-full max-w-md md:h-80">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSAUIFOmAVQIfr85KnNtc7YzIdcyGsOH-Dr28tbemB13czhi3hTAv1r8WaDSkeJHb7Yu_R_SPIzZT-hB41dKCDfLmJCmAdYcCGscDTeC8PzMDmu30TBzOpkR2eBAhEoDhJvha5Wtv_dA7PPLun2_UosoIfeRRUgA4J4zsvrfsPjuqB2Fu5gwi5GbmhL2hPSuXZ7h7hcgoXRx3Q1kawJcq1CDMx7g7EM5NCaqeegrZNrgtAQnyu4XppchTQ69sjK2hekvcMbxt3ysw" alt="A volunteer caring for an older Nigerian woman" className="absolute right-0 top-0 h-52 w-3/5 rounded-lg object-cover shadow-md md:h-64" />
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbZbOl57BkAQeGrkyijOlw6qTw0YLTniz8-HM-J1v265zMxtHMXVuVbwRGHTXL214OZpwAg-b7V9hCjuQFqOayfqH7NkOeI-5E13ekXSztOfbw-LVbBSx4ZJC-vw1wT9Tu_plebBGH0OITUOYO66Nj1s1mO_kt2FENun4ridh3h-2QkHgHZZ28SEd76AWUAg5GyYYsVpZXpMUGdMF5iNoY7HUjdhYKPKRgn_AvMGglBL6ilMevoIPp3I6pEId6lvEGrP4VIvsqJQ" alt="An elder smiling in a warm home" className="absolute bottom-0 left-0 h-44 w-3/5 rounded-lg object-cover shadow-md md:h-56" />
          <div className="absolute bottom-5 left-1/4 max-w-64 rounded-lg bg-primary px-5 py-4 text-label-lg italic text-primary-foreground shadow-lg">&quot;Dignity is not a privilege, it&apos;s a right.&quot;</div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
