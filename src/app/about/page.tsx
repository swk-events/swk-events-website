import Link from 'next/link';
import Reveal from '@/components/Reveal';
import Stats from '@/components/Stats';
import tableImage from '@/assets/images/table.jpg';
import eventImage from '@/assets/images/event.jpg';
import discover from '@/assets/images/discover.jpg';
import design from '@/assets/images/design.png';
import planb from '@/assets/images/planb.jpg';
import execute from '@/assets/images/execute.jpg';
import celebrate from '@/assets/images/celebrate.jpg';
import endToEnd from '@/assets/images/end-to-end.jpg';

export const metadata = {
  title: 'About Us | SwK Event Planner Dubai',
  description:
    "Learn about SwK Event Planner's philosophy of execution excellence, led by founder Suzan Kouli. Discover our mission, values, Last Minute Promise, and 5-step event planning process.",
};

const VALUES = [
  {
    num: '01',
    title: 'Precision',
    desc: 'Every timeline, budget line, and stage cue is planned to the smallest detail, because flawless events are engineered, not improvised.',
  },
  {
    num: '02',
    title: 'Creativity',
    desc: 'From concept to decor, we design experiences that feel original to your brand and your story, never off the shelf.',
  },
  {
    num: '03',
    title: 'Integrity',
    desc: 'Transparent budgets, honest counsel, and commitments we keep. You always know exactly where your event stands.',
  },
  {
    num: '04',
    title: 'Dedication',
    desc: 'One senior team carries your event from the first call to the final teardown. No handoffs, no outsourced ownership.',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover',
    desc: 'Understanding your objectives, audience, and unique event vision.',
    image: discover.src,
  },
  {
    num: '02',
    title: 'Design',
    desc: 'Developing creative concepts, themes, bespoke layouts, and sensory experiences.',
    image: design.src,
  },
  {
    num: '03',
    title: 'Plan',
    desc: 'Managing budgets, timelines, elite vendors, logistics, and master schedules.',
    image: planb.src,
  },
  {
    num: '04',
    title: 'Execute',
    desc: 'Delivering flawless on site coordination with our single dedicated management team.',
    image: execute.src,
  },
  {
    num: '05',
    title: 'Celebrate',
    desc: 'Creating memorable moments while ensuring every detail exceeds expectations.',
    image: celebrate.src,
  },
];

const MILESTONES = [
  {
    num: '01',
    year: 'The Beginning',
    text: 'Suzan Kouli enters the events industry, building two decades of hands on experience across weddings, corporate productions, and government functions.',
  },
  {
    num: '02',
    year: 'SwK Is Born',
    text: 'SwK Event Planner is founded in Dubai with a single conviction: clients deserve one accountable team, not a chain of vendors.',
  },
  {
    num: '03',
    year: 'Corporate Trust',
    text: 'Multinational brands begin entrusting SwK with conferences, launches, and gala ceremonies across the UAE.',
  },
  {
    num: '04',
    year: 'Today',
    text: 'A full service studio operating globally from Dubai, delivering everything from intimate dinners to thousand guest productions.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background">
      {/* 1. Full-bleed brand hero */}
      <section className="relative min-h-[70vh] sm:min-h-[85vh] flex items-end overflow-hidden">
        <img
          src={endToEnd.src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 pb-6 sm:pb-8 pt-32">
          <Reveal>
            <span className="block font-sans text-[10px] tracking-[0.4em] text-white/55 uppercase mb-6">
              About the Studio
            </span>
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-[6.5rem] font-bold text-white uppercase leading-[0.95] max-w-5xl">
              <span className="normal-case">SwK</span>
              <br />
              <span className="font-cormorant-italic">Event Planner</span>
            </h1>
            <p className="mt-8 max-w-xl font-sans text-sm sm:text-base text-white/75 font-light leading-relaxed">
              Dubai-based architects of occasions. One team, end to end, from the first concept
              sketch to the final farewell.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. Story — editorial split */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-6 sm:py-12 border-b border-black/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <Reveal>
              <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase mb-4">
                01 / Our Story
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black uppercase leading-[1.05]">
                Built on
                <br />
                Execution
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="font-serif text-lg sm:text-xl text-black/85 font-light italic leading-relaxed">
                &ldquo;We transform vision into unforgettable experiences, ensuring a smooth and
                stress-free journey for our clients.&rdquo;
              </p>
            </Reveal>
            <Reveal delay={160}>
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-black/10">
                <div>
                  <span className="block font-serif text-2xl sm:text-3xl font-light text-black">20+</span>
                  <span className="block font-sans text-[9px] tracking-widest text-black/45 uppercase mt-1">
                    Years
                  </span>
                </div>
                <div>
                  <span className="block font-serif text-2xl sm:text-3xl font-light text-black">Dubai</span>
                  <span className="block font-sans text-[9px] tracking-widest text-black/45 uppercase mt-1">
                    Base
                  </span>
                </div>
                <div>
                  <span className="block font-serif text-2xl sm:text-3xl font-light text-black">1</span>
                  <span className="block font-sans text-[9px] tracking-widest text-black/45 uppercase mt-1">
                    Team
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-10">
            <Reveal from="right">
              <div className="relative">
                <div className="aspect-[16/10] overflow-hidden border border-black/10 bg-neutral-200">
                  <img
                    src={tableImage.src}
                    alt="Elegant event table styling by SwK"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 right-0 sm:right-8 w-[48%] sm:w-[42%] aspect-[4/5] overflow-hidden border-[6px] border-background shadow-[0_20px_50px_rgba(0,0,0,0.12)] bg-neutral-200">
                  <img
                    src={eventImage.src}
                    alt="Grand event venue produced by SwK"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="pt-10 sm:pt-14">
              <div className="space-y-6 font-sans text-sm text-black/75 leading-relaxed font-light max-w-2xl">
                <p>
                  SwK Event Planner was founded on a simple observation: great events fail not for
                  lack of ideas, but for lack of execution. Led by founder{' '}
                  <strong className="font-medium text-black">Suzan Kouli</strong>, who brings over
                  20 years of industry experience, our studio has successfully managed events of
                  every scale, from intimate celebrations to large scale corporate productions.
                </p>
                <p>
                  Our core strength is complete end-to-end event direction. Rather than
                  coordinating multiple vendors, you work with a single experienced team that
                  manages every aspect: concept, budgeting, venue, vendors, production,
                  installation, and teardown.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Founder — full-bleed editorial */}
      <section className="border-b border-black/5">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <Reveal from="left" className="relative min-h-[420px] sm:min-h-[560px] lg:min-h-[640px]">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85"
              alt="Suzan Kouli, Founder of SwK Event Planner"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-black/10" />
            <div className="absolute bottom-0 left-0 p-8 sm:p-12">
              <span className="block font-serif text-2xl sm:text-3xl text-white font-light tracking-wide">
                Suzan Kouli
              </span>
              <span className="block font-sans text-[10px] tracking-[0.3em] text-white/65 uppercase mt-2">
                Founder & Creative Director
              </span>
            </div>
          </Reveal>

          <div className="bg-black text-white flex items-center px-6 sm:px-12 lg:px-16 py-6 sm:py-8">
            <Reveal from="right">
              <div className="max-w-lg space-y-8">
                <div className="space-y-3">
                  <span className="block font-sans text-xs tracking-[0.3em] text-white/45 uppercase">
                    02 / The Founder
                  </span>
                  <h2 className="font-serif text-3xl sm:text-5xl font-bold uppercase leading-[1.05]">
                    Led by
                    <br />
                    Experience
                  </h2>
                </div>
                <div className="space-y-5 font-sans text-sm text-white/70 font-light leading-relaxed">
                  <p>
                    With more than two decades in the events industry, Suzan has directed
                    productions across the corporate, luxury, and private spheres, from executive
                    summits and brand launches to weddings staged for a thousand guests.
                  </p>
                  <p>
                    Her philosophy is uncompromising: the client should experience their own event
                    as a guest, not as a project manager. That belief shaped{' '}
                    <span className="normal-case text-white">SwK</span>&apos;s single team model,
                    where one senior crew owns every detail and every outcome.
                  </p>
                </div>
                <blockquote className="border-l border-white/30 pl-6">
                  <p className="font-serif text-lg sm:text-xl text-white/90 font-light italic leading-relaxed">
                    &ldquo;Great events aren&apos;t defined by how much time you have. They&apos;re
                    defined by how well they&apos;re delivered.&rdquo;
                  </p>
                </blockquote>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Mission + Vision — single composition band */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-6 sm:py-12 border-b border-black/5">
        <Reveal>
          <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase mb-4">
            03 / Direction
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black uppercase leading-[1.05] max-w-3xl mb-6">
            Mission &amp; Vision
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          <Reveal>
            <div className="space-y-5">
              <span className="block font-sans text-[10px] tracking-[0.3em] text-black/40 uppercase">
                Mission
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-black uppercase leading-snug">
                Flawless delivery,
                <br />
                every single time
              </h3>
              <p className="font-sans text-sm text-black/70 font-light leading-relaxed max-w-md">
                To relieve our clients of every operational burden by owning the event end to end,
                delivering experiences that exceed expectations regardless of scale, complexity, or
                timeframe.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="space-y-5 md:border-l md:border-black/10 md:pl-20">
              <span className="block font-sans text-[10px] tracking-[0.3em] text-black/40 uppercase">
                Vision
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-black uppercase leading-snug">
                The region&apos;s most
                <br />
                trusted event partner
              </h3>
              <p className="font-sans text-sm text-black/70 font-light leading-relaxed max-w-md">
                To be the first name that comes to mind when an occasion truly matters, known for
                creative impact, absolute reliability, and events people talk about for years.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Values — numbered list, not cards */}
      <section className="bg-black text-white py-6 sm:py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-6 sm:mb-8">
              <div>
                <span className="block font-sans text-xs tracking-[0.3em] text-white/45 uppercase mb-4">
                  04 / What Guides Us
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold uppercase">Our Values</h2>
              </div>
              <p className="font-sans text-xs tracking-widest text-white/45 uppercase font-light max-w-sm leading-relaxed">
                Four principles that shape every brief, every rehearsal, every reveal.
              </p>
            </div>
          </Reveal>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {VALUES.map((value, index) => (
              <Reveal key={value.num} delay={index * 80}>
                <div className="group grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 py-3 sm:py-4 items-start">
                  <span className="sm:col-span-2 font-serif text-3xl font-light text-white/30 group-hover:text-white/60 transition-colors duration-500">
                    {value.num}
                  </span>
                  <h3 className="sm:col-span-3 font-sans text-xs tracking-[0.25em] font-semibold uppercase pt-2">
                    {value.title}
                  </h3>
                  <p className="sm:col-span-7 font-sans text-sm text-white/60 font-light leading-relaxed max-w-xl pt-1">
                    {value.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Last Minute Promise */}
      <section className="relative overflow-hidden border-b border-black/5">
        <img
          src={celebrate.src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 py-8 sm:py-12">
          <Reveal>
            <div className="max-w-3xl space-y-6 text-white">
              <span className="block font-sans text-[10px] tracking-[0.3em] text-white/50 uppercase">
                The Signature Pledge
              </span>
              <h2 className="font-serif text-4xl sm:text-6xl font-bold uppercase leading-[1.05]">
                Last Minute
                <br />
                <span className="italic font-light normal-case">Promise</span>
              </h2>
              <p className="font-serif text-lg sm:text-xl text-white/85 font-light italic leading-relaxed">
                &ldquo;Because great events aren&apos;t defined by how much time you have.
                They&apos;re defined by how well they&apos;re delivered.&rdquo;
              </p>
              <p className="font-sans text-sm text-white/60 font-light leading-relaxed max-w-2xl">
                More than speed: reliability, flexibility, and excellence under pressure. No matter
                the scale, complexity, or timeframe, every project receives the same dedication to
                experiences that exceed expectations.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Journey — editorial chapters (sticky title like Story) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-6 sm:py-12 border-b border-black/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <Reveal>
              <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase mb-4">
                05 / The Journey
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black uppercase leading-[1.05]">
                How We
                <br />
                Got Here
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="font-sans text-sm text-black/60 font-light leading-relaxed max-w-xs">
                Four chapters that shaped a studio built on accountability, craft, and delivery.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <div className="hidden lg:block pt-4">
                <span className="font-serif text-[7rem] leading-none font-light text-black/[0.04] select-none">
                  20+
                </span>
                <span className="block font-sans text-[10px] tracking-[0.3em] text-black/35 uppercase -mt-2">
                  Years of craft
                </span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-black/10 border-y border-black/10">
              {MILESTONES.map((m, index) => (
                <Reveal key={m.num} delay={index * 90}>
                  <article className="group grid grid-cols-[auto_1fr] gap-6 sm:gap-10 py-3 sm:py-5 items-start">
                    <span className="font-serif text-5xl sm:text-7xl font-light text-black/15 leading-none group-hover:text-black/35 transition-colors duration-500 tabular-nums">
                      {m.num}
                    </span>
                    <div className="pt-1 sm:pt-3 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mb-4">
                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-black uppercase tracking-wide">
                          {m.year}
                        </h3>
                        <span className="block h-px flex-1 min-w-[3rem] bg-black/10 self-center" />
                        <span className="font-sans text-[10px] tracking-[0.3em] text-black/40 uppercase">
                          Chapter {m.num}
                        </span>
                      </div>
                      <p className="font-sans text-sm sm:text-base text-black/70 font-light leading-relaxed max-w-xl">
                        {m.text}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Process */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-6 sm:py-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-6 sm:mb-8">
            <div>
              <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase mb-4">
                06 / The Methodology
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black uppercase">
                Our Process
              </h2>
            </div>
            <p className="font-sans text-xs tracking-widest text-black/50 uppercase font-light max-w-sm leading-relaxed">
              A structured roadmap that aligns every element for flawless execution.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.num} delay={index * 80}>
              <article className="group relative overflow-hidden border border-black/10 bg-neutral-200 aspect-[3/4] sm:aspect-auto sm:min-h-[320px]">
                <img
                  src={step.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
                <div className="relative z-10 flex h-full min-h-[280px] sm:min-h-[320px] flex-col justify-between p-6 text-white">
                  <span className="font-serif text-4xl font-light text-white/40">{step.num}</span>
                  <div className="space-y-2">
                    <span className="block w-8 h-px bg-white/40 group-hover:w-12 transition-all duration-500" />
                    <h3 className="font-sans text-xs tracking-[0.25em] font-semibold uppercase">
                      {step.title}
                    </h3>
                    <p className="font-sans text-[11px] text-white/70 font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 9. Stats */}
      <Stats />

      {/* 10. Closing CTA */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-8 sm:py-12 text-center">
        <Reveal>
          <span className="block font-sans text-xs tracking-[0.35em] text-black/50 uppercase mb-6">
            Ready When You Are
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-black uppercase leading-[1.05] max-w-3xl mx-auto">
            Let&apos;s write your <span className="italic normal-case font-light">next chapter</span>{' '}
            together
          </h2>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-block bg-black text-white text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-black hover:bg-transparent hover:text-black transition-all duration-300 uppercase"
            >
              Start The Conversation
            </Link>
            <Link
              href="/events"
              className="inline-block bg-transparent text-black text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-black/20 hover:border-black transition-all duration-300 uppercase"
            >
              View Our Events
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
