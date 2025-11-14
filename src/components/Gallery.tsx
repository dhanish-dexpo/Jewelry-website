import { useState } from 'react';

const categories = ['All', 'Rings', 'Necklaces', 'Earrings', 'Pop Culture'];

const galleryItems = [
  { id: 1, category: 'Rings', title: 'Diamond Engagement Ring', color: 'bg-gradient-to-br from-blue-900 to-purple-900' },
  { id: 2, category: 'Necklaces', title: 'Gold Statement Necklace', color: 'bg-gradient-to-br from-yellow-900 to-orange-900' },
  { id: 3, category: 'Pop Culture', title: 'Zelda Triforce Pendant', color: 'bg-gradient-to-br from-green-900 to-teal-900' },
  { id: 4, category: 'Rings', title: 'Sapphire Halo Ring', color: 'bg-gradient-to-br from-indigo-900 to-blue-900' },
  { id: 5, category: 'Earrings', title: 'Rose Gold Drops', color: 'bg-gradient-to-br from-pink-900 to-rose-900' },
  { id: 6, category: 'Pop Culture', title: 'Dragon Ball Z Ring', color: 'bg-gradient-to-br from-orange-900 to-red-900' },
  { id: 7, category: 'Necklaces', title: 'Pearl Strand', color: 'bg-gradient-to-br from-gray-700 to-gray-900' },
  { id: 8, category: 'Rings', title: 'Emerald Cut Diamond', color: 'bg-gradient-to-br from-emerald-900 to-green-900' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#feb406] text-sm font-semibold tracking-wider uppercase">
            Our Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
            Design Gallery
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore our portfolio of custom jewelry designs, from timeless classics to unique pop culture pieces.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeCategory === category
                  ? 'bg-[#feb406] text-black'
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              <div className={`absolute inset-0 ${item.color}`}></div>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="text-center px-4">
                  <h3 className="text-white font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-[#feb406] text-sm">{item.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="border-2 border-[#feb406] text-[#feb406] px-8 py-4 rounded-full font-semibold hover:bg-[#feb406] hover:text-black transition-all">
            View Full Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}
