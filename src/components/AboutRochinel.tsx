import { motion } from 'motion/react';
import { Award, Briefcase, TrendingUp, Sparkles } from 'lucide-react';

export default function AboutRochinel() {
  return (
    <section className="py-24 bg-[#0a0f1d] px-4 sm:px-6 lg:px-8 border-t border-slate-800 relative overflow-hidden" id="about">
      
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555529902-5261145633bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-5" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 relative"
          >
             <div className="rounded-xl overflow-hidden aspect-[3/4] relative ring-1 ring-white/10 shadow-[0_0_50px_rgba(245,158,11,0.1)]">
               <img 
                 src="/rochinel-photo.jpg" 
                 alt="Rochinel Momo" 
                 className="w-full h-full object-cover object-top filter brightness-[0.85] contrast-[1.1] hover:brightness-100 transition-all duration-700"
                 onError={(e) => {
                   // Fallback if the user hasn't uploaded the image correctly yet
                   (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
                 }}
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-[#0a0f1d]/40 to-transparent" />
               <div className="absolute bottom-8 left-8 right-8">
                 <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-6 rounded-xl shadow-2xl">
                   <h3 className="font-bold text-2xl text-slate-100 mb-1 uppercase tracking-wider">Rochinel Momo</h3>
                   <div className="flex items-center gap-2 mb-4">
                     <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
                     <p className="text-amber-500 text-xs font-bold uppercase tracking-widest">Expert Digital & Stratège Chariow</p>
                   </div>
                   <p className="text-slate-300 text-sm font-serif italic relative">
                     <span className="text-amber-500 text-2xl absolute -top-2 -left-2 opacity-50">"</span>
                     Mon but n'est pas de vous dire que c'est facile. Mon but est de vous montrer le chemin exact, en évitant les erreurs qui vous coûteront des années.
                   </p>
                 </div>
               </div>
             </div>
          </motion.div>

          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6 leading-tight">
               Transformer la théorie en <br />
               <span className="font-serif italic text-amber-500 font-light">Empire Digital.</span>
            </h2>
            <p className="text-lg text-slate-400 mb-8 font-sans leading-relaxed">
              J'ai connu les échecs, les blocages, les doutes de 2021. En 2023, j'ai pivoté massivement vers les <strong>produits digitaux</strong>. Aujourd'hui, je ne partage pas des concepts flous, je partage les architectures précises qui génèrent des résultats.
            </p>

            <div className="space-y-4 mb-10">
              {[
                { icon: Briefcase, title: "L'Expérience", desc: "Des années passées dans les tranchées du marché africain." },
                { icon: TrendingUp, title: "Les Systèmes", desc: "Des tunnels de vente et des méthodes d'acquisition qui convertissent massivement." },
                { icon: Award, title: "L'Accompagnement", desc: "Une méthodologie testée. Fini l'amateurisme, place à la stratégie." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-5 rounded-xl bg-slate-800/20 border border-slate-800/50 hover:border-amber-500/30 transition-colors">
                  <div className="w-12 h-12 flex-shrink-0 bg-amber-500/10 rounded flex items-center justify-center text-amber-500 shadow-[inset_0_0_10px_rgba(245,158,11,0.2)]">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-100 text-base mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Consulting Upsell */}
            <div className="p-6 rounded-xl border border-amber-500/20 bg-amber-500/5 mb-8 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                 <Sparkles className="w-16 h-16 text-amber-500" />
               </div>
               <h3 className="text-xl font-bold text-white mb-2 relative z-10 flex items-center gap-2">
                 Coaching Privé & Consulting
               </h3>
               <p className="text-sm text-slate-400 mb-6 relative z-10 max-w-sm">
                 Vous voulez scaler plus vite ? Gagnez des mois de recherche avec un accompagnement sur mesure pour structurer votre offre digitale.
               </p>
               <div className="flex flex-col sm:flex-row gap-4 relative z-10">
                 <a 
                   href="https://wa.me/237695604545?text=Bonjour%20Rochinel,%20je%20souhaite%20réserver%20une%20session%20de%20consulting%20privé."
                   target="_blank"
                   rel="noopener noreferrer"
                   className="text-center px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-900 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] border border-yellow-300/50 rounded font-bold uppercase tracking-wider text-xs transition-transform hover:scale-105"
                 >
                   Réserver une Session
                 </a>
               </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
