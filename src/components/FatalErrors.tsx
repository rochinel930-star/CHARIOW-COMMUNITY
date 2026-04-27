import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, AlertTriangle, CheckCircle2 } from 'lucide-react';

const errors = [
  {
    title: "Vendre à une audience froide",
    problem: "Essayer de vendre directement un produit à 15.000 FCFA à quelqu'un qui vient de découvrir votre profil.",
    solution: "La règle de 3 : Gratuit (Aimant à prospect) -> Petit prix (5.000 FCFA) -> Premium. Chauffez votre audience d'abord."
  },
  {
    title: "Page de vente qui ne convertit pas",
    problem: "Une page avec juste le titre du produit et un bouton \"Acheter\".",
    solution: "Le Copywriting : Utilisez l'AIDA (Attention, Intérêt, Désir, Action). Parlez des bénéfices, pas des caractéristiques."
  },
  {
    title: "Mauvais positionnement",
    problem: "Se battre sur les prix avec un produit bas de gamme disponible gratuitement sur Google.",
    solution: "Positionnement Premium : Vendez une transformation, ciblez une niche dont la douleur est forte."
  },
  {
    title: "Zéro trafic qualifié",
    problem: "Avoir une belle boutique, mais 10 visiteurs par mois, tous de votre famille.",
    solution: "Créez du contenu court (TikTok/Reels) ou utilisez Facebook Ads avec un budget de test de 2.000 FCFA/jour."
  },
  {
    title: "Erreurs techniques",
    problem: "Des liens morts, la boutique n'est pas optimisée mobile (90% du trafic en Afrique est sur téléphone).",
    solution: "Testez votre tunnel de la pub jusqu'à l'achat final sur un téléphone d'entrée de gamme."
  },
  {
    title: "Abandon précoce",
    problem: "Faire 0 vente le premier mois et conclure que \"ça ne marche pas\".",
    solution: "L'effet composé : Ajustez votre offre, changez vos créas publicitaires, persévérez. C'est mathématique."
  },
  {
    title: "Pas de relance (Retargeting)",
    problem: "Perdre 95% des visiteurs de votre page sans les recontacter.",
    solution: "Collectez les numéros WhatsApp ou les Emails avant la page de paiement. Relancez-les manuellement ou via outil."
  }
];

export default function FatalErrors() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="erreurs" className="py-24 bg-[#0a0f1d] px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-100 mb-4">
            Le Grand Diagnostic
          </h2>
          <p className="font-serif italic text-xl text-slate-400">
            Les 7 causes profondes qui tuent vos ventes. Lisez, et corrigez.
          </p>
        </div>

        <div className="space-y-4">
          {errors.map((error, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-sm"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded bg-red-500/10 text-red-500 flex items-center justify-center font-bold font-heading text-sm">
                    {i + 1}
                  </div>
                  <span className="font-heading font-bold text-slate-100 text-lg">{error.title}</span>
                </div>
                <ChevronDown className={`w-5 h-5 text-slate-100/40 transition-transform ${open === i ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-slate-800 bg-slate-800/40">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                        <div className="bg-slate-900 p-4 rounded-xl border border-red-100 relative">
                          <div className="absolute top-0 right-0 p-2 text-red-500/20"><AlertTriangle className="w-full h-full"/></div>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-red-600 mb-2">Le Problème</div>
                          <p className="text-sm font-sans text-slate-100/80">{error.problem}</p>
                        </div>
                        <div className="bg-slate-900 p-4 rounded-xl border border-green-100 relative">
                           <div className="absolute top-0 right-0 p-2 text-green-500/20"><CheckCircle2 className="w-full h-full"/></div>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-green-600 mb-2">La Solution (Action)</div>
                          <p className="text-sm font-sans text-slate-100/80">{error.solution}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
