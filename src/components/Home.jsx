import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  MessageCircle, 
  Clock, 
  Flower2, 
  Heart, 
  Shield,
  ArrowRight,
  Sparkle,
  Leaf,
  Sun,
  Droplet,
  Award,
  Users,
  Compass as CompassIcon
} from 'lucide-react';
import heroImg from '../assets/herbal_spa_hero.jpg';
import waxingImg from '../assets/waxing_hero.jpg';
import threadingImg from '../assets/threading_hero.jpg';
import { trackWhatsAppClick } from '../utils/ads.js';

// Custom Count Up Component for Statistics
const CountUp = ({ end, suffix = "", duration = 1500 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const endValue = parseInt(end.replace(/\D/g, ''));
    
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * endValue));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
};

export default function Home({ getWhatsAppLink }) {
  const [finderConcern, setFinderConcern] = useState(null);

  // 5 Experience Options with beautiful icons and details
  const experiences = [
    {
      id: "glow",
      title: "Skin Glow",
      emoji: "✨",
      icon: <Sparkle className="w-6 h-6 text-brand-gold" />,
      desc: "Hydrate, renew, and brighten dull skin for a natural glass-skin finish.",
      recommendations: [
        { name: "Korean Facial", price: "$75", link: "#/facials" },
        { name: "Rice Facial", price: "$60", link: "#/facials" },
        { name: "Skin Illumination Facial", price: "$100", link: "#/facials" }
      ],
      explanation: "Perfect for dull skin, deep cell hydration, and restoring a natural, glowing radiance.",
      message: "Hi Shalu Herbal, I took your beauty ritual consultation and would like to book a Skin Glow facial treatment."
    },
    {
      id: "antitan",
      title: "Anti-Tan & Brightening",
      emoji: "🌿",
      icon: <Sun className="w-6 h-6 text-brand-gold" />,
      desc: "Remove sun tan, soothe skin exposure, and restore golden radiance.",
      recommendations: [
        { name: "Anti-Tan Facial", price: "$95", link: "#/facials" },
        { name: "Golden Glow Facial", price: "$95", link: "#/facials" },
        { name: "Ozone Gold Facial", price: "$95", link: "#/facials" }
      ],
      explanation: "Ideal for evening out skin tone, clearing sun exposure spots, and restoring healthy golden brightness.",
      message: "Hi Shalu Herbal, I took your beauty ritual consultation and would like to book an Anti-Tan & Brightening treatment."
    },
    {
      id: "hair",
      title: "Hair & Scalp Care",
      emoji: "💆",
      icon: <Droplet className="w-6 h-6 text-brand-gold" />,
      desc: "Ayurvedic warm oil roots conditioning to ease mental fatigue.",
      recommendations: [
        { name: "Hot Oil Treatment", price: "$35", link: "#/add-ons" }
      ],
      explanation: "Nourishing Ayurvedic warm oil massage to stimulate hair roots, condition follicles, and relax cranial tension.",
      message: "Hi Shalu Herbal, I took your beauty ritual consultation and would like to book the Hot Oil Treatment ($35)."
    },
    {
      id: "removal",
      title: "Facial Hair Removal",
      emoji: "🌸",
      icon: <Leaf className="w-6 h-6 text-brand-gold" />,
      desc: "Precise cotton threading or organic wax for ultra-smooth skin contours.",
      recommendations: [
        { name: "Threading: Full Face", price: "$20", link: "#/threading" },
        { name: "Threading: Eyebrows / Upper Lip", price: "$10", link: "#/threading" },
        { name: "Waxing: Full Face", price: "$30", link: "#/waxing" },
        { name: "Waxing: Sideburns & Chin", price: "$20", link: "#/waxing" }
      ],
      explanation: "Precision cotton thread shaping and delicate botanical waxing for smooth, clean skin contours.",
      message: "Hi Shalu Herbal, I took your beauty ritual consultation and would like to book a facial hair removal treatment."
    },
    {
      id: "wellness",
      title: "Relaxation & Wellness",
      emoji: "🤍",
      icon: <CompassIcon className="w-6 h-6 text-brand-gold" />,
      desc: "Therapeutic beeswax candling to relieve head pressure and tummy bloating.",
      recommendations: [
        { name: "Ear Candling", price: "$25", link: "#/add-ons" },
        { name: "Tummy Candling", price: "$58", link: "#/add-ons" }
      ],
      explanation: "Thermo-auricular clearing and warming abdominal detox to relieve bloating, sinus blockages, and deep head pressure.",
      message: "Hi Shalu Herbal, I took your beauty ritual consultation and would like to book a wellness candling session."
    }
  ];

  // Alternating Beauty Journey Steps
  const journeySteps = [
    {
      step: "01",
      title: "Personal Consultation",
      desc: "We analyze your skin barrier, hair root health, and individual beauty goals in a relaxing consultation.",
      icon: <Users className="w-5 h-5" />,
      alignRight: false
    },
    {
      step: "02",
      title: "Bespoke Treatment Selection",
      desc: "Bespoke beauty selection selecting Ayurvedic saffron oils, gold dust remedies, or organic cotton threading.",
      icon: <Sparkle className="w-5 h-5" />,
      alignRight: true
    },
    {
      step: "03",
      title: "Relax & Rejuvenate",
      desc: "Unwind inside our quiet Choa Chu Kang studio while our natural, chemical-free formulas rest and restore.",
      icon: <Heart className="w-5 h-5" />,
      alignRight: false
    },
    {
      step: "04",
      title: "Glow With Confidence",
      desc: "Step out into Singapore with a natural, hydrated radiance, sculpted arches, and refreshed energy.",
      icon: <Award className="w-5 h-5" />,
      alignRight: true
    }
  ];

  return (
    <>
      {/* HERO SECTION WITH LAYERED METALLICS & BACKLIGHT GLOWS */}
      <section className="relative max-w-7xl mx-auto px-6 pt-10 pb-2 md:pt-16 md:pb-3 z-10">
        {/* Soft atmospheric glows */}
        <div className="absolute top-[10%] right-[5%] w-[450px] h-[450px] rounded-full bg-brand-blush/25 blur-[120px] pointer-events-none z-0" />
        <div className="absolute top-[15%] right-[20%] w-[350px] h-[350px] rounded-full bg-brand-gold/25 blur-[100px] pointer-events-none z-0" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-brand-ivory border border-brand-gold/30 mb-8 animate-pulse-ring">
              <Sparkles className="w-4 h-4 text-brand-gold" />
              <span className="text-xs font-body font-bold uppercase tracking-[0.25em] text-brand-burgundy">
                Luxury Herbal Sanctuary
              </span>
            </div>
            
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-brand-charcoal leading-[1.1] mb-8 tracking-tight">
              Natural Beauty,<br />
              <span className="italic font-light text-brand-burgundy font-heading">Timeless Confidence.</span>
            </h1>
            
            <p className="text-base sm:text-xl font-body text-brand-charcoal/85 leading-relaxed max-w-2xl mb-10">
              Step into a calm boutique beauty studio where time-honored Ayurvedic botanical recipes merge with modern precision skincare. Discover pure relaxation tailored for you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
              <a 
                href="#/services"
                className="px-6 py-4.5 btn-luxury-hero text-sm font-bold tracking-widest uppercase flex items-center justify-center gap-2.5 group relative whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-brand-gold group-hover:rotate-45 group-hover:scale-110 transition-all duration-300" />
                <span>Explore Services Hub</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" />
              </a>
              <a 
                href={getWhatsAppLink("Hi Shalu Herbal, I'm checking your website and would like to inquire about booking a slot.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackWhatsAppClick}
                className="px-6 py-4.5 btn-luxury-secondary text-sm font-bold tracking-widest uppercase flex items-center justify-center gap-2 group whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 fill-brand-burgundy text-brand-cream group-hover:scale-110 transition-transform duration-300" />
                <span>Book via WhatsApp</span>
              </a>
            </div>
          </div>
          
          <div className="lg:col-span-6 flex justify-center items-center relative py-4 sm:py-6">
            {/* Background botanical leaf decoration */}
            <div className="absolute -top-6 -left-6 z-20 w-16 h-16 text-brand-sage/40 animate-float-1 pointer-events-none">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
                <path d="M12 2C12 2 12 10 3 12C12 14 12 22 12 22C12 22 12 14 21 12C12 10 12 2 12 2Z" />
              </svg>
            </div>

            {/* 3-Image Grid/Flex Composition (No Overlap, Balanced Spa Layout) */}
            <div className="w-full max-w-[550px] mx-auto lg:ml-6 lg:mr-auto lg:-translate-x-10 flex flex-col gap-6 md:gap-8">
              
              {/* Top Row: Threading & Waxing side-by-side */}
              <div className="flex gap-6 justify-between w-full">
                
                {/* 1. Threading Image (Top-Left) */}
                <div className="w-[42%] aspect-[3/2] z-10 animate-float-1 relative">
                  {/* Soft glow behind */}
                  <div className="absolute inset-0 bg-brand-gold/15 rounded-full blur-xl pointer-events-none" />
                  {/* Decorative border */}
                  <div className="absolute inset-1.5 border border-brand-gold/45 z-0 rotate-2 transform scale-103 pointer-events-none" style={{ borderRadius: '35% 12% 35% 35% / 35% 12% 35% 35%' }} />
                  <div className="w-full h-full overflow-hidden border-2 border-brand-gold/50 shadow-[0_12px_24px_rgba(140,74,99,0.05)] bg-brand-ivory z-10 relative" style={{ borderRadius: '35% 12% 35% 35% / 35% 12% 35% 35%' }}>
                    <img 
                      src={threadingImg} 
                      alt="Organic cotton threading" 
                      className="w-full h-full object-cover object-[right_top] transform hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                </div>

                {/* 2. Waxing Image (Top-Right) */}
                <div className="w-[45%] aspect-[3/2] z-10 animate-float-2 relative -translate-x-2 sm:-translate-x-4 md:-translate-x-6 lg:-translate-x-8">
                  {/* Soft glow behind */}
                  <div className="absolute inset-0 bg-brand-blush/20 rounded-full blur-xl pointer-events-none" />
                  {/* Decorative border */}
                  <div className="absolute inset-1.5 border border-brand-gold/45 organic-shape-3 z-0 -rotate-2 transform scale-103 pointer-events-none" />
                  <div className="w-full h-full organic-shape-3 overflow-hidden border-2 border-brand-gold/50 shadow-[0_12px_24px_rgba(140,74,99,0.05)] bg-brand-ivory z-10 relative">
                    <img 
                      src={waxingImg} 
                      alt="Hygienic botanical waxing" 
                      className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                </div>

              </div>

              {/* Bottom Row: Facial Image centered below */}
              <div className="flex justify-center w-full">
                
                {/* 3. Main Facial Image (Bottom-Center, Dominant Focal Point) */}
                <div className="w-[54%] aspect-[4/3] z-20 relative mt-[-28px] md:mt-[-36px]">
                  {/* Decorative background border shapes under main image */}
                  <div className="absolute inset-1.5 border border-brand-gold/45 organic-shape-1 z-0 rotate-3 transform scale-103 pointer-events-none" />
                  
                  {/* The main image itself */}
                  <div className="w-full h-full organic-shape-1 overflow-hidden border-2 border-brand-gold/60 shadow-[0_15px_30px_rgba(140,74,99,0.08)] bg-brand-ivory z-10 relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-burgundy/10 to-transparent z-15 mix-blend-multiply pointer-events-none" />
                    <img 
                      src={heroImg} 
                      alt="Bespoke herbal facial treatment" 
                      className="w-full h-full object-cover object-[62%_35%] transform hover:scale-105 transition-transform duration-700" 
                      style={{ objectPosition: '62% 35%' }}
                    />
                  </div>
                </div>

              </div>

            </div>
          </div>
          
        </div>
      </section>

      {/* STATISTICS SECTION WITH RICH BURGUNDY BACKGROUND (INCREASES MAROON PRESENCE) */}
      <section className="relative pt-8 pb-4 md:pt-14 md:pb-6 z-10 max-w-7xl mx-auto px-6">
        <div className="relative rounded-[36px] overflow-hidden bg-gradient-to-br from-[#73364D] via-brand-burgundy to-[#5A2538] border border-brand-gold/45 shadow-glass max-w-5xl mx-auto py-12 px-8 sm:px-12 text-brand-cream">
          {/* Subtle gold glowing circles in stats panel */}
          <div className="absolute top-0 right-0 w-60 h-60 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 items-center text-center relative z-10">
            
            <div className="flex flex-col items-center">
              <span className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-brand-gold block mb-2 drop-shadow-sm">
                <CountUp end="5000" suffix="+" />
              </span>
              <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-wider text-brand-cream/80">
                Happy Clients
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-brand-gold block mb-2 drop-shadow-sm">
                <CountUp end="10" suffix="+" />
              </span>
              <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-wider text-brand-cream/80">
                Years Experience
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-brand-gold block mb-2 drop-shadow-sm">
                <CountUp end="98" suffix="%" />
              </span>
              <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-wider text-brand-cream/80">
                Satisfaction
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-brand-gold block mb-2 drop-shadow-sm">
                <CountUp end="5" suffix="+" />
              </span>
              <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-wider text-brand-cream/80">
                Core Treatments
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* REDESIGNED: YOUR BEAUTY JOURNEY - LUXURY RIVER FLOW EXPERIENCE */}
      <section className="relative py-24 z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-24">
            <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.25em] text-brand-burgundy font-black">Your Wellness Path</span>
            <h2 className="text-4xl sm:text-5xl font-heading mt-3 mb-5 tracking-tight text-brand-burgundy">Your Beauty Journey</h2>
            <p className="text-sm sm:text-base font-body text-brand-charcoal/70 max-w-xl mx-auto leading-relaxed">
              Experience a flowing, river-inspired journey designed to connect our herbal therapies with your natural skin and beauty profiles.
            </p>
            <div className="w-16 h-[1.5px] bg-brand-gold/60 mx-auto mt-6" />
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Elegant curved SVG vertical path connecting items on desktop */}
            <div className="absolute inset-y-8 left-1/2 -translate-x-1/2 w-32 hidden lg:block opacity-40 z-0 pointer-events-none">
              <svg width="100%" height="100%" fill="none" viewBox="0 0 100 800" preserveAspectRatio="none">
                <path 
                  d="M50,0 C120,180 -20,380 50,560 C120,700 20,750 50,800" 
                  stroke="#D4B483" 
                  strokeWidth="2.5" 
                  strokeDasharray="6 8"
                />
              </svg>
            </div>

            {/* Alternating vertical list of steps */}
            <div className="space-y-16 lg:space-y-24 relative z-10">
              {journeySteps.map((step, idx) => (
                <div 
                  key={idx}
                  className={`flex flex-col lg:flex-row items-center w-full ${
                    step.alignRight ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Card (Left or Right) */}
                  <div className="w-full lg:w-[45%] flex justify-center">
                    <div className="glass-card p-8 sm:p-10 rounded-[32px] bg-brand-cream/80 border border-brand-gold/25 shadow-glass text-left transition-all duration-500 hover:shadow-glass-hover hover:-translate-y-1 relative group w-full max-w-md">
                      {/* Leaf badge icon */}
                      <div className="absolute -top-5 left-8 w-10 h-10 rounded-full bg-brand-burgundy border-2 border-brand-gold flex items-center justify-center text-brand-cream shadow-md">
                        {step.icon}
                      </div>
                      
                      <div className="mt-2 flex justify-between items-center mb-4 border-b border-brand-gold/15 pb-2">
                        <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-brand-charcoal">
                          {step.title}
                        </h3>
                        <span className="text-xs font-heading font-black text-brand-gold/80 tracking-widest">
                          STEP {step.step}
                        </span>
                      </div>
                      
                      <p className="text-xs sm:text-sm font-body text-brand-charcoal/80 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {/* Desktop Center Wavy node spacer */}
                  <div className="hidden lg:flex w-[10%] justify-center items-center relative h-12">
                    <div className="w-5 h-5 rounded-full bg-brand-cream border-2 border-brand-gold shadow-md z-10 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-brand-burgundy" />
                    </div>
                    {/* Glowing effect around node */}
                    <div className="absolute w-8 h-8 rounded-full bg-brand-gold/20 animate-ping z-0 pointer-events-none" />
                  </div>

                  {/* Empty Spacer Column on opposite side */}
                  <div className="hidden lg:block w-[45%]" />
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US CARDS */}
      <section id="why-choose-us" className="relative bg-brand-ivory/65 py-24 z-10 border-y border-brand-gold/15">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.25em] text-brand-burgundy font-black">Our Values</span>
            <h2 className="text-4xl sm:text-5xl font-heading mt-3 mb-5 text-brand-burgundy">Why Shalu Herbal?</h2>
            <div className="w-16 h-[1.5px] bg-brand-gold/60 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            
            {/* Card 1 */}
            <div className="glass-card p-10 rounded-3xl flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-brand-cream border border-brand-gold/30 flex items-center justify-center text-brand-burgundy mb-8 shadow-sm">
                <Flower2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-heading font-semibold mb-4 text-brand-burgundy">Time-Tested Formulations</h3>
              <p className="text-sm sm:text-base font-body text-brand-charcoal/85 leading-relaxed">
                We craft our treatments using natural botanical ingredients, organic flower extracts, and traditional herbal powders designed for sensitive skin.
              </p>
            </div>

            {/* Card 2 */}
            <div className="glass-card p-10 rounded-3xl flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-brand-cream border border-brand-gold/30 flex items-center justify-center text-brand-burgundy mb-8 shadow-sm">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-heading font-semibold mb-4 text-brand-burgundy">Boutique Personalized Care</h3>
              <p className="text-sm sm:text-base font-body text-brand-charcoal/85 leading-relaxed">
                We consult on your skin type, texture, and individual needs to customize every threading, waxing, and facial treatment.
              </p>
            </div>

            {/* Card 3 */}
            <div className="glass-card p-10 rounded-3xl flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-brand-cream border border-brand-gold/30 flex items-center justify-center text-brand-burgundy mb-8 shadow-sm">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-heading font-semibold mb-4 text-brand-burgundy">Trusted & Licensed Salon</h3>
              <p className="text-sm sm:text-base font-body text-brand-charcoal/85 leading-relaxed">
                As a fully registered boutique provider (UEN: 202553432E), we offer transparent pricing, hygienic methods, and professional, approachable expertise.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* INTERACTIVE TREATMENT FINDER */}
      <section id="treatment-finder" className="relative py-24 z-10">
        <div className="max-w-6xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.25em] text-brand-burgundy font-black">Bespoke Rituals</span>
            <h2 className="text-4xl sm:text-5xl font-heading mt-3 mb-5 text-brand-burgundy">Find Your Perfect Beauty Ritual</h2>
            <p className="text-sm sm:text-lg font-body text-brand-charcoal/80 max-w-xl mx-auto">
              Tell us what you’re looking for, and we’ll guide you to the ideal treatment.
            </p>
            <div className="w-16 h-[1.5px] bg-brand-gold/60 mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
            {experiences.map((exp) => (
              <button
                key={exp.id}
                onClick={() => setFinderConcern(exp.id)}
                className={`glass-card p-6 rounded-3xl flex flex-col items-center text-center transition-all duration-500 border ${
                  finderConcern === exp.id
                    ? 'bg-brand-burgundy text-brand-cream border-brand-gold scale-[1.03] shadow-lg'
                    : 'bg-brand-cream/60 text-brand-charcoal border-brand-gold/20 hover:border-brand-burgundy/40 hover:-translate-y-1'
                }`}
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-5 transition-colors border shadow-sm ${
                  finderConcern === exp.id 
                    ? 'bg-brand-cream/15 border-brand-gold/40' 
                    : 'bg-brand-cream border-brand-gold/20'
                }`}>
                  {exp.icon}
                </div>
                
                <h3 className="font-heading text-lg font-bold mb-3 tracking-wide">
                  {exp.title}
                </h3>
                
                <p className={`text-xs font-body leading-relaxed ${
                  finderConcern === exp.id ? 'text-brand-cream/80' : 'text-brand-charcoal/70'
                }`}>
                  {exp.desc}
                </p>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {finderConcern && (
              <motion.div
                key={finderConcern}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                className="glass-card p-8 md:p-12 rounded-[32px] border border-brand-gold/30 bg-brand-cream/80 shadow-glass text-left max-w-4xl mx-auto relative overflow-hidden"
              >
                <div className="absolute right-6 bottom-6 w-32 h-32 text-brand-sage/10 pointer-events-none">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <path d="M12 2C12 2 12 10 3 12C12 14 12 22 12 22C12 22 12 14 21 12C12 10 12 2 12 2Z" />
                  </svg>
                </div>

                <div className="flex flex-col gap-6 md:gap-8 relative z-10">
                  <div>
                    <span className="text-[10px] font-body font-bold uppercase tracking-[0.25em] text-brand-mauve block mb-2">
                      Consultation Result • {experiences.find(e => e.id === finderConcern).title}
                    </span>
                    <h4 className="font-heading text-2xl sm:text-3xl text-brand-burgundy font-bold">
                      Recommended Treatments
                    </h4>
                    <p className="text-xs sm:text-sm font-body text-brand-charcoal/80 italic mt-2 leading-relaxed">
                      {experiences.find(e => e.id === finderConcern).explanation}
                    </p>
                  </div>

                  <div className="space-y-4 max-w-2xl">
                    {experiences.find(e => e.id === finderConcern).recommendations.map((rec, i) => (
                      <div 
                        key={i} 
                        className="flex justify-between items-center py-3 border-b border-brand-gold/15 text-sm sm:text-base font-body"
                      >
                        <span className="font-heading font-bold text-brand-charcoal">
                          {rec.name}
                        </span>
                        <div className="flex items-center gap-4">
                          <span className="font-heading font-extrabold text-brand-burgundy">
                            {rec.price}
                          </span>
                          <a 
                            href={rec.link}
                            className="text-xs font-body font-bold text-brand-mauve uppercase tracking-widest hover:text-brand-burgundy transition-colors"
                          >
                            Details
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <a
                      href={getWhatsAppLink(experiences.find(e => e.id === finderConcern).message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={trackWhatsAppClick}
                      className="px-6 py-4 btn-luxury-primary text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 group"
                    >
                      <MessageCircle className="w-4 h-4 fill-brand-cream text-brand-burgundy group-hover:scale-110 transition-transform duration-300" />
                      <span>Book Consultation via WhatsApp</span>
                    </a>
                    
                    <button
                      onClick={() => setFinderConcern(null)}
                      className="px-6 py-4 rounded-full border border-brand-charcoal/30 text-brand-charcoal font-body text-xs font-bold tracking-widest uppercase hover:bg-brand-charcoal hover:text-brand-cream transition-all duration-300"
                      style={{ borderRadius: '99px 88px 99px 88px / 88px 99px 88px 99px' }}
                    >
                      Close Result
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* MOST LOVED TREATMENTS */}
      <section id="most-loved" className="relative bg-brand-ivory/65 py-24 z-10 border-y border-brand-gold/15">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.25em] text-brand-burgundy font-black">Client Favorites</span>
            <h2 className="text-4xl sm:text-5xl font-heading mt-3 mb-5 text-brand-burgundy">Most Loved Treatments</h2>
            <div className="w-16 h-[1.5px] bg-brand-gold/60 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="glass-card rounded-[28px] overflow-hidden flex flex-col justify-between h-full bg-brand-cream/40 border border-brand-gold/25">
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 rounded-full bg-brand-blush/60 text-brand-burgundy text-[10px] font-body font-bold uppercase tracking-wider">
                    Facials
                  </span>
                  <span className="text-xl sm:text-2xl font-heading font-extrabold text-brand-burgundy">$95</span>
                </div>
                <h3 className="text-2xl font-heading font-bold text-brand-charcoal mb-3">Golden Glow Facial</h3>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-charcoal/70 mb-4">
                  <Clock className="w-4 h-4 text-brand-gold" />
                  <span>75 Minutes</span>
                </div>
                <p className="text-sm sm:text-base font-body text-brand-charcoal/85 leading-relaxed text-left">
                  A premium, luxury treatment designed to restore skin luminosity. Deep cleansing and massage using natural herbal compounds to enhance skin hydration.
                </p>
              </div>
              <div className="p-8 pt-0 flex justify-center">
                <a 
                  href={getWhatsAppLink("Hi Shalu Herbal, I would like to book your Golden Glow Facial ($95).")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={trackWhatsAppClick}
                  className="w-full max-w-[230px] mx-auto btn-luxury-secondary text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 group"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform duration-300" />
                </a>
              </div>
            </div>

            {/* Card 2 */}
            <div className="glass-card rounded-[28px] overflow-hidden flex flex-col justify-between h-full bg-brand-cream/40 border border-brand-gold/25">
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 rounded-full bg-brand-blush/60 text-brand-burgundy text-[10px] font-body font-bold uppercase tracking-wider">
                    Threading
                  </span>
                  <span className="text-xl sm:text-2xl font-heading font-extrabold text-brand-burgundy">$10</span>
                </div>
                <h3 className="text-2xl font-heading font-bold text-brand-charcoal mb-3">Eyebrows / Upper Lip</h3>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-charcoal/70 mb-4">
                  <Clock className="w-4 h-4 text-brand-gold" />
                  <span>15 Minutes</span>
                </div>
                <p className="text-sm sm:text-base font-body text-brand-charcoal/85 leading-relaxed text-left">
                  Precise hair removal for eyebrows and upper lip using organic cotton thread to protect the skin barrier. Clean contours and gentle aloe care.
                </p>
              </div>
              <div className="p-8 pt-0 flex justify-center">
                <a 
                  href={getWhatsAppLink("Hi Shalu Herbal, I would like to book your Eyebrows / Upper Lip threading treatment ($10).")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={trackWhatsAppClick}
                  className="w-full max-w-[230px] mx-auto btn-luxury-secondary text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 group"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform duration-300" />
                </a>
              </div>
            </div>

            {/* Card 3 */}
            <div className="glass-card rounded-[28px] overflow-hidden flex flex-col justify-between h-full bg-brand-cream/40 border border-brand-gold/25">
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 rounded-full bg-brand-blush/60 text-brand-burgundy text-[10px] font-body font-bold uppercase tracking-wider">
                    Add-On
                  </span>
                  <span className="text-xl sm:text-2xl font-heading font-extrabold text-brand-burgundy">$35</span>
                </div>
                <h3 className="text-2xl font-heading font-bold text-brand-charcoal mb-3">Hot Oil Treatment</h3>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-charcoal/70 mb-4">
                  <Clock className="w-4 h-4 text-brand-gold" />
                  <span>45 Minutes</span>
                </div>
                <p className="text-sm sm:text-base font-body text-brand-charcoal/85 leading-relaxed text-left">
                  Traditional scalp root nourishment using warm botanical oils massaged into hair roots to soothe tension, boost scalp blood flow, and condition hair structures.
                </p>
              </div>
              <div className="p-8 pt-0 flex justify-center">
                <a 
                  href={getWhatsAppLink("Hi Shalu Herbal, I would like to book your Hot Oil Treatment ($35).")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={trackWhatsAppClick}
                  className="w-full max-w-[230px] mx-auto btn-luxury-secondary text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 group"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform duration-300" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHATSAPP BOOKING CTA */}
      <section className="relative py-24 z-10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="glass-card p-8 md:p-14 rounded-[40px] text-center border border-brand-gold/30 bg-brand-cream/90 shadow-glass relative overflow-hidden">
            <span className="text-xs sm:text-sm font-body font-bold uppercase tracking-[0.25em] text-brand-burgundy font-black mb-4 block">
              Start Your Sanctuary Experience
            </span>
            <h2 className="text-3xl md:text-5xl font-heading text-brand-charcoal tracking-tight mb-6">
              Reserve Your Session<br />
              <span className="italic font-light text-brand-burgundy">In Under A Minute</span>
            </h2>
            <p className="text-sm sm:text-lg font-body text-brand-charcoal/85 max-w-xl mx-auto leading-relaxed mb-8">
              No complex registration forms. Simply message us directly on WhatsApp to choose your service, preferred date, and secure your beauty booking.
            </p>
            <div className="bg-brand-ivory/60 border border-brand-gold/20 rounded-2xl p-5 mb-8 max-w-md mx-auto text-left">
              <span className="text-[10px] font-body font-bold text-brand-mauve uppercase tracking-widest block mb-2">
                Sample Message Template:
              </span>
              <p className="text-xs sm:text-sm font-body text-brand-charcoal/80 italic leading-relaxed">
                "Hello Shalu Herbal, I would like to book an Eyebrows Threading session for next Saturday afternoon."
              </p>
            </div>
            <a 
              href={getWhatsAppLink("Hello Shalu Herbal, I would like to book an appointment.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackWhatsAppClick}
              className="inline-flex items-center gap-2 px-8 py-4.5 btn-luxury-primary text-xs font-bold tracking-widest uppercase group"
            >
              <MessageCircle className="w-4 h-4 fill-brand-cream text-brand-burgundy group-hover:scale-110 transition-transform duration-300" />
              <span>Book via WhatsApp (97505371)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
