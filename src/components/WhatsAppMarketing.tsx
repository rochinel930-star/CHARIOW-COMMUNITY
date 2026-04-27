import { MessageCircle } from 'lucide-react';

export default function WhatsAppMarketing() {
  return (
    <section className="py-24 bg-[#0a0f1d] px-4 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div>
               <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/30 rounded text-green-500 text-xs font-bold uppercase tracking-widest mb-6">
                 WhatsApp Marketing Avancé
               </div>
               <h2 className="text-4xl lg:text-5xl font-serif text-slate-100 mb-6">Ne les laissez pas partir. <br/><span className="text-amber-500 italic">Relancez-les.</span></h2>
               <p className="text-slate-400 mb-8 leading-relaxed">
                 95% des gens qui visitent votre boutique Chariow ne vont pas acheter immédiatement. S'ils partent, c'est fini. Vous devez capturer leur numéro WhatsApp AVANT de les envoyer sur la page de paiement.
               </p>

               <div className="space-y-4">
                 {[
                   "Script de Relance J+1 (L'Excuse du bug)",
                   "Script de Relance J+3 (La Preuve Sociale)",
                   "Script J+7 (L'Urgence / Promo Flash)"
                 ].map((title, i) => (
                   <div key={i} className="flex gap-4 p-4 rounded-xl border border-slate-800 bg-slate-800/40">
                      <div className="text-green-500"><MessageCircle /></div>
                      <div className="font-semibold text-slate-100">{title}</div>
                   </div>
                 ))}
               </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-green-500/5 rounded-3xl blur-3xl"></div>
              <div className="relative bg-[#111b21] border border-slate-800 rounded-3xl p-6 shadow-2xl max-w-sm mx-auto">
                 {/* WhatsApp Fake Chat */}
                 <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-4">
                   <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center font-bold text-slate-100">C</div>
                   <div>
                     <div className="text-slate-100 font-bold text-sm">Client (Abandon Panier)</div>
                     <div className="text-green-500 text-xs">En ligne</div>
                   </div>
                 </div>

                 <div className="space-y-4">
                   <div className="bg-[#202c33] text-slate-100 p-3 rounded-xl rounded-tl-none text-sm w-5/6">
                     J'ai vu que vous avez essayé de prendre la formation sur Canva mais le paiement a échoué. Un souci avec Mobile Money ?
                     <div className="text-right text-[10px] text-slate-400 mt-1">10:42</div>
                   </div>
                   <div className="bg-[#005c4b] text-slate-100 p-3 rounded-xl rounded-tr-none text-sm w-5/6 ml-auto">
                     Oui mon compte MTN bloque. Je peux faire Orange Money ?
                     <div className="text-right text-[10px] text-green-200 mt-1">10:45 ✓✓</div>
                   </div>
                   <div className="bg-[#202c33] text-slate-100 p-3 rounded-xl rounded-tl-none text-sm w-5/6">
                     Bien sûr. Voici le lien direct via Chariow pour Orange : [...]. Je vous offre un bonus PDF ajouté si vous le faites avant midi.
                     <div className="text-right text-[10px] text-slate-400 mt-1">10:46</div>
                   </div>
                 </div>

                 <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-2">
                   <div className="flex-1 bg-[#202c33] rounded-full h-10 px-4 flex items-center text-slate-400 text-sm">Écrire un message...</div>
                   <div className="w-10 h-10 bg-[#00a884] rounded-full flex items-center justify-center text-slate-100"><MessageCircle className="w-5 h-5"/></div>
                 </div>
              </div>
            </div>

         </div>
      </div>
    </section>
  )
}
