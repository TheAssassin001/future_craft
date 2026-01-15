import React from 'react';
import Button from './Button';
import { Check } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Text Content */}
          <div className="lg:w-5/12 z-10 order-2 lg:order-1">
            <div className="inline-block px-3 py-1 mb-6 border border-stone-200 bg-white rounded-full">
              <span className="text-xs font-bold tracking-widest uppercase text-primary">Sydney & Surrounds</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-stone-900 leading-[1.1] mb-8">
              Bespoke <br/>
              <span className="text-stone-500 italic font-normal">Wardrobes</span> <br/>
              for Living.
            </h1>
            
            <p className="text-lg text-stone-600 mb-10 leading-relaxed max-w-md">
              We craft premium, custom-built storage solutions tailored to your style. From walk-in robes to intelligent built-ins, we create space where you need it most.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button withArrow onClick={() => document.getElementById('contact')?.scrollIntoView()}>
                Free Measure
              </Button>
              <Button variant="outline" onClick={() => document.getElementById('gallery')?.scrollIntoView()}>
                View Gallery
              </Button>
            </div>

            <div className="flex items-center gap-6 text-sm font-bold text-stone-500">
              <div className="flex items-center gap-2">
                <div className="bg-primary/10 p-1 rounded-full"><Check size={14} className="text-primary" /></div>
                Custom Design
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-primary/10 p-1 rounded-full"><Check size={14} className="text-primary" /></div>
                Premium Finish
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-primary/10 p-1 rounded-full"><Check size={14} className="text-primary" /></div>
                10 Year Warranty
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="lg:w-7/12 relative order-1 lg:order-2">
            <div className="relative aspect-[4/5] md:aspect-[4/3] w-full bg-stone-200 overflow-hidden rounded-sm shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
                alt="Modern minimalist custom wardrobe" 
                className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-1000"
              />
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-sm p-6 max-w-xs shadow-lg hidden md:block border-l-4 border-primary">
                <p className="font-serif italic text-lg text-stone-800 mb-1">"A place for everything."</p>
                <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Future Craft Design</p>
              </div>
            </div>
            {/* Decor Element */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-pattern-dots opacity-20 hidden lg:block"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;