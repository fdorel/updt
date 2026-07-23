import React, { useState, useEffect } from 'react';
import { FiX, FiExternalLink, FiDownload, FiShare2, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const LightboxModal = ({ item, categoryItems, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Find the index of the selected item in the category items array
  useEffect(() => {
    const index = categoryItems.findIndex(i => i.id === item.id);
    if (index !== -1) {
      setCurrentIndex(index);
    }
  }, [item, categoryItems]);

  // Navigate to previous image
  const goToPrevious = () => {
    setCurrentIndex((prev) => prev > 0 ? prev - 1 : categoryItems.length - 1);
  };

  // Navigate to next image
  const goToNext = () => {
    setCurrentIndex((prev) => prev < categoryItems.length - 1 ? prev + 1 : 0);
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch(e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          goToPrevious();
          break;
        case 'ArrowRight':
          goToNext();
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    
    // Prevent body scroll when modal is open
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose, categoryItems.length]);

  // Get current item based on index
  const currentItem = categoryItems[currentIndex] || item;

  // Check if there are multiple items to navigate
  const hasMultipleItems = categoryItems.length > 1;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      {/* Navigation Arrows */}
      {hasMultipleItems && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-[101] p-3 rounded-full glass hover:bg-accent-purple transition-all duration-300 cursor-pointer"
          >
            <FiChevronLeft className="text-white w-8 h-8" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-[101] p-3 rounded-full glass hover:bg-accent-purple transition-all duration-300 cursor-pointer"
          >
            <FiChevronRight className="text-white w-8 h-8" />
          </button>
        </>
      )}

      {/* Modal Content */}
      <div 
        className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-2xl glass shadow-2xl animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-3 rounded-full bg-black/50 hover:bg-accent-purple transition-all duration-300 cursor-pointer"
        >
          <FiX className="text-white w-6 h-6" />
        </button>

        {/* Image Counter */}
        {hasMultipleItems && (
          <div className="absolute top-4 left-4 z-10 px-4 py-2 glass rounded-full">
            <span className="text-gray-300 text-sm">
              {currentIndex + 1} / {categoryItems.length}
            </span>
          </div>
        )}

        {/* Image */}
        <div className="relative aspect-video overflow-hidden">
          <img 
            src={currentItem.image}
            alt={currentItem.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">{currentItem.title}</h2>
              <span className="px-4 py-1 bg-accent-purple/20 text-accent-purple rounded-full text-sm">
                {currentItem.category}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              {[FiExternalLink, FiDownload, FiShare2].map((Icon, index) => (
                <button key={index} className="p-3 rounded-full glass hover:bg-accent-purple/20 transition-all duration-300 cursor-pointer">
                  <Icon className="text-gray-400 hover:text-white w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            {currentItem.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {currentItem.tags.map((tag, index) => (
              <span key={index} className="px-4 py-2 glass rounded-full text-gray-300 hover:bg-accent-purple/10 transition-all duration-300 cursor-pointer">
                #{tag}
              </span>
            ))}
          </div>

          {/* View Project Button */}
          <button className="mt-6 px-8 py-4 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full text-white font-semibold transition-all duration-300 hover:scale-105 cursor-pointer btn-ripple">
            View Live Project →
          </button>
        </div>

        {/* Thumbnail Navigation */}
        {hasMultipleItems && (
          <div className="px-6 pb-6">
            <h4 className="text-gray-300 mb-4">More in this category</h4>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
              {categoryItems.map((catItem, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`relative flex-shrink-0 w-32 h-24 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
                    index === currentIndex 
                      ? 'ring-2 ring-accent-purple scale-105' 
                      : 'opacity-60 hover:opacity-80'
                  }`}
                >
                  <img 
                    src={catItem.image}
                    alt={catItem.title}
                    className="w-full h-full object-cover"
                  />
                  {index === currentIndex && (
                    <div className="absolute inset-0 bg-accent-purple/30 rounded-lg" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LightboxModal;
