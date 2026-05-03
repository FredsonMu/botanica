'use client';

import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export function Navbar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-6 md:p-10 mix-blend-difference text-white"
    >
      <div className="flex gap-8 items-center w-1/3">
        <Link href="/menu" className="text-[10px] uppercase tracking-[0.2em] font-semibold hover:opacity-60 transition-opacity">Menu</Link>
        <Link href="#ambience" className="text-[10px] uppercase tracking-[0.2em] font-semibold hover:opacity-60 transition-opacity hidden md:block">Espaço</Link>
      </div>
      
      <div className="w-1/3 flex justify-center">
         <Link href="/" className="font-decorative text-2xl tracking-[0.2em] uppercase select-none opacity-90">
           Botânica
         </Link>
      </div>
      
      <div className="flex gap-8 items-center w-1/3 justify-end">
        <button className="text-[10px] uppercase tracking-[0.2em] font-semibold hover:opacity-60 transition-opacity">Reservar</button>
      </div>
    </motion.nav>
  );
}
