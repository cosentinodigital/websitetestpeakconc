
import React from 'react';
import { HardHat, Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="bg-orange-600 p-2 rounded-lg">
                <HardHat className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tighter">
                PEAK <span className="text-orange-600">CONCRETE</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Serving Waterloo and the surrounding region with the highest standard in concrete forming through innovation, safety, and superior craftsmanship.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="bg-white/5 p-3 rounded-full hover:bg-orange-600 transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#services" className="hover:text-orange-600 transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-orange-600 transition-colors">Our Portfolio</a></li>
              <li><a href="#about" className="hover:text-orange-600 transition-colors">About Company</a></li>
              <li><a href="#quote" className="hover:text-orange-600 transition-colors">Request Quote</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Contact Us</h4>
            <ul className="space-y-6 text-slate-400">
              <li className="flex items-start space-x-4">
                <MapPin className="text-orange-600 w-6 h-6 shrink-0" />
                <span>298 B Marsland Dr, <br />Waterloo, ON N2J 3Z1</span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone className="text-orange-600 w-6 h-6 shrink-0" />
                <span>(519) 404-3783</span>
              </li>
              <li className="flex items-center space-x-4">
                <Mail className="text-orange-600 w-6 h-6 shrink-0" />
                <span>info@peakconcreteforming.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Business Hours</h4>
            <p className="text-slate-400 mb-2 font-bold">Monday - Friday</p>
            <p className="text-slate-400 mb-6 italic">Open until 4:00 PM</p>
            <div className="flex items-center text-sm text-green-400 font-bold uppercase tracking-widest">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
              Currently Operating
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>© 2024 Peak Concrete Forming Inc. | Waterloo, Ontario</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
