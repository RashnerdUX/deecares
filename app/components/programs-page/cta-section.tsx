import { Link } from "react-router";

const CTASection = () => {
  return (
    <>
        <section className="py-24 bg-primary-container relative">
            <div className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-10"></div>
            <div className="max-w-300 w-full px-4 mx-auto text-center space-y-4">
                <h2 className="text-3xl font-bold text-primary-foreground">
                    Join Our Mission of Care
                </h2>
                <p className="text-base font-normal text-primary-foreground/70 max-w-2xl mx-auto mb-10">
                    Whether through donations, volunteering through actions, or partnering with our advocacy efforts, your support directly improves the lives of the Elderly in Nigeria
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    <Link to="/donate" className="inline-flex bg-surface text-primary px-10 py-4 rounded-full font-medium text-base hover:bg-surface/40 transition-all shadow-lg active:scale-95">
                        Support a Senior
                    </Link>
                    <Link to="/volunteer" className="inline-flex bg-transparent border-2 border-primary-foreground text-primary-foreground px-10 py-4 rounded-full font-medium text-base hover:bg-primary-foreground/10 transition-all active:scale-95">
                        Volunteer With Us
                    </Link>
                </div>
            </div>
        </section>
    </>
  )
}

export default CTASection;