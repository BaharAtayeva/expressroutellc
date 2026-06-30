import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-brand-orange p-2 rounded-lg">
                <Truck strokeWidth={1.0} className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">
                Express <span className="text-brand-orange">Route LLC</span>
              </span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              We provide world-class logistics and transportation services, ensuring your cargo reaches its destination safely and on time.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Facebook, link: "https://www.instagram.com/express_route_llc?igsh=cGpzMHludmFibTRu" },
                { Icon: Twitter, link: "https://www.instagram.com/express_route_llc?igsh=cGpzMHludmFibTRu" },
                { Icon: Linkedin, link: "https://www.instagram.com/express_route_llc?igsh=cGpzMHludmFibTRu" },
                { Icon: Instagram, link: "https://www.instagram.com/express_route_llc?igsh=cGpzMHludmFibTRu" } 
              ].map(({ Icon, link }, i) => (
                <a 
                  key={i} 
                  href={link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-orange transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-brand-orange inline-block pb-1">Quick Links</h3>
            <ul className="space-y-3 text-slate-400">
              <li><Link to="/" className="hover:text-brand-orange transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-orange transition-colors">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-brand-orange transition-colors">Careers</Link></li>
              
              <li><Link to="/contact" className="hover:text-brand-orange transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
         
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-brand-orange inline-block pb-1">Contact Us</h3>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-orange flex-shrink-0 mt-1" />
                <span>Based in Dallas TX<br /></span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-orange flex-shrink-0" />
                <span>+1 (832) 815-2943</span>
               
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-orange flex-shrink-0" />
                <span>info@expressroute.llc</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Express Route LLC. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;