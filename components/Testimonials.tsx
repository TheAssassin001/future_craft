import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Jessica Lee",
      location: "Randwick",
      text: "We had two built-in wardrobes installed and the quality is outstanding. The team was punctual, tidy, and the finish is flawless. Highly recommend!"
    },
    {
      name: "David Chen",
      location: "Chatswood",
      text: "Future Craft designed a walk-in robe for our master bedroom that has completely changed how we organize our lives. The 3D design process was very helpful."
    },
    {
      name: "Amanda S.",
      location: "Balmain",
      text: "Honest pricing and incredible craftsmanship. They matched the style of our heritage home perfectly. Thank you!"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="flex justify-center mb-12">
          <Quote size={48} className="text-stone-200" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-white p-10 shadow-sm border border-stone-100 rounded-sm">
              <div className="flex gap-1 text-yellow-500 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-stone-600 mb-8 leading-relaxed italic">"{review.text}"</p>
              <div>
                <h5 className="font-bold text-stone-900">{review.name}</h5>
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">{review.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;