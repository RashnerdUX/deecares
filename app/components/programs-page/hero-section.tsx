const HeroSection = () => {
  return (
    <>
        <section className="min-h-217.5 overflow-hidden bg-surface" id="hero-section">
            <div className="max-w-300 mx-auto px-6 grid md:grid-cols-2 gap-12 items-center z-10 py-24">
                {/* Text */}
                <div className="space-y-8">
                    <span className="text-primary font-semibold uppercase tracking-widest md:mb-2 text-sm block"> What We Do</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-foreground text-wrap">Pillars of Compassion for Nigeria's Elderly</h1>
                    <p className="text-foreground/70 text-sm md:text-base">At DeeCares Foundation, we believe that every senior citizen deserves to live with dignity, health and social connection. Our work is built upon four core pillars to designed to address the unique physical, emotional and systemic challenges faced by the elderly in our community</p>
                </div>
                {/* Image */}
                <div className="relative">
                    <div className="aspect-square rounded-xl overflow-hidden shadow-xs">
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbZbOl57BkAQeGrkyijOlw6qTw0YLTniz8-HM-J1v265zMxtHMXVuVbwRGHTXL214OZpwAg-b7V9hCjuQFqOayfqH7NkOeI-5E13ekXSztOfbw-LVbBSx4ZJC-vw1wT9Tu_plebBGH0OITUOYO66Nj1s1mO_kt2FENun4ridh3h-2QkHgHZZ28SEd76AWUAg5GyYYsVpZXpMUGdMF5iNoY7HUjdhYKPKRgn_AvMGglBL6ilMevoIPp3I6pEId6lvEGrP4VIvsqJQ" alt="A warm, high-quality portrait of an elderly Nigerian woman smiling gently at the camera. The lighting is soft and natural, emphasizing the wisdom and resilience in her expression. The background is a blurred, sunlit domestic interior, creating a peaceful and dignified atmosphere. The image uses a warm color palette with soft golden highlights to evoke a sense of hope and professional care consistent with the DeeCares brand." className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
                </div>
            </div>
        </section>
    </>
  )
}

export default HeroSection;