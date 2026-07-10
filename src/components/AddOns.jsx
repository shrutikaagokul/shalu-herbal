import { Compass, Flame, Clock, MessageCircle, HelpCircle, Flower2 } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/ads.js';

export default function AddOns({ getWhatsAppLink }) {
  const addOns = [
    {
      name: "Ear Candling",
      price: "$25",
      duration: "30 Mins",
      icon: <Compass className="w-6 h-6 text-brand-burgundy" />,
      description: "A gentle thermal ear therapy using natural beeswax hollow candles to draw out deep ear moisture and release head pressure.",
      message: "Hi Shalu Herbal, I would like to book an Ear Candling session ($25)."
    },
    {
      name: "Hot Oil Treatment",
      price: "$35",
      duration: "30 Mins",
      icon: <Flame className="w-6 h-6 text-brand-burgundy" />,
      description: "Ayurvedic massage using warm, herb-infused coconut oil massaged directly into hair roots to soothe stress and nourish scalp cells.",
      message: "Hi Shalu Herbal, I would like to book a Hot Oil Treatment ($35)."
    },
    {
      name: "Tummy Candling",
      price: "$58",
      duration: "45 Mins",
      icon: <Compass className="w-6 h-6 text-brand-burgundy" />,
      description: "Thermo-auricular tummy clearing combined with a warming abdominal massage to help digest toxins and relieve bloating.",
      message: "Hi Shalu Herbal, I would like to book a Tummy Candling session ($58)."
    }
  ];

  const stories = [
    {
      title: "The Art of Ear Candling",
      content: "Developed over centuries, ear candling uses natural hollow candles wrapped in organic cotton and natural beeswax. When lit, it creates a gentle vacuum effect that draws out deep moisture, eases sinus passages, and relieves inner cranial pressure, leaving a deep sense of clarity."
    },
    {
      title: "Ayurvedic Hot Oil Scalp Therapy",
      content: "Your scalp is home to essential pressure points. Our hot oil therapy infuses warm coconut oil directly into dry roots, paired with a slow, relaxing scalp and shoulder massage. This strengthens hair root structures, conditions the scalp, and calms mental fatigue."
    },
    {
      title: "Abdominal Tummy Candling",
      content: "Tummy candling focuses thermotherapy directly over the abdominal area. This gentle heat combined with specialized circular abdominal massage helps encourage digestive circulation, ease painful bloating, and assist the body's natural toxin elimination channels."
    }
  ];

  const faqs = [
    {
      q: "Are the candling treatments safe?",
      a: "Yes. Our trained therapists use protective guards, high-quality natural beeswax candles, and maintain close contact throughout to ensure a safe, relaxing, and comfortable experience."
    },
    {
      q: "How often should I get a Hot Oil Treatment?",
      a: "We recommend a Hot Oil Treatment every 2 to 3 weeks to maintain optimal hair root nourishment and scalp health, especially if your scalp is naturally dry or tense."
    },
    {
      q: "Can I combine these add-on services?",
      a: "Absolutely. Many clients book the Ear Candling and Tummy Candling together or pair a Hot Oil Treatment with their facial session for a holistic, spa-like experience."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 z-10 relative">

      {/* HERO BANNER */}
      <div className="relative rounded-[32px] overflow-hidden bg-brand-ivory border border-brand-gold/35 p-10 md:p-16 mb-20 text-center max-w-4xl mx-auto">
        <div className="absolute top-[-30%] left-[-10%] w-60 h-60 bg-brand-blush/35 rounded-full blur-3xl pointer-events-none" />

        <div className="w-14 h-14 rounded-full bg-brand-cream border border-brand-gold/30 flex items-center justify-center text-brand-burgundy mx-auto mb-5 shadow-sm">
          <Compass className="w-6 h-6" />
        </div>

        <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.2em] text-brand-burgundy font-black">
          Holistic Spa Enhancements
        </span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading text-brand-burgundy mt-3 mb-5 tracking-tight">
          Wellness Add-On Services
        </h2>
        <div className="w-16 h-[1.5px] bg-brand-gold/60 mx-auto mb-6" />
        <p className="text-base sm:text-lg font-body text-brand-charcoal/80 max-w-2xl mx-auto leading-relaxed">
          Enhance your salon visit with our targeted holistic therapies. Designed to relieve tension, detoxify, and nourish your scalp and body using traditional warm treatments.
        </p>
      </div>

      {/* SERVICE MENU */}
      <div className="max-w-5xl mx-auto mb-24">
        <h3 className="font-heading text-2xl sm:text-3xl text-brand-charcoal mb-10 text-center md:text-left">
          Add-On Treatment Menu
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {addOns.map((service, idx) => (
            <div
              key={idx}
              className="glass-card p-8 rounded-3xl flex flex-col justify-between bg-brand-cream/35 border border-brand-gold/15 h-full text-left"
            >
              <div>
                <div className="flex items-center gap-3 text-brand-burgundy mb-6 pb-4 border-b border-brand-gold/10">
                  <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center border border-brand-gold/20 text-brand-burgundy shadow-sm shrink-0">
                    {service.icon}
                  </div>
                  <h4 className="font-heading text-xl font-bold text-brand-charcoal leading-tight">
                    {service.name}
                  </h4>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-charcoal/60 mb-4">
                  <Clock className="w-4 h-4 text-brand-gold" />
                  <span>{service.duration}</span>
                </div>

                <p className="text-sm font-body text-brand-charcoal/80 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-5 border-t border-brand-gold/10 flex items-center justify-between">
                <span className="text-xl sm:text-2xl font-heading font-black text-brand-burgundy">
                  {service.price}
                </span>
                <a
                  href={getWhatsAppLink(service.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={trackWhatsAppClick}
                  className="px-4 py-2.5 btn-luxury-secondary text-[10px] font-body font-bold uppercase tracking-widest flex items-center justify-center gap-1 group"
                >
                  <span>Book</span>
                  <Flower2 className="w-3 h-3 text-brand-burgundy transform group-hover:rotate-45 group-hover:scale-110 transition-transform duration-300" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* STORYTELLING SECTION */}
      <div className="max-w-4xl mx-auto mb-24 text-left">
        <h3 className="font-heading text-2xl sm:text-3xl text-brand-charcoal mb-10 text-center md:text-left">
          Herbal Treatment Storytelling
        </h3>

        <div className="space-y-10">
          {stories.map((story, idx) => (
            <div
              key={idx}
              className="bg-brand-ivory/60 border border-brand-gold/15 rounded-[28px] p-8 md:p-10 flex flex-col md:flex-row gap-6 md:gap-8 items-start"
            >
              <div className="w-12 h-12 rounded-full bg-brand-cream flex items-center justify-center border border-brand-gold/20 shrink-0 text-brand-burgundy shadow-sm">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading text-xl font-bold text-brand-burgundy mb-3">
                  {story.title}
                </h4>
                <p className="text-sm sm:text-base font-body text-brand-charcoal/85 leading-relaxed">
                  {story.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ SECTION */}
      <div className="max-w-3xl mx-auto mb-24 bg-brand-ivory/60 border border-brand-gold/15 rounded-[32px] p-10 md:p-14 text-left">
        <h3 className="font-heading text-3xl text-brand-charcoal mb-6 text-center">
          Wellness Add-Ons FAQ
        </h3>
        <div className="w-16 h-[1.5px] bg-brand-gold/60 mx-auto mb-10" />

        <div className="space-y-8">
          {faqs.map((faq, idx) => (
            <div key={idx} className="pb-8 border-b border-brand-gold/10 last:border-b-0 last:pb-0 last:mb-0">
              <h4 className="font-heading text-lg sm:text-xl font-bold text-brand-burgundy mb-3 flex items-start gap-2.5">
                <HelpCircle className="w-5 h-5 text-brand-gold shrink-0 mt-1" />
                <span>{faq.q}</span>
              </h4>
              <p className="text-sm sm:text-base font-body text-brand-charcoal/80 leading-relaxed pl-8">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* WHATSAPP BOOKING CTA */}
      <div className="max-w-4xl mx-auto text-center">
        <div className="glass-card p-10 md:p-14 rounded-[32px] border border-brand-gold/30 bg-brand-cream/85">
          <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.2em] text-brand-burgundy font-black mb-3 block">
            Reserve Your Session
          </span>
          <h3 className="text-3xl md:text-4xl font-heading text-brand-burgundy mb-4">
            Book Wellness Add-Ons via WhatsApp
          </h3>
          <p className="text-sm sm:text-base font-body text-brand-charcoal/80 max-w-lg mx-auto leading-relaxed mb-8">
            Ready to enhance your session? Click below to secure your add-on booking slot via WhatsApp.
          </p>
          <a
            href={getWhatsAppLink("Hi Shalu Herbal, I would like to book a Wellness Add-On service.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackWhatsAppClick}
            className="inline-flex items-center gap-2 px-8 py-4.5 btn-luxury-primary text-xs font-bold tracking-widest uppercase group"
          >
            <MessageCircle className="w-4 h-4 fill-brand-cream text-brand-burgundy group-hover:scale-110 transition-transform duration-300" />
            <span>Book Add-On Services (97505371)</span>
          </a>
        </div>
      </div>

    </div>
  );
}
