import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator } from 'lucide-react';

export default function ProfitCalculator() {
  const [productPrice, setProductPrice] = useState(15000); // FCFA
  const [dailyBudget, setDailyBudget] = useState(3000); // FCFA
  const [cpa, setCpa] = useState(1500); // Cost Per Acquisition

  const dailySales = Math.floor(dailyBudget / cpa);
  const revenue = dailySales * productPrice;
  const platformFee = revenue * 0.15; // 15% Chariow fee
  const profit = revenue - platformFee - dailyBudget;
  const monthlyProfit = profit * 30;

  return (
    <section className="py-24 px-4 bg-[#0a0f1d] border-t border-slate-800" id="simulateur">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-amber-500/10 rounded-full mb-4">
            <Calculator className="w-6 h-6 text-amber-500" />
          </div>
          <h2 className="text-4xl font-serif text-slate-100 font-bold mb-4">Mettez fin aux mythes. Calculez.</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Combien reste-t-il vraiment dans votre poche après la pub et les frais Chariow (15%) ? Simulez vos revenus nets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-xl space-y-8">
            
            <div>
              <label className="flex justify-between text-sm text-slate-300 font-bold mb-3 uppercase tracking-widest">
                Prix du produit <span>{productPrice.toLocaleString()} FCFA</span>
              </label>
              <input 
                type="range" min="1000" max="50000" step="1000"
                value={productPrice} onChange={(e) => setProductPrice(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div>
              <label className="flex justify-between text-sm text-slate-300 font-bold mb-3 uppercase tracking-widest">
                Budget pub / Jour <span>{dailyBudget.toLocaleString()} FCFA</span>
              </label>
              <input 
                 type="range" min="1000" max="20000" step="500"
                 value={dailyBudget} onChange={(e) => setDailyBudget(Number(e.target.value))}
                 className="w-full accent-amber-500"
              />
              <p className="text-xs text-slate-500 mt-2">Ce que vous dépensez sur Facebook Ads/TikTok Ads par jour.</p>
            </div>

            <div>
              <label className="flex justify-between text-sm text-slate-300 font-bold mb-3 uppercase tracking-widest">
                Coût par vente (CPA) <span>{cpa.toLocaleString()} FCFA</span>
              </label>
              <input 
                 type="range" min="500" max="10000" step="500"
                 value={cpa} onChange={(e) => setCpa(Number(e.target.value))}
                 className="w-full accent-amber-500"
              />
              <p className="text-xs text-slate-500 mt-2">Plus votre Page de Vente (Copywriting) est bonne, plus ce coût baisse.</p>
            </div>

          </div>

          <div className="bg-amber-500 p-8 rounded-xl text-slate-900 flex flex-col justify-center">
             <h3 className="text-sm font-bold uppercase tracking-widest opacity-80 mb-6">Vos résultats nets mensuels (Estimation 30 Jours)</h3>
             
             <div className="space-y-6 mb-8">
                <div className="flex justify-between items-end border-b border-slate-900/10 pb-2">
                  <span className="font-semibold text-slate-800">Chiffre d'Affaires</span>
                  <span className="text-xl font-bold">{(revenue * 30).toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between items-end border-b border-slate-900/10 pb-2">
                  <span className="font-semibold text-slate-800">Frais Chariow (15%)</span>
                  <span className="text-xl font-bold text-red-900">-{(platformFee * 30).toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between items-end border-b border-slate-900/10 pb-2">
                  <span className="font-semibold text-slate-800">Dépenses Publicitaires</span>
                  <span className="text-xl font-bold text-red-900">-{(dailyBudget * 30).toLocaleString()} FCFA</span>
                </div>
             </div>

             <div>
               <div className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Bénéfice Net Dans Votre Poche</div>
               <div className="text-6xl font-serif font-black tracking-tighter">
                 {monthlyProfit > 0 ? '+' : ''}{monthlyProfit.toLocaleString()} <span className="text-3xl text-slate-900/60">FCFA</span>
               </div>
             </div>

             {monthlyProfit <= 0 && (
               <div className="mt-6 bg-red-900/10 text-red-900 p-4 rounded text-sm font-bold">
                 ⚠️ Votre coût par vente est trop élevé par rapport au prix de votre produit. Vous perdez de l'argent.
               </div>
             )}
          </div>
        </div>
      </div>
    </section>
  )
}
