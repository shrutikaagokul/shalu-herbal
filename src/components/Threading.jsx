import { Scissors, Check, MessageCircle, Leaf } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/ads.js';

export default function Threading({ getWhatsAppLink }) {
  const threadingServices = [
    { name: "Eyebrows", price: "$7", description: "Natural, precise brow shaping using organic cotton thread." },
    { name: "Eyebrows / Upper Lip", price: "$10", description: "Clean facial hair removal and brow sculpting." },
    { name: "Eyebrows / Upper Lip / Forehead", price: "$15", description: "Comprehensive upper-face contour clearing." },
    { name: "Full Face", price: "$20", description: "Complete facial threading including cheeks, chin, and sideburns." }
  ];

  const benefits = [
    "100% Natural & Chemical-Free: No dyes, wax, or artificial compounds touch your face.",
    "Gentle on Sensitive Skin: Does not peel or pull the delicate skin barrier.",
    "High Precision Sculpting: Grabs single hair follicles from the root for a clean arch.",
    "Mild Exfoliation: Lifts dead skin cells along the brow line, giving a bright glow.",
    "Slow Regrowth: Hair grows back finer and softer over 3 to 4 weeks."
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 z-10 relative">
      
      {/* ELEGANT HERO BANNER */}
      <div className="relative rounded-[32px] overflow-hidden bg-brand-ivory border border-brand-gold/35 p-10 md:p-16 mb-20 text-center max-w-4xl mx-auto">
        <div className="absolute top-[-30%] left-[-10%] w-60 h-60 bg-brand-blush/35 rounded-full blur-3xl pointer-events-none" />
        
        <div className="w-14 h-14 rounded-full bg-brand-cream border border-brand-gold/30 flex items-center justify-center text-brand-burgundy mx-auto mb-5 shadow-sm">
          <Scissors className="w-6 h-6" />
        </div>
        
        <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.2em] text-brand-burgundy font-black">
          Boutique Facial Artistry
        </span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading text-brand-burgundy mt-3 mb-5 tracking-tight">
          Bespoke Threading Services
        </h2>
        <div className="w-16 h-[1.5px] bg-brand-gold/60 mx-auto mb-6" />
        <p className="text-base sm:text-lg font-body text-brand-charcoal/80 max-w-2xl mx-auto leading-relaxed">
          Experience precision grooming with organic cotton thread. We sculpt and clean your brows without pulling, peeling, or irritating your delicate skin.
        </p>
      </div>

      {/* SERVICE CARDS GRID */}
      <div className="max-w-4xl mx-auto mb-24">
        <h3 className="font-heading text-2xl sm:text-3xl text-brand-charcoal mb-10 text-center md:text-left">
          Threading Treatment Menu
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {threadingServices.map((service, idx) => (
            <div 
              key={idx} 
              className="glass-card p-8 rounded-3xl flex justify-between items-center bg-brand-cream/40 border border-brand-gold/15"
            >
              <div className="text-left pr-4">
                <h4 className="font-heading text-xl sm:text-2xl font-bold text-brand-charcoal mb-2 leading-tight">
                  {service.name}
                </h4>
                <p className="text-sm font-body text-brand-charcoal/80 leading-relaxed">
                  {service.description}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-2xl font-heading font-black text-brand-burgundy block mb-3">
                  {service.price}
                </span>
                <a 
                  href={getWhatsAppLink(`Hi Shalu Herbal, I would like to book a Threading session: ${service.name} (${service.price}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={trackWhatsAppClick}
                  className="px-5 py-2.5 btn-luxury-secondary text-[10px] font-body font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 group"
                >
                  <span>Book</span>
                  <Leaf className="w-3 h-3 text-brand-burgundy transform group-hover:rotate-[15deg] group-hover:scale-110 transition-transform duration-300" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BENEFITS SECTION */}
      <div className="max-w-3xl mx-auto mb-24 bg-brand-ivory/60 border border-brand-gold/15 rounded-[32px] p-10 md:p-14">
        <h3 className="font-heading text-3xl text-brand-charcoal mb-6 text-center">
          The Wellness Benefits of Threading
        </h3>
        <div className="w-16 h-[1.5px] bg-brand-gold/60 mx-auto mb-10" />
        
        <ul className="space-y-5 text-left">
          {benefits.map((benefit, idx) => (
            <li key={idx} className="flex items-start gap-4 text-base font-body text-brand-charcoal/95 leading-relaxed">
              <span className="w-6 h-6 rounded-full bg-brand-cream border border-brand-gold/30 flex items-center justify-center text-brand-burgundy shrink-0 mt-0.5 shadow-sm">
                <Check className="w-3.5 h-3.5" />
              </span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* WHATSAPP BOOKING CTA */}
      <div className="max-w-4xl mx-auto text-center">
        <div className="glass-card p-10 md:p-14 rounded-[32px] border border-brand-gold/30 bg-brand-cream/85">
          <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.2em] text-brand-burgundy font-black mb-3 block">
            Reserve Your Session
          </span>
          <h3 className="text-3xl md:text-4xl font-heading text-brand-burgundy mb-4">
            Book Threading via WhatsApp
          </h3>
          <p className="text-sm sm:text-base font-body text-brand-charcoal/80 max-w-lg mx-auto leading-relaxed mb-8">
            Simply click below to chat with our boutique team and schedule your threading booking in seconds.
          </p>
          <a 
            href={getWhatsAppLink("Hi Shalu Herbal, I would like to book a Threading session.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackWhatsAppClick}
            className="inline-flex items-center gap-2 px-8 py-4.5 btn-luxury-primary text-xs font-bold tracking-widest uppercase group"
          >
            <MessageCircle className="w-4 h-4 fill-brand-cream text-brand-burgundy group-hover:scale-110 transition-transform duration-300" />
            <span>Book Threading (97505371)</span>
          </a>
        </div>
      </div>

    </div>
  );
}
