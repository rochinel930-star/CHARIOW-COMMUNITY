import { motion } from 'motion/react';

const cases = [
  {
    name: "Mariana",
    country: "Cameroun",
    flag: "🇨🇲",
    profile: "Freelance reconvertie. Vend des formations sur la création de vidéos avec l'IA.",
    results: "Chaîne TikTok monétisée en 2 mois. +350 ventes de son PDF.",
    time: "2.5 mois avant la 1ère vente stable."
  },
  {
    name: "Armand",
    country: "Sénégal",
    flag: "🇸🇳",
    profile: "Étudiant. Revend des produits PLR traduits et adaptés au marché francophone.",
    results: "Génère 1.2M FCFA/mois de revenus passifs.",
    time: "3 semaines pour décoller."
  },
  {
    name: "Fatou",
    country: "Côte d'Ivoire",
    flag: "🇨🇮",
    profile: "Mère de famille. Vend des planners digitaux pour entrepreneuses.",
    results: "Communauté de 5k femmes sur Instagram, taux de conversion de 4%.",
    time: "4 mois (construction d'audience)."
  },
  {
    name: "Ibrahim",
    country: "Bénin",
    flag: "🇧🇯",
    profile: "Expert comptable. Vend des templates Excel pour PME.",
    results: "+200 ventes sans présence sociale (uniquement SEO et Ads).",
    time: "1 mois de préparation, ventes immédiates."
  },
  {
    name: "Grâce",
    country: "Tchad / RDC",
    flag: "🇹🇩",
    profile: "Coach en développement personnel. Ebooks et ateliers en ligne.",
    results: "Lance des masterclass à succès via Chariow + WhatsApp.",
    time: "2 mois."
  }
];

export default function CaseStudies() {
  return (
    <section className="py-24 bg-[#0F172A] px-4 sm:px-6 lg:px-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-8">
          <div>
            <h2 className="text-4xl font-heading font-bold text-slate-100 mb-4">
              Ce n'est pas un Mythe. <br/> <span className="font-serif italic text-amber-500 font-light">C'est une Science.</span>
            </h2>
            <p className="text-slate-400 font-sans max-w-xl">
              Regardez ceux qui ont appliqué la méthode de la lettre. Ils sont au Cameroun, au Sénégal, en RDC. Leurs profils sont différents, le système est le même.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {cases.map((user, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-800/40 border border-slate-800 rounded-xl p-6 hover:bg-slate-800/40 transition-colors"
            >
              <div className="text-4xl mb-4">{user.flag}</div>
              <h3 className="font-heading font-bold text-xl text-slate-100 mb-1">{user.name}</h3>
              <p className="text-xs uppercase tracking-widest text-amber-500 font-bold mb-4">{user.country}</p>
              
              <div className="space-y-4">
                <div>
                  <div className="text-[10px] text-slate-300 uppercase tracking-wider mb-1">Profil</div>
                  <p className="text-sm text-slate-300 font-serif italic">{user.profile}</p>
                </div>
                <div>
                  <div className="text-[10px] text-slate-300 uppercase tracking-wider mb-1">Résultats</div>
                  <p className="text-sm text-slate-100 font-medium">{user.results}</p>
                </div>
                <div>
                  <div className="text-[10px] text-slate-300 uppercase tracking-wider mb-1">Temps</div>
                  <p className="text-sm text-slate-400">{user.time}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
