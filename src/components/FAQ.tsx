import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'How long does the custom design process take?',
    answer: 'The timeline varies depending on the complexity of your design, but typically ranges from 4-8 weeks from initial consultation to final delivery. Rush orders may be available upon request.'
  },
  {
    question: 'What is the starting price for a custom engagement ring?',
    answer: 'Custom engagement rings typically start around $2,000, but pricing varies based on materials, stones, and design complexity. We work with various budgets and will provide a detailed quote during your consultation.'
  },
  {
    question: 'Can you work with my own stones or existing jewelry?',
    answer: 'Absolutely! We love working with heirloom stones and existing jewelry. We can redesign pieces to give them new life while preserving their sentimental value.'
  },
  {
    question: 'Do you offer virtual consultations?',
    answer: 'Yes! We offer virtual consultations via video call, making it convenient to start your custom design project from anywhere. We can share designs, sketches, and 3D renders digitally.'
  },
  {
    question: 'What if I need changes to the design?',
    answer: 'We include multiple revision rounds in our process. You will approve sketches and 3D renders before we begin crafting, ensuring the final piece matches your vision perfectly.'
  },
  {
    question: 'Is there a warranty on custom jewelry?',
    answer: 'Yes, all our custom pieces come with a one-year warranty covering manufacturing defects. We also offer lifetime cleaning and inspection services for pieces we create.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-gray-900 py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#feb406] text-sm font-semibold tracking-wider uppercase">
            FAQ
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 text-lg">
            Have questions? We have answers. Find everything you need to know about our custom jewelry services.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-black rounded-2xl border border-gray-800 overflow-hidden hover:border-[#feb406]/50 transition-all"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left"
              >
                <h3 className="text-lg font-semibold text-white pr-8">{faq.question}</h3>
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#feb406]/10 flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus className="text-[#feb406]" size={20} />
                  ) : (
                    <Plus className="text-[#feb406]" size={20} />
                  )}
                </div>
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">Still have questions?</p>
          <button className="bg-[#feb406] text-black px-8 py-4 rounded-full font-semibold hover:bg-[#f4ad06] transition-all transform hover:scale-105">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
