import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Minus, Plus, ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Product() {
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState<string | null>('description');

  useEffect(() => {
    // Reveal text elements
    gsap.utils.toArray('.product-reveal').forEach((el: any, i) => {
      gsap.fromTo(el, 
        { y: 30, opacity: 0 },
        {
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: i * 0.1,
          ease: "power2.out"
        }
      );
    });
  }, []);

  const mainImage = "https://i.ibb.co/5XMyL1Qq/T-shirt-mockup-studio-background-2-K-202607150023-2.jpg";

  return (
    <main className="bg-vesper-warm-white min-h-screen pt-24 pb-24">
      <div className="max-w-[100rem] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 relative">
        
        {/* Product Image */}
        <div className="space-y-6">
          <div className="aspect-[3/4] rounded-[24px] overflow-hidden bg-vesper-cream">
            <img 
              src={mainImage} 
              alt="Product detail" 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Product Info (Sticky) */}
        <div className="relative">
          <div className="lg:sticky lg:top-32 space-y-12">
            
            <div className="space-y-4 product-reveal">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] uppercase tracking-widest opacity-60 font-bold italic">N° 01/100</span>
                <span className="text-[10px] font-mono tracking-tighter uppercase">T-Shirts</span>
              </div>
              <div className="flex justify-between items-start">
                <h1 className="text-[48px] md:text-[64px] leading-[0.85] font-serif italic tracking-tight text-vesper-terracotta">Midnight Heavyweight Tee</h1>
                <p className="font-serif text-2xl">199 DH</p>
              </div>
              <div className="h-px bg-vesper-charcoal/10 w-full mt-4 mb-4"></div>
              <p className="text-[11px] uppercase tracking-widest text-vesper-stone font-medium">100% Cotton / 320 GSM</p>
            </div>

            {/* Size Selector */}
            <div className="space-y-4 product-reveal">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em]">
                <span>Size</span>
                <button className="text-vesper-stone hover:text-vesper-charcoal transition-colors border-b border-vesper-charcoal">Size Guide</button>
              </div>
              <div className="grid grid-cols-5 gap-3">
                {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                  <button 
                    key={size}
                    className="py-3 border border-vesper-stone/50 rounded-xl text-sm hover:border-vesper-charcoal hover:bg-vesper-charcoal hover:text-vesper-cream transition-all"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-4 product-reveal">
              <div className="flex items-center justify-between border border-vesper-stone/50 rounded-[24px] px-6 py-5 w-32">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="hover:text-vesper-gold transition-colors"><Minus className="w-4 h-4" /></button>
                <span className="text-[11px] uppercase tracking-widest font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="hover:text-vesper-gold transition-colors"><Plus className="w-4 h-4" /></button>
              </div>
              <button className="flex-1 group relative overflow-hidden bg-vesper-charcoal text-white px-10 py-5 rounded-[24px] text-[11px] uppercase tracking-[0.2em] transition-all hover:pr-14">
                Add to Bag
                <span className="absolute right-6 opacity-0 group-hover:opacity-100 transition-all">→</span>
              </button>
            </div>

            {/* Accordion */}
            <div className="pt-8 border-t border-vesper-stone/20 space-y-2 product-reveal">
              {[
                { id: 'description', title: 'Description', content: 'Crafted from 100% cotton in a heavy 320 GSM weight, this tee offers a structured, relaxed silhouette built to outlast seasons.' },
                { id: 'materials', title: 'Materials & Care', content: '100% Cotton (320 GSM). Machine wash cold inside out. Hang dry to preserve the structured fit.' },
                { id: 'shipping', title: 'Shipping & Returns', content: 'Delivered all over Morocco. Returns accepted within 14 days of delivery in original condition.' }
              ].map((item) => (
                <div key={item.id} className="border-b border-vesper-stone/20 last:border-0">
                  <button 
                    className="w-full py-4 flex justify-between items-center text-left group"
                    onClick={() => setActiveAccordion(activeAccordion === item.id ? null : item.id)}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] group-hover:opacity-70 transition-opacity">{item.title}</span>
                    <motion.div
                      animate={{ rotate: activeAccordion === item.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-4 h-4 text-vesper-stone" />
                    </motion.div>
                  </button>
                  <motion.div 
                    initial={false}
                    animate={{ 
                      height: activeAccordion === item.id ? 'auto' : 0,
                      opacity: activeAccordion === item.id ? 1 : 0,
                      marginBottom: activeAccordion === item.id ? 16 : 0
                    }}
                    className="overflow-hidden"
                  >
                    <p className="text-vesper-olive text-sm leading-relaxed">{item.content}</p>
                  </motion.div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}
