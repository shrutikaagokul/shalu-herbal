import React from 'react';
import { 
  Scissors, 
  Droplet, 
  Flower2, 
  Flame, 
  Compass, 
  ChevronRight 
} from 'lucide-react';

export default function ServicesOverview() {
  const categories = [
    {
      title: "Threading",
      icon: <Scissors className="w-6 h-6" />,
      description: "Precise organic cotton thread shaping for clean facial contours. High accuracy and zero skin-barrier peeling.",
      link: "#/threading",
      tagline: "Natural Brow & Face Shaping"
    },
    {
      title: "Waxing",
      icon: <Droplet className="w-6 h-6" />,
      description: "Luxury hair removal treatments for smooth, silky skin. Using delicate botanical formulations for maximum comfort.",
      link: "#/waxing",
      tagline: "Sleek & Soft Skin Care"
    },
    {
      title: "Facials",
      icon: <Flower2 className="w-6 h-6" />,
      description: "Bespoke facial treatments utilizing natural recipes, gold dust, and Ayurvedic infusions to restore cellular hydration.",
      link: "#/facials",
      tagline: "Premium Skin Radiance"
    },
    {
      title: "Ear Candling",
      icon: <Compass className="w-6 h-6" />,
      description: "Thermo-auricular therapy using hollow beeswax candles to gently ease sinus pressure and draw out inner ear moisture.",
      link: "#/add-ons",
      tagline: "Cranial Pressure Relief"
    },
    {
      title: "Hot Oil Treatment",
      icon: <Flame className="w-6 h-6" />,
      description: "Traditional scalp stimulation using warm, herb-infused coconut oil massaged into hair roots for thickness and luster.",
      link: "#/add-ons",
      tagline: "Ayurvedic Scalp Therapy"
    },
    {
      title: "Tummy Candling",
      icon: <Compass className="w-6 h-6" />,
      description: "Gentle abdominal thermal-therapy and massage to ease bloating, release stress, and encourage toxic elimination.",
      link: "#/add-ons",
      tagline: "Digestive Wellness & Detox"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 z-10 relative">
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.25em] text-brand-burgundy font-black">Bespoke Treatments</span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading text-brand-burgundy mt-3 mb-5 tracking-tight">Our Services Overview</h2>
        <div className="w-16 h-[1.5px] bg-brand-gold/60 mx-auto mb-6" />
        <p className="text-base sm:text-lg font-body text-brand-charcoal/80 leading-relaxed">
          Explore our select list of natural wellness and beauty services. Each treatment uses original methods and natural botanical compounds.
        </p>
      </div>

      {/* Grid of categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat, idx) => (
          <div 
            key={idx} 
            className="glass-card p-8 rounded-[28px] flex flex-col justify-between h-full bg-brand-cream/40 border border-brand-gold/20"
          >
            <div>
              <div className="flex items-center gap-3.5 text-brand-burgundy mb-5 pb-4 border-b border-brand-gold/15">
                <div className="w-12 h-12 rounded-full bg-brand-cream flex items-center justify-center border border-brand-gold/25 shadow-sm text-brand-burgundy shrink-0">
                  {cat.icon}
                </div>
                <div className="text-left">
                  <span className="text-[10px] sm:text-xs font-body font-bold uppercase tracking-wider text-brand-burgundy block mb-0.5">
                    {cat.tagline}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-brand-burgundy leading-tight">
                    {cat.title}
                  </h3>
                </div>
              </div>
              
              <p className="text-sm sm:text-base font-body text-brand-charcoal/85 leading-relaxed mb-6 text-left">
                {cat.description}
              </p>
            </div>

            <div className="pt-4 border-t border-brand-gold/10 text-left">
              <a 
                href={cat.link}
                className="px-5 py-2.5 btn-luxury-secondary text-xs font-body font-bold uppercase tracking-widest inline-flex items-center gap-1 group"
              >
                <span>View Category Menu</span>
                <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform duration-300" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
