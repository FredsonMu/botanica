'use client';

import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-ink text-white py-32 px-6 md:px-10 lg:px-20 text-center flex flex-col items-center">
      <h2 className="font-serif text-5xl md:text-8xl mb-8 leading-[0.9]">Pronto para <br/> experimentar?</h2>
      <p className="max-w-md mx-auto text-white/60 mb-12">Lugares limitados. Servimos almoços e jantares de terça a sábado.</p>
      <button className="bg-white text-ink px-10 py-5 rounded-full uppercase tracking-[0.2em] text-sm font-bold hover:scale-105 transition-transform duration-300 mb-20">
        Reservar Mesa
      </button>

      <div className="w-full max-w-5xl border-t border-white/20 pt-10 flex flex-col md:flex-row justify-between items-center text-xs uppercase tracking-widest text-white/50 gap-6">
        <div>© 2026 Botânica Restaurante</div>
        <div className="flex gap-6">
          <Link href="/fornecedor" className="hover:text-white transition-colors">Fornecedores</Link>
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Contactos</a>
          <a href="#" className="hover:text-white transition-colors">Localização</a>
        </div>
      </div>
    </footer>
  );
}
