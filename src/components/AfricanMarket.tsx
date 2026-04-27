import { motion } from 'motion/react';
import { Globe, MapPin, Activity } from 'lucide-react';

const countries = [
  { name: 'Cameroun', code: 'CM' },
  { name: 'Congo-Brazzaville', code: 'CG' },
  { name: 'RD Congo', code: 'CD' },
  { name: "Côte d'Ivoire", code: 'CI' },
  { name: 'Bénin', code: 'BJ' },
  { name: 'Guinée', code: 'GN' },
  { name: 'Gabon', code: 'GA' },
  { name: 'Tchad', code: 'TD' },
  { name: 'Burkina Faso', code: 'BF' },
  { name: 'Sénégal', code: 'SN' },
  { name: 'Mali', code: 'ML' }
];

export default function AfricanMarket() {
  return (
    <section className="py-24 bg-[#0F172A] px-4 sm:px-6 lg:px-8 border-t border-slate-800 relative overflow-hidden" id="marches">
      {/* Visual Interconnection Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] pointer-events-none opacity-20">
         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/20 via-transparent to-transparent"></div>
         <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(245, 158, 11, 0.1)" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
         </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-amber-500/10 rounded border border-amber-500/20 mb-6">
            <Globe className="w-6 h-6 text-amber-500" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6">
            Le Réseau Francophone <br className="hidden md:block" />
            <span className="font-serif italic text-amber-500 font-light">Interconnecté</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-8 font-sans leading-relaxed">
            La méthode Chariow n'est pas limitée à un seul pays. J'ai modélisé un système de vente et d'acquisition fonctionnant sur tous les marchés francophones à fort potentiel. De l'Afrique de l'Ouest à l'Afrique Centrale, l'économie digitale nous rassemble.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
           {countries.map((country, index) => (
             <motion.div
               key={country.code}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: index * 0.05 }}
               className="group relative bg-[#0a0f1d] border border-slate-800 p-4 rounded-xl flex flex-col items-center justify-center text-center hover:border-amber-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(245,158,11,0.15)] overflow-hidden"
             >
               {/* Digital glowing line effect */}
               <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/0 to-transparent group-hover:via-amber-500/50 transition-all duration-700"></div>
               
               <MapPin className="w-5 h-5 text-slate-500 group-hover:text-amber-500 mb-2 transition-colors" />
               <span className="text-sm font-semibold text-slate-300 group-hover:text-slate-100 transition-colors">{country.name}</span>
               
               {/* Decorative pulse indicator */}
               <div className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition-opacity">
                 <span className="flex h-1.5 w-1.5">
                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                   <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
                 </span>
               </div>
             </motion.div>
           ))}
           
           <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="col-span-2 md:col-span-4 lg:col-span-1 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl p-4 flex flex-col items-center justify-center text-center shadow-[0_0_30px_rgba(245,158,11,0.3)] relative overflow-hidden group"
           >
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
             <Activity className="w-6 h-6 text-slate-900 mb-2" />
             <span className="text-sm font-bold text-slate-900 uppercase tracking-wider">Un Seul Marché<br/>Global</span>
           </motion.div>
        </div>

        <div className="mt-16 text-center max-w-3xl mx-auto">
          <div className="bg-slate-800/20 border border-slate-700/50 rounded-xl p-8 backdrop-blur-sm">
             <h3 className="text-xl font-bold text-white mb-4">Peu importe d'où vous venez...</h3>
             <p className="text-slate-400 mb-6 text-sm">
               Que vous soyez débutant au Sénégal cherchant sa première vente, ou expert en Côte d'Ivoire voulant scaler à 10M+ FCFA... Mon accompagnement s'adapte aux réalités (moyens de paiement locaux, coûts publicitaires) de votre zone géographique.
             </p>
             <a 
               href="https://wa.me/237695604545"
               target="_blank"
               rel="noopener noreferrer"
               className="inline-flex items-center gap-2 px-6 py-2 bg-slate-100 text-slate-900 rounded font-bold uppercase tracking-wider text-xs transition-transform hover:scale-105"
             >
               Discuter de mon marché avec Rochinel
             </a>
          </div>
        </div>

      </div>
    </section>
  )
}
