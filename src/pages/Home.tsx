import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  useEffect(() => {
    // Fade up animations
    gsap.utils.toArray('.fade-up').forEach((el: any) => {
      gsap.fromTo(el, 
        { y: 50, opacity: 0 },
        {
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out"
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <main className="bg-vesper-warm-white">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen w-full flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-vesper-charcoal">
        <motion.div 
          className="absolute inset-0 w-full h-full z-0"
          style={{ y, opacity }}
        >
          <div className="absolute inset-0 bg-black/20 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1529141443657-61c0d29cb115?q=80&w=2669&auto=format&fit=crop" 
            alt="Amalfi Coast"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
        
        <div className="relative z-20 flex flex-col items-center mt-12">
          <motion.div className="inline-block px-4 py-1 border border-white/30 rounded-full text-[10px] uppercase tracking-widest text-white mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          >
            S/S 2024 Collection
          </motion.div>
          
          <motion.h1 
            className="text-[80px] md:text-[140px] lg:text-[180px] leading-[0.85] font-serif italic tracking-tight mb-8 text-white"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
          >
            Vesper
          </motion.h1>
          
          <motion.div 
            className="flex flex-col items-center gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <p className="font-serif text-xl md:text-3xl italic font-medium opacity-90 leading-relaxed text-white/90 max-w-md">
              Inspired by Italy.<br />
              Designed in Tangier.
            </p>
            <Link 
              to="/shop" 
              className="group relative overflow-hidden bg-white text-vesper-black px-12 py-5 rounded-[24px] text-[11px] uppercase tracking-[0.2em] transition-all hover:pr-14 inline-flex mt-4 font-bold"
            >
              Explore Collection
              <span className="absolute right-6 opacity-0 group-hover:opacity-100 transition-all">→</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="py-32 md:py-48 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="inline-block px-4 py-1 border border-vesper-green/20 rounded-full text-[10px] uppercase tracking-widest text-vesper-green mb-8 fade-up">The Philosophy</div>
        <h2 className="text-[48px] md:text-[80px] leading-[0.85] font-serif italic tracking-tight max-w-4xl fade-up">
          As the Mediterranean<br />
          meets Morocco.
        </h2>
        <div className="w-[1px] h-24 bg-vesper-stone/50 mt-16 fade-up" />
      </section>

      {/* Craftsmanship */}
      <section className="pb-32 px-6 max-w-7xl mx-auto text-center">
        <h2 className="text-[48px] md:text-[64px] leading-[0.85] font-serif italic tracking-tight mb-16 fade-up text-vesper-black">The Anatomy of Elegance</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {[
            { title: "Heavy Cotton", desc: "T-shirts are not made in linen. They're made with cotton and 320 GSM." },
            { title: "Moroccan Hands", desc: "Embroidered by artisans in Tangier using centuries-old techniques." },
            { title: "Timeless Cut", desc: "Silhouettes designed to outlast seasons, trends, and time itself." }
          ].map((item, i) => (
            <div key={i} className="fade-up bg-vesper-navy rounded-[32px] p-10 relative overflow-hidden group min-h-[300px] flex flex-col justify-between">
              <div className="absolute inset-0 bg-vesper-green/20 mix-blend-overlay"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 mb-12">
                  <span className="text-white text-sm italic font-serif">0{i+1}</span>
                </div>
              </div>
              <div className="relative z-10">
                <p className="text-white/60 text-[10px] uppercase tracking-widest mb-2">The Detail</p>
                <h3 className="font-serif text-2xl text-white mb-4">{item.title}</h3>
                <p className="text-[11px] text-white/80 leading-relaxed opacity-80 uppercase tracking-widest">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Campaign */}
      <section className="py-24 mb-24 bg-vesper-cream rounded-[32px] mx-6 md:mx-12 overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
          <div className="p-12 md:p-24 flex flex-col justify-center fade-up space-y-8 order-2 lg:order-1">
            <span className="text-[12px] uppercase tracking-[0.3em] font-medium text-vesper-green">Editorial No. 1</span>
            <h2 className="text-[56px] md:text-[80px] leading-[0.85] font-serif italic tracking-tight text-vesper-black">
              Quiet Luxury.<br />Loud Details.
            </h2>
            <div className="flex gap-2 items-center">
              <div className="w-8 h-px bg-vesper-charcoal/30"></div>
              <span className="text-[11px] opacity-80 uppercase tracking-widest text-vesper-charcoal">Positano, Italy</span>
            </div>
            <p className="text-vesper-olive text-sm font-medium leading-relaxed max-w-[280px] opacity-80 mt-4">
              A collection born from the warm coastal winds of Tangier and the meticulous tailoring of northern Italy.
            </p>
            <button className="mt-8 group relative overflow-hidden bg-vesper-charcoal text-white px-10 py-5 rounded-[24px] text-[11px] uppercase tracking-[0.2em] transition-all hover:pr-14 self-start">
              Read the Story
              <span className="absolute right-6 opacity-0 group-hover:opacity-100 transition-all">→</span>
            </button>
          </div>
          <div className="relative min-h-[500px] order-1 lg:order-2">
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2670&auto=format&fit=crop" 
              alt="Editorial"
              className="w-full h-full object-cover absolute inset-0"
            />
          </div>
        </div>
      </section>

    </main>
  );
}
