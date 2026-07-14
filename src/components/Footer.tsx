import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-vesper-stone/20 py-24 px-6 md:px-12 mt-32 rounded-t-[32px] text-vesper-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        
        {/* Brand / Newsletter */}
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-[48px] leading-[0.85] font-serif italic tracking-tight text-vesper-black">Vesper</h2>
          <p className="font-serif text-vesper-olive text-lg max-w-sm italic opacity-80">
            "Il dolce far niente." <br />
            The sweetness of doing nothing.
          </p>
          
          <div className="pt-8 max-w-md">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 text-vesper-stone">Join the Journal</h3>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-vesper-stone/30 py-3 text-sm focus:outline-none focus:border-vesper-charcoal transition-colors placeholder:text-vesper-stone/50"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 hover:text-vesper-terracotta transition-colors">
                <ArrowRight className="w-5 h-5" strokeWidth={1} />
              </button>
            </div>
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-8 text-vesper-stone">Explore</h3>
          <ul className="space-y-4 text-[11px] uppercase tracking-widest font-medium">
            <li><Link to="/shop" className="hover:opacity-50 transition-opacity">Latest Collection</Link></li>
            <li><Link to="/about" className="hover:opacity-50 transition-opacity">Our Story</Link></li>
            <li><Link to="/journal" className="hover:opacity-50 transition-opacity">The Journal</Link></li>
            <li><Link to="/materials" className="hover:opacity-50 transition-opacity">Craftsmanship</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-8 text-vesper-stone">Support</h3>
          <ul className="space-y-4 text-[11px] uppercase tracking-widest font-medium">
            <li><Link to="/contact" className="hover:opacity-50 transition-opacity">Contact Us</Link></li>
            <li><Link to="/shipping" className="hover:opacity-50 transition-opacity">Shipping & Returns</Link></li>
            <li><Link to="/faq" className="hover:opacity-50 transition-opacity">FAQ</Link></li>
            <li><Link to="/terms" className="hover:opacity-50 transition-opacity">Terms & Privacy</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-vesper-stone/20 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-vesper-stone">
        <p className="text-vesper-black">&copy; {new Date().getFullYear()} VESPER MAISON.</p>
        <div className="flex gap-10">
          <a href="#" className="hover:text-vesper-black transition-colors italic">@vesper_living</a>
          <a href="#" className="hover:text-vesper-black transition-colors">Pinterest</a>
          <a href="#" className="hover:text-vesper-black transition-colors">TikTok</a>
        </div>
        <p className="text-vesper-black">Tangier / Milano</p>
      </div>
    </footer>
  );
}
