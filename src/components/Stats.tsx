import { motion } from 'motion/react';

const stats = [
  { value: '47+', label: 'Pays Couverts' },
  { value: '1M$+', label: 'Générés' },
  { value: '600M', label: 'Africains Connectés' },
  { value: '98%', label: 'Taux WhatsApp' },
];

export default function Stats() {
  return (
    <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="bg-[#0a0f1d] p-8 md:p-12 rounded-xl shadow-2xl grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-amber-500/5" />
        {stats.map((stat, i) => (
          <div key={i} className="relative flex flex-col items-center justify-center text-center">
            {i !== 0 && (
              <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-[#0F172A]/10" />
            )}
            <span className="text-4xl md:text-5xl font-serif italic font-bold text-slate-100 mb-2">
              {stat.value}
            </span>
            <span className="text-xs uppercase tracking-widest font-bold text-slate-400">
              {stat.label}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
