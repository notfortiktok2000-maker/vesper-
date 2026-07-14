import { motion } from 'motion/react';

export default function About() {
  return (
    <main className="bg-vesper-warm-white min-h-screen pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6 text-center mb-24">
        <motion.h1 
          className="text-[56px] md:text-[80px] leading-[0.85] font-serif italic tracking-tight mb-8 text-vesper-black"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Our Story
        </motion.h1>
        <motion.p 
          className="font-serif text-xl md:text-2xl text-vesper-olive italic max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          VESPER began in Tangier, Morocco. A tribute to Italian elegance, Mediterranean culture, and the timeless art of tailoring.
        </motion.p>
      </div>

      <div className="max-w-[100rem] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
        <motion.div 
          className="aspect-[4/5] rounded-[32px] overflow-hidden"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1498307833015-e7b400441eb8?q=80&w=2728&auto=format&fit=crop" 
            alt="Amalfi Coast"
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <motion.div 
          className="space-y-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h2 className="font-serif text-4xl">The Vision</h2>
          <div className="space-y-6 text-vesper-charcoal/80 leading-relaxed">
            <p>
              Growing up with the warm breeze of the Strait of Gibraltar, our founder was fascinated by the effortless sophistication of Italian style. The way a linen shirt catches the afternoon sun in Positano, or how a double-breasted blazer moves down the streets of Milan.
            </p>
            <p>
              VESPER was born from a desire to capture those fleeting moments. Every collection we design is an homage to a specific destination—Milan, Amalfi, Lake Como, Florence. 
            </p>
            <p>
              We blend the meticulous craftsmanship found in Moroccan ateliers with the timeless aesthetics of European summers. We don't just create clothes; we curate memories of quiet luxury.
            </p>
          </div>
          
          <div className="pt-8">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Signature_of_Giorgio_Armani.svg/1280px-Signature_of_Giorgio_Armani.svg.png" className="w-32 opacity-30" alt="Signature" />
          </div>
        </motion.div>
      </div>
    </main>
  );
}
