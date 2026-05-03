import type {Metadata} from 'next';
import { Cormorant_Garamond, Montserrat, Italiana } from 'next/font/google';
import './globals.css'; // Global styles

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-montserrat',
});

const italiana = Italiana({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-italiana',
});

export const metadata: Metadata = {
  title: 'Botânica | Experiência Gastronómica',
  description: 'Um refúgio verde onde a alta gastronomia encontra a natureza. Descubra a nossa cozinha autoral focada em ingredientes vivos, frescos e locais.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt" className={`${cormorant.variable} ${montserrat.variable} ${italiana.variable}`}>
      <body className="font-sans antialiased bg-[#f5f2ed] text-[#1a1a1a] selection:bg-[#5A5A40] selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
