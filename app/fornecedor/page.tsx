'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { motion, Variants } from 'motion/react';
import Image from 'next/image';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } }
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function FornecedorPage() {
  return (
    <div className="bg-paper text-ink min-h-screen selection:bg-olive selection:text-white">
      <Navbar />
      
      <main className="pt-40 pb-32">
        <section className="px-6 md:px-10 lg:px-20 max-w-7xl mx-auto mb-32">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="flex flex-col items-center text-center max-w-4xl mx-auto">
             <motion.span variants={fadeUp} className="text-xs uppercase tracking-[0.3em] text-olive font-medium mb-6">Nossas Raízes</motion.span>
             <motion.h1 variants={fadeUp} className="font-decorative text-6xl md:text-8xl lg:text-9xl mb-8 leading-tight">Os Nossos<br/><span className="text-olive italic">Fornecedores</span></motion.h1>
             <motion.p variants={fadeUp} className="text-lg md:text-xl font-serif text-ink/70 max-w-2xl leading-relaxed">
               Acreditamos que a verdadeira arte começa na terra. Trabalhamos exclusivamente com produtores locais apaixonados, que respeitam os ciclos da natureza e partilham a nossa visão de um futuro sustentável.
             </motion.p>
          </motion.div>
        </section>

        <section className="px-6 md:px-10 lg:px-20 max-w-7xl mx-auto mb-32">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
          >
            <motion.div variants={fadeUp} className="order-2 lg:order-1">
              <h2 className="font-decorative text-4xl md:text-5xl mb-6">Quinta da Arrábida</h2>
              <p className="font-serif text-ink/70 text-lg mb-8 leading-relaxed">
                Situada no coração do parque natural, a Quinta da Arrábida fornece as ervas selvagens e os micro-vegetais que decoram e elevam os nossos pratos. A harmonia entre a montanha e o mar reflete-se no sabor inconfundível de cada folha colhida ao amanhecer.
              </p>
              <div className="flex gap-4 items-center border-t border-ink/10 pt-6">
                 <span className="text-xs uppercase tracking-[0.2em] font-medium text-olive">Setúbal, PT</span>
                 <span className="text-ink/30">•</span>
                 <span className="text-xs uppercase tracking-[0.2em] font-medium text-olive">Desde 2021</span>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} className="order-1 lg:order-2">
              <div className="w-full aspect-[4/5] relative oval-mask overflow-hidden">
                <Image src="/fotos/fornecedor1.jpg" alt="Quinta da Arrábida" fill className="object-cover" quality={100} />
              </div>
            </motion.div>
          </motion.div>
        </section>

        <section className="px-6 md:px-10 lg:px-20 max-w-7xl mx-auto mb-32">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
          >
            <motion.div variants={fadeUp} className="w-full aspect-square md:aspect-[4/3] relative overflow-hidden rounded-bl-[100px] rounded-tr-[100px]">
               <Image src="/fotos/fornecedor2.jpg" alt="Horta das Corujas" fill className="object-cover" quality={100} />
            </motion.div>
            <motion.div variants={fadeUp} className="lg:pl-10">
               <h2 className="font-decorative text-4xl md:text-5xl mb-6">Horta das Corujas</h2>
              <p className="font-serif text-ink/70 text-lg mb-8 leading-relaxed">
                Os nossos parceiros de confiança para raízes, tubérculos e flores comestíveis. Cultivam a terra com métodos ancestrais e biodinâmicos, garantindo a integridade e a energia vital de cada ingrediente que chega à nossa cozinha.
              </p>
              <div className="flex gap-4 items-center border-t border-ink/10 pt-6">
                 <span className="text-xs uppercase tracking-[0.2em] font-medium text-olive">Sintra, PT</span>
                 <span className="text-ink/30">•</span>
                 <span className="text-xs uppercase tracking-[0.2em] font-medium text-olive">Desde 2022</span>
              </div>
            </motion.div>
          </motion.div>
        </section>

        <section className="px-6 md:px-10 lg:px-20 max-w-7xl mx-auto">
          <div className="w-full h-[60vh] relative overflow-hidden group">
            <div className="absolute inset-0 bg-black/20 z-10 transition-opacity duration-700 group-hover:bg-black/40"></div>
            <Image src="/fotos/fornecedor3.jpg" alt="O Respeito pela Terra" fill className="object-cover transition-transform duration-1000 group-hover:scale-105" quality={100} />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white text-center p-6">
               <motion.h3 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.8 }}
                 viewport={{ once: true }}
                 className="font-decorative text-4xl md:text-6xl mb-4 drop-shadow-lg"
               >
                 Juntos Cuidamos <br/> <span className="italic">do Amanhã</span>
               </motion.h3>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
