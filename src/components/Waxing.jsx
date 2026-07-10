import { Droplet, Info, MessageCircle, Sparkles, Smile, Shield, Leaf } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/ads.js';

export default function Waxing({ getWhatsAppLink }) {
  // Waxing services grouped by categories exactly
  const waxingCategories = [
    {
      title: "Face Waxing",
      icon: <Smile className="w-6 h-6 text-brand-burgundy" />,
      description: "Delicate hair removal and skin smoothing for sensitive facial zones.",
      items: [
        { name: "Upper Lip", price: "$8" },
        { name: "Upper Lip & Chin", price: "$15" },
        { name: "Sideburns & Chin", price: "$20" },
        { name: "Full Face", price: "$30" }
      ]
    },
    {
      title: "Arm Waxing",
      icon: <Sparkles className="w-6 h-6 text-brand-burgundy" />,
      description: "Complete lower and upper arm soothing botanical skin clearing.",
      items: [
        { name: "Half Arms", price: "$20" },
        { name: "Full Arms", price: "$30" }
      ]
    },
    {
      title: "Leg Waxing",
      icon: <Droplet className="w-6 h-6 text-brand-burgundy" />,
      description: "Premium leg waxing leaving the skin highly moisturized and smooth.",
      items: [
        { name: "Half Legs", price: "$30" },
        { name: "Full Legs", price: "$50" }
      ]
    },
    {
      title: "Body Waxing",
      icon: <Shield className="w-6 h-6 text-brand-burgundy" />,
      description: "Hygienic, comfortable, and private waxing sessions using natural wax.",
      items: [
        { name: "Under Arms", price: "$15" },
        { name: "Bikini", price: "$50" },
        { name: "Brazilian", price: "$55" }
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 z-10 relative">
      
      {/* HERO BANNER */}
      <div className="relative rounded-[32px] overflow-hidden bg-brand-ivory border border-brand-gold/35 p-10 md:p-16 mb-20 text-center max-w-4xl mx-auto">
        <div className="absolute top-[-30%] left-[-10%] w-60 h-60 bg-brand-blush/35 rounded-full blur-3xl pointer-events-none" />
        
        <div className="w-14 h-14 rounded-full bg-brand-cream border border-brand-gold/30 flex items-center justify-center text-brand-burgundy mx-auto mb-5 shadow-sm">
          <Droplet className="w-6 h-6" />
        </div>
        
        <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.2em] text-brand-burgundy font-black">
          Sleek Skin Therapy
        </span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading text-brand-burgundy mt-3 mb-5 tracking-tight">
          Botanical Waxing Services
        </h2>
        <div className="w-16 h-[1.5px] bg-brand-gold/60 mx-auto mb-6" />
        <p className="text-base sm:text-lg font-body text-brand-charcoal/80 max-w-2xl mx-auto leading-relaxed">
          Experience long-lasting smoothness with our premium, skin-sensitive botanical wax treatments. We minimize discomfort and nourish your skin barrier.
        </p>
      </div>

      {/* REDESIGNED GROUPED CATEGORY WAXING LIST */}
      <div className="max-w-5xl mx-auto mb-24 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {waxingCategories.map((category, idx) => (
          <div 
            key={idx} 
            className="glass-card p-8 rounded-[32px] bg-brand-cream/40 border border-brand-gold/25 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3.5 border-b border-brand-gold/15 pb-4 mb-6 text-left">
                <div className="w-11 h-11 rounded-full bg-brand-cream flex items-center justify-center border border-brand-gold/25 shadow-sm">
                  {category.icon}
                </div>
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-brand-charcoal leading-tight">
                    {category.title}
                  </h3>
                  <span className="text-[10px] sm:text-xs font-body text-brand-charcoal/60 block mt-0.5">
                    {category.description}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {category.items.map((item, itemIdx) => (
                  <div 
                    key={itemIdx} 
                    className="flex justify-between items-center py-2 text-sm sm:text-base font-body border-b border-brand-gold/10 last:border-b-0 last:pb-0"
                  >
                    <span className="font-heading font-bold text-brand-charcoal text-left">
                      {item.name}
                    </span>
                    <div className="flex items-center gap-4">
                      <span className="font-heading font-extrabold text-brand-burgundy shrink-0">
                        {item.price}
                      </span>
                      <a 
                        href={getWhatsAppLink(`Hi Shalu Herbal, I would like to book a Waxing session: ${item.name} (${item.price}).`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={trackWhatsAppClick}
                        className="px-3.5 py-1.5 btn-luxury-secondary text-[9px] font-body font-bold uppercase tracking-widest flex items-center justify-center gap-1 group"
                      >
                        <span>Book</span>
                        <Leaf className="w-2.5 h-2.5 text-brand-burgundy transform group-hover:rotate-[15deg] group-hover:scale-110 transition-transform duration-300" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PREPARATION AND AFTERCARE SECTION */}
      <div className="max-w-4xl mx-auto mb-24 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Preparation */}
        <div className="bg-brand-ivory/60 border border-brand-gold/15 rounded-[28px] p-8 sm:p-10 text-left">
          <div className="flex items-center gap-2.5 text-brand-burgundy mb-5 pb-3 border-b border-brand-gold/10">
            <Info className="w-5 h-5" />
            <h4 className="font-heading text-lg sm:text-xl font-bold">Waxing Preparation</h4>
          </div>
          <ul className="space-y-4 text-xs sm:text-sm font-body text-brand-charcoal/90 leading-relaxed list-disc list-inside">
            <li>Ensure hair length is at least 1/4 inch (about 6mm) for clean removal.</li>
            <li>Exfoliate the area gently 24-48 hours before your booking.</li>
            <li>Avoid sunbeds or direct sunburn on the skin prior to session.</li>
            <li>Do not apply heavy body lotions or oils on the day of treatment.</li>
          </ul>
        </div>

        {/* Aftercare */}
        <div className="bg-brand-ivory/60 border border-brand-gold/15 rounded-[28px] p-8 sm:p-10 text-left">
          <div className="flex items-center gap-2.5 text-brand-burgundy mb-5 pb-3 border-b border-brand-gold/10">
            <Info className="w-5 h-5" />
            <h4 className="font-heading text-lg sm:text-xl font-bold">Waxing Aftercare</h4>
          </div>
          <ul className="space-y-4 text-xs sm:text-sm font-body text-brand-charcoal/90 leading-relaxed list-disc list-inside">
            <li>Wear loose-fitting, soft cotton clothing immediately after waxing.</li>
            <li>Apply organic aloe vera or chamomile gel to soothe any minor redness.</li>
            <li>Avoid hot showers, steam baths, saunas, and swimming pools for 24 hours.</li>
            <li>Avoid friction, tight rubbing, or heavy workouts for at least 24 hours.</li>
          </ul>
        </div>

      </div>

      {/* WHATSAPP BOOKING CTA */}
      <div className="max-w-4xl mx-auto text-center">
        <div className="glass-card p-10 md:p-14 rounded-[32px] border border-brand-gold/30 bg-brand-cream/85">
          <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.2em] text-brand-burgundy font-black mb-3 block">
            Reserve Your Session
          </span>
          <h3 className="text-3xl md:text-4xl font-heading text-brand-burgundy mb-4">
            Book Waxing via WhatsApp
          </h3>
          <p className="text-sm sm:text-base font-body text-brand-charcoal/80 max-w-lg mx-auto leading-relaxed mb-8">
            Simply click below to message our boutique team on WhatsApp and select your preferred timeslot.
          </p>
          <a 
            href={getWhatsAppLink("Hi Shalu Herbal, I would like to book a Waxing session.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackWhatsAppClick}
            className="inline-flex items-center gap-2 px-8 py-4.5 btn-luxury-primary text-xs font-bold tracking-widest uppercase group"
          >
            <MessageCircle className="w-4 h-4 fill-brand-cream text-brand-burgundy group-hover:scale-110 transition-transform duration-300" />
            <span>Book Waxing (97505371)</span>
          </a>
        </div>
      </div>

    </div>
  );
}
