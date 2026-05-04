import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Clock, Menu, X, ChevronRight, Star, Quote, MessageCircle } from 'lucide-react';
import { RESTAURANT_NAME, RESTAURANT_CITY, PHONE_NUMBER, ADDRESS, OPENING_HOURS, GOOGLE_MAPS_LINK, WHATSAPP_NUMBER } from './constants';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} scrolled={scrolled} />
      
      <main>
        <HeroSection />
        <AIRecommendationSection />
        <HighlightsSection />
        <OffersSection />
        <MenuPreviewSection />
        <TestimonialsSection />
        <LocationContactSection />
      </main>

      <Footer />
      <MobileBottomBar />
      <FloatingWhatsAppButton />
    </div>
  );
}

// ----------------------------------------------------------------------
// COMPONENTS
// ----------------------------------------------------------------------

function FloatingWhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '')}`}
      target="_blank"
      rel="noreferrer"
      className="hidden md:flex fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all items-center justify-center group"
      aria-label="Chat auf WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out pl-0 group-hover:pl-3 font-semibold">
        Bestellung per WhatsApp
      </span>
    </a>
  );
}

function Navbar({ isMenuOpen, setIsMenuOpen, scrolled }: { isMenuOpen: boolean, setIsMenuOpen: (v: boolean) => void, scrolled: boolean }) {
  const navLinks = [
    { name: 'Buffet', href: '#buffet' },
    { name: 'Speisekarte', href: '#menu' },
    { name: 'Angebote', href: '#angebote' },
    { name: 'Kontakt', href: '#kontakt' },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass border-b border-white/10 py-2' : 'glass border-b border-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <a href="#" className="flex items-center gap-2">
              <span className={`text-2xl font-bold font-serif tracking-tight gold-text`}>
                {RESTAURANT_NAME}
              </span>
            </a>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className={`text-sm font-medium hover:text-brand-gold transition-colors text-white/70 uppercase tracking-tighter`}>
                  {link.name}
                </a>
              ))}
              <a 
                href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`} 
                className="btn-red px-6 py-2 rounded text-sm uppercase transition-transform active:scale-95 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Tisch reservieren</span>
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`p-2 rounded-md text-white`}
              >
                {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[var(--color-brand-bg)] pt-20"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 shadow-lg glass">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-4 text-lg font-medium text-white/90 border-b border-white/10 uppercase tracking-wider"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-6">
                 <a 
                  href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`} 
                  className="w-full btn-red px-5 py-4 rounded font-medium transition flex items-center justify-center gap-2 uppercase tracking-wide"
                >
                  <Phone className="w-5 h-5" />
                  <span>Jetzt anrufen & reservieren</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function HeroSection() {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center pt-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1555126634-323283e090fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-white"
        >
          <div className="badge w-fit mb-6">
            {RESTAURANT_CITY}'S BESTES ASIA BUFFET
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-serif mb-6 leading-tight tracking-tighter">
            Chinesisch <br />
            <span className="gold-text">Live Erleben</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 mb-10 max-w-lg leading-relaxed shadow-sm">
            Täglich frisches Buffet, Live Cooking am Grill & Wok, sowie authentische à la carte Spezialitäten.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#kontakt" 
              className="btn-gold px-10 py-4 rounded-full text-base uppercase transition shadow-xl sm:flex-none text-center"
            >
              Tisch reservieren
            </a>
            <a 
              href="#menu" 
              className="border border-white/30 hover:bg-white/10 backdrop-blur-md text-white text-center px-10 py-4 rounded-full text-base uppercase transition sm:flex-none flex items-center justify-center gap-2"
            >
              Speisekarte
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function AIRecommendationSection() {
  const [recommendation, setRecommendation] = useState({ title: '', desc: '', tag: '' });

  useEffect(() => {
    // Simulate AI dynamic content based on time
    const hour = new Date().getHours();
    if (hour >= 11 && hour <= 14) {
      setRecommendation({
        tag: 'Mittags-Empfehlung',
        title: 'Gebratene Nudeln mit knuspriger Ente',
        desc: 'Perfekt für die schnelle Mittagspause. Inklusive Vorspeisensuppe.'
      });
    } else if (hour > 14 && hour < 17) {
      setRecommendation({
        tag: 'Heute Abend',
        title: 'Großes Abend-Buffet mit Live Cooking',
        desc: 'Stellen Sie Ihre Lieblingszutaten zusammen und wir wokken frisch für Sie!'
      });
    } else {
      setRecommendation({
        tag: 'Heute besonders beliebt',
        title: 'Sushi Variation & Grill-Spezialitäten',
        desc: 'Wählen Sie am Buffet aus unseren frisch zubereiteten Sushi-Kreationen.'
      });
    }
  }, []);

  return (
    <div className="bg-black/20 py-8 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center gap-6 card p-6">
          <div className="bg-white/5 border border-white/10 p-4 rounded-full shrink-0">
             <span className="text-3xl">👨‍🍳</span>
          </div>
          <div className="flex-1 text-center sm:text-left">
            <div className="gold-text text-xs font-bold tracking-widest uppercase mb-2">{recommendation.tag}</div>
            <h3 className="text-xl font-bold mb-2">{recommendation.title}</h3>
            <p className="text-white/60 text-sm md:text-base">{recommendation.desc}</p>
          </div>
          <a href="#menu" className="mt-4 sm:mt-0 btn-red px-8 py-3 rounded text-sm uppercase whitespace-nowrap transition-transform active:scale-95">
            Ansehen
          </a>
        </div>
      </div>
    </div>
  );
}

function HighlightsSection() {
  const highlights = [
    {
      title: 'Großes Buffet',
      desc: 'Riesige Auswahl an Vor-, Haupt- und Nachspeisen für jeden Geschmack.',
      img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Live Wok & Grill',
      desc: 'Wählen Sie frische Zutaten – unser Koch bereitet lhr Gericht live vor Ihren Augen zu.',
      img: 'https://images.unsplash.com/photo-1543826173-70651703c5a4?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Frisches Sushi',
      desc: 'Täglich frisch gerollte Maki, Nigiri und kreative Sushi-Spezialitäten.',
      img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
    }
  ];

  return (
    <section id="buffet" className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold text-white mb-4">Das Erlebnis in Gevelsberg</h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto mb-6" style={{ backgroundColor: 'var(--color-brand-gold)'}}></div>
          <p className="text-lg text-white/70">
            Genießen Sie die Vielfalt der asiatischen Küche. Bei uns erwartet Sie nicht nur ein Essen, sondern ein geschmackliches Erlebnis in gemütlicher Atmosphäre.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="card overflow-hidden group"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="p-8 text-center">
                <h3 className="text-2xl font-bold font-serif text-white mb-3">{item.title}</h3>
                <p className="text-white/70 line-clamp-3">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OffersSection() {
  return (
    <section id="angebote" className="py-20 bg-transparent text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-serif font-bold mb-6 text-white">Unsere Buffet-Angebote</h2>
            <div className="w-20 h-1 bg-brand-gold mb-8" style={{ backgroundColor: 'var(--color-brand-gold)'}}></div>
            
            <div className="space-y-6">
               <div className="card p-6">
                 <div className="flex justify-between items-start mb-2">
                   <div>
                     <h3 className="text-2xl font-bold text-white mb-1">Abend-Buffet</h3>
                     <p className="text-white/70">inkl. Grill & Wok-Station, Sushi und Desserts</p>
                     <p className="text-sm text-white/50 mt-1">täglich ab 17:30 Uhr, an Feiertagen durchgehend</p>
                   </div>
                 </div>
               </div>

               <div className="card p-6 flex">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1">Mittags-Buffet</h3>
                    <p className="text-white/70">Das schnelle und günstige Menü (große Auswahl ohne Live-Grill)</p>
                    <p className="text-sm text-white/50 mt-1">Mo - Fr: 11:30 - 14:30 Uhr (außer an Feiertagen)</p>
                  </div>
               </div>
            </div>

            <div className="mt-8 p-4 card mb-[40px] lg:mb-0" style={{ borderColor: 'rgba(188, 47, 50, 0.2)', backgroundColor: 'rgba(188, 47, 50, 0.05)' }}>
               <p className="text-red-200 text-sm flex items-center gap-2">
                 <Star className="w-4 h-4 shrink-0" style={{ color: 'var(--color-brand-red)'}} />
                 Familien-Tipp: Kinder zahlen gestaffelte, günstigere Preise! Sprechen Sie uns an.
               </p>
            </div>
          </div>
          
          <div className="relative">
             {/* Decorative collage */}
             <div className="aspect-square rounded-full border absolute inset-0 scale-105" style={{ borderColor: 'rgba(212, 175, 55, 0.2)' }} />
             <div className="aspect-square rounded-full border absolute inset-0 scale-90" style={{ borderColor: 'rgba(212, 175, 55, 0.4)' }} />
             <img 
               src="https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80" 
               alt="Buffet Food" 
               className="relative z-10 w-full h-auto rounded-full object-cover shadow-2xl shadow-black/50 aspect-square border-4"
               style={{ borderColor: 'var(--color-brand-bg)' }}
             />
             <div className="absolute -bottom-6 -right-6 bg-brand-red text-white p-6 rounded-full w-40 h-40 flex flex-col items-center justify-center z-20 shadow-xl border-4 transform rotate-12" style={{ backgroundColor: 'var(--color-brand-red)', borderColor: 'var(--color-brand-bg)' }}>
               <span className="text-sm font-bold uppercase tracking-widest opacity-90">All You</span>
               <span className="text-2xl font-serif font-bold italic">Can Eat</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MenuPreviewSection() {
  const menuCategories = [
    { name: 'Vorspeisen & Suppen', items: ['Peking Suppe', 'Mini Frühlingsrollen', 'Wan Tan Suppe'] },
    { name: 'Sushi Selection', items: ['Sashimi Mix', 'Dragon Roll', 'Maki & Nigiri Vielfalt'] },
    { name: 'Knusprige Ente', items: ['Ente Süß-Sauer', 'Ente nach Szechuan Art', 'Ente mit Erdnusssoße'] },
    { name: 'Wok & Grill', items: ['Gebratene Nudeln', 'Rindfleisch mit Zwiebeln', 'Hühnerfleisch Chop Suey'] }
  ];

  return (
    <section id="menu" className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold text-white mb-4">À la carte Highlights</h2>
          <div className="w-24 h-1 mx-auto mb-6" style={{ backgroundColor: 'var(--color-brand-gold)'}}></div>
          <p className="text-lg text-white/70">
            Lieber nach Karte bestellen? Entdecken Sie unsere asiatischen Klassiker, frisch für Sie aus dem Wok.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-12 mb-16">
          {menuCategories.map((category, idx) => (
            <div key={idx} className="relative card p-8">
              <h3 className="text-2xl font-bold font-serif text-white mb-6 flex items-center gap-4">
                 <span className="w-8 h-px" style={{ backgroundColor: 'var(--color-brand-red)' }}></span>
                 {category.name}
              </h3>
              <ul className="space-y-4 pl-12 text-white/80 text-lg">
                 {category.items.map((item, i) => (
                   <li key={i} className="flex items-center gap-3">
                     <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--color-brand-gold)'}}></div>
                     {item}
                   </li>
                 ))}
                 <li className="pt-2 text-white/40 italic text-sm">und vieles mehr...</li>
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center">
            <a 
              href="#speisekarte-pdf" 
              className="inline-flex items-center gap-3 btn-gold px-10 py-4 rounded-full font-bold text-lg transition uppercase tracking-tighter"
            >
              Komplette Speisekarte
              <ChevronRight className="w-5 h-5 flex-shrink-0" />
            </a>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const reviews = [
    { text: "Beste asiatische Restaurant in Gevelsberg! Sehr große Auswahl am Buffet und alles immer frisch.", author: "Michael S." },
    { text: "Super Preis-Leistungs-Verhältnis. Das Live-Cooking ist fantastisch und die Mitarbeiter extrem freundlich.", author: "Julia K." },
    { text: "Wir kommen regelmäßig mit der ganzen Familie. Für jeden ist etwas dabei - von Sushi bis zur knusprigen Ente.", author: "Familie W." }
  ];

  return (
    <section className="py-20 bg-black/20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-16">
          <h2 className="text-3xl font-serif font-bold text-white mb-4">Das sagen unsere Gäste</h2>
          <div className="flex justify-center gap-1 mb-2">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 gold-text fill-current" />)}
          </div>
          <p className="text-white/60">Über 500 positive Bewertungen auf Google</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
           {reviews.map((rev, i) => (
             <div key={i} className="card p-8 relative">
               <Quote className="absolute top-6 right-6 w-10 h-10 text-white/5" />
               <p className="text-white/80 italic mb-6 relative z-10 leading-relaxed text-lg">"{rev.text}"</p>
               <p className="font-bold text-white">— {rev.author}</p>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}

function LocationContactSection() {
  return (
    <section id="kontakt" className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card overflow-hidden flex flex-col lg:flex-row border border-white/5">
          
          <div className="p-8 md:p-16 lg:w-1/2 text-white flex flex-col justify-center bg-black/40">
            <h2 className="text-4xl font-serif font-bold mb-8">Besuchen Sie uns</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center shrink-0">
                  <MapPin className="gold-text w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Adresse</h4>
                  <p className="text-white/70">{ADDRESS}</p>
                  <a href={GOOGLE_MAPS_LINK} target="_blank" rel="noreferrer" className="text-sm gold-text hover:text-white transition inline-flex items-center gap-1 mt-2 tracking-wide uppercase">
                    Route planen <ChevronRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center shrink-0">
                  <Clock className="gold-text w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Öffnungszeiten</h4>
                  {OPENING_HOURS.map((oh, i) => (
                    <div key={i} className="mb-2">
                      <span className="block text-white/90">{oh.days}</span>
                      <span className="text-white/50 font-mono text-sm">{oh.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center shrink-0">
                  <Phone className="gold-text w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Tischreservierung & Abholung</h4>
                  <p className="text-white/70 mb-2 text-sm">Ersparen Sie sich Wartezeiten für Takeaway.</p>
                  <a href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`} className="text-2xl font-serif font-bold gold-text hover:text-white transition">
                    {PHONE_NUMBER}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 min-h-[400px] lg:min-h-auto bg-black border-l border-white/5">
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19918.5283488734!2d7.332306788506509!3d51.32637213829026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b92bc443ce6fad%3A0xc6ad1782e4438b4d!2sAsian%20Restaurant!5e0!3m2!1sen!2sde!4v1700000000000!5m2!1sen!2sde" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(1.1)' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full object-cover opacity-80 mix-blend-screen"
                title="Google Maps"
              ></iframe>
          </div>
          
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="glass border-t border-white/10 py-12 md:pb-12 pb-32 mt-20">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-6">
         <div>
           <span className="text-2xl font-bold font-serif tracking-tight gold-text block mb-1">{RESTAURANT_NAME}</span>
           <p className="text-xs uppercase tracking-widest text-white/50">Asia Buffet & Grill {RESTAURANT_CITY}</p>
         </div>
         <div className="flex gap-8 text-xs font-medium uppercase tracking-widest text-white/50">
           <a href="#impressum" className="hover:gold-text transition-colors">Impressum</a>
           <a href="#datenschutz" className="hover:gold-text transition-colors">Datenschutz</a>
         </div>
       </div>
    </footer>
  );
}

function MobileBottomBar() {
  // Sticky bottom bar strictly for mobile view (up to md breakpoint)
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full z-50 glass border-t border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] flex p-2 gap-2 pb-safe">
      <a 
        href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`} 
        className="flex-[2] btn-red opacity-95 hover:opacity-100 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition shadow-xl text-sm"
      >
        <Phone className="w-4 h-4 fill-current" />
        Anrufen
      </a>
      <a 
        href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '')}`}
        target="_blank"
        rel="noreferrer"
        className="flex-[2] bg-[#25D366]/90 hover:bg-[#20b858] text-white flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition shadow-xl text-sm"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        WhatsApp
      </a>
      <a 
        href={GOOGLE_MAPS_LINK}
        target="_blank"
        rel="noreferrer"
        className="flex-[1] bg-white/5 hover:bg-white/10 text-white flex items-center justify-center gap-2 py-3 rounded-lg transition border border-white/10"
        aria-label="Route"
      >
        <MapPin className="w-5 h-5 gold-text" />
      </a>
    </div>
  );
}

