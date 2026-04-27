import { motion } from 'motion/react';
import { BookOpen } from 'lucide-react';

const examples = [
  { bad: "Formation Marketing Numérique", good: "Comment générer vos premiers 100 000 FCFA sur WhatsApp sans produit à vous en 14 jours", why: "Spécifique, mesurable, lève le frein 'sans produit', délai précis." },
  { bad: "Consultation en perte de poids", good: "Perdez 5kg en 3 semaines en mangeant vos plats africains préférés (sans régime strict)", why: "Détruit l'objection majeure (arrêter de manger local)." },
  { bad: "Apprenez le montage vidéo", good: "Montez des vidéos TikTok virales avec votre téléphone Android (Même si vous êtes nul en tech)", why: "Identifie l'outil (téléphone, pas PC), lève le blocage 'trop dur'." }
];

export default function CopywritingDeepDive() {
  return (
    <section className="py-24 bg-slate-900 px-4 sm:px-6 border-t border-slate-800">
       <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8 items-start mb-16">
            <div className="flex-1">
              <div className="inline-block px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded text-amber-500 text-xs font-bold uppercase tracking-widest mb-4">
                La Psychologie de l'Acheteur
              </div>
              <h2 className="text-4xl lg:text-5xl font-serif text-slate-100 mb-6">Un produit moyen avec un excellent <span className="italic text-amber-500">copywriting</span> battra toujours le meilleur produit du monde.</h2>
            </div>
            <div className="flex-1 text-slate-400">
               <p className="mb-4">
                 L'acheteur africain a des blocages spécifiques : méfiance vis-à-vis des arnaques en ligne, peur que la méthode ne s'applique pas à son pays (MoMo), contraintes techniques (téléphone vs ordinateur).
               </p>
               <p>
                 Votre page de vente Chariow doit répondre à ces 3 questions dans les 5 premières secondes.
               </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {["Qu'est-ce que j'y gagne (Bénéfice) ?", "Pourquoi je devrais te croire (Preuve) ?", "Pourquoi je dois acheter MAINTENANT (Urgence) ?"].map((q, i) => (
               <div key={i} className="bg-slate-800/40 p-6 rounded-xl border border-slate-800">
                  <div className="text-amber-500 font-bold mb-2">Question #{i+1}</div>
                  <h3 className="text-xl font-semibold text-slate-100">{q}</h3>
               </div>
            ))}
          </div>

          <h3 className="text-2xl font-bold text-slate-100 mb-8">Les Titres Qui Vendent vs Qui Ne Vendent Pas</h3>
          <div className="space-y-6">
            {examples.map((ex, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-12 gap-0 overflow-hidden rounded-xl border border-slate-800">
                 <div className="md:col-span-4 bg-slate-900 p-6 flex flex-col justify-center border-b md:border-b-0 md:border-r border-slate-800">
                   <div className="text-xs uppercase tracking-widest text-red-500 font-bold mb-2">❌ Ce que font les débutants</div>
                   <p className="text-slate-300 font-medium">{ex.bad}</p>
                 </div>
                 <div className="md:col-span-8 bg-amber-500 p-6 flex flex-col justify-center">
                   <div className="text-xs uppercase tracking-widest text-slate-900/60 font-bold mb-2">✅ Le Titre Premium qui encaisse</div>
                   <p className="text-slate-900 font-bold text-xl mb-4">{ex.good}</p>
                   <div className="text-xs bg-slate-900 text-amber-500 py-2 px-3 rounded inline-block font-semibold">
                     💡 Psychologie : {ex.why}
                   </div>
                 </div>
              </div>
            ))}
          </div>
       </div>
    </section>
  )
}
