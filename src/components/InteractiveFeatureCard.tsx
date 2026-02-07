import React, { useState } from 'react';
import { Switch } from './ui/switch';

export function InteractiveFeatureCard() {
  const [isPurifying, setIsPurifying] = useState(true);
  const pm25Level = isPurifying ? 3 : 87;
  const quality = isPurifying ? 'Excellent' : 'Poor';
  
  // Calculate gauge percentage (inverse - lower is better)
  const gaugePercentage = isPurifying ? 98 : 15;
  
  return (
    <section className="max-w-[1440px] mx-auto px-8 py-24">
      <div className="rounded-[40px] p-12 shadow-xl" style={{ backgroundColor: '#F5F1EA' }}>
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="heading-display text-5xl mb-4" style={{ color: '#0F332E' }}>
            See Inside the Silence.
          </h2>
          <p className="body-sans text-lg" style={{ color: '#0F332E', opacity: 0.7 }}>
            Triple-layer filtration working in harmony
          </p>
        </div>
        
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-3 gap-8">
          {/* Left Panel - Controls */}
          <div className="space-y-6">
            <div className="rounded-[32px] p-8" style={{ backgroundColor: '#FBF9F4' }}>
              <div className="flex items-center justify-between mb-2">
                <span className="body-sans" style={{ color: '#0F332E' }}>
                  Purification
                </span>
                <Switch 
                  checked={isPurifying}
                  onCheckedChange={setIsPurifying}
                  className="data-[state=checked]:bg-[#0F332E]"
                />
              </div>
              <p className="body-sans text-sm mt-2" style={{ color: '#0F332E', opacity: 0.5 }}>
                {isPurifying ? 'Active' : 'Standby'}
              </p>
            </div>
            
            {/* PM2.5 Gauge */}
            <div className="rounded-[32px] p-8" style={{ backgroundColor: '#FBF9F4' }}>
              <div className="flex flex-col items-center">
                <div className="relative w-40 h-40">
                  {/* Background Circle */}
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="#E5E5E5"
                      strokeWidth="12"
                      fill="none"
                    />
                    {/* Progress Circle */}
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke={isPurifying ? '#A4C3B2' : '#E2B49A'}
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${gaugePercentage * 4.4} 440`}
                      strokeLinecap="round"
                      className="transition-all duration-1000"
                    />
                  </svg>
                  
                  {/* Center Text */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="heading-serif text-4xl" style={{ color: '#0F332E' }}>
                      {pm25Level.toString().padStart(3, '0')}
                    </span>
                    <span className="body-sans text-xs mt-1" style={{ color: '#0F332E', opacity: 0.5 }}>
                      PM2.5
                    </span>
                  </div>
                </div>
                
                <div className="mt-4 text-center">
                  <span 
                    className="body-sans px-4 py-1.5 rounded-full text-sm"
                    style={{ 
                      backgroundColor: isPurifying ? '#A4C3B2' : '#E2B49A',
                      color: '#0F332E'
                    }}
                  >
                    {quality}
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Center & Right - Exploded Filter View */}
          <div className="col-span-2 rounded-[32px] p-12 flex items-center justify-center" style={{ backgroundColor: '#FBF9F4' }}>
            <div className="relative w-full max-w-lg">
              {/* Filter Layer 1 - Pre-filter */}
              <div 
                className="absolute left-0 top-1/2 -translate-y-1/2 w-32 h-64 rounded-[24px] shadow-lg transition-all duration-500"
                style={{ 
                  backgroundColor: '#E5E5E5',
                  transform: `translateY(-50%) translateX(${isPurifying ? '0px' : '-20px'})`,
                  opacity: isPurifying ? 1 : 0.7
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 mb-3 rounded-full flex items-center justify-center" style={{ backgroundColor: '#D0D0D0' }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0F332E" strokeWidth="2">
                      <path d="M3 3h18v18H3z" />
                      <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
                    </svg>
                  </div>
                  <span className="body-sans text-xs text-center" style={{ color: '#0F332E' }}>
                    Pre-Filter
                  </span>
                </div>
              </div>
              
              {/* Filter Layer 2 - HEPA (Center) */}
              <div 
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-72 rounded-[24px] shadow-2xl transition-all duration-500 z-10"
                style={{ 
                  backgroundColor: '#A4C3B2',
                  transform: `translate(-50%, -50%) scale(${isPurifying ? 1 : 0.95})`,
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-20 h-20 mb-3 rounded-full flex items-center justify-center" style={{ backgroundColor: '#8FB5A3' }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0F332E" strokeWidth="2">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 3v18M3 12h18" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>
                  <span className="body-sans text-sm" style={{ color: '#0F332E' }}>
                    HEPA Filter
                  </span>
                  <span className="body-sans text-xs mt-1" style={{ color: '#0F332E', opacity: 0.7 }}>
                    H13 Medical Grade
                  </span>
                </div>
              </div>
              
              {/* Filter Layer 3 - Carbon */}
              <div 
                className="absolute right-0 top-1/2 -translate-y-1/2 w-32 h-64 rounded-[24px] shadow-lg transition-all duration-500"
                style={{ 
                  backgroundColor: '#4A4A4A',
                  transform: `translateY(-50%) translateX(${isPurifying ? '0px' : '20px'})`,
                  opacity: isPurifying ? 1 : 0.7
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 mb-3 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2A2A2A' }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FBF9F4" strokeWidth="2">
                      <path d="M12 2L2 7l10 5 10-5-10-5z" />
                      <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <span className="body-sans text-xs text-center" style={{ color: '#FBF9F4' }}>
                    Carbon Filter
                  </span>
                </div>
              </div>
              
              {/* Airflow Arrows */}
              {isPurifying && (
                <>
                  <div className="absolute -left-12 top-1/2 -translate-y-1/2 animate-pulse">
                    <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
                      <path d="M0 10h35M25 2l10 8-10 8" stroke="#A4C3B2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="absolute -right-12 top-1/2 -translate-y-1/2 animate-pulse">
                    <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
                      <path d="M0 10h35M25 2l10 8-10 8" stroke="#A4C3B2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
