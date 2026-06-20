import React from 'react';
import { Camera, Flower2 } from 'lucide-react';

export default function Gallery() {
  const items = [
    {
      title: "Salon Interior",
      description: "Our calm, light cream and gold-accented wellness studio in Choa Chu Kang.",
      aspect: "aspect-[4/5]",
      img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Threading Artistry",
      description: "Precise eyebrow contour shaping utilizing organic cotton thread.",
      aspect: "aspect-square",
      img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Facial Sanctuary",
      description: "Organic turmeric, kesar, and gold dust masks applied for radiant skin renewal.",
      aspect: "aspect-[3/4]",
      img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Waxing Care",
      description: "Clean, hygienic botanical waxing utilizing soothing aloe extracts.",
      aspect: "aspect-[4/3]",
      img: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Hot Oil Head Massage",
      description: "Nourishing warm oil massage targeting cranial pressure points.",
      aspect: "aspect-[3/4]",
      img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Ear Candling Session",
      description: "Relaxing beeswax thermal therapy relieving sinus and head pressure.",
      aspect: "aspect-square",
      img: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 z-10 relative">
      
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.25em] text-brand-burgundy font-black">Visual Experience</span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading text-brand-burgundy mt-3 mb-5 tracking-tight">Boutique Gallery</h2>
        <div className="w-16 h-[1.5px] bg-brand-gold/60 mx-auto mb-6" />
        <p className="text-base sm:text-lg font-body text-brand-charcoal/80 leading-relaxed">
          Take a look inside our peaceful salon space and see the visual results of our natural, holistic treatments.
        </p>
      </div>

      {/* CSS-Only Masonry Grid with Realistic Spa Visuals */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8 max-w-5xl mx-auto">
        {items.map((item, idx) => (
          <div 
            key={idx}
            className={`break-inside-avoid glass-card rounded-[32px] overflow-hidden border border-brand-gold/25 relative flex flex-col justify-end group shadow-glass hover:shadow-glass-hover transition-all duration-500 ${item.aspect}`}
          >
            {/* Visual Spa Image */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transform scale-102 group-hover:scale-108 transition-all duration-[800ms]" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/85 via-brand-charcoal/20 to-transparent opacity-80" />
            </div>

            {/* Top Indicator */}
            <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-10 pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-brand-cream/80 backdrop-blur-md text-brand-burgundy text-[9px] font-body font-bold uppercase tracking-widest border border-brand-gold/20">
                Studio View
              </span>
              <div className="w-8 h-8 rounded-full bg-brand-cream/80 backdrop-blur-md flex items-center justify-center text-brand-gold">
                <Camera className="w-4 h-4" />
              </div>
            </div>

            {/* Bottom details - Sized larger with frosted glass background */}
            <div className="m-5 p-6 rounded-2xl bg-brand-cream/85 backdrop-blur-md border border-brand-gold/25 z-10 text-left transition-all duration-300 group-hover:bg-brand-cream">
              <h4 className="font-heading text-lg sm:text-xl font-bold text-brand-charcoal mb-1.5 flex items-center gap-2">
                <Flower2 className="w-4 h-4 text-brand-burgundy" />
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm font-body text-brand-charcoal/90 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
