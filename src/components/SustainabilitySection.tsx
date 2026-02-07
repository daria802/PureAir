import React from 'react';
import { Leaf, Zap, Package } from 'lucide-react';

const features = [
  {
    icon: Package,
    title: 'Recycled Plastic',
    description: '85% post-consumer recycled materials in every unit'
  },
  {
    icon: Zap,
    title: 'Low Energy',
    description: 'Energy Star certified, uses less power than a light bulb'
  },
  {
    icon: Leaf,
    title: 'Carbon Neutral',
    description: 'All shipping emissions offset through verified projects'
  }
];

export function SustainabilitySection() {
  return (
    <section className="py-24" style={{ backgroundColor: '#0F332E' }} id="sustainability">
      <div className="max-w-[1440px] mx-auto px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-display text-5xl mb-4" style={{ color: '#FBF9F4' }}>
            Engineered for Air,<br />
            Designed for Earth.
          </h2>
          <p className="body-sans text-lg max-w-2xl mx-auto" style={{ color: '#FBF9F4', opacity: 0.8 }}>
            Clean air shouldn't cost the planet. Every PureAir product is built with sustainability at its core.
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid grid-cols-3 gap-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                {/* Icon Container */}
                <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: '#A4C3B2' }}>
                  <Icon className="w-12 h-12" style={{ color: '#0F332E' }} strokeWidth={1.5} />
                </div>
                
                {/* Text Content */}
                <h3 className="heading-serif text-2xl mb-3" style={{ color: '#FBF9F4' }}>
                  {feature.title}
                </h3>
                <p className="body-sans text-base" style={{ color: '#FBF9F4', opacity: 0.8 }}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
        
        {/* Additional Line Art Decorations */}
        <div className="mt-20 flex justify-center gap-8 opacity-20">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <circle cx="30" cy="30" r="25" stroke="#FBF9F4" strokeWidth="2" />
            <path d="M30 10v40M10 30h40" stroke="#FBF9F4" strokeWidth="2" />
          </svg>
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <path d="M15 45L30 15l15 30H15z" stroke="#FBF9F4" strokeWidth="2" />
          </svg>
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <rect x="15" y="15" width="30" height="30" stroke="#FBF9F4" strokeWidth="2" />
            <path d="M15 30h30M30 15v30" stroke="#FBF9F4" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </section>
  );
}
