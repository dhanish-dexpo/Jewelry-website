import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <span className="text-[#feb406] text-sm font-semibold tracking-wider uppercase">
              Get In Touch
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
              Let's Create Something Special
            </h2>
            <p className="text-gray-400 text-lg mb-12">
              Ready to bring your jewelry vision to life? Contact us today for a free consultation and let's start designing your perfect piece.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#feb406]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="text-[#feb406]" size={20} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Phone</h3>
                  <p className="text-gray-400">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#feb406]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="text-[#feb406]" size={20} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Email</h3>
                  <p className="text-gray-400">info@jewelrydesign.ca</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#feb406]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-[#feb406]" size={20} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Location</h3>
                  <p className="text-gray-400">Toronto, Ontario, Canada</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-white font-semibold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-[#feb406]/10 rounded-full flex items-center justify-center hover:bg-[#feb406] hover:text-black transition-all group">
                  <Instagram className="text-[#feb406] group-hover:text-black" size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-[#feb406]/10 rounded-full flex items-center justify-center hover:bg-[#feb406] hover:text-black transition-all group">
                  <Facebook className="text-[#feb406] group-hover:text-black" size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-[#feb406]/10 rounded-full flex items-center justify-center hover:bg-[#feb406] hover:text-black transition-all group">
                  <Twitter className="text-[#feb406] group-hover:text-black" size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
            <h3 className="text-2xl font-bold text-white mb-6">Send Us a Message</h3>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-[#feb406] transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-[#feb406] transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-white font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-[#feb406] transition-colors"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-[#feb406] transition-colors resize-none"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#feb406] text-black px-8 py-4 rounded-full font-semibold hover:bg-[#f4ad06] transition-all transform hover:scale-105"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-12 border-t border-gray-800">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2024 JewelryDesign.ca. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-[#feb406] transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-[#feb406] transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-[#feb406] transition-colors">Warranty</a>
          </div>
        </div>
      </div>
    </section>
  );
}
