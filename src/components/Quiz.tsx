import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const questions = [
  {
    title: "Quelle est votre situation actuelle ?",
    options: [
      { text: "Je pars de zéro, aucune compétence.", type: "debutant" },
      { text: "J'ai une compétence mais 0 vente.", type: "intermediaire" },
      { text: "Je vends déjà, je veux scaler à 1M FCFA+.", type: "avance" }
    ]
  },
  {
    title: "Quel est votre plus gros blocage ?",
    options: [
      { text: "Je ne sais pas quoi vendre.", type: "debutant" },
      { text: "Je n'arrive pas à attirer du trafic qualifié.", type: "intermediaire" },
      { text: "Mon taux de conversion est trop faible.", type: "intermediaire" },
      { text: "Je suis débordé, je dois automatiser.", type: "avance" }
    ]
  }
];

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);

  const handleAnswer = (type: string) => {
    const newAnswers = [...answers, type];
    setAnswers(newAnswers);
    
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      const counts = newAnswers.reduce((acc, val) => {
        acc[val] = (acc[val] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      let highest = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
      setResult(highest);
    }
  };

  return (
    <section className="py-16 bg-slate-800/40 border-y border-slate-800">
       <div className="max-w-3xl mx-auto px-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 relative overflow-hidden">
             
             {!result ? (
               <AnimatePresence mode="wait">
                 <motion.div
                   key={step}
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                 >
                   <div className="text-xs uppercase tracking-widest text-amber-500 font-bold mb-4">Diagnostic Rapide ({step + 1}/{questions.length})</div>
                   <h3 className="text-2xl font-semibold mb-6">{questions[step].title}</h3>
                   <div className="space-y-3">
                     {questions[step].options.map((opt, i) => (
                       <button
                         key={i}
                         onClick={() => handleAnswer(opt.type)}
                         className="w-full text-left p-4 rounded-lg bg-slate-800 border border-slate-700 hover:border-amber-500 hover:bg-slate-800/80 transition-all group flex justify-between items-center"
                       >
                         <span className="text-slate-300 group-hover:text-amber-500 transition-colors">{opt.text}</span>
                         <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
                       </button>
                     ))}
                   </div>
                 </motion.div>
               </AnimatePresence>
             ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8 text-amber-500" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">
                    Profil Identifié : {result === 'debutant' ? 'L\'Explorateur' : result === 'intermediaire' ? 'L\'Artisan' : 'Le Stratège'}
                  </h3>
                  <p className="text-slate-400 mb-8 max-w-md mx-auto">
                    {result === 'debutant' && "Vous avez besoin d'une feuille de route claire. Ne perdez pas de temps sur la pub, concentrez-vous sur la création d'une offre irrésistible (Guide gratuit)."}
                    {result === 'intermediaire' && "Votre produit est bon, votre trafic pèche. Plongez directement dans notre section sur le Copywriting et le Traffic TikTok/Facebook Ads."}
                    {result === 'avance' && "Vous devez structurer votre Chariow Shop pour l'affiliation et automatiser vos relances WhatsApp."}
                  </p>
                  <a href={result === 'debutant' ? "#roadmap" : result === 'intermediaire' ? "#traffic" : "#automatisation"} className="inline-flex px-8 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-900 shadow-[0_0_20px_rgba(245,158,11,0.3)] border border-yellow-300/50 rounded font-bold uppercase tracking-wider text-sm hover:bg-amber-600 transition-colors">
                    Voir mon plan d'action
                  </a>
                </motion.div>
             )}

          </div>
       </div>
    </section>
  )
}
