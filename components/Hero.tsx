'use client';

import { motion, useScroll, useTransform, Variants } from 'motion/react';
import Image from 'next/image';
import { useRef } from 'react';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacityFade = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-ink">
      <motion.div style={{ y: yParallax, opacity: opacityFade }} className="absolute inset-0 z-0">
        <Image 
          src="/fotos/foto1.jpg" 
          alt="Botânica Interior" 
          fill 
          className="object-cover brightness-[0.55]"
          quality={100}
          priority
        />
        {/* Subtle gradient to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/20" />
      </motion.div>
      
      <div className="relative z-10 text-white flex flex-col items-center text-center mt-20 px-6">
        <motion.span 
          initial={{ opacity: 0, y: 15 }} 
          animate={{ opacity: 0.8, y: 0 }} 
          transition={{ delay: 0.4, duration: 1 }}
          className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-medium mb-6"
        >
          O Essencial, Elevado
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1.2, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-decorative text-7xl md:text-9xl lg:text-[150px] leading-[0.8] tracking-[-0.02em] font-medium"
        >
          Botânica.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }} 
          animate={{ opacity: 0.6 }} 
          transition={{ duration: 1, delay: 1 }}
          className="font-serif text-lg md:text-xl max-w-md mx-auto italic mt-6"
        >
          Onde o respeito pela terra encontra a quietude do tempo.
        </motion.p>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10 pointer-events-none"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-white/50">Descobrir</span>
        <div className="w-[1px] h-12 bg-white/20 overflow-hidden relative">
           <motion.div 
             animate={{ y: ["-100%", "100%"] }} 
             transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
             className="w-full h-1/2 bg-white absolute top-0" 
           />
        </div>
      </motion.div>
    </section>
  );
}
