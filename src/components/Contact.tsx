'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, MessageCircle } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { EventOffer } from '@/lib/db';
import { addInquiry } from '@/lib/firestore';
import celebrate from '@/assets/images/celebrate.jpg';

interface ContactProps {
  events: EventOffer[];
}

export default function Contact({ events }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedEventName, setSelectedEventName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setError('Name, email, and message are required.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await addInquiry({
        name,
        email,
        phone,
        event: selectedEventName || 'General Inquiry',
        message,
      });
      setSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setSelectedEventName('');
      setMessage('');
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
    'w-full bg-transparent border-b border-black/20 focus:border-black py-3 text-sm font-sans focus:outline-none placeholder:text-black/30 transition-colors';

  return (
    <div className="bg-background">
      {/* Full-bleed hero */}
      <section className="relative min-h-[60vh] sm:min-h-[75vh] flex items-end overflow-hidden">
        <img
          src={celebrate.src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 pb-14 sm:pb-20 pt-32">
          <Reveal>
            <span className="block font-sans text-[10px] tracking-[0.4em] text-white/55 uppercase mb-6">
              Inquire
            </span>
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-[6.5rem] font-bold text-white uppercase leading-[0.95] max-w-5xl">
              Start The
              <br />
              <span className="italic font-light normal-case">Conversation</span>
            </h1>
            <p className="mt-8 max-w-md font-sans text-sm text-white/70 font-light leading-relaxed">
              Share your occasion with our planning directors — we&apos;ll shape the concept,
              logistics, and execution around your vision.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Details + form */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-16 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Sticky contact details */}
          <aside className="lg:col-span-4 space-y-10 lg:sticky lg:top-28">
            <Reveal>
              <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase mb-4">
                Direct Lines
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-black uppercase leading-[1.05]">
                How To
                <br />
                Reach Us
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <div className="divide-y divide-black/10 border-y border-black/10">
                <div className="py-6">
                  <span className="block font-sans text-[10px] tracking-[0.25em] text-black/40 uppercase mb-2">
                    Headquarters
                  </span>
                  <p className="font-sans text-sm text-black/80 font-light leading-relaxed">
                    Marina Plaza, Dubai Marina
                    <br />
                    Dubai, United Arab Emirates
                  </p>
                </div>
                <div className="py-6">
                  <span className="block font-sans text-[10px] tracking-[0.25em] text-black/40 uppercase mb-2">
                    Inquiries
                  </span>
                  <a
                    href="tel:+971506746177"
                    className="font-sans text-sm text-black/80 font-light hover:text-black transition-colors"
                  >
                    +971 50 674 6177
                  </a>
                </div>
                <div className="py-6">
                  <span className="block font-sans text-[10px] tracking-[0.25em] text-black/40 uppercase mb-2">
                    Correspondence
                  </span>
                  <a
                    href="mailto:suzan@swkeventplanner.ae"
                    className="font-sans text-sm text-black/80 font-light hover:text-black transition-colors break-all"
                  >
                    suzan@swkeventplanner.ae
                  </a>
                </div>
                <div className="py-6">
                  <span className="block font-sans text-[10px] tracking-[0.25em] text-black/40 uppercase mb-2">
                    Social
                  </span>
                  <a
                    href="https://instagram.com/swkeventplanner"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-sm text-black/80 font-light hover:text-black transition-colors"
                  >
                    @swkeventplanner
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <p className="font-serif text-sm italic font-light text-black/55 leading-relaxed">
                <span className="normal-case">SwK</span> Event Planner operates globally from Dubai,
                led by founder Suzan Kouli.
              </p>
              <a
                href="https://wa.me/971506746177"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-3 bg-black text-white text-xs font-sans tracking-[0.25em] font-semibold py-4 px-7 border border-black hover:bg-transparent hover:text-black transition-all duration-300 uppercase"
              >
                <MessageCircle size={16} className="shrink-0" />
                Chat on WhatsApp
              </a>
            </Reveal>
          </aside>

          {/* Form */}
          <div className="lg:col-span-8">
            <Reveal from="right">
              <div className="border border-black/10 bg-white/40 p-8 sm:p-12 lg:p-14">
                {success ? (
                  <div className="flex flex-col items-center text-center space-y-6 py-16 animate-fade-in">
                    <div className="w-14 h-14 border border-black bg-black text-white flex items-center justify-center">
                      <Check size={24} />
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold uppercase tracking-wide text-black">
                      Message Received
                    </h3>
                    <p className="font-sans text-sm font-light text-black/65 max-w-md leading-relaxed">
                      Your inquiry is with our team. A planning director will reply within 24
                      business hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccess(false)}
                      className="bg-black text-white text-xs font-sans tracking-[0.25em] font-semibold py-3.5 px-8 border border-black hover:bg-transparent hover:text-black transition-all duration-300 uppercase"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div>
                      <span className="block font-sans text-[10px] tracking-[0.3em] text-black/40 uppercase mb-3">
                        Your Brief
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-black uppercase leading-tight">
                        Tell Us About
                        <br />
                        Your Occasion
                      </h3>
                    </div>

                    {error && (
                      <div className="bg-red-950/10 border border-red-900/20 text-red-900 text-xs py-3 px-4 uppercase tracking-wider">
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-sans text-[10px] tracking-[0.25em] uppercase text-black/50 mb-2"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-sans text-[10px] tracking-[0.25em] uppercase text-black/50 mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block font-sans text-[10px] tracking-[0.25em] uppercase text-black/50 mb-2"
                        >
                          Telephone
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+971 …"
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-event"
                          className="block font-sans text-[10px] tracking-[0.25em] uppercase text-black/50 mb-2"
                        >
                          Event Of Interest
                        </label>
                        <select
                          id="contact-event"
                          value={selectedEventName}
                          onChange={(e) => setSelectedEventName(e.target.value)}
                          className={`${fieldClass} text-black/80 cursor-pointer`}
                        >
                          <option value="" className="bg-white">
                            General Inquiry
                          </option>
                          {events.map((evt) => (
                            <option key={evt.id} value={evt.title} className="bg-white text-black">
                              {evt.title}
                            </option>
                          ))}
                          <option value="Other Gatherings" className="bg-white text-black">
                            Other Premium Gathering
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-sans text-[10px] tracking-[0.25em] uppercase text-black/50 mb-2"
                      >
                        Brief Of Inquiry *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Timeline, location, guest count, and the feeling you want to create…"
                        className="w-full bg-transparent border border-black/15 focus:border-black p-4 text-sm font-sans focus:outline-none placeholder:text-black/30 resize-none transition-colors"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="bg-black text-white hover:bg-neutral-900 disabled:bg-neutral-700 text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 uppercase transition-all duration-300 border border-black hover:bg-transparent hover:text-black"
                      >
                        {submitting ? 'Sending…' : 'Send Inquiry'}
                      </button>
                      <span className="font-sans text-[10px] tracking-widest text-black/40 uppercase">
                        Response within 24 hours
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing band */}
      <section className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 py-16 sm:py-24 text-center">
          <Reveal>
            <span className="block font-sans text-xs tracking-[0.35em] text-white/45 uppercase mb-6">
              Prefer To Browse First
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold uppercase leading-[1.05] max-w-3xl mx-auto">
              Explore what we <span className="italic font-light normal-case">specialize</span> in
            </h2>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/events"
                className="inline-block bg-white text-black text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-white hover:bg-transparent hover:text-white transition-all duration-300 uppercase"
              >
                View Events
              </Link>
              <Link
                href="/gallery"
                className="inline-block bg-transparent text-white text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-white/25 hover:border-white transition-all duration-300 uppercase"
              >
                View Gallery
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
