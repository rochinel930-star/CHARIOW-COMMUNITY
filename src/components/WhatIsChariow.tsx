import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';

export default function WhatIsChariow() {
  return (
    <section id="chariow" className="py-24 md:py-32 bg-[#0F172A] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-100 mb-6">
              Chariow en 2026 : <br />
              <span className="font-serif italic font-light text-amber-500">La Réalité du Marché</span>
            </h2>
            <p className="text-slate-400 mb-8 font-sans leading-relaxed text-lg">
              La plateforme a évolué. Aujourd'hui, il ne suffit plus d'ouvrir une boutique pour vendre. L'Afrique est connectée, mais exigeante. Décortiquons ce que Chariow est devenu.
            </p>

            <div className="space-y-8">
              <div>
                <h3 className="text-xs uppercase tracking-widest text-slate-400 mb-4 font-bold">Ce que la plateforme fait pour vous</h3>
                <ul className="space-y-4">
                  {[
                    "Hébergement sécurisé de vos produits digitaux.",
                    "Gestion automatisée des paiements locaux (Mobile Money).",
                    "Livraison instantanée par email à l'achat.",
                    "Programme d'affiliation intégré."
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="mt-1 flex-shrink-0 w-5 h-5 rounded bg-amber-500/20 flex items-center justify-center border border-amber-500/50">
                        <Check className="w-3 h-3 text-amber-500" />
                      </div>
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-widest text-slate-400 mb-4 font-bold">Ce qu'elle NE fait PAS (Votre travail)</h3>
                <ul className="space-y-4">
                  {[
                    "Trouver une audience qualifiée et acheteuse.",
                    "Rédiger une page de vente qui déclenche l'émotion.",
                    "Convertir les visiteurs curieux en clients payants.",
                    "Relancer les abandons de panier."
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="mt-1 flex-shrink-0 w-5 h-5 rounded bg-red-500/20 flex items-center justify-center border border-red-500/50">
                        <X className="w-3 h-3 text-red-500" />
                      </div>
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <motion.div 
              initial={{ opacity: 0, rotate: 5, scale: 0.9 }}
              whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative rounded-xl overflow-hidden aspect-[4/5] bg-[#0a0f1d]"
            >
              <div className="absolute inset-0 bg-[#0a0f1d] mask-image-gradient">
                <div className="p-8 w-full h-full flex flex-col justify-center gap-8">
                  <div className="text-slate-100 font-heading font-black text-6xl tracking-tighter opacity-10 uppercase">
                    Stop<br />Aux<br />Mythes
                  </div>
                  <div className="bg-slate-900 p-6 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] transform rotate-2">
                    <p className="font-serif italic text-2xl text-slate-100 mb-4">
                      "J'ai ouvert ma boutique, mais je n'ai aucune vente."
                    </p>
                    <p className="font-sans text-xs uppercase tracking-widest font-bold text-slate-100/40">
                      — Le message que je reçois tous les jours
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
