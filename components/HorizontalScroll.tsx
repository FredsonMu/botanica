'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const steps = [
  { src: "/fotos/foto12.jpg", title: "A Origem", desc: "A semente, a terra e o respeito pelo fluxo natural." },
  { src: "/fotos/foto4.jpg", title: "A Partilha", desc: "A alegria revelada à volta da mesa." },
  { src: "/fotos/foto5.jpg", title: "O Equilíbrio", desc: "Nutrientes vivos em perfeita harmonia." },
  { src: "/fotos/foto6.jpg", title: "A Pausa", desc: "O doce prazer de suspender o tempo." }
];

const offsets = ["", "md:translate-y-12", "md:-translate-y-8", "md:translate-y-16"];

export function HorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const wrapper = scrollWrapperRef.current;
      const container = containerRef.current;
      if (!wrapper || !container) return;

      const getScrollAmount = () => wrapper.scrollWidth - window.innerWidth;

      const tween = gsap.to(wrapper, {
        x: () => -getScrollAmount(),
        ease: "none"
      });

      ScrollTrigger.create({
        trigger: container,
        animation: tween,
        pin: true,
        scrub: 1,
        start: "top top",
        end: () => `+=${getScrollAmount()}`,
        invalidateOnRefresh: true
      });
      
      const images = gsap.utils.toArray('.gsap-img');
      images.forEach((img) => {
        gsap.to(img as HTMLElement, {
          xPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            scrub: 1,
            start: "top top",
            end: () => `+=${getScrollAmount()}`,
            invalidateOnRefresh: true
          }
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="h-[100dvh] bg-paper flex items-center overflow-hidden border-y border-ink/5">
      


      {/* The Gallery Scroller */}
      <div ref={scrollWrapperRef} className="flex flex-nowrap gap-20 md:gap-32 w-max px-[10vw] md:px-[30vw] items-center h-full">
        
        {steps.map((item, index) => (
          <div key={index} className={`flex-shrink-0 flex flex-col justify-center w-[80vw] md:w-[40vw] lg:w-[28vw] xl:w-[24vw] h-full transition-transform duration-700 ease-out ${offsets[index]}`}>
             
             {/* The Canvas - sharp corners, pure image */}
             <div className="w-full relative aspect-[3/4] max-h-[55dvh] mb-6 md:mb-8 overflow-hidden bg-ink/5">
               <Image 
                 src={item.src} 
                 alt={item.title} 
                 fill 
                 className="gsap-img object-cover scale-[1.2]" // Scale up slightly to allow the negative parallax margin to work
                 priority={index === 0}
                 quality={100}
               />
             </div>
             
             {/* Minimalist Typography */}
             <div className="flex justify-between items-end border-b border-ink/20 pb-4">
                <h3 className="font-decorative text-2xl md:text-4xl text-ink">{item.title}</h3>
                <span className="font-serif text-sm md:text-base text-ink/40 italic">0{index + 1}</span>
             </div>
             <p className="mt-4 font-serif text-sm md:text-base text-ink/60">
               {item.desc}
             </p>

          </div>
        ))}

        {/* Ending buffer space */}
        <div className="flex-shrink-0 w-[10vw] md:w-[20vw]" />

      </div>

    </section>
  );
}
