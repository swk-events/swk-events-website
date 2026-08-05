'use client';

import React, { useState } from 'react';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Process from '@/components/Process';
import Services from '@/components/Services';
import Events from '@/components/Events';
import WhyUs from '@/components/WhyUs';
import Reviews from '@/components/Reviews';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import InquiryModal from '@/components/InquiryModal';
import { Database, EventOffer } from '@/lib/db';

interface HomeClientProps {
  initialData: Database;
}

export default function HomeClient({ initialData }: HomeClientProps) {
  const [activeInquiryEvent, setActiveInquiryEvent] = useState<EventOffer | null>(null);

  const handleInquireClick = (event: EventOffer) => {
    setActiveInquiryEvent(event);
  };

  const handleCloseModal = () => {
    setActiveInquiryEvent(null);
  };

  return (
    <>
      {/* Hero Banner Slider */}
      <Hero initialBanners={initialData.banners} />

      {/* Animated Achievements Band */}
      <Stats />

      {/* About Section (story + Last Minute Promise) */}
      <About />

      {/* Gallery Section — after Last Minute Promise */}
      <Gallery items={initialData.gallery} />

      {/* 5-step process */}
      <Process />

      {/* Interactive Services Section */}
      <Services />

      {/* Portfolio / Events Section */}
      <Events events={initialData.events} onInquire={handleInquireClick} />

      {/* Marquee + Why Us Pillars */}
      <WhyUs />

      {/* Testimonials Section */}
      <Reviews reviews={initialData.reviews} />

      {/* FAQ Accordion */}
      <Faq />

      {/* Full-width CTA Band */}
      <CtaBand />

      {/* Floating WhatsApp Quick Chat */}
      <WhatsAppFloat />

      {/* Inquiry Modal */}
      {activeInquiryEvent && (
        <InquiryModal
          event={activeInquiryEvent}
          onClose={handleCloseModal}
          eventOptions={initialData.events}
        />
      )}
    </>
  );
}
