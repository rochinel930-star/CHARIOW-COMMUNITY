import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';

const days = [
  { day: "Jour 1", title: "L'Audit Profond", desc: "Choisissez votre niche. Analysez 5 boutiques concurrentes qui marchent." },
  { day: "Jour 2", title: "L'Offre Irrésistible", desc: "Créez votre produit d'appel (Lead Magnet) et votre produit principal." },
  { day: "Jour 3", title: "Copywriting Brut", desc: "Rédigez la page de vente sur un simple document Word. AIDA + Promesse." },
  { day: "Jour 4", title: "Setup Chariow", desc: "Configurez la boutique. Ajoutez les visuels (Canva), prix, et descriptions." },
  { day: "Jour 5", title: "La Page de Capture", desc: "Mettez en place le système pour récolter les numéros WhatsApp/Emails." },
  { day: "Jour 6", title: "Système de Trafic", desc: "Préparez 3 vidéos TikTok/Reels ou programmez votre première publicité Facebook Ads (2$)." },
  { day: "Jour 7", title: "Lancement & Retargeting", desc: "Ouvrez les vannes. Préparez vos messages de relance pour les abandons." },
];

export default function ActionPlan() {
  return (
    <section className="py-24 bg-[#0a0f1d] border-t border-slate-800 px-4 sm:px-6 lg:px-8">
       <div className="max-w-4xl mx-auto">
         <div className="flex flex-col md:flex-row gap-6 md:items-end justify-between mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-100">
                Plan d'Action <br />
                <span className="font-serif italic font-light">7 Jours.</span>
              </h2>
            </div>
            <div className="flex-shrink-0">
               <a 
                 href="#communaute"
                 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-100 pb-1 border-b-2 border-amber-500 hover:text-amber-500 transition-colors"
               >
                 Rejoindre pour l'appliquer <ArrowRight className="w-4 h-4" />
               </a>
            </div>
         </div>

         <div className="relative border-l-2 border-slate-800 ml-4 md:ml-6 space-y-12">
            {days.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-8 md:pl-12"
              >
                <div className="absolute top-0 -left-[17px] w-8 h-8 rounded bg-[#0F172A] text-slate-100 flex items-center justify-center font-bold text-xs ring-4 ring-[#0a0f1d]">
                  <Calendar className="w-3 h-3" />
                </div>
                
                <h3 className="text-xl font-heading font-bold mb-1 text-slate-100">
                  <span className="text-amber-500 uppercase text-[10px] tracking-widest block font-sans font-bold mb-1">{item.day}</span>
                  {item.title}
                </h3>
                <p className="text-slate-400 font-sans text-sm leading-relaxed max-w-lg">
                  {item.desc}
                </p>
              </motion.div>
            ))}
         </div>
       </div>
    </section>
  )
}
