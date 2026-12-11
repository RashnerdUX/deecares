const leaders = [
  ["https://lh3.googleusercontent.com/aida-public/AB6AXuBSAUIFOmAVQIfr85KnNtc7YzIdcyGsOH-Dr28tbemB13czhi3hTAv1r8WaDSkeJHb7Yu_R_SPIzZT-hB41dKCDfLmJCmAdYcCGscDTeC8PzMDmu30TBzOpkR2eBAhEoDhJvha5Wtv_dA7PPLun2_UosoIfeRRUgA4J4zsvrfsPjuqB2Fu5gwi5GbmhL2hPSuXZ7h7hcgoXRx3Q1kawJcq1CDMx7g7EM5NCaqeegrZNrgtAQnyu4XppchTQ69sjK2hekvcMbxt3ysw", "Dr. Adesola Oluchi", "Founder & Executive Director"],
  ["https://lh3.googleusercontent.com/aida-public/AB6AXuDbZbOl57BkAQeGrkyijOlw6qTw0YLTniz8-HM-J1v265zMxtHMXVuVbwRGHTXL214OZpwAg-b7V9hCjuQFqOayfqH7NkOeI-5E13ekXSztOfbw-LVbBSx4ZJC-vw1wT9Tu_plebBGH0OITUOYO66Nj1s1mO_kt2FENun4ridh3h-2QkHgHZZ28SEd76AWUAg5GyYYsVpZXpMUGdMF5iNoY7HUjdhYKPKRgn_AvMGglBL6ilMevoIPp3I6pEId6lvEGrP4VIvsqJQ", "Barr. Ibrahim Bello", "Chairman, Board of Trustees"],
  ["https://lh3.googleusercontent.com/aida-public/AB6AXuBCiZ-B2rzXMKsPwO_LtbhSwmjq0UFd03rBA9aJ6mQ4bRDm5ZHIZhimmLMcLQ3m40N7Zyk112lkdT4zeUQGI9IM3d9KhHnb2ngYnfzbYuIDeXe9XKLQuOQbPDChP8fs0LCEkJOuXd6BRRLb1C3l0WiS4LVfHbAEa-CAd-nVwGEdM3Pe-ymuRFP4ssiSFVIoBn47LGCKjbrRbr3YB8ZXvCJD8FK64XUAsjKJoRPJlWQ5BdD94gr108b4oXUQ3cIgO2bILOyEnXcFHA", "Nnechi Okafor", "Head of Programs"],
  ["https://lh3.googleusercontent.com/aida-public/AB6AXuDbZbOl57BkAQeGrkyijOlw6qTw0YLTniz8-HM-J1v265zMxtHMXVuVbwRGHTXL214OZpwAg-b7V9hCjuQFqOayfqH7NkOeI-5E13ekXSztOfbw-LVbBSx4ZJC-vw1wT9Tu_plebBGH0OITUOYO66Nj1s1mO_kt2FENun4ridh3h-2QkHgHZZ28SEd76AWUAg5GyYYsVpZXpMUGdMF5iNoY7HUjdhYKPKRgn_AvMGglBL6ilMevoIPp3I6pEId6lvEGrP4VIvsqJQ", "Samuel Chibudom", "Operations Director"],
];

const LeadershipSection = () => (
  <section className="bg-surface py-16 md:py-20" id="leadership">
    <div className="mx-auto max-w-300 px-6"><div className="mb-12 text-center"><h2 className="font-display text-headline-md md:text-headline-lg">Our Leadership</h2><p className="mt-2 text-body-md text-muted-foreground">The visionary minds and dedicated hearts leading the foundation's mission forward.</p></div><div className="grid grid-cols-2 gap-6 md:grid-cols-4">{leaders.map(([image, name, role]) => <div key={name}><img src={image} alt={name} className="aspect-[0.82] w-full rounded-lg object-cover" /><h3 className="mt-3 text-label-lg">{name}</h3><p className="mt-1 text-body-sm text-muted-foreground">{role}</p></div>)}</div></div>
  </section>
);

export default LeadershipSection;
