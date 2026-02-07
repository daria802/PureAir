import React, { useRef } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'AirFlow Mini',
    tag: 'Best Seller',
    price: '$299',
    bgColor: '#A4C3B2',
    image: 'https://images.unsplash.com/photo-1701055941827-d7efef6bf37d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wYWN0JTIwYWlyJTIwcHVyaWZpZXIlMjB3aGl0ZXxlbnwxfHx8fDE3Njk1NDM5NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Perfect for bedrooms'
  },
  {
    id: 2,
    name: 'PureAir Pro',
    tag: 'For Large Rooms',
    price: '$599',
    bgColor: '#E2B49A',
    image: 'https://images.unsplash.com/photo-1510048126839-229279473365?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbGVlayUyMG1vZGVybiUyMGFpciUyMHB1cmlmaWVyfGVufDF8fHx8MTc2OTU0Mzk2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Commercial-grade power'
  },
  {
    id: 3,
    name: 'BreathEasy Plus',
    tag: 'Most Popular',
    price: '$449',
    bgColor: '#FBEC93',
    image: 'https://images.unsplash.com/photo-1765153155226-f617921051b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3aGl0ZSUyMGFpciUyMHB1cmlmaWVyfGVufDF8fHx8MTc2OTU0Mzg5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Living rooms & offices'
  },
  {
    id: 4,
    name: 'SilentGuard',
    tag: 'Ultra Quiet',
    price: '$399',
    bgColor: '#D4E8E0',
    image: 'https://images.unsplash.com/photo-1701055941827-d7efef6bf37d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wYWN0JTIwYWlyJTIwcHVyaWZpZXIlMjB3aGl0ZXxlbnwxfHx8fDE3Njk1NDM5NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Whisper-quiet operation'
  }
];

export function ProductCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };
  
  return (
    <section className="max-w-[1440px] mx-auto px-8 py-24">
      {/* Section Header */}
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="heading-display text-5xl mb-3" style={{ color: '#0F332E' }}>
            Find Your Perfect Match
          </h2>
          <p className="body-sans text-lg" style={{ color: '#0F332E', opacity: 0.7 }}>
            Choose the purifier that fits your space and lifestyle
          </p>
        </div>
        
        {/* Scroll Controls */}
        <div className="flex gap-3">
          <button
            onClick={() => scroll('left')}
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 border-2"
            style={{ borderColor: '#0F332E', color: '#0F332E' }}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{ backgroundColor: '#0F332E', color: '#FBF9F4' }}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      {/* Scrollable Product Cards */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="flex-shrink-0 w-[340px] rounded-[32px] p-8 transition-all hover:scale-105 hover:shadow-2xl cursor-pointer"
            style={{ backgroundColor: product.bgColor }}
          >
            {/* Tag */}
            <div className="mb-6">
              <span 
                className="body-sans text-sm px-4 py-1.5 rounded-full inline-block"
                style={{ backgroundColor: 'rgba(15, 51, 46, 0.1)', color: '#0F332E' }}
              >
                {product.tag}
              </span>
            </div>
            
            {/* Product Image */}
            <div className="mb-6 rounded-[24px] overflow-hidden bg-white/50 h-64 flex items-center justify-center">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Product Info */}
            <div className="space-y-3">
              <h3 className="heading-serif text-2xl" style={{ color: '#0F332E' }}>
                {product.name}
              </h3>
              <p className="body-sans text-sm" style={{ color: '#0F332E', opacity: 0.7 }}>
                {product.description}
              </p>
              
              {/* Price & Add Button */}
              <div className="flex items-center justify-between pt-2">
                <span className="heading-serif text-3xl" style={{ color: '#0F332E' }}>
                  {product.price}
                </span>
                <button 
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:shadow-lg"
                  style={{ backgroundColor: '#0F332E', color: '#FBF9F4' }}
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
