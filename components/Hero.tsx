
import React from 'react';
import { ChevronRight, Play } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&q=80&w=2000"
          alt="Concrete Construction"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-orange-600/20 border border-orange-600/30 text-orange-500 px-4 py-1 rounded-full mb-6 animate-pulse">
            <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
            <span className="text-xs font-bold uppercase tracking-widest">Master Concrete Forming Specialists</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            Building the <span className="text-orange-600 italic">Foundations</span> of the Future.
          </h1>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
            Precision concrete forming for high-profile residential and commercial developments. Decades of structural expertise, uncompromised safety, and superior finishing.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#quote"
              className="bg-orange-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-orange-700 transition-all flex items-center justify-center shadow-xl shadow-orange-600/20 group"
            >
              Get Started Today
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/20 transition-all flex items-center justify-center">
              <Play className="mr-2 w-5 h-5 fill-current" />
              Watch Our Process
            </button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
            <div>
              <p className="text-3xl font-bold text-white">250+</p>
              <p className="text-slate-400 text-sm uppercase tracking-wide">Projects Completed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">15+</p>
              <p className="text-slate-400 text-sm uppercase tracking-wide">Years Experience</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">100%</p>
              <p className="text-slate-400 text-sm uppercase tracking-wide">Safety Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
