import { motion } from 'motion/react';
import { Users, Smartphone, Zap } from 'lucide-react';

export default function CommunityAndCoaching() {
  return (
    <section id="communaute" className="py-24 bg-[#0F172A] px-4 sm:px-6 lg:px-8 border-t border-slate-800 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-500/5 rounded blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <div className="inline-block px-3 py-1 bg-slate-800/40 border border-slate-800 rounded mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Écosystème</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-100 mb-6">
              Ne restez pas seul. <br/>
              <span className="font-serif italic text-amber-500 font-light">Rejoignez l'élite.</span>
            </h2>
            <p className="text-slate-400 mb-10 text-lg font-sans">
              Le digital est un marathon, mais vous pouvez courir en meute. Nous partageons les stratégies qui fonctionnent aujourd'hui en Afrique, sans langue de bois.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-slate-800/40 border border-slate-800 p-6 rounded-xl">
                <div className="w-12 h-12 bg-slate-800/40 rounded flex items-center justify-center mb-4">
                  <Users className="text-slate-100 w-5 h-5" />
                </div>
                <h3 className="text-xl font-heading font-bold text-slate-100 mb-2">Groupe Public</h3>
                <p className="text-sm text-slate-400 mb-6">142 Membres • L'intelligence collective pour les débutants qui cherchent la bonne direction.</p>
                <a 
                  href="https://chat.whatsapp.com/I5sJwB1R1EJ8IJbZIKvaUV?mode=gi_t" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full text-center py-3 rounded border border-slate-800 text-slate-100 text-xs font-bold uppercase tracking-widest hover:bg-slate-800/40 transition-colors"
                >
                  Rejoindre Gratuitement
                </a>
              </div>

              <div className="bg-slate-800/40 border border-amber-500/30 p-6 rounded-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-900 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] border border-yellow-300/50 text-[10px] font-bold uppercase px-3 py-1 rounded-bl-xl z-20">Premium</div>
                <div className="w-12 h-12 bg-amber-500/20 rounded flex items-center justify-center mb-4">
                  <Zap className="text-amber-500 w-5 h-5" />
                </div>
                <h3 className="text-xl font-heading font-bold text-slate-100 mb-2">Groupe Privé</h3>
                <p className="text-sm text-slate-400 mb-6">101 Membres • Réservé aux élèves accompagnés. Cas pratiques, QCM, psychologie avancée.</p>
                <a 
                  href="#"
                  className="block w-full text-center py-3 rounded bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-900 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] border border-yellow-300/50 text-xs font-bold uppercase tracking-widest hover:bg-yellow-400 transition-colors"
                >
                  Accès Réservé
                </a>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0a0f1d] p-8 lg:p-12 rounded-xl text-slate-100 relative shadow-2xl"
          >
            <div className="absolute top-8 right-8 w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded flex items-center justify-center text-slate-100 shadow-lg shadow-green-500/20">
              <Smartphone className="w-8 h-8" />
            </div>
            
            <h3 className="text-3xl font-heading font-black mb-2">Coaching<br/>20 Min Gratuit</h3>
            <p className="font-serif italic text-xl text-slate-400 mb-8 max-w-sm">
              Un audit rapide pour débloquer votre situation. Pas de blabla, de l'action.
            </p>

            <ul className="space-y-4 mb-10">
               {[
                 "Analyse de vos problèmes actuels",
                 "Identification de la meilleure niche",
                 "Plan d'action personnalisé rapide"
               ].map((item, i) => (
                 <li key={i} className="flex gap-4 items-center">
                   <div className="w-6 h-6 rounded bg-[#0F172A] text-amber-500 flex items-center justify-center text-xs font-bold">{i+1}</div>
                   <span className="font-medium text-sm">{item}</span>
                 </li>
               ))}
            </ul>

            <a 
              href="https://wa.me/237695604545?text=Bonjour%20Rochinel,%20je%20souhaite%20réserver%20mon%20coaching%20gratuit%20de%2020%20minutes%20pour%20booster%20ma%20boutique%20Chariow."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full justify-center items-center gap-3 px-8 py-4 bg-[#0F172A] text-slate-100 rounded font-bold uppercase tracking-wider text-sm transition-transform hover:scale-105"
            >
              Réserver Mon Appel
            </a>
            
            <p className="text-center text-[10px] uppercase font-bold tracking-widest mt-4 text-slate-100/40">Places limitées chaque semaine</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
