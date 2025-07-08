// components/ScrollingFeatures.js
import React, { useRef, useEffect } from 'react';

const features = [
  { icon: '🛠️', label: 'Services' },
  { icon: '📅', label: 'Manage Bookings' },
  { icon: '💬', label: 'Chat with Customers' },
  { icon: '🔔', label: 'Notifications' },
  { icon: '📝', label: 'Feedback' },
  { icon: '⭐', label: 'Reviews' },
];

const ScrollingTab = () => {
  const marqueeRef = useRef(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    let scrollAmount = 0;

    const scroll = () => {
      if (marquee) {
        scrollAmount += 1;
        if (scrollAmount >= marquee.scrollWidth / 2) {
          scrollAmount = 0;
        }
        marquee.scrollLeft = scrollAmount;
      }
    };

    const intervalId = setInterval(scroll, 20);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="bg-white px-8 py-5 overflow-hidden mt-2">
      <div
        ref={marqueeRef}
        className="flex space-x-12 whitespace-nowrap overflow-hidden"
        style={{ width: '100%', whiteSpace: 'nowrap' }}
      >
        {[...features, ...features].map((item, index) => (
          <div
            key={index}
            className="flex items-center space-x-2 text-blue-700 text-lg font-medium"
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollingTab;
