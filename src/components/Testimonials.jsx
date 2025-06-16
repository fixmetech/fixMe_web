import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'Downtown District',
      service: 'Emergency Plumbing',
      rating: 5,
      text: 'Water was flooding my kitchen at 2 AM. FixMe had a plumber at my door within 25 minutes! Professional, efficient, and saved my home from major damage.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Mike Rodriguez',
      location: 'Highway 95',
      service: 'Roadside Assistance',
      rating: 5,
      text: 'Broke down in the middle of nowhere with my family. The technician was friendly, professional, and got us back on the road quickly. Highly recommend!',
      image: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Emily Chen',
      location: 'Westside',
      service: 'Appliance Repair',
      rating: 5,
      text: 'My refrigerator died on a Sunday. FixMe came out the same day and had it running perfectly. Great service and fair pricing!',
      image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'David Thompson',
      location: 'Suburban Heights',
      service: 'Electrical Repair',
      rating: 5,
      text: 'Power outage in half my house. The electrician diagnosed and fixed the issue quickly. Clean work, explained everything clearly. Very satisfied!',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-5 w-5 ${index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <section id="reviews" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">What Our Customers Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what real customers say about their FixMe experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="h-8 w-8 text-blue-600 opacity-50" />
              </div>
              
              {/* Review Text */}
              <p className="text-gray-700 mb-6 leading-relaxed">{testimonial.text}</p>
              
              {/* Rating */}
              <div className="flex items-center mb-4">
                {renderStars(testimonial.rating)}
              </div>
              
              {/* Customer Info */}
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                  <p className="text-sm text-blue-600 font-medium">{testimonial.service}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall Rating Summary */}
        <div className="mt-16 bg-white p-8 rounded-xl shadow-lg text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="text-4xl font-bold text-gray-900 mr-4">4.9</div>
            <div>
              <div className="flex items-center mb-1">
                {renderStars(5)}
              </div>
              <p className="text-gray-600">Based on 12,000+ reviews</p>
            </div>
          </div>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Consistently rated as the top repair service platform in the city. Join thousands of satisfied customers who trust FixMe for their repair needs.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;