import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';


const slides = [
  {
    id: 1,
    image: '/s2.jpeg', // Shipping/Road
    title: 'Fast & Reliable Delivery',
    subtitle: 'Your goods, delivered on time.',
    cta: 'Contact Us',
    link: '/contact'
  },
  {
    id: 2,
    image: '/s4.jpg', // Tech/Abstract
    title: 'Delivering Excellence',
    subtitle: 'Dedicated support teams ensuring your cargo arrives safely.',
    cta: 'Contact Us',
    link: '/contact'
  },
  {
    id: 3,
    image: '/surat6.jpeg', // Abstract/People
    title: 'Speak With Our HR',
    subtitle: '24/7 Communication',
    cta: 'Apply For Job',
    link: '/contact'
  }
];

const HeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-brand-navy">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image with Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center transform transition-transform duration-[10000ms] scale-105"
            style={{ 
              backgroundImage: `url(${slide.image})`,
              transform: index === currentSlide ? 'scale(1.1)' : 'scale(1.0)' 
            }} 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/60 to-transparent" />

          {/* Content */}
          <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center">
            <div className={`max-w-2xl transition-all duration-1000 delay-300 transform ${
              index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
              <div className="inline-block bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
                Express Route LLC
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-lg leading-relaxed">
                {slide.subtitle}
              </p>
              <Link 
                to={slide.link}
                className="inline-flex items-center gap-2 bg-white text-brand-navy hover:bg-brand-orange hover:text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 group"
              >
                {slide.cta}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Dots Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'bg-brand-orange w-8' : 'bg-white/50 hover:bg-white'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;