import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  MapPin, 
  Phone, 
  Shield, 
  Clock, 
  Menu, 
  X,
  ArrowRight
} from 'lucide-react';

// Page imports
import Home from './components/Home.jsx';
import ServicesOverview from './components/ServicesOverview.jsx';
import Threading from './components/Threading.jsx';
import Waxing from './components/Waxing.jsx';
import Facials from './components/Facials.jsx';
import AddOns from './components/AddOns.jsx';
import Gallery from './components/Gallery.jsx';
import Contact from './components/Contact.jsx';
import { trackWhatsAppClick } from './utils/ads.js';

// Logo and layout assets
import logoImg from './assets/logo.png';

// Brand Details Constants
const WHATSAPP_NUMBER = "6597505371";
const PHONE_DISPLAY = "97505371";
const UEN = "202553432E";
const ADDRESS = "Block 253 Choa Chu Kang Avenue 1, #B1-14, Singapore 680253 (Opposite Prime Mart, inside Ageless Salon)";
const BRAND_NAME = "Shalu Herbal Beauty Services Pte. Ltd.";

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync hash path
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash || '#/');
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Helper for generating custom WhatsApp Links
  const getWhatsAppLink = (message) => {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  // Global background animated floating leaf parameters
  const leaves = [
    { id: 1, top: '15%', left: '8%', rotate: 12, size: 'w-8 h-8', type: 'animate-float-1' },
    { id: 2, top: '45%', right: '6%', rotate: -25, size: 'w-10 h-10', type: 'animate-float-2' },
    { id: 3, top: '75%', left: '4%', rotate: 45, size: 'w-7 h-7', type: 'animate-float-1' },
    { id: 4, top: '90%', right: '12%', rotate: 15, size: 'w-9 h-9', type: 'animate-float-2' },
  ];

  // Page Routing Swapper
  const renderPage = () => {
    switch (currentPath) {
      case '#/':
      case '#':
        return <Home getWhatsAppLink={getWhatsAppLink} />;
      case '#/services':
        return <ServicesOverview />;
      case '#/threading':
        return <Threading getWhatsAppLink={getWhatsAppLink} />;
      case '#/waxing':
        return <Waxing getWhatsAppLink={getWhatsAppLink} />;
      case '#/facials':
        return <Facials getWhatsAppLink={getWhatsAppLink} />;
      case '#/add-ons':
        return <AddOns getWhatsAppLink={getWhatsAppLink} />;
      case '#/gallery':
        return <Gallery />;
      case '#/contact':
        return <Contact getWhatsAppLink={getWhatsAppLink} />;
      default:
        return <Home getWhatsAppLink={getWhatsAppLink} />;
    }
  };

  const navLinks = [
    { label: "Home", path: "#/" },
    { label: "Services Hub", path: "#/services" },
    { label: "Threading", path: "#/threading" },
    { label: "Waxing", path: "#/waxing" },
    { label: "Facials", path: "#/facials" },
    { label: "Add-Ons", path: "#/add-ons" },
    { label: "Gallery", path: "#/gallery" },
    { label: "Contact", path: "#/contact" }
  ];

  return (
    <div className="relative min-h-screen bg-brand-cream overflow-x-hidden flex flex-col justify-between">
      
      {/* GLOBAL BACKGROUND BOTANICAL LINE ART & SHADOWS */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-brand-blush/30 blur-[100px]" />
        <div className="absolute top-[40%] left-[-15%] w-[600px] h-[600px] rounded-full bg-brand-blush/20 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-brand-blush/25 blur-[100px]" />
        
        {leaves.map((leaf) => (
          <div
            key={leaf.id}
            className={`absolute ${leaf.size} ${leaf.type} text-brand-sage/20`}
            style={{
              top: leaf.top,
              left: leaf.left,
              right: leaf.right,
              transform: `rotate(${leaf.rotate}deg)`,
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M12 2C12 2 12 10 3 12C12 14 12 22 12 22C12 22 12 14 21 12C12 10 12 2 12 2Z" />
            </svg>
          </div>
        ))}
      </div>

      {/* HEADER WITH PROMINENT LOGO BANNER */}
      <header className="sticky top-0 w-full z-50 glass-header">
        <div className="max-w-7xl mx-auto px-6 py-3.5 sm:py-4 flex items-center justify-between">
          
          {/* Logo link using scaled-up original horizontal logo.png image */}
          <a href="#/" className="flex items-center shrink-0 filter drop-shadow-[0_0_12px_rgba(212,180,131,0.38)] hover:scale-[1.02] transition-all duration-300">
            <img 
              src={logoImg} 
              alt="Shalu Herbal Beauty Services logo banner" 
              className="h-[62px] sm:h-[68px] md:h-[78px] lg:h-[88px] w-auto rounded-[8px] object-contain transition-all duration-300" 
            />
          </a>
          
          {/* Desktop Navigation Links wrapped in a maroon glass outline container */}
          <nav className="hidden xl:flex items-center gap-4 xl:gap-5 2xl:gap-7 text-[12px] xl:text-[13px] 2xl:text-[14px] font-body tracking-[0.14em] uppercase font-bold whitespace-nowrap bg-brand-cream/45 border border-brand-burgundy/20 px-8 py-2.5 rounded-full shadow-[inset_0_1px_1.5px_rgba(253,248,244,0.4),0_4px_15px_rgba(140,74,99,0.03)] backdrop-blur-md">
            {navLinks.map((link) => (
              <a 
                key={link.label}
                href={link.path} 
                className={`transition-all duration-300 py-1 border-b-2 hover:scale-[1.03] whitespace-nowrap ${
                  currentPath === link.path 
                    ? 'text-brand-burgundy border-brand-burgundy font-black' 
                    : 'text-brand-burgundy/80 border-transparent hover:text-brand-burgundy hover:border-brand-burgundy/30'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Area CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-4 shrink-0">
            {/* Navbar CTA redesigned as solid rich burgundy gradient button to increase maroon presence */}
            <a 
              href={getWhatsAppLink("Hi Shalu Herbal, I would like to book a beauty spa session.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackWhatsAppClick}
              className="hidden sm:inline-flex items-center gap-1.5 btn-luxury-primary btn-luxury-nav group"
            >
              <span>Book Now</span>
              <ArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" />
            </a>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-brand-charcoal hover:text-brand-burgundy transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden bg-brand-cream/95 border-b border-brand-gold/15 overflow-hidden backdrop-blur-md"
            >
              <nav className="flex flex-col px-6 py-6 gap-4 text-sm font-body tracking-widest uppercase font-bold text-left">
                {navLinks.map((link) => (
                  <a 
                    key={link.label}
                    href={link.path} 
                    className={`py-3 border-l-2 pl-3 ${
                      currentPath === link.path 
                        ? 'text-brand-burgundy border-brand-burgundy bg-brand-ivory/50 font-black' 
                        : 'text-brand-burgundy/80 border-transparent hover:text-brand-burgundy'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <a 
                  href={getWhatsAppLink("Hi Shalu Herbal, I would like to book an appointment.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={trackWhatsAppClick}
                  className="mt-2 py-3.5 btn-luxury-primary text-center text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 group"
                >
                  <MessageCircle className="w-4 h-4 fill-brand-cream text-brand-burgundy group-hover:scale-110 transition-transform duration-300" />
                  <span>Book via WhatsApp</span>
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* DYNAMIC CONTENT ROUTER WITH FRAMER MOTION TRANSITIONS */}
      <main className="flex-grow z-10 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* LUXURIOUS DEEP BURGUNDY FOOTER (TO INCREASE BRAND MAROON RATIO TO 25%) */}
      <footer className="relative bg-gradient-to-b from-[#6A3247] to-[#4F2031] pt-16 pb-8 border-t-2 border-brand-gold/45 z-10 text-brand-cream/90">
        {/* Soft gold glow overlay inside footer */}
        <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-brand-gold/5 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-brand-gold/20">
            
            {/* Branding Column */}
            <div className="lg:col-span-5 flex flex-col items-start">
              {/* Display logo inside a frosted glass display case with a soft gold border and champagne shadow glow */}
              <div className="flex items-center justify-center mb-8 bg-brand-cream/95 p-1.5 sm:p-2 rounded-[24px] border-2 border-brand-gold/45 shadow-[0_12px_36px_rgba(212,180,131,0.22)] w-full max-w-[260px] sm:max-w-[300px]">
                <img 
                  src={logoImg} 
                  alt="Shalu Herbal Beauty Services logo banner in footer" 
                  className="w-[92%] h-auto rounded-[18px] object-contain filter drop-shadow-[0_0_8px_rgba(212,180,131,0.25)]" 
                />
              </div>
              <p className="text-sm font-body text-brand-cream/80 leading-relaxed max-w-sm text-left">
                A premium beauty studio providing organic threading, customized botanical facials, traditional warm scalp therapies, and thermo-candling detoxes.
              </p>
            </div>

            {/* Address & Credentials Column */}
            <div className="lg:col-span-4 flex flex-col items-start">
              <h4 className="text-sm sm:text-base font-heading font-extrabold uppercase tracking-wider text-brand-gold mb-5">
                Our Location
              </h4>
              <ul className="space-y-4 text-xs sm:text-sm font-body text-brand-cream/85 text-left">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{ADDRESS}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Shield className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>UEN: <strong className="font-bold text-brand-gold">{UEN}</strong> ({BRAND_NAME})</span>
                </li>
              </ul>
            </div>

            {/* Contact & Hours Column */}
            <div className="lg:col-span-3 flex flex-col items-start">
              <h4 className="text-sm sm:text-base font-heading font-extrabold uppercase tracking-wider text-brand-gold mb-5">
                Get In Touch
              </h4>
              <ul className="space-y-4 text-xs sm:text-sm font-body text-brand-cream/85 text-left">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>Call/WhatsApp: <strong className="font-bold text-brand-gold">{PHONE_DISPLAY}</strong></span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>Easy WhatsApp Booking • Walk-Ins Welcome (10AM - 8PM)</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Connect With Us Social Subsection in Footer */}
          <div className="py-8 border-t border-b border-brand-gold/15 flex flex-col md:flex-row justify-between items-center gap-6 mt-4">
            <div className="text-center md:text-left">
              <span className="text-[10px] sm:text-xs font-body font-bold uppercase tracking-[0.2em] text-brand-gold block mb-1">
                Follow Our Beauty Journey
              </span>
              <h4 className="text-lg sm:text-xl font-heading font-bold text-brand-cream">
                Connect With Us
              </h4>
            </div>
            
            <div className="flex flex-wrap justify-center items-center gap-4">
              {/* Phone Icon Link */}
              <a 
                href="tel:+6597505371"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-brand-burgundy/90 to-[#5A2538]/95 backdrop-blur-sm border border-brand-gold/45 text-brand-cream shadow-[0_4px_12px_rgba(140,74,99,0.12)] hover:shadow-[0_0_22px_rgba(212,180,131,0.55)] hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 group"
                aria-label="Call Shalu Herbal"
              >
                <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              </a>

              {/* Instagram Icon Link */}
              <a 
                href="https://instagram.com/shalusweetalwayss"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-brand-burgundy/90 to-[#5A2538]/95 backdrop-blur-sm border border-brand-gold/45 text-brand-cream shadow-[0_4px_12px_rgba(140,74,99,0.12)] hover:shadow-[0_0_22px_rgba(212,180,131,0.55)] hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 group"
                aria-label="Follow Shalu Herbal on Instagram"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="w-5 h-5 group-hover:scale-110 transition-transform duration-300"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

              {/* Facebook Icon Link */}
              <a 
                href="https://facebook.com/shaluusweet"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-brand-burgundy/90 to-[#5A2538]/95 backdrop-blur-sm border border-brand-gold/45 text-brand-cream shadow-[0_4px_12px_rgba(140,74,99,0.12)] hover:shadow-[0_0_22px_rgba(212,180,131,0.55)] hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 group"
                aria-label="Follow Shalu Herbal on Facebook"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="w-5 h-5 group-hover:-rotate-12 transition-transform duration-300"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>

              {/* WhatsApp Icon Link */}
              <a 
                href="https://wa.me/6597505371"
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackWhatsAppClick}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-brand-burgundy/90 to-[#5A2538]/95 backdrop-blur-sm border border-brand-gold/45 text-brand-cream shadow-[0_4px_12px_rgba(140,74,99,0.12)] hover:shadow-[0_0_22px_rgba(212,180,131,0.55)] hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 group"
                aria-label="Chat with Shalu Herbal on WhatsApp"
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              </a>
            </div>
          </div>

          {/* Copyright & Bottom Info */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] sm:text-xs font-body tracking-wider text-brand-cream/60 uppercase">
            <span>© {new Date().getFullYear()} {BRAND_NAME}</span>
            <span className="mt-2 sm:mt-0 text-brand-gold">Singapore Beauty Sanctuary</span>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON (With pulse ring and slide-out hover message) */}
      <div className="fixed bottom-[30px] right-[30px] z-[9999]">
        <a 
          href={getWhatsAppLink("Hello Shalu Herbal, I would like to book a beauty treatment session.")}
          target="_blank" 
          rel="noopener noreferrer"
          onClick={trackWhatsAppClick}
          className="flex items-center gap-2 text-brand-cream p-3.5 btn-luxury-float group animate-pulse-ring"
        >
          <MessageCircle className="w-6 h-6 fill-brand-cream text-[#76334B] group-hover:scale-110 transition-transform duration-300" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-[160px] transition-all duration-500 ease-out inline-block font-body text-[11px] font-bold tracking-widest uppercase whitespace-nowrap">
            Book Appointment
          </span>
        </a>
      </div>

    </div>
  );
}
