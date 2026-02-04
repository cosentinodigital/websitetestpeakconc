
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import AIConsultant from './components/AIConsultant';
import Footer from './components/Footer';
import { MapPin, Phone, Mail, Clock, Send, ShieldCheck, Zap, Award, HardHat, CheckCircle } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Features / Why Choose Us */}
        <section id="about" className="py-24 bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-4">The Peak Advantage</h2>
                <h3 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
                  Waterloo's Trusted <br />Concrete Specialists.
                </h3>
                <p className="text-slate-400 text-lg mb-12">
                  Located on Marsland Dr in Waterloo, Peak Concrete Forming Inc. builds the skeletons of modern infrastructure. Our commitment to excellence has made us the top choice for complex forming tasks in Ontario.
                </p>
                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="flex space-x-4">
                    <div className="bg-orange-600/20 p-3 rounded-2xl h-fit">
                      <ShieldCheck className="text-orange-600 w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-2">Unmatched Safety</h4>
                      <p className="text-slate-500 text-sm">Zero-accident goal on every site.</p>
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <div className="bg-orange-600/20 p-3 rounded-2xl h-fit">
                      <Zap className="text-orange-600 w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-2">Quick & Reliable</h4>
                      <p className="text-slate-500 text-sm">Efficient crews for timely delivery.</p>
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <div className="bg-orange-600/20 p-3 rounded-2xl h-fit">
                      <Award className="text-orange-600 w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-2">Incredible Work</h4>
                      <p className="text-slate-500 text-sm">As noted by our 5-star clients.</p>
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <div className="bg-orange-600/20 p-3 rounded-2xl h-fit">
                      <Clock className="text-orange-600 w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-2">Open Daily</h4>
                      <p className="text-slate-500 text-sm">In-office support until 4:00 PM.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-orange-600/20 rounded-[40px] blur-2xl"></div>
                <img 
                  src="https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?auto=format&fit=crop&q=80&w=1000" 
                  alt="Peak Concrete Team at work in Waterloo" 
                  className="relative rounded-[40px] shadow-2xl object-cover h-[600px] w-full"
                />
              </div>
            </div>
          </div>
        </section>

        <Services />

        {/* AI Conversion Section */}
        <section id="quote" className="py-24 bg-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="lg:sticky lg:top-32">
                <h2 className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-4">Request a Quote</h2>
                <h3 className="text-5xl font-black text-slate-900 mb-8 leading-tight">Ready to Start in Waterloo?</h3>
                <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                  Join our list of satisfied clients in Waterloo and beyond. Describe your project to our AI Assistant or call us directly during business hours.
                </p>
                
                <div className="space-y-8">
                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                    <h4 className="font-bold text-slate-900 mb-6 flex items-center">
                      <Phone className="w-5 h-5 text-orange-600 mr-3" />
                      Direct Line
                    </h4>
                    <p className="text-3xl font-black text-slate-900">(519) 404-3783</p>
                    <p className="text-slate-500 mt-2 font-medium italic">Closes at 4:00 PM</p>
                  </div>

                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                    <form className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700">Full Name</label>
                          <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-4 focus:ring-2 focus:ring-orange-600 outline-none" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700">Email Address</label>
                          <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-4 focus:ring-2 focus:ring-orange-600 outline-none" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Service Type</label>
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-4 focus:ring-2 focus:ring-orange-600 outline-none">
                          <option>Foundations & Footings</option>
                          <option>Architectural Walls</option>
                          <option>Commercial Slabs</option>
                          <option>Residential Flatwork</option>
                        </select>
                      </div>
                      <button className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-orange-600 transition-all flex items-center justify-center group shadow-xl hover:shadow-orange-600/20">
                        Submit Request
                        <Send className="ml-3 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </button>
                    </form>
                  </div>
                </div>
              </div>

              <div className="lg:sticky lg:top-32">
                <div className="mb-6 flex items-center space-x-2 text-slate-500 text-sm font-bold uppercase tracking-widest">
                  <div className="w-8 h-[2px] bg-orange-600"></div>
                  <span>Project AI Assistant</span>
                </div>
                <AIConsultant />
                <div className="mt-8 bg-orange-600 p-8 rounded-[40px] text-white overflow-hidden relative">
                   <div className="relative z-10">
                      <h4 className="text-2xl font-black mb-4">Visit Our Office</h4>
                      <p className="text-orange-100 mb-6 font-medium">298 B Marsland Dr, Waterloo, ON N2J 3Z1</p>
                      <button onClick={() => window.open('https://www.google.com/maps/dir//298+Marsland+Dr,+Waterloo,+ON+N2J+3Z1/@43.4862557,-80.5097402,17z/')} className="bg-white text-orange-600 px-8 py-3 rounded-full font-bold hover:bg-slate-900 hover:text-white transition-all">
                        Get Directions
                      </button>
                   </div>
                   <HardHat className="absolute -right-10 -bottom-10 w-48 h-48 text-orange-500/30 rotate-12" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <Testimonials />
        
        {/* CTA Banner */}
        <section className="py-20 bg-orange-600 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-white text-4xl md:text-5xl font-black mb-10 leading-tight">
              Ready to build something <span className="underline decoration-slate-900 underline-offset-8">permanent</span>?
            </h2>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <a href="#quote" className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-slate-800 transition-all shadow-2xl">
                Get Your Estimate
              </a>
              <p className="text-orange-100 font-bold text-lg flex items-center">
                <CheckCircle className="mr-2 w-6 h-6" />
                5.0 Rated Google Service
              </p>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-700 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2"></div>
        </section>
      </main>

      <Footer />
      
      {/* Sticky Call Button for Mobile */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <a href="tel:5194043783" className="bg-orange-600 text-white p-5 rounded-full shadow-2xl flex items-center justify-center animate-bounce">
          <Phone className="w-8 h-8" />
        </a>
      </div>
    </div>
  );
};

export default App;
