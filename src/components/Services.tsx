import { Gem, Sparkles, Hammer, Video } from 'lucide-react';

const services = [
  {
    icon: Gem,
    title: 'Engagement Rings',
    description: 'Create the perfect symbol of your love with a custom-designed engagement ring that captures your unique story.'
  },
  {
    icon: Sparkles,
    title: 'Custom Jewelry',
    description: 'Transform your ideas into stunning pieces. From necklaces to bracelets, we bring your vision to life.'
  },
  {
    icon: Hammer,
    title: 'Redesign & Repair',
    description: 'Give new life to heirloom pieces or repair cherished jewelry with expert craftsmanship.'
  },
  {
    icon: Video,
    title: 'Pop Culture Designs',
    description: 'Inspired by movies, video games, or anime? We create jewelry that celebrates your favorite universes.'
  }
];

export default function Services() {
  return (
    <section id="services" className="bg-gray-900 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#feb406] text-sm font-semibold tracking-wider uppercase">
            What We Offer
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
            Our Services
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From concept to creation, we offer comprehensive jewelry design services tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-black p-8 rounded-2xl border border-gray-800 hover:border-[#feb406] transition-all hover:transform hover:scale-105 group"
              >
                <div className="w-16 h-16 bg-[#feb406]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#feb406]/20 transition-colors">
                  <Icon className="text-[#feb406]" size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
