import { MessageCircle, Pencil, Package, Sparkles } from 'lucide-react';

const steps = [
  {
    icon: MessageCircle,
    number: '01',
    title: 'Consultation',
    description: 'Share your vision with us during a free consultation. We discuss your ideas, budget, and timeline.'
  },
  {
    icon: Pencil,
    number: '02',
    title: 'Design',
    description: 'Our designers create detailed sketches and 3D renders of your custom piece for your approval.'
  },
  {
    icon: Sparkles,
    number: '03',
    title: 'Crafting',
    description: 'Expert artisans bring your design to life using traditional techniques and modern technology.'
  },
  {
    icon: Package,
    number: '04',
    title: 'Delivery',
    description: 'Your finished piece is carefully inspected, packaged, and delivered to you with certification.'
  }
];

export default function Process() {
  return (
    <section id="process" className="bg-gray-900 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#feb406] text-sm font-semibold tracking-wider uppercase">
            How It Works
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
            Our Design Process
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From initial consultation to final delivery, we guide you through every step of creating your perfect piece.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-20 left-1/2 w-full h-0.5 bg-gradient-to-r from-[#feb406] to-gray-800"></div>
                )}
                <div className="relative bg-black p-8 rounded-2xl border border-gray-800 hover:border-[#feb406] transition-all group">
                  <div className="absolute -top-6 left-8 text-6xl font-bold text-[#feb406]/10 group-hover:text-[#feb406]/20 transition-colors">
                    {step.number}
                  </div>
                  <div className="relative">
                    <div className="w-16 h-16 bg-[#feb406]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#feb406]/20 transition-colors">
                      <Icon className="text-[#feb406]" size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <button className="bg-[#feb406] text-black px-8 py-4 rounded-full font-semibold hover:bg-[#f4ad06] transition-all transform hover:scale-105">
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
}
