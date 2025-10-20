import React, { useRef, useEffect } from 'react';

import riceCooker from '../images/rice-cooker.jpg';
import freezer from '../images/freezer.jpg';
import ac from '../images/ac.jpg';
import jeep from '../images/jeep.jpg';
import fridge from '../images/fridge.jpg';
import iron from '../images/iron.jpg';

const features = [
  { label: 'Rice Cooker Repairs', image: riceCooker },
  { label: 'Freezer Maintenance', image: freezer },
  { label: 'AC Installation', image: ac },
  { label: 'Jeep Maintenance', image: jeep },
  { label: 'Fridge Service', image: fridge },
  { label: 'Iron Repairs', image: iron },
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
    <div className="bg-gradient-to-r from-blue-50 via-white to-blue-50 px-6 py-10 overflow-hidden mt-2">
      <div
        ref={marqueeRef}
        className="flex gap-6 whitespace-nowrap overflow-hidden"
        style={{ width: '100%' }}
      >
        {[...features, ...features].map((item, index) => (
          <div
            key={index}
            className="min-w-[180px] bg-blue-100 shadow-lg rounded-2xl p-4 hover:shadow-xl transition duration-300 ease-in-out text-center"
          >
            <img
              src={item.image}
              alt={item.label}
              className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-blue-300"
            />
            <p className="mt-4 text-gray-700 font-medium text-sm md:text-base">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollingTab;
