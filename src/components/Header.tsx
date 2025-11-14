import { Menu, X, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-white">
              <span className="text-[#feb406]">JEWELRY</span>DESIGN.CA
            </h1>
          </div>

          <nav className="hidden md:flex space-x-8">
            <a href="#services" className="text-white hover:text-[#feb406] transition-colors">Services</a>
            <a href="#gallery" className="text-white hover:text-[#feb406] transition-colors">Gallery</a>
            <a href="#process" className="text-white hover:text-[#feb406] transition-colors">Process</a>
            <a href="#testimonials" className="text-white hover:text-[#feb406] transition-colors">Testimonials</a>
            <a href="#faq" className="text-white hover:text-[#feb406] transition-colors">FAQ</a>
            <a href="#contact" className="text-white hover:text-[#feb406] transition-colors">Contact</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button className="text-white hover:text-[#feb406] transition-colors">
              <ShoppingCart size={24} />
            </button>
            <button className="bg-[#feb406] text-black px-6 py-2 rounded-full font-semibold hover:bg-[#f4ad06] transition-colors">
              Book Now
            </button>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-black border-t border-gray-800">
          <nav className="px-4 py-4 space-y-3">
            <a href="#services" className="block text-white hover:text-[#feb406] transition-colors py-2">Services</a>
            <a href="#gallery" className="block text-white hover:text-[#feb406] transition-colors py-2">Gallery</a>
            <a href="#process" className="block text-white hover:text-[#feb406] transition-colors py-2">Process</a>
            <a href="#testimonials" className="block text-white hover:text-[#feb406] transition-colors py-2">Testimonials</a>
            <a href="#faq" className="block text-white hover:text-[#feb406] transition-colors py-2">FAQ</a>
            <a href="#contact" className="block text-white hover:text-[#feb406] transition-colors py-2">Contact</a>
            <button className="w-full bg-[#feb406] text-black px-6 py-3 rounded-full font-semibold hover:bg-[#f4ad06] transition-colors mt-4">
              Book Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
