'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

export function MenuShowcase() {
  const items = [
    { img: "/fotos/foto7.jpg", title: "O Jardim Doce", desc: "Tarte crua de frutos do bosque e flores comestíveis." },
    { img: "/fotos/foto8.jpg", title: "Para Levar", desc: "A energia vibrante da nossa cozinha, embalada para si." },
    { img: "/fotos/foto9.jpg", title: "Frescura Absoluta", desc: "Tomates silvestres, abacate e o rigor das colheitas nativas." }
  ];

  return (
    <section className="py-32 bg-paper px-6 md:px-10 lg:px-20 border-b border-ink/5">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20">
        <h2 className="font-decorative text-5xl md:text-7xl text-ink">A arte no prato.</h2>
        <div className="flex flex-col items-start md:items-end mt-6 md:mt-0">
          <p className="max-w-xs text-ink/70 font-serif text-lg md:text-right mb-4">Composições desenhadas para despertar todos os sentidos, numa ode à botânica.</p>
          <Link href="/menu" className="font-bold text-xs uppercase tracking-widest border-b border-ink/30 pb-1 hover:text-olive transition-colors">
            Ver o Menu Completo
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {items.map((item, i) => (
          <motion.div 
            key={i}
            className={`group cursor-pointer ${i === 1 ? 'md:mt-24' : ''}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <div className="aspect-[4/5] relative overflow-hidden mb-6 rounded-t-full">
              <Image src={item.img} alt={item.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" quality={100} />
            </div>
            <h4 className="font-decorative text-3xl mb-2">{item.title}</h4>
            <p className="text-sm font-serif text-ink/70">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
