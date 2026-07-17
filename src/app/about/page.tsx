import Link from 'next/link';
import Reveal from '@/components/Reveal';
import Stats from '@/components/Stats';

export const metadata = {
  title: "About Us | SwK Event Planner Dubai",
  description:
    "Learn about SwK Event Planner's philosophy of execution excellence, led by founder Suzan Kouli. Discover our mission, values, Last Minute Promise, and 5-step event planning process.",
};

const VALUES = [
  {
    num: '01',
    title: 'Precision',
    desc: 'Every timeline, budget line, and stage cue is planned to the smallest detail — because flawless events are engineered, not improvised.',
  },
  {
    num: '02',
    title: 'Creativity',
    desc: 'From concept to décor, we design experiences that feel original to your brand and your story, never off-the-shelf.',
  },
  {
    num: '03',
    title: 'Integrity',
    desc: 'Transparent budgets, honest counsel, and commitments we keep. You always know exactly where your event stands.',
  },
  {
    num: '04',
    title: 'Dedication',
    desc: 'One senior team carries your event from the first call to the final teardown — no handoffs, no outsourced ownership.',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'DISCOVER',
    desc: 'Understanding your objectives, audience, and unique event vision.',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '02',
    title: 'DESIGN',
    desc: 'Developing creative concepts, themes, bespoke layouts, and sensory experiences.',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '03',
    title: 'PLAN',
    desc: 'Managing budgets, timelines, elite vendors, logistics, and master schedules.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '04',
    title: 'EXECUTE',
    desc: 'Delivering flawless on-site coordination with our single dedicated management team.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '05',
    title: 'CELEBRATE',
    desc: 'Creating memorable moments while ensuring every detail exceeds expectations.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
  },
];

const MILESTONES = [
  {
    year: 'The Beginning',
    text: 'Suzan Kouli enters the events industry, building two decades of hands-on experience across weddings, corporate productions, and government functions.',
  },
  {
    year: 'SwK Is Born',
    text: 'SwK Event Planner is founded in Dubai with a single conviction: clients deserve one accountable team, not a chain of vendors.',
  },
  {
    year: 'Corporate Trust',
    text: 'Multinational brands begin entrusting SwK with conferences, launches, and gala ceremonies across the UAE.',
  },
  {
    year: 'Today',
    text: 'A full-service studio operating globally from Dubai Marina — delivering everything from intimate dinners to thousand-guest productions.',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20 bg-background">
      {/* 1. Page Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 pt-16 sm:pt-24 pb-16 border-b border-black/5">
        <Reveal>
          <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase mb-4">
            THE STUDIO
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-black uppercase leading-[1.05] max-w-4xl">
            Architects of <span className="italic normal-case">unforgettable</span> occasions
          </h1>
          <p className="font-sans text-sm text-black/70 font-light leading-relaxed max-w-2xl mt-8">
            SwK Event Planner is a Dubai-based event management studio delivering luxury and
            corporate experiences with precision, creativity, and flawless execution. One team,
            end to end — from the first concept sketch to the final farewell.
          </p>
        </Reveal>
      </section>

      {/* 2. Brand Story */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-20 sm:py-28 border-b border-black/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-6">
            <Reveal from="left">
              <div className="space-y-8">
                <div className="space-y-3">
                  <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
                    01 / OUR STORY
                  </span>
                  <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black leading-tight uppercase">
                    Built on <br /> Execution
                  </h2>
                </div>
                <p className="font-serif text-lg sm:text-xl text-black/90 font-light italic leading-relaxed">
                  &ldquo;We transform vision into unforgettable experiences, ensuring a smooth and
                  stress-free journey for our clients.&rdquo;
                </p>
                <div className="space-y-6 font-sans text-sm text-black/75 leading-relaxed font-light">
                  <p>
                    SwK Event Planner was founded on a simple observation: great events fail not
                    for lack of ideas, but for lack of execution. Led by founder{' '}
                    <strong>Suzan Kouli</strong>, who brings over 20 years of industry experience,
                    our studio has successfully managed events of every scale — from intimate
                    celebrations to large-scale corporate productions.
                  </p>
                  <p>
                    Our core strength lies in providing complete end-to-end event solutions.
                    Rather than coordinating multiple vendors, you work with a single experienced
                    team that manages every aspect of the event — concept development, budgeting,
                    venue sourcing, vendor coordination, production, installation, and post-event
                    dismantling.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal from="right">
              <div className="relative w-full max-w-[520px] h-[520px] mx-auto lg:ml-auto">
                <div className="absolute top-0 right-0 w-[82%] h-[78%] overflow-hidden border border-black/5 bg-neutral-200">
                  <img
                    src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80"
                    alt="Grand ballroom event produced by SwK"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1500ms] ease-out"
                  />
                </div>
                <div className="absolute bottom-0 left-0 w-[52%] h-[52%] overflow-hidden border border-black/10 shadow-2xl bg-neutral-300 z-20">
                  <img
                    src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80"
                    alt="Corporate conference staging"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1500ms] ease-out"
                  />
                </div>
                <div className="absolute top-10 left-10 w-[80%] h-[75%] border border-black/10 -z-10 pointer-events-none" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Founder */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-20 sm:py-28 border-b border-black/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <Reveal from="left">
              <div className="relative aspect-[4/5] overflow-hidden border border-black/10 bg-neutral-200 max-w-[440px]">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80"
                  alt="Suzan Kouli, Founder of SwK Event Planner"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                  <span className="block font-serif text-xl text-white font-light tracking-wide">
                    Suzan Kouli
                  </span>
                  <span className="block font-sans text-[10px] tracking-[0.3em] text-white/70 uppercase mt-1">
                    Founder & Creative Director
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <Reveal from="right">
              <div className="space-y-8">
                <div className="space-y-3">
                  <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
                    02 / THE FOUNDER
                  </span>
                  <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black leading-tight uppercase">
                    Led by <br /> Suzan Kouli
                  </h2>
                </div>
                <div className="space-y-6 font-sans text-sm text-black/75 leading-relaxed font-light">
                  <p>
                    With more than two decades in the events industry, Suzan has directed
                    productions across the corporate, luxury, and private spheres — from executive
                    summits and brand launches to weddings staged for a thousand guests.
                  </p>
                  <p>
                    Her philosophy is uncompromising: the client should experience their own event
                    as a guest, not as a project manager. That belief shaped SwK&apos;s single-team
                    model, where one senior crew owns every detail and every outcome.
                  </p>
                </div>
                <blockquote className="border-l-2 border-black pl-6 py-1">
                  <p className="font-serif text-lg sm:text-xl text-black/90 font-light italic leading-relaxed">
                    &ldquo;Great events aren&apos;t defined by how much time you have — they&apos;re
                    defined by how well they&apos;re delivered.&rdquo;
                  </p>
                </blockquote>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Mission / Vision */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-20 sm:py-28 border-b border-black/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black/10 border border-black/10">
          <Reveal className="bg-white">
            <div className="p-10 sm:p-14 space-y-4 h-full">
              <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
                OUR MISSION
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-black uppercase leading-snug">
                Flawless delivery, every single time
              </h3>
              <p className="font-sans text-sm text-black/70 font-light leading-relaxed">
                To relieve our clients of every operational burden by owning the event end to end —
                delivering experiences that exceed expectations regardless of scale, complexity, or
                timeframe.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120} className="bg-white">
            <div className="p-10 sm:p-14 space-y-4 h-full">
              <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
                OUR VISION
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-black uppercase leading-snug">
                The region&apos;s most trusted event partner
              </h3>
              <p className="font-sans text-sm text-black/70 font-light leading-relaxed">
                To be the first name that comes to mind when an occasion truly matters — known for
                creative impact, absolute reliability, and events people talk about for years.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Values */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-20 sm:py-28 border-b border-black/5">
        <Reveal>
          <div className="space-y-4 mb-16 text-center">
            <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
              03 / WHAT GUIDES US
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black uppercase">
              Our Values
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black/10 border border-black/10">
          {VALUES.map((value, index) => (
            <Reveal key={value.num} delay={index * 100} className="bg-white">
              <div className="group h-full p-8 sm:p-10 hover:bg-black transition-colors duration-500 flex flex-col justify-between min-h-[260px]">
                <span className="font-serif text-4xl font-light text-black/30 group-hover:text-white/40 transition-colors duration-500">
                  {value.num}
                </span>
                <div className="space-y-3 mt-auto">
                  <h3 className="font-sans text-xs tracking-[0.2em] font-semibold text-black group-hover:text-white uppercase transition-colors duration-500">
                    {value.title}
                  </h3>
                  <p className="font-sans text-[12px] text-black/70 group-hover:text-white/70 leading-relaxed font-light transition-colors duration-500">
                    {value.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Last Minute Promise */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-20 sm:py-28 border-b border-black/5">
        <Reveal>
          <div className="bg-black text-white p-8 sm:p-16 relative overflow-hidden">
            <div className="absolute right-4 bottom-4 font-serif text-[8rem] font-bold text-white/[0.03] select-none pointer-events-none">
              Promise
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
              <div className="md:col-span-4">
                <span className="block font-sans text-[10px] tracking-[0.25em] text-white/50 uppercase mb-2">
                  THE SIGNATURE PLEDGE
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight uppercase tracking-wider">
                  Last Minute <br /> Promise
                </h2>
              </div>
              <div className="md:col-span-8 space-y-4">
                <p className="font-serif text-lg text-white/90 font-light italic leading-relaxed">
                  &ldquo;Because great events aren&apos;t defined by how much time you have —
                  they&apos;re defined by how well they&apos;re delivered.&rdquo;
                </p>
                <p className="font-sans text-xs sm:text-sm text-white/60 font-light leading-relaxed">
                  The Last Minute Promise is more than our ability to respond quickly — it&apos;s
                  our commitment to reliability, flexibility, and excellence. No matter the scale,
                  complexity, or timeframe, we approach every project with the same dedication to
                  creating experiences that exceed expectations and leave lasting impressions.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. Journey / Milestones */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-20 sm:py-28 border-b border-black/5">
        <Reveal>
          <div className="space-y-4 mb-16">
            <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
              04 / THE JOURNEY
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black uppercase">
              How We Got Here
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {MILESTONES.map((m, index) => (
            <Reveal key={m.year} delay={index * 100}>
              <div className="border-t-2 border-black pt-6 space-y-3 h-full">
                <span className="block font-serif text-xl font-light text-black tracking-wide">
                  {m.year}
                </span>
                <p className="font-sans text-xs text-black/70 font-light leading-relaxed">
                  {m.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 8. Process */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-20 sm:py-28">
        <Reveal>
          <div className="space-y-4 mb-16 text-center lg:text-left">
            <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
              05 / THE METHODOLOGY
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black uppercase">
              Our Process
            </h2>
            <p className="font-sans text-xs tracking-widest text-black/60 max-w-xl uppercase font-light leading-relaxed mx-auto lg:mx-0">
              A comprehensive, structured roadmap that aligns every element for flawless execution.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.num} delay={index * 80}>
              <div className="group relative border border-black/10 overflow-hidden bg-white hover:border-black transition-all duration-300 flex flex-col justify-between h-56">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <img
                    src={step.image}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/55" />
                </div>
                <div className="relative z-10 p-6 flex flex-col justify-between h-full">
                  <span className="font-serif text-4xl font-light text-black/40 group-hover:text-white transition-colors duration-500 block">
                    {step.num}
                  </span>
                  <div className="space-y-2 mt-auto">
                    <h3 className="font-sans text-xs tracking-widest font-semibold text-black group-hover:text-white uppercase transition-colors duration-500">
                      {step.title}
                    </h3>
                    <p className="font-sans text-[11px] text-black/70 group-hover:text-white/80 leading-relaxed font-light transition-colors duration-500">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 9. Stats band */}
      <Stats />

      {/* 10. Closing CTA */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-20 sm:py-28 text-center">
        <Reveal>
          <span className="block font-sans text-xs tracking-[0.35em] text-black/50 uppercase mb-6">
            READY WHEN YOU ARE
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black uppercase leading-tight max-w-3xl mx-auto">
            Let&apos;s write your <span className="italic normal-case">next chapter</span> together
          </h2>
          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-block bg-black text-white text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-black hover:bg-transparent hover:text-black transition-all duration-300 uppercase"
            >
              Start The Conversation
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
