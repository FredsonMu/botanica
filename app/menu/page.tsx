'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { motion, Variants } from 'motion/react';
import Image from 'next/image';

const menuItems = [
  {
    category: "Para Partilhar / To Share",
    items: [
      { pt: "Pão de fermentação natural", ptDesc: "Manteiga fumada, azeite virgem", en: "Sourdough bread", enDesc: "Smoked butter, virgin olive oil", price: "5€" },
      { pt: "Cascas e Raízes", ptDesc: "Chips de tubérculos locais, maionese de alho negro", en: "Peels & Roots", enDesc: "Local root chips, black garlic mayo", price: "8€" },
      { pt: "Húmus de tremoço", ptDesc: "Pistácio, azeite de ervas, pão plano", en: "Lupin bean hummus", enDesc: "Pistachio, herb oil, flatbread", price: "12€" },
      { pt: "Tártaro de Beterraba", ptDesc: "Alcaparras, mostarda antiga, tostas de pão de centeio", en: "Beetroot Tartare", enDesc: "Capers, whole grain mustard, rye bread toasts", price: "14€" },
      { pt: "Beringela Fumo", ptDesc: "Beringela assada no carvão, tahini, romã", en: "Smoked Eggplant", enDesc: "Charcoal roasted eggplant, tahini, pomegranate", price: "10€" },
      { pt: "Empadinhas da Horta", ptDesc: "Massa tenra com recheio de legumes assados e especiarias", en: "Garden Patties", enDesc: "Tender pastry with roasted veg and spice filling", price: "9€" },
      { pt: "Mousse de Cogumelos", ptDesc: "Creme aveludado de ceps, azeite trufado, broa rústica", en: "Mushroom Mousse", enDesc: "Velvety cep cream, truffle oil, rustic cornbread", price: "11€" },
    ]
  },
  {
    category: "Da Horta / From the Garden",
    items: [
      { pt: "Cores de Primavera", ptDesc: "Flores comestíveis, folhas jovens, vinagrete de sabugueiro", en: "Spring Colors", enDesc: "Edible flowers, young leaves, elderflower vinaigrette", price: "16€" },
      { pt: "Raízes & Terra", ptDesc: "Beterraba assada e fumada, creme de amêndoa, pó de azeitona", en: "Roots & Earth", enDesc: "Roasted smoked beetroot, almond cream, olive dust", price: "18€" },
      { pt: "Tomate em Texturas", ptDesc: "Variedade heirloom, água de tomate, manjericão, pinhões", en: "Tomato Textures", enDesc: "Heirloom variety, tomato water, basil, pine nuts", price: "15€" },
      { pt: "Bases de Alcachofra", ptDesc: "Alcachofra confitada, emulsão de limão curado", en: "Artichoke Hearts", enDesc: "Confit artichoke, preserved lemon emulsion", price: "20€" },
      { pt: "Cenouras Glaceadas", ptDesc: "Mel, cominhos, creme de iogurte vegetal, pistácios", en: "Glazed Carrots", enDesc: "Honey, cumin, plant yogurt cream, pistachios", price: "14€" },
      { pt: "Tarte Tatin de Chalotas", ptDesc: "Chalotas caramelizadas em massa folhada, queijo de caju", en: "Shallot Tarte Tatin", enDesc: "Caramelized shallots in puff pastry, cashew cheese", price: "17€" },
    ]
  },
  {
    category: "Principais / Mains",
    items: [
      { pt: "Grãos Sagrados", ptDesc: "Quinoa ibérica, abacate grelhado, batata-doce, sementes", en: "Sacred Grains", enDesc: "Iberian quinoa, grilled avocado, sweet potato, seeds", price: "24€" },
      { pt: "Cogumelos do Bosque", ptDesc: "Variedade selvagem, texturas de aipo, jus vegetal", en: "Forest Mushrooms", enDesc: "Wild variety, celery root textures, vegetable jus", price: "28€" },
      { pt: "Risotto de Espargos", ptDesc: "Arroz carnaroli, espargos brancos, lascas de trufa", en: "Asparagus Risotto", enDesc: "Carnaroli rice, white asparagus, truffle shavings", price: "26€" },
      { pt: "Assado de Couve-Flor", ptDesc: "Couve-flor tostada, puré de macadâmia, molho de alcaparras", en: "Cauliflower Roast", enDesc: "Charred cauliflower, macadamia purée, caper sauce", price: "22€" },
      { pt: "Agnolotti de Abóbora", ptDesc: "Massa fresca artesanal, sálvia, manteiga castanha vegan", en: "Pumpkin Agnolotti", enDesc: "Fresh artisan pasta, sage, vegan brown butter", price: "25€" },
      { pt: "Feijoada Botânica", ptDesc: "Feijoca, seitan defumado, couve, arroz basmati", en: "Botanical Bean Stew", enDesc: "Large beans, smoked seitan, kale, basmati rice", price: "21€" },
    ]
  },
  {
    category: "Sobremesas / Desserts",
    items: [
      { pt: "Doçura Selvagem", ptDesc: "Tarte crua de framboesa do bosque, suspiros de aquafaba", en: "Wild Sweetness", enDesc: "Raw wild raspberry tart, aquafaba meringues", price: "14€" },
      { pt: "Chocolate & Musgo", ptDesc: "Texturas de cacau 80%, crocante de sésamo, gelado de spirulina", en: "Chocolate & Moss", enDesc: "80% cacao textures, sesame crisp, spirulina ice cream", price: "16€" },
      { pt: "Pêra Bêbada", ptDesc: "Pêra em vinho do porto branco, especiarias, creme de baunilha", en: "Drunken Pear", enDesc: "Pear in white port wine, spices, vanilla cream", price: "12€" },
      { pt: "Cítricos do Sul", ptDesc: "Sorvete de limão, bolo de azeite, zeste de laranja", en: "Southern Citrus", enDesc: "Lemon sorbet, olive oil cake, orange zest", price: "14€" },
      { pt: "Mille-Feuille de Maçã", ptDesc: "Massa fina crocante, creme patissier vegetal, maçã reineta", en: "Apple Mille-Feuille", enDesc: "Crisp thin pastry, vegan custard, reinette apple", price: "15€" },
      { pt: "Jardim de Mirtilos", ptDesc: "Parfait de mirtilo, lavanda, crumble de aveia", en: "Blueberry Garden", enDesc: "Blueberry parfait, lavender, oat crumble", price: "13€" },
    ]
  },
  {
    category: "Bebidas & Infusões / Drinks & Infusions",
    items: [
      { pt: "Kombucha da Casa", ptDesc: "Fermentação artesanal de chá verde e pêssego", en: "House Kombucha", enDesc: "Artisanal green tea and peach fermentation", price: "6€" },
      { pt: "Elixir da Floresta", ptDesc: "Mocktail de maçã, pepino, manjericão e espirulina", en: "Forest Elixir", enDesc: "Apple, cucumber, basil, and spirulina mocktail", price: "9€" },
      { pt: "Néctar Vulcânico", ptDesc: "Cocktail com mezcal, hibisco, lima e agave", en: "Volcanic Nectar", enDesc: "Cocktail with mezcal, hibiscus, lime, and agave", price: "14€" },
      { pt: "Vinho Nativo Laranja", ptDesc: "Produção biodinâmica, aromas de casca de laranja e alperce (Copo)", en: "Native Orange Wine", enDesc: "Biodynamic, orange peel and apricot notes (Glass)", price: "11€" },
      { pt: "Infusão de Raízes Resgatadas", ptDesc: "Gengibre, açafrão, pimenta preta, limão e mel", en: "Rescued Roots Infusion", enDesc: "Ginger, turmeric, black pepper, lemon and honey", price: "5€" },
      { pt: "Limonada Gaseificada de Rosas", ptDesc: "Água com gás, xarope de rosas silvestre, limão", en: "Sparkling Rose Lemonade", enDesc: "Sparkling water, wild rose syrup, lemon", price: "7€" },
    ]
  }
];

const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } }
};

export default function MenuPage() {
  return (
    <div className="bg-paper text-ink min-h-screen selection:bg-olive selection:text-white">
      <Navbar />
      
      <main className="pt-40 pb-32 px-6 md:px-10 lg:px-20 max-w-6xl mx-auto">
        <motion.div initial="hidden" animate="visible" variants={stagger} className="flex flex-col items-center text-center mb-32">
           <motion.span variants={fadeUp} className="text-xs uppercase tracking-[0.3em] text-olive font-medium mb-6">Primavera 2026</motion.span>
           <motion.h1 variants={fadeUp} className="font-decorative text-7xl md:text-9xl mb-8">Menu Experiência</motion.h1>
           <motion.p variants={fadeUp} className="text-lg font-serif max-w-2xl text-ink/70">O Botânica é orgulhosamente flexitariano, com uma forte ênfase no reino vegetal. Pedimos que nos informe de qualquer restrição alimentar.</motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          {menuItems.map((section, idx) => (
            <motion.div 
              key={idx}
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-50px" }}
              variants={stagger}
            >
              <motion.h2 variants={fadeUp} className="text-2xl font-decorative border-b border-ink/20 pb-4 mb-8">
                {section.category}
              </motion.h2>
              <div className="flex flex-col gap-10">
                {section.items.map((item, i) => (
                  <motion.div key={i} variants={fadeUp} className="group relative">
                    <div className="flex justify-between items-baseline mb-2 gap-4">
                      <h3 className="font-serif text-xl tracking-wide">{item.pt}</h3>
                      <div className="flex-1 border-b border-dotted border-ink/20 relative -top-2"></div>
                      <span className="font-serif text-xl tracking-wider">{item.price}</span>
                    </div>
                    <p className="text-sm text-ink/60 mb-1">{item.ptDesc}</p>
                    <div className="flex justify-between items-baseline opacity-50 mt-2">
                       <h4 className="font-serif text-sm tracking-wide">{item.en}</h4>
                    </div>
                    <p className="text-xs text-ink/40 italic">{item.enDesc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-32">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="w-full h-[50vh] relative oval-mask overflow-hidden"
          >
             <Image 
               src="/fotos/foto8.jpg" 
               alt="Pratos frescos e saudáveis" 
               fill 
               className="object-cover"
               quality={100}
             />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-full h-[50vh] relative oval-mask overflow-hidden"
          >
             <Image 
               src="/fotos/foto9.jpg" 
               alt="Pratos frescos e saudáveis" 
               fill 
               className="object-cover"
               quality={100}
             />
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
