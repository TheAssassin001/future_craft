import React from 'react';
import { Shirt, Box, Ruler, LayoutTemplate } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="wardrobes" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold tracking-[0.2em] text-primary uppercase mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">Designed around your wardrobe.</h3>
          <p className="text-stone-500 text-lg leading-relaxed">
            We don't just build cupboards; we design lifestyle solutions. Whether you have an overflowing shoe collection or need seamless floor-to-ceiling storage, we have the perfect fit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Card 1 */}
          <div className="p-8 bg-stone-50 hover:bg-white border border-transparent hover:border-stone-100 hover:shadow-xl transition-all duration-300 group rounded-sm">
            <div className="w-14 h-14 bg-white flex items-center justify-center rounded-full mb-6 text-stone-900 group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
              <LayoutTemplate size={28} />
            </div>
            <h4 className="text-xl font-bold text-stone-900 mb-3">Walk-in Robes</h4>
            <p className="text-stone-500 leading-relaxed text-sm">
              The ultimate luxury. Custom islands, shoe walls, and LED lighting designed to turn your dressing area into a boutique experience.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 bg-stone-50 hover:bg-white border border-transparent hover:border-stone-100 hover:shadow-xl transition-all duration-300 group rounded-sm">
            <div className="w-14 h-14 bg-white flex items-center justify-center rounded-full mb-6 text-stone-900 group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
              <Box size={28} />
            </div>
            <h4 className="text-xl font-bold text-stone-900 mb-3">Built-in Wardrobes</h4>
            <p className="text-stone-500 leading-relaxed text-sm">
              Maximize your floor plan. We build seamless wall-to-wall storage with sliding or hinged doors that complement your home's architecture.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 bg-stone-50 hover:bg-white border border-transparent hover:border-stone-100 hover:shadow-xl transition-all duration-300 group rounded-sm">
            <div className="w-14 h-14 bg-white flex items-center justify-center rounded-full mb-6 text-stone-900 group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
              <Shirt size={28} />
            </div>
            <h4 className="text-xl font-bold text-stone-900 mb-3">Custom Internals</h4>
            <p className="text-stone-500 leading-relaxed text-sm">
              It's what's inside that counts. Soft-close drawers, jewelry trays, pull-out hampers, and adjustable shelving tailored to your clothing.
            </p>
          </div>

           {/* Card 4 */}
           <div className="p-8 bg-stone-50 hover:bg-white border border-transparent hover:border-stone-100 hover:shadow-xl transition-all duration-300 group rounded-sm">
            <div className="w-14 h-14 bg-white flex items-center justify-center rounded-full mb-6 text-stone-900 group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
              <Ruler size={28} />
            </div>
            <h4 className="text-xl font-bold text-stone-900 mb-3">Detail Joinery</h4>
            <p className="text-stone-500 leading-relaxed text-sm">
              Beyond the bedroom. We craft bespoke TV units, home office desks, and hallway storage that matches the quality of your wardrobes.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;