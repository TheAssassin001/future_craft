import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-16 border-t border-stone-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div>
            <h4 className="text-2xl font-serif font-bold text-white mb-2">Future Craft</h4>
            <p className="text-sm">Premium Custom Joinery & Wardrobes.</p>
          </div>
          <div className="flex flex-wrap gap-8 text-sm font-bold uppercase tracking-wider">
            <a href="#wardrobes" className="hover:text-white transition-colors">Services</a>
            <a href="#process" className="hover:text-white transition-colors">Process</a>
            <a href="#gallery" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
        
        <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Future Craft Joinery. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Sydney, Australia</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;