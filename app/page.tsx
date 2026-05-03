import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Manifesto } from '@/components/Manifesto';
import { HorizontalScroll } from '@/components/HorizontalScroll';
import { MenuShowcase } from '@/components/MenuShowcase';
import { Ambience } from '@/components/Ambience';
import { Gallery } from '@/components/Gallery';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="bg-paper text-ink min-h-screen overflow-hidden selection:bg-olive selection:text-white">
      <Navbar />
      <Hero />
      <Manifesto />
      <HorizontalScroll />
      <MenuShowcase />
      <Ambience />
      <Gallery />
      <Footer />
    </div>
  );
}
