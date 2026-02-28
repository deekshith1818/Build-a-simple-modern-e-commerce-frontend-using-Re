import React from 'react';
import { ChevronRight } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  onCTA: () => void;
  backgroundImage?: string;
}

export default function Hero({ title, subtitle, ctaText, onCTA, backgroundImage }: HeroProps) {
  return (
    <section
      className="relative h-96 sm:h-[500px] flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-blue-800/90"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-3xl">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
          {title}
        </h1>
        <p className="text-lg sm:text-xl text-blue-100 mb-8">
          {subtitle}
        </p>
        <button
          onClick={onCTA}
          className="inline-flex items-center px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
        >
          {ctaText}
          <ChevronRight size={20} className="ml-2" />
        </button>
      </div>
    </section>
  );
}