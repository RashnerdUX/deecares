import { Link } from "react-router";
import { FaPills } from "react-icons/fa6";
import {MdOutlineDiversity1, MdHealthAndSafety, MdOutlineArrowForward} from "react-icons/md";

const SuccessSection = () => (
  <section className="bg-neutral-background py-12 md:py-16" id="success">
    <div className="mx-auto max-w-300 px-6">

      <div className="mb-6">
        <h2 className="font-display text-4xl font-semibold">Quantitative Success</h2>
        <p className="text-base font-normal text-foreground/55">Data-driven outcomes from our 2023 Social Wellness Audit.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* 1st Impact Stat */}
        <article className="md:col-span-2 bg-primary-container text-primary-foreground p-10 rounded-4xl flex flex-col justify-between overflow-hidden relative group">
          <div className="relative z-10">
            <span className="bg-white/20 px-4 py-1 rounded-full font-semibold text-[14px] uppercase tracking-widest mb-8 inline-block">Overall wellness</span>
            <h3 className="text-4xl font-bold mb-4">30% Reduction in Isolation</h3>
            <p className="text-[18px] opacity-90 max-w-lg">Through our 'Elderly Connect' program, we have successfully bridged the gap between youth volunteers and isolated elders, significantly reducing reported loneliness levels.</p>
            <div className="mt-10 flex items-center gap-4 relative z-10">
              <MdOutlineDiversity1 size={48} />
              <span className="text-base font-semibold">Verified by Social Impact Lab</span>
            </div>
          </div>
        </article>

        {/* 2nd Impact Stat */}
        <article className="bg-white p-10 rounded-4xl border border-outline-variant flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-success/10 text-success flex items-center justify-center mb-6">
              <MdHealthAndSafety size={32} />
            </div>
            <h3 className="text-4xl font-semibold text-primary mb-2">85%</h3>
            <p className="text-base font-normal text-foreground/55">reported adherence to chronic medication via our community nursing visits.</p>
          </div>
        </article>

        {/* 3rd Impact Stat  */}
        <article className="bg-white p-10 rounded-4xl border border-outline-variant flex flex-col justify-between">
          <div className="w-12 h-12 rounded-2xl bg-warning/10 text-warning flex items-center justify-center mb-6">
            <FaPills size={32} />
          </div>
          <h3 className="text-4xl font-semibold text-primary">300+</h3>
          <p className="text-base font-normal text-foreground/55">drugs distributed to fill the gap among elders in underserved regions.</p></article>
        
        {/* 4th Impact Stat */}
        <article className="md:col-span-2 bg-secondary-fixed text-secondary-fixed-foreground p-10 rounded-4xl flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 max-w-sm md:max-w-max">
            <h3 className="text-4xl font-semibold mb-4">Advocacy Reach</h3>
            <p className="text-base text-foreground/65">Our Outreaches have shed light on the need to care for our Elderly population and increased efforts in that regard.</p>
            <Link to="/resources" className="mt-6 text-primary font-semibold text-base inline-flex items-center gap-1 group">
              Read the Report
              <MdOutlineArrowForward className="group-hover:translate-x-1 transition-transform"/>
            </Link>
          </div>
        </article>
      </div>
    </div>
  </section>
);

export default SuccessSection;
