import { motion } from 'motion/react';
import { BookOpen, Target, PackagePlus, Store, Megaphone, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: BookOpen,
    title: '1. Se Former',
    desc: 'Ne vous lancez pas ex nihilo. Prenez le temps de maîtriser les bases du marketing et de la création.',
  },
  {
    icon: Target,
    title: '2. Trouver sa Niche',
    desc: 'Identifiez un problème précis pour une audience précise. Ne vendez pas "à tout le monde".',
  },
  {
    icon: PackagePlus,
    title: '3. Créer 3 Produits',
    desc: 'Développez un produit d\'appel (gratuit ou pas cher), un produit principal, et un produit premium.',
  },
  {
    icon: Store,
    title: '4. La Boutique',
    desc: 'Configurez votre shop Chariow avec un copywriting impeccable, pas juste un titre banal.',
  },
  {
    icon: Megaphone,
    title: '5. Trafic & Visibilité',
    desc: 'Utilisez TikTok, Instagram ou Facebook Ads pour attirer les yeux sur votre offre. L\'organique est roi.',
  },
  {
    icon: TrendingUp,
    title: '6. Conversion & Relance',
    desc: 'Récupérez les abandons, utilisez WhatsApp pour closer, fidélisez vos clients via des emails.',
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-24 bg-[#0a0f1d] text-slate-100 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Roadmap 6 Étapes
          </h2>
          <p className="font-serif italic text-xl text-slate-400 max-w-2xl mx-auto">
            La méthode exacte pour passer de débutant à vendeur incontournable.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-[#0F172A]/10 -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center bg-slate-900 p-6 md:pb-8 md:pt-12 rounded-xl md:rounded-none md:bg-transparent shadow-lg md:shadow-none"
              >
                <div className="w-16 h-16 bg-[#0F172A] text-amber-500 rounded flex items-center justify-center mb-6 z-10 mx-auto">
                  <step.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold mb-3">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-sans">{step.desc}</p>
                <span className="absolute -top-4 -left-4 text-[100px] font-heading font-black text-slate-100/5 opacity-50 z-0 pointer-events-none select-none">
                  0{i+1}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
