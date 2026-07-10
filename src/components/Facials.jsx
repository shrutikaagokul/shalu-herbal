import { Flower2, Check, MessageCircle, Star, Clock, Sparkles } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/ads.js';

export default function Facials({ getWhatsAppLink }) {
  // Facials grouped by category exactly
  const facialCategories = [
    {
      title: "Essential Facials",
      description: "Fundamental herbal skin preparation, balancing care, and natural cleansing.",
      items: [
        { name: "Cleansing Facial", price: "$28", duration: "45 Mins", description: "Bespoke clean-up designed to clear superficial skin impurities." },
        { name: "Student Facial", price: "$35", duration: "45 Mins", description: "Gentle formulation balancing youthful, acne-prone skin." },
        { name: "Normal Facial", price: "$35", duration: "60 Mins", description: "Essential herbal hydration and massage for daily glow." }
      ]
    },
    {
      title: "Glow & Brightening Facials",
      description: "Premium formulations using gold dust, kesar, and active herbal elements.",
      items: [
        { name: "Golden Facial", price: "$50", duration: "60 Mins", description: "Gold-dust paste massage for anti-aging restoration." },
        { name: "Golden Glow Facial", price: "$95", duration: "75 Mins", description: "High-end luxury glow facial for deep hydration and radiance.", premium: true },
        { name: "Gold Kesar Facial", price: "$100", duration: "90 Mins", description: "Precious gold and saffron extract infusion for absolute luminosity.", premium: true },
        { name: "Ozone Gold Facial", price: "$95", duration: "75 Mins", description: "Clarifying ozone-infusion and gold cell nourishment." }
      ]
    },
    {
      title: "Advanced Facials",
      description: "Targeted botanical masks and modern skin hydration therapies.",
      items: [
        { name: "Korean Facial", price: "$75", duration: "75 Mins", description: "Glass-skin hydration treatment using advanced botanicals." },
        { name: "Rice Facial", price: "$60", duration: "60 Mins", description: "Traditional brightening and natural smoothing formulation." },
        { name: "Oxy Facial", price: "$60", duration: "60 Mins", description: "Oxygenation treatment refreshing dull, fatigued cells." },
        { name: "Turmeric Facial", price: "$80", duration: "75 Mins", description: "Ayurvedic antibacterial turmeric paste to clear blemishes." },
        { name: "Skin Illumination Facial", price: "$100", duration: "90 Mins", description: "Deep botanical brightening pack to reduce dullness." },
        { name: "Diamond Facial", price: "$100", duration: "90 Mins", description: "Luxury crystal-dust exfoliation and firming therapy." },
        { name: "Anti-Tan Facial", price: "$95", duration: "75 Mins", description: "Specially formulated pack to soothe sun damage and hyperpigmentation." },
        { name: "Kumkumadhi Facial", price: "$98", duration: "90 Mins", description: "Traditional luxury saffron oil treatment to regenerate skin cells.", premium: true }
      ]
    },
    {
      title: "Special Occasion Facials",
      description: "Our absolute most premium, comprehensive treatments for ultimate skin glow.",
      items: [
        { name: "Bridal Facial", price: "$150", duration: "105 Mins", description: "The ultimate luxury facial package for special occasions, giving absolute radiance.", premium: true }
      ]
    }
  ];

  const benefits = [
    "Deep Pore Cleansing: Effectively draws out embedded toxins, dirt, and excess sebum.",
    "Ayurvedic Herbal Therapy: Formulated with organic botanical extracts to safeguard sensitive skin.",
    "Cellular Rejuvenation: Gentle facial massage points boost circulation and lymphatic flow.",
    "Intense Natural Hydration: Restores the skin's moisture barrier, reducing dry lines.",
    "Complexion Brightening: Mild, natural exfoliation smooths texture and lifts dullness."
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 z-10 relative">
      
      {/* HERO BANNER */}
      <div className="relative rounded-[32px] overflow-hidden bg-brand-ivory border border-brand-gold/35 p-10 md:p-16 mb-20 text-center max-w-4xl mx-auto">
        <div className="absolute top-[-30%] left-[-10%] w-60 h-60 bg-brand-blush/35 rounded-full blur-3xl pointer-events-none" />
        
        <div className="w-14 h-14 rounded-full bg-brand-cream border border-brand-gold/30 flex items-center justify-center text-brand-burgundy mx-auto mb-5 shadow-sm">
          <Flower2 className="w-6 h-6" />
        </div>
        
        <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.2em] text-brand-burgundy font-black">
          Skin Rejuvenation Sanctuary
        </span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading text-brand-burgundy mt-3 mb-5 tracking-tight">
          Botanical Facial Treatments
        </h2>
        <div className="w-16 h-[1.5px] bg-brand-gold/60 mx-auto mb-6" />
        <p className="text-base sm:text-lg font-body text-brand-charcoal/85 max-w-2xl mx-auto leading-relaxed">
          Nourish your skin with our premium facials. We use natural recipes, Ayurvedic saffron oils, gold dust, and organic powders to deeply moisturize and refresh your skin.
        </p>
      </div>

      {/* SPA STYLE GROUPED CATALOG */}
      <div className="max-w-5xl mx-auto mb-24 space-y-16">
        {facialCategories.map((category, idx) => (
          <div key={idx} className="text-left">
            <div className="mb-8 border-b border-brand-gold/25 pb-4">
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-burgundy tracking-tight mb-1">
                {category.title}
              </h3>
              <p className="text-xs sm:text-sm font-body text-brand-charcoal/70 italic">
                {category.description}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {category.items.map((item, itemIdx) => (
                <div 
                  key={itemIdx} 
                  className={`glass-card p-8 rounded-3xl flex flex-col justify-between h-full transition-all duration-500 border ${
                    item.premium 
                      ? 'border-brand-gold bg-brand-cream/65 shadow-md relative overflow-hidden' 
                      : 'border-brand-gold/20 bg-brand-cream/35'
                  }`}
                >
                  {item.premium && (
                    <div className="absolute top-4 right-4 flex items-center gap-1 bg-brand-blush/60 text-brand-burgundy px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase border border-brand-gold/30">
                      <Star className="w-2.5 h-2.5 fill-brand-gold text-brand-gold" />
                      Featured
                    </div>
                  )}

                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-heading text-xl sm:text-2xl font-extrabold text-brand-charcoal pr-8 leading-tight">
                        {item.name}
                      </h4>
                      <span className="text-xl sm:text-2xl font-heading font-black text-brand-burgundy shrink-0">
                        {item.price}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-charcoal/65 mb-4">
                      <Clock className="w-4 h-4 text-brand-gold" />
                      <span>{item.duration}</span>
                    </div>

                    <p className="text-sm sm:text-base font-body text-brand-charcoal/85 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-brand-gold/10 flex items-center justify-between">
                    <span className="text-xs font-body tracking-wider text-brand-charcoal/60 uppercase">
                      Easy WhatsApp Booking • Walk-Ins Welcome
                    </span>
                    <a 
                      href={getWhatsAppLink(`Hi Shalu Herbal, I would like to book a Facial session: ${item.name} (${item.price}).`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={trackWhatsAppClick}
                      className="px-5 py-2.5 btn-luxury-secondary text-[10px] font-body font-bold uppercase tracking-widest flex items-center justify-center gap-1 group"
                    >
                      <span>Book Now</span>
                      <Sparkles className="w-3 h-3 text-brand-burgundy transform group-hover:rotate-45 group-hover:scale-115 transition-all duration-300" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* TREATMENT BENEFITS */}
      <div className="max-w-3xl mx-auto mb-24 bg-brand-ivory/60 border border-brand-gold/15 rounded-[32px] p-10 md:p-14">
        <h3 className="font-heading text-3xl text-brand-charcoal mb-6 text-center">
          The Wellness Benefits of Herbal Facials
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
            Book Facials via WhatsApp
          </h3>
          <p className="text-sm sm:text-base font-body text-brand-charcoal/80 max-w-lg mx-auto leading-relaxed mb-8">
            Simply click below to chat with our boutique team and schedule your customized facial appointment.
          </p>
          <a 
            href={getWhatsAppLink("Hi Shalu Herbal, I would like to book a Facial session.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackWhatsAppClick}
            className="inline-flex items-center gap-2 px-8 py-4.5 btn-luxury-primary text-xs font-bold tracking-widest uppercase group"
          >
            <MessageCircle className="w-4 h-4 fill-brand-cream text-brand-burgundy group-hover:scale-110 transition-transform duration-300" />
            <span>Book Facials (97505371)</span>
          </a>
        </div>
      </div>

    </div>
  );
}
