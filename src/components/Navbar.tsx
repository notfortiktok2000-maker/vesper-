import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, Menu } from 'lucide-react';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    
    // Hide navbar when scrolling down, show when scrolling up
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0, x: "-50%" },
        hidden: { y: "-150%", x: "-50%" }
      }}
      initial="visible"
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      className="fixed top-6 left-1/2 w-[90%] md:w-[80%] max-w-7xl z-50 flex justify-between items-center bg-white/40 backdrop-blur-xl border border-white/20 px-6 md:px-8 py-4 rounded-[100px] shadow-sm text-vesper-black"
    >
      <div className="flex items-center gap-8 lg:w-1/3">
        <Link to="/shop" className="hidden md:block text-[11px] uppercase tracking-widest font-medium hover:opacity-50 transition-opacity">
          Shop
        </Link>
        <Link to="/about" className="hidden md:block text-[11px] uppercase tracking-widest font-medium hover:opacity-50 transition-opacity">
          Story
        </Link>
        <Link to="/journal" className="hidden md:block text-[11px] uppercase tracking-widest font-medium hover:opacity-50 transition-opacity">
          Journal
        </Link>
        <button className="md:hidden">
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <Link 
        to="/" 
        className="text-2xl font-serif tracking-tighter italic font-medium lg:w-1/3 text-center"
      >
        Vesper
      </Link>

      <div className="flex items-center justify-end gap-6 lg:w-1/3 text-[11px] uppercase tracking-widest font-medium">
        <Link to="/contact" className="hidden md:block hover:opacity-50 transition-opacity">
          Contact
        </Link>
        <button className="hidden md:block hover:opacity-50 transition-opacity">
          EN
        </button>
        <button className="hover:opacity-50 transition-opacity">
          <Search className="w-4 h-4" strokeWidth={2} />
        </button>
        <button className="hover:opacity-50 transition-opacity flex items-center gap-2">
          <ShoppingBag className="w-4 h-4" strokeWidth={2} />
          <span className="hidden md:inline-block">(0)</span>
        </button>
      </div>
    </motion.header>
  );
}
