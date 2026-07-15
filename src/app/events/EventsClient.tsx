'use client';

import React, { useState } from 'react';
import Events from '@/components/Events';
import InquiryModal from '@/components/InquiryModal';
import { EventOffer } from '@/lib/db';

interface EventsClientProps {
  initialEvents: EventOffer[];
}

export default function EventsClient({ initialEvents }: EventsClientProps) {
  const [activeInquiryEvent, setActiveInquiryEvent] = useState<EventOffer | null>(null);

  const handleInquireClick = (event: EventOffer) => {
    setActiveInquiryEvent(event);
  };

  const handleCloseModal = () => {
    setActiveInquiryEvent(null);
  };

  return (
    <div className="pt-20 bg-[#C5BBB3]">
      <Events events={initialEvents} onInquire={handleInquireClick} />
      
      {/* Inquiry Modal */}
      {activeInquiryEvent && (
        <InquiryModal
          event={activeInquiryEvent}
          onClose={handleCloseModal}
          eventOptions={initialEvents}
        />
      )}
    </div>
  );
}
