import React from 'react';

const Process: React.FC = () => {
  const steps = [
    { num: "01", title: "Consult", desc: "We visit your home to measure and discuss your storage needs." },
    { num: "02", title: "Design", desc: "We draft a custom layout optimized for your specific space." },
    { num: "03", title: "Build", desc: "Precision manufacturing in our local Sydney workshop." },
    { num: "04", title: "Install", desc: "Clean, respectful installation by our expert team." },
  ];

  return (
    <section id="process" className="py-24 bg-stone-100 text-stone-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-stone-200 pb-8">
          <div>
            <h2 className="text-sm font-bold tracking-[0.2em] text-primary mb-4 uppercase">The Process</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold">Simple, honest service.</h3>
          </div>
          <p className="text-stone-500 mt-4 md:mt-0 max-w-md">
            We value your time and home. Our process is designed to be seamless from the first measure to the final clean-up.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="text-6xl font-serif text-stone-300 font-bold mb-6 group-hover:text-primary transition-colors duration-300">
                {step.num}
              </div>
              <h4 className="text-xl font-bold mb-3 text-stone-900">{step.title}</h4>
              <p className="text-stone-600 text-sm leading-relaxed border-t border-stone-200 pt-4 group-hover:border-primary transition-colors duration-300">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;