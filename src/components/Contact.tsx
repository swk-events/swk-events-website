'use client';

import React, { useState } from 'react';
import { EventOffer } from '@/lib/db';
import { Mail, Phone, MapPin, Check } from 'lucide-react';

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
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          event: selectedEventName || 'General Inquiry',
          message,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setName('');
        setEmail('');
        setPhone('');
        setSelectedEventName('');
        setMessage('');
      } else {
        setError(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#C5BBB3] border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Left Column: Contact Info / Editorial details */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-4">
              <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
                05 / INQUIRE
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-black uppercase leading-tight">
                Initiate <br />
                Your Vision
              </h2>
              <p className="font-sans text-xs tracking-widest text-black/60 uppercase font-light leading-relaxed">
                Connect with our planning directors to discuss your event&apos;s architectural design and logistics.
              </p>
            </div>

            {/* Info details */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin size={18} className="text-black/60 mt-1" />
                <div>
                  <span className="block font-sans text-[10px] tracking-widest text-black/50 uppercase mb-1">HEADQUARTERS</span>
                  <p className="font-sans text-sm text-black/80 font-light">
                    Marina Plaza, Dubai Marina<br />
                    Dubai, United Arab Emirates
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone size={18} className="text-black/60 mt-1" />
                <div>
                  <span className="block font-sans text-[10px] tracking-widest text-black/50 uppercase mb-1">INQUIRIES</span>
                  <p className="font-sans text-sm text-black/80 font-light hover:underline">
                    <a href="tel:+971506746177">+971 50 674 6177</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail size={18} className="text-black/60 mt-1" />
                <div>
                  <span className="block font-sans text-[10px] tracking-widest text-black/50 uppercase mb-1">CORRESPONDENCE</span>
                  <p className="font-sans text-sm text-black/80 font-light hover:underline">
                    <a href="mailto:suzan@swkeventplanner.ae">suzan@swkeventplanner.ae</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Subtle branding statement */}
            <div className="pt-8 border-t border-black/10">
              <span className="font-serif text-sm italic font-light text-black/60 block">
                SwK Event Planner is licensed and operates globally. Led by founder Suzan Kouli, ensuring execution excellence.
              </span>
              <span className="font-sans text-[9px] tracking-widest text-black/45 mt-2 block">
                INSTAGRAM / FACEBOOK • @swkeventplanner
              </span>
            </div>
          </div>

          {/* Right Column: Clean Form */}
          <div className="lg:col-span-7 bg-black/2.5 border border-black/5 p-8 sm:p-12 relative">
            {success ? (
              <div className="h-full flex flex-col justify-center items-center text-center space-y-6 py-12 animate-fade-in">
                <div className="w-16 h-16 rounded-full border border-black bg-black text-white flex items-center justify-center">
                  <Check size={28} />
                </div>
                <h3 className="font-serif text-2xl font-light uppercase tracking-widest text-black">
                  Submission Successful
                </h3>
                <p className="font-sans text-sm font-light text-black/70 max-w-sm leading-relaxed">
                  Your inquiry has been cataloged in our system. A project manager will connect with you via email within 24 business hours.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="bg-black text-white text-xs font-sans tracking-[0.25em] font-semibold py-3 px-6 hover:bg-neutral-900 border border-black hover:bg-transparent hover:text-black transition-all duration-300 uppercase"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="bg-red-950/10 border border-red-900/20 text-red-900 text-xs py-3 px-4 uppercase tracking-wider">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block font-sans text-[10px] tracking-[0.25em] uppercase text-black/60 mb-2">
                      YOUR NAME *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Elizabeth Vance"
                      className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm font-sans focus:outline-none placeholder:text-black/30 transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block font-sans text-[10px] tracking-[0.25em] uppercase text-black/60 mb-2">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. elizabeth@vance.co"
                      className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm font-sans focus:outline-none placeholder:text-black/30 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div>
                    <label htmlFor="contact-phone" className="block font-sans text-[10px] tracking-[0.25em] uppercase text-black/60 mb-2">
                      TELEPHONE
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +1 (415) 555-2671"
                      className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm font-sans focus:outline-none placeholder:text-black/30 transition-colors"
                    />
                  </div>

                  {/* Event Type Select */}
                  <div>
                    <label htmlFor="contact-event" className="block font-sans text-[10px] tracking-[0.25em] uppercase text-black/60 mb-2">
                      EVENT OF INTEREST
                    </label>
                    <select
                      id="contact-event"
                      value={selectedEventName}
                      onChange={(e) => setSelectedEventName(e.target.value)}
                      className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm font-sans focus:outline-none text-black/80 cursor-pointer transition-colors"
                    >
                      <option value="" className="bg-[#C5BBB3]">General Inquiry</option>
                      {events.map((evt) => (
                        <option key={evt.id} value={evt.title} className="bg-[#C5BBB3] text-black">
                          {evt.title}
                        </option>
                      ))}
                      <option value="Other Gatherings" className="bg-[#C5BBB3] text-black">Other Premium Gathering</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block font-sans text-[10px] tracking-[0.25em] uppercase text-black/60 mb-2">
                    BRIEF SUMMATION OF INQUIRY *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your timeline, desired location, and visual direction..."
                    className="w-full bg-transparent border border-black/10 focus:border-black p-3 text-sm font-sans focus:outline-none placeholder:text-black/30 resize-none transition-colors"
                  />
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-black text-white hover:bg-neutral-900 disabled:bg-neutral-800 text-xs font-sans tracking-[0.25em] font-semibold py-4 uppercase transition-all duration-300 border border-black hover:bg-transparent hover:text-black"
                  >
                    {submitting ? 'TRANSMITTING DETAILS...' : 'SEND INQUIRY'}
                  </button>
                </div>
              </form>
            )}
          </div>
          
        </div>
      </div>
    </section>
  );
}
