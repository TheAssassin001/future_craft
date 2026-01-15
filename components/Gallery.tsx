import React from 'react';

const Gallery: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: "Vaucluse Master Suite",
      category: "Walk-in Robe",
      image: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Surry Hills Terrace",
      category: "Built-in Storage",
      image: "https://images.unsplash.com/photo-1595514020173-66b6ab5a1f4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Bondi Apartment",
      category: "Custom Joinery",
      image: "https://images.unsplash.com/photo-1616486029423-aaa478965c96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "Mosman Residence",
      category: "Luxury Dressing Room",
      image: "https://images.unsplash.com/photo-1595515106967-0f3fa710f72a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      title: "Inner West Semi",
      category: "Bedroom Robes",
      image: "https://images.unsplash.com/photo-1616137466211-f939a420be84?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 6,
      title: "Coogee Penthouse",
      category: "Walk-in Robe",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.2em] text-primary uppercase mb-4">Our Portfolio</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900">Recent Projects</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="group relative aspect-[3/4] overflow-hidden cursor-pointer bg-stone-100">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/40 transition-colors duration-300"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <div className="bg-white p-6 shadow-lg">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">{project.category}</span>
                  <h4 className="text-lg font-serif font-bold text-stone-900">{project.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;