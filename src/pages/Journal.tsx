import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Journal() {
  const articles = [
    {
      img: "https://images.unsplash.com/photo-1516483638261-f40af5bf2228?q=80&w=2574&auto=format&fit=crop",
      category: "Travel",
      title: "72 Hours in Lake Como",
      desc: "A weekend guide to the most elegant shores in Northern Italy, featuring our favorite hidden villas and lakeside trattorias."
    },
    {
      img: "https://images.unsplash.com/photo-1549488497-35ad9508544f?q=80&w=2574&auto=format&fit=crop",
      category: "Architecture",
      title: "The Lines of Milan",
      desc: "How rationalist architecture and mid-century modernism influenced our latest collection of structured outerwear."
    },
    {
      img: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?q=80&w=2831&auto=format&fit=crop",
      category: "Craftsmanship",
      title: "The Art of Linen",
      desc: "A journey to the historic mills of Tuscany where our signature summer fabrics are woven."
    }
  ];

  return (
    <main className="bg-vesper-warm-white min-h-screen pt-32 pb-24">
      <div className="max-w-[100rem] mx-auto px-6 md:px-12">
        <motion.div 
          className="mb-24 text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="inline-block px-4 py-1 border border-vesper-green/20 rounded-full text-[10px] uppercase tracking-widest text-vesper-green mb-8">Dispatches</div>
          <h1 className="text-[56px] md:text-[80px] leading-[0.85] font-serif italic tracking-tight mb-8 text-vesper-black">The Journal</h1>
          <p className="font-serif text-xl italic text-vesper-olive">Stories of travel, architecture, and the pursuit of slow living.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {articles.map((article, i) => (
            <motion.article 
              key={i}
              className="group cursor-pointer bg-vesper-cream p-6 rounded-[32px] border border-vesper-stone/20"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 + (i * 0.1) }}
            >
              <div className="aspect-[4/3] rounded-[24px] overflow-hidden mb-6 shadow-sm" data-cursor="Read">
                <img 
                  src={article.img} 
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-4 mb-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-vesper-stone italic">{article.category}</p>
                <div className="h-px bg-vesper-charcoal/10 flex-1"></div>
              </div>
              <h2 className="font-serif text-3xl mb-4 group-hover:text-vesper-terracotta transition-colors">{article.title}</h2>
              <p className="text-vesper-olive text-[11px] uppercase tracking-widest opacity-80 leading-relaxed font-medium">{article.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}
