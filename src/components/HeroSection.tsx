import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section className="max-w-[1440px] mx-auto px-8 py-20">
      <div className="grid grid-cols-5 gap-12 items-center">
        {/* Left Side - Copy (60%) */}
        <div className="col-span-3 space-y-8">
          <h1 
            className="heading-display text-[5.5rem] leading-[0.95] tracking-tight"
            style={{ color: '#0F332E' }}
          >
            Breathe the Forest,<br />
            Not the Dust.
          </h1>
          
          <p className="body-sans text-xl max-w-xl" style={{ color: '#0F332E', opacity: 0.7 }}>
            Medical-grade HEPA filtration captures 99.97% of particles. Experience air so pure, you'll forget it's there.
          </p>
          
          <div className="flex items-center gap-4 pt-4">
            <button 
              className="body-sans px-10 py-4 rounded-full transition-all hover:scale-105 hover:shadow-xl"
              style={{ backgroundColor: '#0F332E', color: '#FBF9F4' }}
            >
              Explore Model X
            </button>
            <button 
              className="body-sans px-10 py-4 rounded-full border-2 transition-all hover:bg-[#0F332E] hover:text-[#FBF9F4]"
              style={{ borderColor: '#0F332E', color: '#0F332E' }}
            >
              Watch Demo
            </button>
          </div>
        </div>
        
        {/* Right Side - Product Image (40%) */}
        <div className="col-span-2 relative">
          {/* New Arrival Badge - Floating */}
          <div 
            className="absolute -top-6 -right-6 px-6 py-3 rounded-full shadow-lg z-10 rotate-12 body-sans"
            style={{ backgroundColor: '#FBEC93', color: '#0F332E' }}
          >
            ✨ New Arrival
          </div>
          
          {/* Product Image Container */}
          <div className="relative rounded-[40px] overflow-hidden shadow-2xl" style={{ backgroundColor: '#F5F1EA' }}>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1765153155226-f617921051b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3aGl0ZSUyMGFpciUyMHB1cmlmaWVyfGVufDF8fHx8MTc2OTU0Mzg5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="PureAir Model X Air Purifier"
              className="w-full h-[600px] object-cover"
            />
          </div>
          
          {/* Decorative organic doodle */}
          <svg 
            className="absolute -bottom-8 -left-8 w-24 h-24 opacity-30"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20,50 Q30,20 50,30 T80,50 Q70,80 50,70 T20,50"
              stroke="#A4C3B2"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
