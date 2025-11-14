import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-black flex items-center pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-4xl">
          <div className="inline-block mb-6">
            <span className="text-[#feb406] text-sm font-semibold tracking-wider uppercase">
              Bespoke Jewelry Design
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            CUSTOM
            <br />
            <span className="text-[#feb406]">JEWELRY</span>
            <br />
            DESIGN
          </h1>

          <p className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
            Bring your vision to life with personalized jewelry that tells your unique story.
            From engagement rings to custom pieces inspired by movies, games, and your imagination.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#feb406] text-black px-8 py-4 rounded-full font-semibold hover:bg-[#f4ad06] transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              Start Your Design
              <ArrowRight size={20} />
            </button>
            <button className="border-2 border-[#feb406] text-[#feb406] px-8 py-4 rounded-full font-semibold hover:bg-[#feb406] hover:text-black transition-all">
              View Portfolio
            </button>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-gray-800">
            <div>
              <div className="text-4xl font-bold text-[#feb406] mb-2">500+</div>
              <div className="text-gray-400 text-sm">Custom Designs</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#feb406] mb-2">15+</div>
              <div className="text-gray-400 text-sm">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#feb406] mb-2">100%</div>
              <div className="text-gray-400 text-sm">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
}
