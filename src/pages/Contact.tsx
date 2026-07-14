import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <main className="bg-vesper-cream min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        
        <motion.div 
          className="space-y-12"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div>
            <h1 className="text-[56px] md:text-[80px] leading-[0.85] font-serif italic tracking-tight mb-6 text-vesper-black">Get in Touch</h1>
            <p className="font-serif text-xl italic text-vesper-olive">We would love to hear from you.</p>
          </div>

          <form className="space-y-8 max-w-md">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-vesper-stone">Name</label>
              <input type="text" className="w-full bg-transparent border-b border-vesper-stone/30 py-3 focus:outline-none focus:border-vesper-charcoal transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-vesper-stone">Email</label>
              <input type="email" className="w-full bg-transparent border-b border-vesper-stone/30 py-3 focus:outline-none focus:border-vesper-charcoal transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-vesper-stone">Message</label>
              <textarea rows={4} className="w-full bg-transparent border-b border-vesper-stone/30 py-3 focus:outline-none focus:border-vesper-charcoal transition-colors resize-none"></textarea>
            </div>
            <button type="button" className="group relative overflow-hidden bg-vesper-charcoal text-white px-10 py-5 rounded-[24px] text-[11px] uppercase tracking-[0.2em] transition-all hover:pr-14 flex items-center gap-4">
              Send Message
              <span className="absolute right-6 opacity-0 group-hover:opacity-100 transition-all">→</span>
            </button>
          </form>

          <div className="pt-12 border-t border-vesper-stone/20 grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-vesper-stone mb-4">Studio</h3>
              <address className="not-italic text-sm text-vesper-charcoal/80 space-y-1">
                <p>15 Rue de la Kasbah</p>
                <p>Tangier, 90000</p>
                <p>Morocco</p>
              </address>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-widest text-vesper-stone mb-4">Contact</h3>
              <div className="text-sm text-vesper-charcoal/80 space-y-1">
                <p>concierge@vesper.com</p>
                <p>+212 539 123 456</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="aspect-[3/4] rounded-[32px] overflow-hidden sticky top-32"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?q=80&w=2574&auto=format&fit=crop" 
            alt="Tangier Architecture"
            className="w-full h-full object-cover"
          />
        </motion.div>

      </div>
    </main>
  );
}
