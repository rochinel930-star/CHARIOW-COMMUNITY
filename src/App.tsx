/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import ProgressBar from './components/ProgressBar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import WhatIsChariow from './components/WhatIsChariow';
import Quiz from './components/Quiz';
import Roadmap from './components/Roadmap';
import CopywritingDeepDive from './components/CopywritingDeepDive';
import ProfitCalculator from './components/ProfitCalculator';
import WhatsAppMarketing from './components/WhatsAppMarketing';
import CaseStudies from './components/CaseStudies';
import FatalErrors from './components/FatalErrors';
import ActionPlan from './components/ActionPlan';
import CommunityAndCoaching from './components/CommunityAndCoaching';
import AboutRochinel from './components/AboutRochinel';
import AfricanMarket from './components/AfricanMarket';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 selection:bg-amber-500 selection:text-slate-900 font-sans">
      <ProgressBar />
      <Navbar />
      
      <main>
        <Hero />
        <AfricanMarket />
        <Stats />
        <WhatIsChariow />
        <Quiz />
        <Roadmap />
        <CopywritingDeepDive />
        <ProfitCalculator />
        <CaseStudies />
        <FatalErrors />
        <ActionPlan />
        <WhatsAppMarketing />
        <AboutRochinel />
        <CommunityAndCoaching />
      </main>

      <footer className="bg-[#0a0f1d] border-t border-slate-800 py-12 text-center text-slate-500 text-xs font-sans">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center overflow-hidden">
              <img src="/logo.jpg" alt="Chariow Logo" className="w-full h-full object-contain" onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLElement).parentElement!.innerHTML = '<div class="w-10 h-10 bg-amber-500 rounded flex items-center justify-center font-bold text-slate-900 text-xl">C</div>';
              }} />
            </div>
            <p className="uppercase tracking-widest font-bold mb-4 text-slate-300">Chariow by Rochinel</p>
            <p>© {new Date().getFullYear()} Tous droits réservés.</p>
            <p className="max-w-md mx-auto opacity-50 mt-2">Ce site est un guide éducatif. Les résultats varient selon l'implication de l'étudiant. La vente de produits digitaux nécessite du travail et de la constance.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
