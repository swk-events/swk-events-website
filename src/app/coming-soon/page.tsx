import Link from 'next/link';
import { ArrowLeft, MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'Coming Soon | SwK Event Planner Dubai',
  description: 'This page is under construction. Check back soon.',
  robots: { index: false, follow: false },
};

export default function ComingSoonPage() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#0A0A0A] text-white overflow-hidden">
      {/* Faded brand watermark */}
      <img
        src="/swk-icon-white.png"
        alt=""
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[26rem] sm:w-[36rem] max-w-none opacity-[0.05] select-none pointer-events-none"
      />

      <div className="relative z-10 text-center px-6 py-32 max-w-2xl mx-auto space-y-8">
        <span className="block font-sans text-[10px] sm:text-xs tracking-[0.4em] text-white/50 uppercase">
          Under Construction
        </span>

        <h1 className="font-serif text-5xl sm:text-7xl font-bold uppercase leading-[1.05]">
          Coming <span className="italic normal-case">Soon</span>
        </h1>

        <div className="w-px h-12 bg-white/25 mx-auto" aria-hidden="true" />

        <p className="font-sans text-xs sm:text-sm tracking-widest text-white/60 uppercase font-light leading-relaxed">
          We are crafting this page with the same care we bring to every event.
          Please check back shortly.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-black text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-white hover:bg-transparent hover:text-white transition-all duration-300 uppercase"
          >
            <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
            Back To Home
          </Link>
          <a
            href="https://wa.me/971506746177?text=Hello%20SwK%2C%20I%20would%20like%20to%20plan%20an%20event."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 text-white text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-white/30 hover:border-white hover:bg-white hover:text-black transition-all duration-300 uppercase"
          >
            <MessageCircle size={14} />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
