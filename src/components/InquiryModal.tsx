'use client';

import React, { useState, useEffect, useRef } from 'react';
import { X, Check } from 'lucide-react';
import { EventOffer } from '@/lib/db';

interface InquiryModalProps {
  event: EventOffer;
  onClose: () => void;
  eventOptions: EventOffer[];
}

export default function InquiryModal({ event, onClose, eventOptions }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedEventId, setSelectedEventId] = useState(event.id);
  const [message, setMessage] = useState(`We would like to inquire about the planning scope and availability for ${event.title}.`);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const modalRef = useRef<HTMLDialogElement>(null);

  // Open dialog on mount and lock background scroll
  useEffect(() => {
    modalRef.current?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleClose = () => {
    modalRef.current?.close();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setError('Please fill in all required fields.');
      return;
    }

    setSubmitting(true);
    setError('');

    const selectedEvent = eventOptions.find((e) => e.id === selectedEventId);
    const eventName = selectedEvent ? selectedEvent.title : 'General Inquiry';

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
          event: eventName,
          message,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
        // Auto close after 2 seconds
        setTimeout(() => {
          handleClose();
        }, 2500);
      } else {
        setError(data.error || 'Failed to submit inquiry. Please try again.');
      }
    } catch {
      setError('An error occurred. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={modalRef}
      onClose={handleClose}
      className="fixed inset-0 m-auto bg-transparent p-0 w-full max-w-lg overflow-visible backdrop:bg-black/60 backdrop:backdrop-blur-sm z-50 focus:outline-none"
    >
      <div className="bg-[#C5BBB3] border border-black/10 shadow-2xl p-8 sm:p-10 relative text-black">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 p-1 text-black/60 hover:text-black hover:bg-black/5 rounded-full transition-colors"
          aria-label="Close dialog"
        >
          <X size={18} />
        </button>

        {success ? (
          <div className="py-12 text-center space-y-4 animate-fade-in">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-black bg-black text-white mx-auto">
              <Check size={28} />
            </div>
            <h3 className="font-serif text-2xl font-light uppercase tracking-widest">Inquiry Received</h3>
            <p className="font-sans text-xs tracking-wider text-black/70 max-w-xs mx-auto leading-relaxed">
              Thank you for contacting SwK Event Planner. An events director will review your details and contact you shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
              <span className="block font-sans text-[10px] tracking-[0.3em] text-black/50 uppercase">
                INQUIRY FORM
              </span>
              <h3 className="font-serif text-2xl font-light uppercase tracking-widest">
                Request a Consultation
              </h3>
            </div>

            {error && (
              <div className="bg-red-950/10 border border-red-900/20 text-red-900 text-xs py-3 px-4 uppercase tracking-wider">
                {error}
              </div>
            )}

            <div className="space-y-4">
              {/* Name */}
              <div>
                <label htmlFor="modal-name" className="block font-sans text-[10px] tracking-[0.2em] uppercase text-black/60 mb-2">
                  FULL NAME *
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alexander Mercer"
                  className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm font-sans focus:outline-none placeholder:text-black/30 transition-colors"
                />
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-email" className="block font-sans text-[10px] tracking-[0.2em] uppercase text-black/60 mb-2">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. alex@vanguard.com"
                    className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm font-sans focus:outline-none placeholder:text-black/30 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="modal-phone" className="block font-sans text-[10px] tracking-[0.2em] uppercase text-black/60 mb-2">
                    PHONE NUMBER
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +1 555-0199"
                    className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm font-sans focus:outline-none placeholder:text-black/30 transition-colors"
                  />
                </div>
              </div>

              {/* Event Type Select */}
              <div>
                <label htmlFor="modal-event" className="block font-sans text-[10px] tracking-[0.2em] uppercase text-black/60 mb-2">
                  EVENT CATEGORY *
                </label>
                <select
                  id="modal-event"
                  required
                  value={selectedEventId}
                  onChange={(e) => setSelectedEventId(e.target.value)}
                  className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm font-sans focus:outline-none text-black/90 cursor-pointer transition-colors"
                >
                  <option value="" disabled className="bg-[#C5BBB3]">Select an Event Type</option>
                  {eventOptions.map((opt) => (
                    <option key={opt.id} value={opt.id} className="bg-[#C5BBB3] text-black">
                      {opt.title}
                    </option>
                  ))}
                  <option value="general" className="bg-[#C5BBB3] text-black">Other Premium Gathering</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="modal-message" className="block font-sans text-[10px] tracking-[0.2em] uppercase text-black/60 mb-2">
                  BRIEF MESSAGE / TIMELINE *
                </label>
                <textarea
                  id="modal-message"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the date, guest count, and your vision..."
                  className="w-full bg-transparent border border-black/10 focus:border-black p-3 text-sm font-sans focus:outline-none placeholder:text-black/30 resize-none transition-colors"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-black text-white hover:bg-neutral-900 disabled:bg-neutral-800 text-xs font-sans tracking-[0.25em] font-semibold py-4 uppercase transition-all duration-300 border border-black hover:bg-transparent hover:text-black"
            >
              {submitting ? 'SUBMITTING INQUIRY...' : 'SUBMIT INQUIRY'}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
