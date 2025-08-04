import React from 'react';
import { assets } from '../assets/assets';
import Title from './Title';

const Testimonial = () => {
  const testimonials = [
    {
      name: "Ananya Sharma",
      address: "Mumbai, Maharashtra",
      image: assets.testimonial_image_1,
      review:
        "Listing my car on BookMyCar was the best decision! It’s a reliable platform, and I started earning from day one without any hassle.",
    },
    {
      name: "Raj Mehta",
      address: "Ahmedabad, Gujarat",
      image: assets.testimonial_image_2,
      review:
        "Super smooth experience! From insurance to payments, everything is handled professionally. A great way to earn passively.",
    },
    {
      name: "Pooja Reddy",
      address: "Hyderabad, Telangana",
      image: assets.testimonial_image_1,
      review:
        "I was worried about renting out my vehicle, but BookMyCar gave me complete confidence. Transparent, safe, and stress-free!",
    },
  ];

  return (
    <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 bg-[#0f172a] text-white pt-20 pb-28">
      <Title
        title="What Our Customers Say"
        subtitle={`Discover why people love renting with us.\nNo stress, no shady stuff — just smooth bookings.\nWe cover the boring bits: insurance, payments, drivers.\nYou kick back and earn.`}
      />

      <div className="flex flex-wrap items-center justify-center gap-8 mt-16 mb-10">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-gray-800 text-white p-6 rounded-xl shadow-lg max-w-xs transition-transform hover:scale-105 duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <img
                className="w-12 h-12 rounded-full object-cover"
                src={testimonial.image}
                alt={testimonial.name}
              />
              <div>
                <p className="font-semibold text-lg">{testimonial.name}</p>
                <p className="text-gray-400 text-sm">{testimonial.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 mb-3">
              {Array(5)
                .fill(0)
                .map((_, i) => (
                  <img
                    src={assets.star_icon}
                    alt="Star"
                    key={i}
                    className="w-5 h-5"
                  />
                ))}
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">"{testimonial.review}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
