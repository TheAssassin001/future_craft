import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Wardrobes', href: '#wardrobes' },
    { label: 'Process', href: '#process' },
    { label: 'Projects', href: '#gallery' },
    { label: 'Reviews', href: '#testimonials' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#" className="flex flex-col z-50">
          <span className="text-2xl font-serif font-bold tracking-tight text-stone-900 leading-none">
            Future Craft Joinery
          </span>
          <span className="text-[10px] font-bold tracking-[0.3em] text-primary uppercase mt-1">
            Sydney
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-sm font-bold uppercase tracking-wider text-stone-600 hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center space-x-6">
          <a href="tel:0450366555" className="flex items-center text-stone-900 font-bold hover:text-primary transition-colors">
            <Phone size={18} className="mr-2 text-primary" />
            0450 366 555
          </a>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView()}
            className="px-6 py-2 bg-stone-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-primary transition-colors rounded-sm"
          >
            Get a Quote
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden z-50 text-stone-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-white z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-2xl font-serif text-stone-900"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a href="tel:0450366555" className="text-xl font-bold text-primary pt-8">0450 366 555</a>
        </div>

      </div>
    </nav>
  );
};

export default Header;