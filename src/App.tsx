import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InteractiveFeatureCard } from './components/InteractiveFeatureCard';
import { ProductCarousel } from './components/ProductCarousel';
import { SustainabilitySection } from './components/SustainabilitySection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FBF9F4' }}>
      <Header />
      <main>
        <HeroSection />
        <InteractiveFeatureCard />
        <ProductCarousel />
        <SustainabilitySection />
      </main>
      <Footer />
    </div>
  );
}
