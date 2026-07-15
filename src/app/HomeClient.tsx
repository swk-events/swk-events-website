'use client';

import React, { useState } from 'react';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Events from '@/components/Events';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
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
      
      {/* About Section */}
      <About />
      
      {/* Portfolio / Events Section */}
      <Events events={initialData.events} onInquire={handleInquireClick} />
      
      {/* Gallery Section */}
      <Gallery />
      
      {/* Testimonials Section */}
      <Reviews reviews={initialData.reviews} />
      
      {/* Contact Form Section */}
      <Contact events={initialData.events} />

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
