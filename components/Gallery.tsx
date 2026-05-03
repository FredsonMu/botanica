'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const images = [
  "/fotos/foto13.jpg",
  "/fotos/foto14.jpg",
  "/fotos/foto15.jpg"
];

export function Gallery() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-10 lg:px-20 bg-paper border-t border-ink/5">
      <div className="flex flex-col items-center text-center mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="font-decorative text-4xl md:text-5xl lg:text-7xl mb-6 text-ink"
        >
          A Beleza do Detalhe
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="font-serif text-lg text-ink/60 max-w-lg"
        >
          Porque a alta gastronomia não se mede apenas no sabor, mas na precisão silenciosa de cada gesto.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
        {images.map((src, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className={`relative aspect-[3/4] w-full overflow-hidden ${index === 1 ? 'md:mt-16' : ''} ${index === 2 ? 'md:mt-32' : ''}`}
          >
            <Image 
              src={src} 
              alt={`Galeria de detalhes ${index + 1}`} 
              fill 
              className="object-cover hover:scale-105 transition-transform duration-[1.5s] ease-out brightness-90 hover:brightness-100"
              quality={100}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
