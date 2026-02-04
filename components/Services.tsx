
import React from 'react';
import { SERVICES } from '../constants';
import * as LucideIcons from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-4">What We Do</h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Expert Concrete Solutions</h3>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            From industrial foundations to architectural residential walls, we deliver unmatched precision in every pour.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => {
            const Icon = (LucideIcons as any)[service.icon] || LucideIcons.Layers;
            return (
              <div key={service.id} className="group bg-slate-50 rounded-3xl p-8 transition-all hover:bg-slate-900 hover:-translate-y-2 duration-300">
                <div className="bg-white p-3 rounded-2xl w-fit shadow-sm mb-6 group-hover:bg-orange-600 transition-colors">
                  <Icon className="w-8 h-8 text-orange-600 group-hover:text-white" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-white transition-colors">{service.title}</h4>
                <p className="text-slate-500 group-hover:text-slate-400 transition-colors leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-8 overflow-hidden rounded-xl h-40">
                  <img 
                    src={service.imageUrl} 
                    alt={service.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
