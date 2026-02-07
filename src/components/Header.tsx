import React from 'react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#FBF9F4]/95 backdrop-blur-sm border-b border-[#0F332E]/10">
      <div className="max-w-[1440px] mx-auto px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="heading-serif text-3xl tracking-tight" style={{ color: '#0F332E' }}>
          PureAir
        </div>
        
        {/* Navigation */}
        <nav className="flex items-center gap-10">
          <a href="#products" className="body-sans text-base hover:opacity-70 transition-opacity" style={{ color: '#0F332E' }}>
            Products
          </a>
          <a href="#technology" className="body-sans text-base hover:opacity-70 transition-opacity" style={{ color: '#0F332E' }}>
            Technology
          </a>
          <a href="#sustainability" className="body-sans text-base hover:opacity-70 transition-opacity" style={{ color: '#0F332E' }}>
            Sustainability
          </a>
        </nav>
        
        {/* CTA Button */}
        <button 
          className="body-sans px-8 py-3.5 rounded-full transition-all hover:scale-105 hover:shadow-lg"
          style={{ backgroundColor: '#0F332E', color: '#FBF9F4' }}
        >
          Get Clean Air
        </button>
      </div>
    </header>
  );
}
