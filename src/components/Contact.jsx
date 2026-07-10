import { MapPin, Phone, Shield, Clock, MessageCircle, Map } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/ads.js';

export default function Contact({ getWhatsAppLink }) {
  const hours = [
    { day: "Monday - Sunday", time: "10:00 AM - 8:00 PM" },
    { day: "Booking Policy", time: "Easy WhatsApp Booking • Walk-Ins Welcome" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 z-10 relative">
      
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.25em] text-brand-burgundy font-black">Visit Us</span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading text-brand-burgundy mt-3 mb-5 tracking-tight">Connect With Our Studio</h2>
        <div className="w-16 h-[1.5px] bg-brand-gold/60 mx-auto mb-6" />
        <p className="text-base sm:text-lg font-body text-brand-charcoal/80 leading-relaxed">
          Book your wellness experience or reach out with any treatment questions. We are situated in Choa Chu Kang; appointments can be conveniently scheduled via WhatsApp or phone, and walk-ins are always welcome.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto mb-20">
        
        {/* Contact details & Hours card */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Main Contact Card */}
          <div className="glass-card p-8 sm:p-10 rounded-[32px] text-left border border-brand-gold/25 bg-brand-cream/40 flex-1">
            <h3 className="font-heading text-2xl font-bold text-brand-burgundy mb-8 pb-4 border-b border-brand-gold/15">
              Contact Information
            </h3>
            
            <ul className="space-y-6 text-sm sm:text-base font-body text-brand-charcoal/85">
              <li className="flex items-start gap-3.5">
                <MapPin className="w-6 h-6 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold text-brand-charcoal text-base block mb-1.5">Our Address</strong>
                  <span className="leading-relaxed text-sm sm:text-base">
                    Block 253 Choa Chu Kang Avenue 1<br />
                    #B1-14<br />
                    Singapore 680253<br />
                    <span className="text-xs sm:text-sm text-brand-burgundy italic font-semibold block mt-1">
                      (Opposite Prime Mart, inside Ageless Salon)
                    </span>
                  </span>
                </div>
              </li>
              
              <li className="flex items-start gap-3.5">
                <Phone className="w-6 h-6 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold text-brand-charcoal text-base block mb-1.5">WhatsApp / Phone</strong>
                  <span className="text-sm sm:text-base font-bold text-brand-burgundy">97505371</span>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <Shield className="w-6 h-6 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold text-brand-charcoal text-base block mb-1.5">Company UEN</strong>
                  <span className="text-sm sm:text-base font-bold">202553432E</span>
                  <span className="text-xs text-brand-charcoal/70 block mt-1 leading-relaxed">
                    Shalu Herbal Beauty Services Pte. Ltd.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Business Hours Card */}
          <div className="glass-card p-8 sm:p-10 rounded-[32px] text-left border border-brand-gold/25 bg-brand-cream/40">
            <h3 className="font-heading text-xl font-bold text-brand-burgundy mb-6 pb-3 border-b border-brand-gold/15 flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-brand-gold" />
              Opening Hours
            </h3>
            <ul className="space-y-4 text-sm sm:text-base font-body">
              {hours.map((h, idx) => (
                <li key={idx} className="flex justify-between items-center">
                  <span className="text-brand-charcoal/80">{h.day}</span>
                  <span className="font-bold text-brand-burgundy">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Google Maps Placeholder */}
        <div className="lg:col-span-7">
          <div className="glass-card rounded-[32px] overflow-hidden border border-brand-gold/25 bg-brand-cream/40 h-full p-8 sm:p-10 flex flex-col justify-between text-left">
            <div>
              <div className="flex items-center gap-2.5 text-brand-burgundy mb-5 pb-3 border-b border-brand-gold/15">
                <Map className="w-5 h-5 text-brand-gold" />
                <h3 className="font-heading text-2xl font-bold">Studio Location Map</h3>
              </div>
              <p className="text-sm sm:text-base font-body text-brand-charcoal/80 leading-relaxed mb-6">
                We are situated at Block 253 Choa Chu Kang Avenue 1, inside Ageless Salon, directly opposite Prime Mart. Easy to access from CCK Market.
              </p>
            </div>
            
            <div className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl border border-brand-gold/25 bg-brand-ivory flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#8c4a63_1.5px,transparent_1.5px)] [background-size:16px_16px] pointer-events-none" />
              
              <div className="relative z-10 w-12 h-12 rounded-full bg-brand-burgundy border-2 border-brand-gold flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform duration-300">
                <MapPin className="w-6 h-6 text-brand-gold" />
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-brand-gold border border-brand-burgundy animate-ping" />
              </div>
              
              <div className="mt-4 text-center z-10">
                <span className="text-sm sm:text-base font-body font-bold uppercase tracking-widest text-brand-burgundy block">
                  Block 253 Choa Chu Kang Ave 1
                </span>
                <span className="text-xs sm:text-sm font-body text-brand-charcoal/70 block mt-1">
                  #B1-14 Singapore 680253
                </span>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-brand-gold/10 text-right">
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Block 253 Choa Chu Kang Avenue 1, Singapore 680253")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 btn-luxury-secondary text-xs font-bold tracking-widest uppercase inline-flex items-center gap-1.5 group"
              >
                <span>Open in Google Maps</span>
                <MapPin className="w-3.5 h-3.5 text-brand-burgundy transform group-hover:scale-110 transition-transform duration-300" />
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* WHATSAPP CTA BANNER */}
      <div className="max-w-4xl mx-auto text-center">
        <div className="glass-card p-10 md:p-16 rounded-[40px] border border-brand-gold/30 bg-brand-cream/95 shadow-glass">
          <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.25em] text-brand-burgundy font-black mb-3 block">
            Immediate Booking Chat
          </span>
          <h3 className="text-3xl md:text-5xl font-heading text-brand-burgundy tracking-tight mb-5">
            Book via WhatsApp (97505371)
          </h3>
          <p className="text-sm sm:text-base font-body text-brand-charcoal/80 max-w-xl mx-auto leading-relaxed mb-8">
            Click below to establish a direct chat session. Let us know your preferred treatment and date to instantly lock in your appointment.
          </p>
          <a 
            href={getWhatsAppLink("Hi Shalu Herbal, I would like to book a salon appointment.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackWhatsAppClick}
            className="inline-flex items-center gap-2 px-8 py-4.5 btn-luxury-primary text-xs font-bold tracking-widest uppercase group"
          >
            <MessageCircle className="w-4 h-4 fill-brand-cream text-brand-burgundy group-hover:scale-110 transition-transform duration-300" />
            <span>Send WhatsApp Message</span>
          </a>
        </div>
      </div>

      {/* SOCIALS & COMMUNICATION SECTION (CONNECT WITH US) */}
      <div className="max-w-4xl mx-auto text-center mt-20">
        <h4 className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.25em] text-brand-burgundy font-black">
          Follow Our Beauty Journey
        </h4>
        <div className="w-20 h-[1.5px] bg-brand-gold/60 mx-auto mt-3 mb-8" />
        
        <h3 className="text-2xl sm:text-3xl font-heading text-brand-burgundy mb-6 tracking-tight">
          Connect With Us
        </h3>
        
        <div className="flex flex-wrap justify-center items-center gap-5 sm:gap-6">
          {/* Phone Icon Link */}
          <a 
            href="tel:+6597505371"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-brand-burgundy/90 to-[#5A2538]/95 backdrop-blur-sm border border-brand-gold/45 text-brand-cream shadow-[0_4px_12px_rgba(140,74,99,0.12)] hover:shadow-[0_0_22px_rgba(212,180,131,0.55)] hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 group"
            aria-label="Call Shalu Herbal"
          >
            <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
          </a>

          {/* Instagram Icon Link */}
          <a 
            href="https://instagram.com/shalusweetalwayss"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-brand-burgundy/90 to-[#5A2538]/95 backdrop-blur-sm border border-brand-gold/45 text-brand-cream shadow-[0_4px_12px_rgba(140,74,99,0.12)] hover:shadow-[0_0_22px_rgba(212,180,131,0.55)] hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 group"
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
            className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-brand-burgundy/90 to-[#5A2538]/95 backdrop-blur-sm border border-brand-gold/45 text-brand-cream shadow-[0_4px_12px_rgba(140,74,99,0.12)] hover:shadow-[0_0_22px_rgba(212,180,131,0.55)] hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 group"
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
            className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-brand-burgundy/90 to-[#5A2538]/95 backdrop-blur-sm border border-brand-gold/45 text-brand-cream shadow-[0_4px_12px_rgba(140,74,99,0.12)] hover:shadow-[0_0_22px_rgba(212,180,131,0.55)] hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 group"
            aria-label="Chat with Shalu Herbal on WhatsApp"
          >
            <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
          </a>
        </div>
      </div>

    </div>
  );
}
