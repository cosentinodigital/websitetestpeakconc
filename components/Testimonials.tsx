
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1">
            <h2 className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-4">Testimonials</h2>
            <h3 className="text-5xl font-black text-slate-900 leading-tight mb-8">What Our Clients Say.</h3>
            <p className="text-slate-500 text-lg mb-8 leading-relaxed">
              We've built long-lasting relationships with contractors and homeowners across the region. Here's why they trust Peak Concrete.
            </p>
            <div className="flex -space-x-3 overflow-hidden">
               {[1,2,3,4].map(i => (
                 <img key={i} className="inline-block h-12 w-12 rounded-full ring-4 ring-white" src={`https://picsum.photos/seed/user${i}/100/100`} alt="" />
               ))}
               <div className="flex items-center justify-center h-12 w-12 rounded-full bg-slate-900 text-white text-xs font-bold ring-4 ring-white">
                 +50
               </div>
            </div>
          </div>
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-slate-50 p-8 rounded-[40px] relative">
                <Quote className="absolute top-6 right-8 text-orange-600/10 w-12 h-12" />
                <div className="flex mb-4">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-orange-500 fill-current" />
                  ))}
                </div>
                <p className="text-slate-700 italic mb-8 leading-relaxed text-lg">"{t.content}"</p>
                <div>
                  <h4 className="font-black text-slate-900">{t.author}</h4>
                  <p className="text-slate-500 text-sm uppercase tracking-wide font-medium">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
