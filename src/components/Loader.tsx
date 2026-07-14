import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading
    const duration = 2500; // 2.5 seconds
    const intervalTime = 50;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);

      if (currentStep >= steps) {
        clearInterval(interval);
        setTimeout(onComplete, 800); // Wait a bit before completing
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-vesper-cream text-vesper-charcoal"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex flex-col items-center">
        <motion.div 
          className="mb-8 text-4xl tracking-[0.2em] font-serif"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          VESPER
        </motion.div>
        
        <motion.div 
          className="relative flex items-center justify-center w-16 h-16 mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {/* Animated compass-like element */}
          <motion.div 
            className="absolute inset-0 border border-vesper-stone rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, ease: "linear", repeat: Infinity }}
          />
          <motion.div 
            className="absolute w-1 h-8 bg-vesper-charcoal rounded-full"
            style={{ originY: "100%" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
          />
          <div className="absolute w-2 h-2 rounded-full bg-vesper-charcoal" />
        </motion.div>

        <motion.div 
          className="text-xs tracking-widest text-vesper-stone uppercase font-sans mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          45.4642° N, 9.1900° E
        </motion.div>
        
        <motion.div 
          className="w-48 h-[1px] bg-vesper-stone/30 mt-4 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <motion.div 
            className="h-full bg-vesper-charcoal"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1, ease: "linear" }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
