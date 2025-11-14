import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Engaged Couple',
    content: 'The engagement ring they designed exceeded all our expectations. Every detail was perfect, and the process was seamless. Highly recommend!',
    rating: 5
  },
  {
    name: 'Michael Chen',
    role: 'Anniversary Gift',
    content: 'I wanted to create a special necklace for our 10th anniversary. The team brought my vision to life beautifully. My wife was speechless!',
    rating: 5
  },
  {
    name: 'Emily Rodriguez',
    role: 'Pop Culture Fan',
    content: 'They created an amazing Legend of Zelda inspired ring for me. The attention to detail and quality is outstanding. Worth every penny!',
    rating: 5
  },
  {
    name: 'David Thompson',
    role: 'Custom Design',
    content: 'Professional, creative, and patient throughout the entire process. They turned my rough sketch into a stunning piece of wearable art.',
    rating: 5
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#feb406] text-sm font-semibold tracking-wider uppercase">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Join hundreds of satisfied customers who trust us with their most precious jewelry.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 p-8 md:p-12 rounded-2xl border border-gray-800">
            <div className="flex mb-6">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="text-[#feb406] fill-[#feb406]" size={24} />
              ))}
            </div>

            <p className="text-xl text-white mb-8 leading-relaxed">
              "{testimonials[currentIndex].content}"
            </p>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-bold text-lg">{testimonials[currentIndex].name}</h4>
                <p className="text-gray-400">{testimonials[currentIndex].role}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={prev}
                  className="w-12 h-12 rounded-full border-2 border-[#feb406] text-[#feb406] hover:bg-[#feb406] hover:text-black transition-all flex items-center justify-center"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={next}
                  className="w-12 h-12 rounded-full border-2 border-[#feb406] text-[#feb406] hover:bg-[#feb406] hover:text-black transition-all flex items-center justify-center"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex ? 'w-8 bg-[#feb406]' : 'w-2 bg-gray-700'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
