import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Truck, Package, Phone, FileText } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Careers', path: '/careers' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const headerClass = `fixed w-full z-50 transition-all duration-300 ${
    isScrolled 
      ? 'bg-brand-navy/95 backdrop-blur-md text-white shadow-lg py-3' 
      : 'bg-transparent text-white py-5'
  }`;

  // If we are on sub-pages (not home), we might want a solid header always, 
  // but to keep the "sticky change" effect consistent, we'll use a dark background wrapper on pages content instead.
  // However, for better UX on white pages, let's force dark text if not scrolled and not on home.
  // Şeffaf başlamasını istediğimiz sayfalar (Home, Careers ve About)
  // || işareti "veya" demektir.
  const isTransparentPage = location.pathname === '/' || location.pathname === '/careers' || location.pathname === '/about'|| location.pathname === '/contact';
  
  const textColor = 'text-white'; // Her zaman beyaz yazı
  
  // Eğer şeffaf olması gereken bir sayfadaysak "headerClass" mantığını kullan (şeffaf başla, inince koyulaş)
  // Değilse direkt koyu lacivert yap.
  const finalHeaderClass = !isTransparentPage 
    ? `fixed w-full z-50 transition-all duration-300 py-3 bg-brand-navy text-white shadow-md`
    : headerClass;

  return (
    <header className={finalHeaderClass}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        {/* YENİ KOD - BUNU YAPIŞTIR */}
        <Link to="/" className="flex items-center gap-2 group">
          <img 
            src="/logo.jpeg" 
            alt="Express Route LLC" 
            className="h-20 w-auto object-contain" 
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`font-medium hover:text-brand-orange transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-brand-orange after:transition-all hover:after:w-full ${location.pathname === link.path ? 'text-brand-orange' : ''}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link 
            to="/contact" 
            className="bg-blue-800 hover:bg-blue-900 text-white px-6 py-2.5 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg shadow-blue-600/40 flex items-center gap-2"
          >
            <FileText size={18} />
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-brand-navy border-t border-slate-700 shadow-xl transition-all duration-300 origin-top ${isMobileMenuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'}`}>
        <div className="flex flex-col p-6 gap-4">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className="text-lg font-medium text-white hover:text-brand-orange border-b border-slate-700 pb-2"
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/contact" 
            className="mt-2 bg-brand-orange text-center text-white py-3 rounded-lg font-bold"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;