'use client';

import { motion, Variants } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const } }
};

export function Marquee() {
  return (
    <div className="bg-olive py-6 overflow-hidden flex whitespace-nowrap border-y border-white/10 select-none">
      <motion.div 
        className="flex gap-8 items-center text-paper/80 uppercase tracking-[0.3em] text-xs font-semibold"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ ease: "linear", duration: 80, repeat: Infinity }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex gap-8 items-center">
            <span>Produtores Locais</span>
            <span className="text-paper/40">•</span>
            <span>Menu Sazonal</span>
            <span className="text-paper/40">•</span>
            <span>Zero Desperdício</span>
            <span className="text-paper/40">•</span>
            <span>Alta Gastronomia Natural</span>
            <span className="text-paper/40">•</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function Manifesto() {
  return (
    <>
      <section className="py-32 px-6 md:px-10 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center bg-paper">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="order-2 lg:order-1"
        >
          <motion.h3 variants={fadeIn} className="text-xs uppercase tracking-[0.3em] text-olive font-semibold mb-8">Manifesto</motion.h3>
          <motion.h2 variants={fadeIn} className="font-decorative text-5xl md:text-6xl lg:text-7xl leading-[1.0] mb-8 text-ink">
            Cozinhamos com tempo e respeito.
          </motion.h2>
          <motion.p variants={fadeIn} className="text-lg text-ink/70 leading-relaxed font-serif max-w-lg mb-10">
            Cada folha, raiz e semente que entra na nossa cozinha tem uma história. O Botânica não é apenas um restaurante; é um tributo ao ritmo da natureza. Elevamos o reino vegetal através de técnicas precisas e uma curadoria rigorosa, servindo pratos que alimentam o corpo e provocam a mente.
          </motion.p>
          <motion.div variants={fadeIn}>
            <Link href="/fornecedor" className="uppercase text-xs font-bold tracking-widest border-b border-ink/30 pb-1 hover:text-olive hover:border-olive transition-colors">
              Conheça os nossos fornecedores
            </Link>
          </motion.div>
        </motion.div>

        <motion.div 
          className="order-1 lg:order-2 w-full aspect-[3/4] relative rounded-t-[100px] overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <Image 
            src="/fotos/foto2.jpg" 
            alt="Chef prepare fresh local ingredients" 
            fill 
            className="object-cover"
            quality={100}
          />
        </motion.div>
      </section>
      <Marquee />
    </>
  );
}
