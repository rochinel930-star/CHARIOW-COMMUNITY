import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center overflow-hidden px-4 sm:px-6 lg:px-8 bg-[#0F172A] pt-24">
      {/* Background gradients */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 blur-[100px] rounded" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 blur-[100px] rounded" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded border border-amber-500/30 bg-amber-500/10 backdrop-blur-sm mb-8"
        >
          <span className="flex h-2 w-2 rounded bg-amber-500 animate-pulse"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500">30 Ans de Maîtrise Stratégique Digitale</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-slate-100 leading-[1.1] mb-6"
        >
          Dominez l'Économie Digitale <br className="hidden md:block" />
          <span className="italic text-amber-400 font-light pr-2">en Afrique.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto font-sans leading-relaxed"
        >
          Transformez votre expertise en un empire digital sur la plateforme Chariow. 
          De la première stratégie jusqu'à la boutique haute conversion, je fournis la feuille de route pour les débutants et le raffinement pour les pros.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="https://wa.me/237695604545"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-900 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] border border-yellow-300/50 rounded font-bold uppercase tracking-wider text-sm transition-transform hover:scale-105 active:scale-95"
          >
            Consultation WhatsApp Directe
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
             href="https://africa-digital-shop.mychariow.shop"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-slate-800/40 border border-slate-700 text-slate-100 rounded font-bold uppercase tracking-wider text-sm transition-all hover:bg-slate-700 hover:border-slate-600"
          >
            Visiter ma Boutique Chariow
          </a>
        </motion.div>
      </div>

      {/* Decorative element marking bottom of hero */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-0 w-[1px] h-24 bg-gradient-to-b from-transparent via-amber-500/50 to-transparent"
      ></motion.div>
    </section>
  );
}
