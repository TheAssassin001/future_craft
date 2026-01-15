import React from 'react';
import Button from './Button';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <div>
            <h2 className="text-sm font-bold tracking-[0.2em] text-primary uppercase mb-4">Contact Us</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-8">Start your project.</h3>
            <p className="text-stone-500 text-lg mb-12 leading-relaxed">
              Ready to transform your storage? Get in touch for a free measure and quote. We service the entire Sydney metropolitan area.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <Phone className="text-primary mt-1 mr-6" size={24} />
                <div>
                  <h4 className="font-bold text-stone-900 text-lg">Call Us</h4>
                  <a href="tel:0450366555" className="text-stone-600 hover:text-primary transition-colors text-xl">0450 366 555</a>
                  <p className="text-sm text-stone-400 mt-1">Mon-Sat, 8am - 5pm</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="text-primary mt-1 mr-6" size={24} />
                <div>
                  <h4 className="font-bold text-stone-900 text-lg">Email</h4>
                  <a href="mailto:info@futurecraftjoinery.com.au" className="text-stone-600 hover:text-primary transition-colors text-lg">info@futurecraftjoinery.com.au</a>
                </div>
              </div>

              <div className="flex items-start">
                <MapPin className="text-primary mt-1 mr-6" size={24} />
                <div>
                  <h4 className="font-bold text-stone-900 text-lg">Service Area</h4>
                  <p className="text-stone-600">Sydney & Surrounds</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-stone-50 p-8 md:p-12 rounded-sm border border-stone-100">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Name</label>
                  <input type="text" className="w-full bg-white border border-stone-200 p-4 focus:outline-none focus:border-primary transition-colors" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Phone</label>
                  <input type="tel" className="w-full bg-white border border-stone-200 p-4 focus:outline-none focus:border-primary transition-colors" placeholder="0400 000 000" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Email</label>
                <input type="email" className="w-full bg-white border border-stone-200 p-4 focus:outline-none focus:border-primary transition-colors" placeholder="your@email.com" />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-white border border-stone-200 p-4 focus:outline-none focus:border-primary transition-colors" placeholder="Tell us about your wardrobe needs..."></textarea>
              </div>

              <Button type="submit" className="w-full">Send Enquiry</Button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;