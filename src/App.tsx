import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Calendar, Users, ChevronRight, Star, MapPin, Wifi, Car, Coffee, Maximize2, ShieldCheck, Clock, Check, ChevronLeft } from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans text-neutral-200 antialiased selection:bg-gold selection:text-darker min-h-screen bg-darker flex flex-col">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-500 border-b border-white/5 ${
          isScrolled ? 'bg-darker/90 backdrop-blur-md py-4 shadow-2xl' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="font-serif text-2xl tracking-wide text-white uppercase leading-none">Chrismar</span>
            <span className="font-sans text-[0.65rem] tracking-[0.3em] text-gold uppercase mt-1">Hotel Lusaka</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-10 text-xs font-medium tracking-[0.1em] uppercase text-white/80">
            <a href="#about" className="hover:text-gold transition-colors">About</a>
            <a href="#rooms" className="hover:text-gold transition-colors">Rooms</a>
            <a href="#gallery" className="hover:text-gold transition-colors">Gallery</a>
            <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
          </div>

          <button className="hidden md:block bg-gold text-darker px-7 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-gold-light transition-all duration-300">
            Book Now
          </button>

          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-darker flex flex-col items-center justify-center space-y-8"
          >
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="font-serif text-2xl text-white">About</a>
            <a href="#rooms" onClick={() => setMobileMenuOpen(false)} className="font-serif text-2xl text-white">Rooms</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="font-serif text-2xl text-white">Gallery</a>
            <button className="bg-gold text-darker px-8 py-4 text-sm uppercase tracking-widest font-semibold">
              Book Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1542314831-c6a4d27ece86?ixlib=rb-4.0.3&auto=format&fit=crop&w=2500&q=80" 
            alt="Luxury Room at Chrismar Hotel" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-darker/70 via-darker/40 to-darker"></div>
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-gold font-sans uppercase tracking-[0.4em] text-[10px] md:text-xs font-semibold mb-8 block">
              Welcome to Prestige
            </span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-light leading-[1.05] tracking-tight mb-8">
              Experience Refined <br className="hidden md:block"/> Comfort in Lusaka
            </h1>
            <p className="text-neutral-300 font-light text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
              Discover unparalleled luxury and impeccable service at Chrismar Hotel. A sanctuary of elegance in the heart of Zambia.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-wrap justify-center items-center gap-6 text-xs uppercase tracking-widest text-white/80"
          >
            <span className="flex items-center gap-2"><Wifi size={14} className="text-gold" /> Free WiFi</span>
            <span className="flex items-center gap-2"><Car size={14} className="text-gold" /> Free Parking</span>
            <span className="flex items-center gap-2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold"><path d="M2 6c.6 0 1.2-.2 1.6-.6C4 5 4.5 4.8 5 4.8s1 .2 1.4.6C6.8 5.8 7.4 6 8 6s1.2-.2 1.6-.6C10 5 10.5 4.8 11 4.8s1 .2 1.4.6c.4.4 1 .6 1.6.6s1.2-.2 1.6-.6c.4-.4.9-.6 1.4-.6s1 .2 1.4.6c.4.4 1 .6 1.6.6"/><path d="M2 12c.6 0 1.2-.2 1.6-.6.4-.4.9-.6 1.4-.6s1 .2 1.4.6c.4.4 1 .6 1.6.6s1.2-.2 1.6-.6c.4-.4.9-.6 1.4-.6s1 .2 1.4.6c.4.4 1 .6 1.6.6s1.2-.2 1.6-.6c.4-.4.9-.6 1.4-.6s1 .2 1.4.6c.4.4 1 .6 1.6.6"/><path d="M2 18c.6 0 1.2-.2 1.6-.6.4-.4.9-.6 1.4-.6s1 .2 1.4.6c.4.4 1 .6 1.6.6s1.2-.2 1.6-.6c.4-.4.9-.6 1.4-.6s1 .2 1.4.6c.4.4 1 .6 1.6.6s1.2-.2 1.6-.6c.4-.4.9-.6 1.4-.6s1 .2 1.4.6c.4.4 1 .6 1.6.6"/></svg> Pool</span>
            <span className="flex items-center gap-2"><Clock size={14} className="text-gold" /> 24/7 Service</span>
          </motion.div>
        </div>
      </section>

      {/* Booking Bar */}
      <section className="relative z-20 -mt-24 px-6 max-w-6xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center justify-between shadow-2xl rounded-none relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gold"></div>
          <div className="flex flex-col md:flex-row gap-6 w-full text-darker">
            <div className="flex-1 border-b md:border-b-0 md:border-r border-neutral-200 pb-4 md:pb-0 pr-4">
              <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-medium mb-2 block box-border">Check-in</label>
              <div className="flex items-center gap-3">
                <Calendar size={18} className="text-gold" />
                <input type="date" className="bg-transparent focus:outline-none w-full font-serif text-lg p-0" />
              </div>
            </div>
            <div className="flex-1 border-b md:border-b-0 md:border-r border-neutral-200 pb-4 md:pb-0 pr-4">
              <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-medium mb-2 block">Check-out</label>
              <div className="flex items-center gap-3">
                <Calendar size={18} className="text-gold" />
                <input type="date" className="bg-transparent focus:outline-none w-full font-serif text-lg p-0" />
              </div>
            </div>
            <div className="flex-1 pb-4 md:pb-0 pr-4">
              <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-medium mb-2 block">Guests</label>
              <div className="flex items-center gap-3">
                <Users size={18} className="text-gold" />
                <select className="bg-transparent focus:outline-none w-full font-serif text-lg p-0 appearance-none">
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4+ Guests</option>
                </select>
              </div>
            </div>
          </div>
          <button className="w-full md:w-auto bg-darker text-gold px-10 py-5 text-xs uppercase tracking-widest font-semibold hover:bg-neutral-900 transition-colors whitespace-nowrap flex items-center justify-center gap-2">
            Check Availability <ChevronRight size={16} />
          </button>
        </motion.div>
      </section>

      {/* Floating Action Button & Urgency Element */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2, duration: 0.5 }}
          className="bg-darker/90 backdrop-blur-sm border border-gold/30 px-4 py-2 hidden md:flex items-center gap-2 text-xs text-white shadow-xl"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
          </span>
          Limited rooms available this week
        </motion.div>
        <button className="bg-gold text-darker px-6 py-4 flex items-center gap-2 font-semibold text-xs tracking-widest uppercase shadow-2xl hover:bg-gold-light transition-colors group">
          Book Your Stay Now 
          <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Rooms Section */}
      <RoomsSection />

      {/* Testimonial Section */}
      <section className="bg-neutral-900 py-32 px-6 border-y border-white/5">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="flex justify-center gap-1 mb-10">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} className={i < 4 ? "fill-gold text-gold" : "fill-gold/20 text-gold/20"} />
            ))}
          </div>
          <p className="font-serif text-3xl md:text-5xl text-white italic leading-snug mb-10 font-light">
            "Amazing stay, very comfortable and clean. The attention to detail at Chrismar Hotel is simply unmatched. A true luxury experience in Lusaka."
          </p>
          <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-gold font-semibold">
            — ⭐ 4.2/5 Guest Review
          </span>
        </motion.div>
      </section>

      {/* Gallery Section */}
      <GallerySection />

      {/* Footer */}
      <footer id="contact" className="bg-darker pt-32 pb-12 px-6 border-t border-white/5 mt-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20"
        >
          <div>
            <span className="font-serif text-3xl tracking-wide text-white uppercase leading-none block mb-6">Chrismar</span>
            <p className="text-neutral-400 text-sm font-light leading-relaxed mb-6">
              Experience refined comfort and world-class luxury at Chrismar Hotel. Your unforgettable stay in Lusaka begins here.
            </p>
            <div className="flex gap-4">
              {/* Social icons placeholder */}
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-colors cursor-pointer"><div className="w-4 h-4 bg-current" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} /></div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-serif text-xl mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-neutral-400 font-light">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold mt-1 shrink-0" />
                <span>123 Luxury Avenue,<br/>Lusaka, Zambia</span>
              </li>
              <li>info@chrismarhotel.com</li>
              <li>+260 211 123 456</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-xl mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-neutral-400 font-light">
              <li><a href="#" className="hover:text-gold transition-colors">Our Story</a></li>
              <li><a href="#rooms" className="hover:text-gold transition-colors">Accommodation</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Dining & Bar</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Spa & Wellness</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-xl mb-6">Newsletter</h4>
            <p className="text-sm text-neutral-400 font-light mb-4">Subscribe for exclusive offers and updates.</p>
            <div className="flex border-b border-white/20 pb-2">
              <input type="email" placeholder="Email Address" className="bg-transparent focus:outline-none w-full text-sm text-white" />
              <button className="text-gold uppercase text-xs tracking-wider font-semibold hover:text-white transition-colors">Subscribe</button>
            </div>
          </div>
        </motion.div>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-xs text-neutral-500 font-light">
          <p>© 2026 Chrismar Hotel. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Extracted Gallery Section Component for cleaner code
function GallerySection() {
  const [activeTab, setActiveTab] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImg, setCurrentImg] = useState('');

  const categories = ['All', 'Hotel Rooms', 'Bathrooms', 'Parking Area'];

  const images = [
    { src: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Hotel Rooms' },
    { src: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Bathrooms' },
    { src: 'https://images.unsplash.com/photo-1621293954908-907159247fc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Parking Area' },
    { src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Hotel Rooms' },
    { src: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Bathrooms' },
    { src: 'https://images.unsplash.com/photo-1543880436-bbfba9eb9fcf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Parking Area' },
  ];

  const filteredImages = activeTab === 'All' 
    ? images 
    : images.filter(img => img.category === activeTab);

  const openLightbox = (src: string) => {
    setCurrentImg(src);
    setLightboxOpen(true);
  };

  return (
    <section id="gallery" className="py-32 px-6 max-w-7xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-20"
      >
        <span className="text-gold font-sans uppercase tracking-[0.4em] text-[10px] md:text-xs font-semibold mb-6 block">Visual Journey</span>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-12 font-light tracking-tight">Explore Chrismar Hotel</h2>
        
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-2 text-xs uppercase tracking-widest transition-all duration-300 border ${
                activeTab === category 
                  ? 'border-gold bg-gold text-darker font-semibold' 
                  : 'border-white/20 text-neutral-400 hover:border-gold hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredImages.map((img, i) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={img.src + i}
              className="group relative aspect-square overflow-hidden cursor-pointer bg-neutral-900"
              onClick={() => openLightbox(img.src)}
            >
              <img 
                src={img.src} 
                alt={img.category} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 group-hover:opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Maximize2 size={32} className="text-white" />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-darker/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
            onClick={() => setLightboxOpen(false)}
          >
            <button 
              className="absolute top-8 right-8 text-white hover:text-gold transition-colors"
              onClick={() => setLightboxOpen(false)}
            >
              <X size={40} strokeWidth={1} />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={currentImg} 
              alt="Gallery Preview" 
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function RoomsSection() {
  const [selectedRoom, setSelectedRoom] = useState<any>(null);

  const rooms = [
    {
      id: "deluxe",
      name: "Deluxe King Room",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80",
      price: "$250",
      size: "45 sqm",
      view: "City View",
      description: "A meticulously designed space featuring a luxurious king-sized bed, elegant furnishings, and breathtaking views of the city skyline. Perfect for business travelers or couples seeking a memorable stay.",
      features: ["Premium King Bed", "En-suite bathroom with rain shower", "Nespresso coffee machine", "55-inch Smart TV", "Mini-bar"],
      services: ["24-hour room service", "Turndown service", "Complimentary high-speed WiFi", "Access to fitness center"],
      gallery: [
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ]
    },
    {
      id: "executive",
      name: "Executive Suite",
      image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80",
      price: "$450",
      size: "65 sqm",
      view: "City View",
      description: "Experience elevated residential-style living in our Executive Suite. Features a separated living area, expansive windows, and a marble bathroom. The perfect retreat after a long day in Lusaka.",
      features: ["Unparalleled City Views", "Separate living and sleeping areas", "Deep soaking bathtub", "Walk-in closet", "Exclusive Executive Lounge access"],
      services: ["Dedicated concierge", "Complimentary pressing of 2 items", "Evening cocktails in Lounge", "Priority check-in"],
      gallery: [
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1590490359683-658d3d23f972?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ]
    },
    {
      id: "presidential",
      name: "Presidential Penthouse",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80",
      price: "$950",
      size: "120 sqm",
      view: "Panoramic View",
      description: "Our crown jewel. The Presidential Penthouse offers unmatched luxury with panoramic views, exquisite custom furnishings, a private dining area, and uncompromising attention to detail.",
      features: ["Panoramic 360-degree views", "Private dining room for 8", "Kitchenette", "Jacuzzi overlooking the city", "Premium surround sound system"],
      services: ["Personal butler 24/7", "Private airport transfer", "In-room massage therapy (1 hr include)", "Chef-prepared in-room breakfast"],
      gallery: [
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1618221118493-9cfa1a68aec3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ]
    }
  ];

  return (
    <>
      <section id="rooms" className="py-32 md:py-40 px-6 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-gold font-sans uppercase tracking-[0.4em] text-[10px] md:text-xs font-semibold mb-6 block">
            Signature Accommodation
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-light tracking-tight">Our Rooms & Suites</h2>
          <div className="w-px h-16 bg-gold/50 mx-auto mt-10"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {rooms.map((room, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="group flex flex-col"
            >
              <div 
                className="relative overflow-hidden aspect-[4/5] mb-6 cursor-pointer"
                onClick={() => setSelectedRoom(room)}
              >
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-darker/20 group-hover:bg-transparent transition-colors duration-500"></div>
                <div className="absolute bottom-0 left-0 bg-darker p-4 pr-6 flex items-end gap-2">
                  <span className="font-serif text-2xl text-white">{room.price}</span>
                  <span className="text-xs text-neutral-400 mb-1">/ night</span>
                </div>
              </div>
              <div className="flex flex-col flex-1">
                <h3 className="font-serif text-2xl text-white mb-2">{room.name}</h3>
                <p className="text-sm text-neutral-400 font-light flex items-center gap-3 mb-6">
                  <span>{room.size}</span>
                  <span className="w-1 h-1 rounded-full bg-gold"></span>
                  <span>{room.view}</span>
                </p>
                <button 
                  onClick={() => setSelectedRoom(room)}
                  className="mt-auto self-start flex items-center gap-2 text-xs uppercase tracking-widest text-gold font-semibold hover:text-white transition-colors"
                >
                  View Details <ChevronRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Room Details Modal */}
      <AnimatePresence>
        {selectedRoom && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-darker/95 backdrop-blur-sm flex items-center justify-center p-0 md:p-6"
            onClick={() => setSelectedRoom(null)}
          >
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-neutral-900 w-full h-full md:h-auto md:max-h-[90vh] md:max-w-5xl md:rounded-sm overflow-hidden shadow-2xl flex flex-col md:flex-row relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-4 z-10 bg-darker/50 hover:bg-darker text-white p-2 rounded-full backdrop-blur-md transition-colors"
                onClick={() => setSelectedRoom(null)}
              >
                <X size={20} />
              </button>

              {/* Gallery Carousel */}
              <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-black">
                <RoomGallery images={selectedRoom.gallery} />
              </div>

              {/* Details Content */}
              <div className="w-full md:w-1/2 p-6 md:p-10 overflow-y-auto max-h-[calc(100vh-16rem)] md:max-h-[90vh]">
                <div className="flex justify-between items-end border-b border-white/10 pb-6 mb-6">
                  <div>
                    <span className="text-gold font-sans uppercase tracking-[0.2em] text-[10px] font-semibold mb-2 block">
                      {selectedRoom.size} • {selectedRoom.view}
                    </span>
                    <h2 className="font-serif text-3xl text-white">{selectedRoom.name}</h2>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-3xl text-gold">{selectedRoom.price}</span>
                    <span className="text-xs text-neutral-400 block">/ night</span>
                  </div>
                </div>

                <p className="text-neutral-300 font-light text-sm leading-relaxed mb-8">
                  {selectedRoom.description}
                </p>

                <div className="space-y-8">
                  <div>
                    <h4 className="text-white font-serif text-xl mb-4 flex items-center gap-2">
                      <Star size={18} className="text-gold" /> Key Features
                    </h4>
                    <ul className="grid grid-cols-1 gap-3">
                      {selectedRoom.features.map((feature: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-neutral-400">
                          <Check size={16} className="text-gold mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-white font-serif text-xl mb-4 flex items-center gap-2">
                      <ShieldCheck size={18} className="text-gold" /> Included Services
                    </h4>
                    <ul className="grid grid-cols-1 gap-3">
                      {selectedRoom.services.map((service: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-neutral-400">
                          <Check size={16} className="text-gold mt-0.5 shrink-0" />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-white/10">
                  <button className="w-full bg-gold text-darker py-4 text-xs uppercase tracking-widest font-semibold hover:bg-gold-light transition-colors">
                    Reserve This Room
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function RoomGallery({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="relative w-full h-full group">
      <AnimatePresence initial={false}>
        <motion.img
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          src={images[currentIndex]}
          alt="Room layout"
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </AnimatePresence>
      
      {images.length > 1 && (
        <>
          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 z-10">
            {images.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setCurrentIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? 'bg-gold w-6' : 'bg-white/50'}`}
              />
            ))}
          </div>
          
          <button 
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-darker/40 hover:bg-darker/80 text-white p-2 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-darker/40 hover:bg-darker/80 text-white p-2 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}
    </div>
  );
}
