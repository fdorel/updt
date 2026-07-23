import React, { useState } from 'react';
import LightboxModal from './LightboxModal';

// Mock portfolio data
const portfolioItems = [
  {
    id: 1,
    title: 'Acer Aspire AM1610',
    category: 'Acer Aspire AM1610',
    image: '../../images/am1610/am2.jpg',
    description: '',
    tags: ['PC Repair', 'Laptop Repair', 'Hardware', 'Parts Replacement']
  },
  {
    id: 2,
    title: 'Asus K53SM',
    category: 'Asus K53SM',
    image: '../../images/asus-k53sm/k53sm1.jpg',
    description: '',
    tags: ['PC Repair', 'Laptop Repair', 'Hardware', 'Parts Replacement']
  },
  {
    id: 3,
    title: 'AsusZenbook UX31a',
    category: 'AsusZenbook UX31a',
    image: '../../images/asus-UX31a/asus-11.jpg',
    description: '',
    tags: ['PC Repair', 'Laptop Repair', 'Hardware', 'Parts Replacement']
  },
  {
    id: 4,
    title: 'Asus X455L',
    category: 'Asus X455L',
    image: '../../images/asus-x455l/x455l_05.jpg',
    description: '',
    tags: ['PC Repair', 'Laptop Repair', 'Hardware', 'Parts Replacement']
  },
  {
    id: 5,
    title: 'Acer Ciara PC',
    category: 'Acer Ciara PC',
    image: '../../images/ciara-acer-pc/ciara9.jpg',
    description: '',
    tags: ['PC Repair', 'Laptop Repair', 'Hardware', 'Parts Replacement']
  },
  {
    id: 6,
    title: 'Acer 5749z',
    category: 'Acer 5749z',
    image: '../../images/acer-5749z/acer-upgrading-components-7.jpg',
    description: '',
    tags: ['PC Repair', 'Laptop Repair', 'Hardware', 'Parts Replacement']
  },
  {
    id: 7,
    title: 'Dell 5010',
    category: 'Dell 5010',
    image: '../../images/dell-5010/d04.jpg',
    description: '',
    tags: ['PC Repair', 'Laptop Repair', 'Hardware', 'Parts Replacement']
  },
  {
    id: 8,
    title: 'Lenovo T430',
    category: 'Lenovo T430',
    image: '../../images/lenovo-t430/L18.jpg',
    description: '',
    tags: ['PC Repair', 'Laptop Repair', 'Hardware', 'Parts Replacement']
  },
  {
    id: 9,
    title: 'HP-Compaq-Pro-MicroTower-6300',
    category: 'HP-Compaq-Pro-MicroTower-6300',
    image: '../../images/hp-compaq-pro-microtower-6300/hp05.jpg',
    description: '',
    tags: ['PC Repair', 'Laptop Repair', 'Hardware', 'Parts Replacement']
  },
  {
    id: 10,
    title: 'HP-Pavilion-15-series',
    category: 'HP-Pavilion-15-series',
    image: '../../images/HP-Pavilion-15-series/lap03.jpg',
    description: '',
    tags: ['PC Repair', 'Laptop Repair', 'Hardware', 'Parts Replacement']
  },
  {
    id: 11,
    title: 'lenovo-t540p',
    category: 'lenovo-t540p',
    image: '../../images/lenovo-t540p/t540p-13.jpg',
    description: '',
    tags: ['PC Repair', 'Laptop Repair', 'Hardware', 'Parts Replacement']
  }
];

const categories = ['All', 'Acer Aspire AM1610', 'Asus K53SM', 'AsusZenbook UX31a', 'Asus X455L', 'Acer Ciara PC', 'Acer 5749z', 'Dell 5010', 'Lenovo T430', 'HP-Compaq-Pro-MicroTower-6300', 'HP-Pavilion-15-series', 'Lenovo-t540p', 'And Many More...'];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);
  const [categoryItems, setCategoryItems] = useState([]);

  // Get all items in the same category when an item is selected
  const handleItemClick = (item) => {
    setSelectedItem(item);
    
    // Filter items by the same category
    const filteredByCategory = portfolioItems.filter(
      i => i.category === item.category
    );
    setCategoryItems(filteredByCategory);
  };

  return (
    <section id="portfolio" className="py-20 bg-dark-base">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent-cyan font-medium mb-2 tracking-wider uppercase text-sm">
            My Work
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            These are only a very few of the projects I've worked on. Some of them are personal projects, while others are my friends requests. Each project represented a smaller to bigger challenge and creative solution. 
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 cursor-pointer ${
                activeFilter === category
                  ? 'bg-gradient-to-r from-accent-purple to-accent-cyan text-white shadow-lg neon-glow'
                  : 'glass text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {portfolioItems
            .filter(item => activeFilter === 'All' || item.category === activeFilter)
            .map((item, index) => (
              <div
                key={item.id}
                onClick={() => handleItemClick(item)}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer image-card animate-slide-up ${
                  'hover:scale-[1.02] transition-all duration-300'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="image-overlay flex items-center justify-center">
                    <div className="text-center p-4">
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-200">{item.category}</p>
                    </div>
                  </div>
                </div>

                {/* Card Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-dark-base to-transparent">
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {item.tags.slice(0, 2).map((tag, i) => (
                      <span key={i} className="px-2 py-1 bg-accent-purple/30 text-accent-purple text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Empty State */}
        {portfolioItems.filter(item => activeFilter === 'All' || item.category === activeFilter).length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl">No projects found in this category.</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <LightboxModal 
          item={selectedItem} 
          categoryItems={categoryItems}
          onClose={() => setSelectedItem(null)} 
        />
      )}
    </section>
  );
};

export default Gallery;
