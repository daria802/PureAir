import React, { useState } from 'react';
import { Facebook, Instagram, Twitter, Send } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    alert(`Thanks for subscribing with: ${email}`);
    setEmail('');
  };
  
  return (
    <footer className="py-20" style={{ backgroundColor: '#FBF9F4' }}>
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="grid grid-cols-12 gap-16 mb-16">
          {/* Left - Brand */}
          <div className="col-span-4">
            <h2 className="heading-serif text-4xl mb-4" style={{ color: '#0F332E' }}>
              PureAir
            </h2>
            <p className="body-sans text-base max-w-xs" style={{ color: '#0F332E', opacity: 0.7 }}>
              Bringing the purity of nature into every breath you take.
            </p>
          </div>
          
          {/* Center - Links */}
          <div className="col-span-4">
            <h3 className="body-sans text-sm uppercase tracking-wider mb-6" style={{ color: '#0F332E', opacity: 0.5 }}>
              Quick Links
            </h3>
            <div className="space-y-3">
              <a href="#products" className="body-sans text-base block hover:opacity-70 transition-opacity" style={{ color: '#0F332E' }}>
                Products
              </a>
              <a href="#technology" className="body-sans text-base block hover:opacity-70 transition-opacity" style={{ color: '#0F332E' }}>
                Technology
              </a>
              <a href="#sustainability" className="body-sans text-base block hover:opacity-70 transition-opacity" style={{ color: '#0F332E' }}>
                Sustainability
              </a>
              <a href="#about" className="body-sans text-base block hover:opacity-70 transition-opacity" style={{ color: '#0F332E' }}>
                About Us
              </a>
              <a href="#support" className="body-sans text-base block hover:opacity-70 transition-opacity" style={{ color: '#0F332E' }}>
                Support
              </a>
            </div>
          </div>
          
          {/* Right - Newsletter */}
          <div className="col-span-4">
            <h3 className="body-sans text-sm uppercase tracking-wider mb-6" style={{ color: '#0F332E', opacity: 0.5 }}>
              Stay Fresh
            </h3>
            <p className="body-sans text-base mb-6" style={{ color: '#0F332E', opacity: 0.7 }}>
              Get clean air tips and exclusive offers.
            </p>
            
            <form onSubmit={handleSubmit} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full px-6 py-4 rounded-full border-2 outline-none transition-all focus:border-opacity-100 body-sans"
                style={{ 
                  backgroundColor: '#FBF9F4',
                  borderColor: '#0F332E',
                  color: '#0F332E',
                  borderOpacity: 0.2
                }}
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ backgroundColor: '#0F332E', color: '#FBF9F4' }}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t flex items-center justify-between" style={{ borderColor: '#0F332E', borderOpacity: 0.1 }}>
          {/* Copyright */}
          <p className="body-sans text-sm" style={{ color: '#0F332E', opacity: 0.5 }}>
            © 2026 PureAir. All rights reserved.
          </p>
          
          {/* Social Icons */}
          <div className="flex gap-4">
            <a 
              href="#" 
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 border"
              style={{ borderColor: '#0F332E', borderOpacity: 0.2 }}
            >
              <Instagram className="w-5 h-5" style={{ color: '#0F332E' }} />
            </a>
            <a 
              href="#" 
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 border"
              style={{ borderColor: '#0F332E', borderOpacity: 0.2 }}
            >
              <Twitter className="w-5 h-5" style={{ color: '#0F332E' }} />
            </a>
            <a 
              href="#" 
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 border"
              style={{ borderColor: '#0F332E', borderOpacity: 0.2 }}
            >
              <Facebook className="w-5 h-5" style={{ color: '#0F332E' }} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
