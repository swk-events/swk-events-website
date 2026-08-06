'use client';

import React, { useState } from 'react';
import { Check, MessageCircle, Send } from 'lucide-react';
import { addInquiry } from '@/lib/firestore';
import Reveal from './Reveal';

export default function CtaBand() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    event: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const updateField = (
    field: keyof typeof form,
    value: string
  ) => setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Name, email, and message are required.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await addInquiry({
        ...form,
        event: form.event.trim() || 'General Inquiry',
      });
      setForm({ name: '', email: '', phone: '', event: '', message: '' });
      setSuccess(true);
    } catch {
      setError('Unable to send your inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
    'w-full border border-white/25 bg-transparent px-4 py-3.5 font-sans text-sm text-white outline-none placeholder:text-white/30 transition-colors duration-300 focus:border-white';

  return (
    <section className="relative bg-[#0A0A0A] text-white overflow-hidden">
      {/* Background image with heavy dark overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=80"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="block font-sans text-xs tracking-[0.35em] text-white/50 uppercase mb-6">
                READY WHEN YOU ARE
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold uppercase leading-[1.12]">
                Let&apos;s Craft Your Next
                <span className="block font-caslon-italic normal-case">
                  unforgettable
                </span>
                Experience
              </h2>
              <p className="font-sans text-xs tracking-widest text-white/55 uppercase font-light mt-6 max-w-md leading-relaxed">
                Tell us about your vision and receive a tailored event proposal from our planning team.
              </p>
              <a
                href="https://wa.me/971506746177?text=Hello%20SwK%2C%20I%20would%20like%20to%20plan%20an%20event."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full border border-white px-8 py-4 items-center justify-center gap-3 mt-8 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-white/65 hover:text-white transition-colors"
              >
                <MessageCircle size={15} />
                Prefer WhatsApp? Chat with us
              </a>
            </Reveal>
          </div>

          <Reveal delay={160} className="lg:col-span-7">
            <div className="border border-white/25 p-6 sm:p-9 backdrop-blur-[2px]">
              {success ? (
                <div className="min-h-[360px] flex flex-col items-center justify-center text-center">
                  <div className="w-14 h-14 border border-white/35 rounded-full flex items-center justify-center">
                    <Check size={22} />
                  </div>
                  <h3 className="font-serif text-2xl font-bold uppercase tracking-wider mt-6">
                    Inquiry Received
                  </h3>
                  <p className="font-sans text-xs text-white/55 tracking-wider leading-relaxed mt-3 max-w-sm">
                    Thank you. Our event team will contact you shortly to discuss your vision.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSuccess(false)}
                    className="mt-7 border border-white/30 px-7 py-3 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] hover:bg-white hover:text-black transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
                    <div>
                      <span className="block font-sans text-[9px] uppercase tracking-[0.3em] text-white/45">
                        Private Consultation
                      </span>
                      <h3 className="font-serif text-2xl font-bold mt-1">
                        Start a Conversation
                      </h3>
                    </div>
                    <span className="font-serif text-3xl font-light text-white/20">01</span>
                  </div>

                  {error && (
                    <p className="border border-red-300/40 px-4 py-3 font-sans text-[10px] uppercase tracking-wider text-red-200">
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="YOUR NAME *"
                      aria-label="Your name"
                      className={fieldClass}
                    />
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="EMAIL ADDRESS *"
                      aria-label="Email address"
                      className={fieldClass}
                    />
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="PHONE NUMBER"
                      aria-label="Phone number"
                      className={fieldClass}
                    />
                    <input
                      type="text"
                      value={form.event}
                      onChange={(e) => updateField('event', e.target.value)}
                      placeholder="EVENT TYPE"
                      aria-label="Event type"
                      className={fieldClass}
                    />
                  </div>

                  <textarea
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="TELL US ABOUT YOUR EVENT *"
                    aria-label="Event details"
                    rows={4}
                    className={`${fieldClass} resize-none`}
                  />

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group w-full border border-white bg-transparent px-8 py-4 font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-white hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300 flex items-center justify-center gap-3"
                  >
                    {submitting ? 'Sending Inquiry...' : 'Request Consultation'}
                    {!submitting && (
                      <Send size={13} className="transition-transform group-hover:translate-x-1" />
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
