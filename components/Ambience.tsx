'use client';

import { motion, Variants } from 'motion/react';
import Image from 'next/image';

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const } }
};

export function Ambience() {
  return (
    <>
      <section className="py-20 md:py-32 px-6 md:px-10 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 bg-[#EBE7DF]">
        <motion.div 
          className="w-full aspect-square relative oval-mask overflow-hidden mx-auto lg:mx-0 max-w-lg shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)]"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <Image 
            src="/fotos/foto10.jpg" 
            alt="Ambiente relaxante" 
            fill 
            className="object-cover"
            quality={100}
          />
        </motion.div>

        <motion.div 
          className="flex flex-col justify-center"
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeIn} className="font-decorative text-5xl md:text-6xl lg:text-7xl leading-[1.0] mb-8">
            A arte do detalhe.<br/> Uma paixão servida.
          </motion.h2>
          <motion.p variants={fadeIn} className="text-lg font-serif text-ink/70 leading-relaxed max-w-md mb-10">
            A nossa cozinha é feita de sorrisos, rigor técnico e dedicação. Por trás de cada prato existe uma equipa que honra a frescura de cada ingrediente, garantindo que lhe entregamos não apenas uma refeição, mas uma experiência vibrante selada com alma.
          </motion.p>
          <motion.div variants={fadeIn}>
            <button className="bg-olive text-white px-8 py-4 rounded-full uppercase tracking-widest text-xs font-semibold hover:bg-ink transition-colors duration-500">
              Faça a sua Reserva
            </button>
          </motion.div>
        </motion.div>
      </section>

      <section className="h-[70vh] w-full relative">
        <Image 
          src="/fotos/foto11.jpg" 
          alt="Delivery experiences" 
          fill 
          className="object-cover"
          quality={100}
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <h2 className="font-decorative text-white text-5xl md:text-7xl">Experiência Botânica em Casa</h2>
        </div>
      </section>
    </>
  );
}
