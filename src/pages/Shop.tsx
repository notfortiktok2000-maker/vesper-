import { useEffect } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function Shop() {
  useEffect(() => {
    gsap.utils.toArray('.product-card').forEach((el: any, i) => {
      gsap.fromTo(el, 
        { y: 50, opacity: 0 },
        {
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: i % 3 * 0.1, // Stagger effect for grid
          ease: "power2.out"
        }
      );
    });
  }, []);

  const products = [
    { img: "https://i.ibb.co/5XMyL1Qq/T-shirt-mockup-studio-background-2-K-202607150023-2.jpg", title: "Midnight Heavyweight Tee", price: "199 DH", category: "T-Shirts" },
    { img: "https://i.ibb.co/v6RYV5WB/T-shirt-mockup-studio-background-2-K-202607150023-1.jpg", title: "Sand Dune Essential Tee", price: "199 DH", category: "T-Shirts" },
    { img: "https://i.ibb.co/ksTCQHXg/T-shirt-mockup-studio-background-2-K-202607150023.jpg", title: "Onyx Structured Tee", price: "199 DH", category: "T-Shirts" }
  ];

  return (
    <main className="bg-vesper-warm-white min-h-screen pt-32 pb-24">
      <div className="max-w-[100rem] mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div>
            <h1 className="text-[56px] md:text-[80px] leading-[0.85] font-serif italic tracking-tight mb-4">Collection</h1>
            <p className="text-[11px] uppercase tracking-[0.2em] opacity-60 font-bold italic">Spring / Summer</p>
          </div>
          
          <div className="flex gap-6 text-[10px] font-bold uppercase tracking-[0.2em] overflow-x-auto pb-2 w-full md:w-auto">
            <button className="text-vesper-charcoal border-b border-vesper-charcoal pb-1 whitespace-nowrap">All</button>
            <button className="text-vesper-stone hover:text-vesper-charcoal transition-colors whitespace-nowrap">Outerwear</button>
            <button className="text-vesper-stone hover:text-vesper-charcoal transition-colors whitespace-nowrap">Tops</button>
            <button className="text-vesper-stone hover:text-vesper-charcoal transition-colors whitespace-nowrap">Bottoms</button>
            <button className="text-vesper-stone hover:text-vesper-charcoal transition-colors whitespace-nowrap">Shoes</button>
          </div>
        </motion.div>

        {/* Masonry-ish Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {products.map((item, i) => (
            <Link to="/product" key={i} className="product-card group block p-6 bg-vesper-cream rounded-[32px] border border-vesper-stone/20" data-cursor="View">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[24px] mb-6 shadow-sm">
                <img 
                  src={item.img} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] uppercase tracking-widest opacity-60 font-bold italic">Collection</span>
                <span className="text-[10px] font-mono tracking-tighter uppercase">{item.category}</span>
              </div>
              <h3 className="font-serif text-xl text-vesper-terracotta mb-2">{item.title}</h3>
              <div className="h-px bg-vesper-charcoal/10 w-full mt-2 mb-4"></div>
              <div className="flex justify-between items-center">
                <span className="font-serif text-lg">{item.price}</span>
                <span className="text-[10px] uppercase tracking-widest border-b border-vesper-charcoal cursor-pointer">View Details</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-32 text-center">
          <button className="group relative overflow-hidden bg-vesper-charcoal text-white px-10 py-5 rounded-[24px] text-[11px] uppercase tracking-[0.2em] transition-all hover:pr-14">
            Load More
            <span className="absolute right-6 opacity-0 group-hover:opacity-100 transition-all">→</span>
          </button>
        </div>
      </div>
    </main>
  );
}
