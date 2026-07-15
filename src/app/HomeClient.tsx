'use client';

import React, { useState } from 'react';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Services from '@/components/Services';
import Events from '@/components/Events';
import WhyUs from '@/components/WhyUs';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Contact from '@/components/Contact';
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

      {/* About Section */}
      <About />

      {/* Interactive Services Section */}
      <Services />

      {/* Portfolio / Events Section */}
      <Events events={initialData.events} onInquire={handleInquireClick} />

      {/* Marquee + Why Us Pillars */}
      <WhyUs />

      {/* Gallery Section */}
      <Gallery />

      {/* Testimonials Section */}
      <Reviews reviews={initialData.reviews} />

      {/* FAQ Accordion */}
      <Faq />

      {/* Full-width CTA Band */}
      <CtaBand />

      {/* Contact Form Section */}
      <Contact events={initialData.events} />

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
