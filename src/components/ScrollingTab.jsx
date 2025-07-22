// components/ScrollingFeatures.js
import React, { useRef, useEffect } from 'react';
import {
  Car,
  Truck,
  Snowflake,
  Flame,
  CookingPot,
  ThermometerSnowflake,
} from 'lucide-react';

const features = [
  { label: 'Honda Repairs', icon: Car },
  { label: 'Jeep Maintenance', icon: Truck },
  { label: 'Fridge Service', icon: Snowflake },
  { label: 'Iron Repairs', icon: Flame },
  { label: 'Rice Cooker Repairs', icon: CookingPot },
  { label: 'Freezer Maintenance', icon: ThermometerSnowflake },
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
    <div className="bg-gray-50 px-8 py-6 overflow-hidden mt-2">
      <div
        ref={marqueeRef}
        className="flex space-x-8 whitespace-nowrap overflow-hidden"
        style={{ width: '100%' }}
      >
        {[...features, ...features].map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="flex items-center space-x-3 text-gray-800 text-base font-semibold px-5 py-3 bg-white rounded-xl shadow-md hover:bg-blue-100 transition duration-300 ease-in-out"
            >
              <Icon size={22} className="text-blue-600" />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ScrollingTab;
