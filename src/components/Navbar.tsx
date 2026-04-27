import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Roadmap', href: '#roadmap' },
    { name: 'Erreurs', href: '#erreurs' },
    { name: 'Communauté', href: '#communaute' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-800 py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-12 h-12 flex items-center justify-center overflow-hidden">
              <img src="/logo.jpg" alt="Chariow Logo" className="w-full h-full object-contain" onError={(e) => {
                // Si l'image n'est pas encore uploadée, on affiche un fallback
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLElement).parentElement!.innerHTML = '<div class="w-10 h-10 bg-amber-500 rounded flex items-center justify-center font-bold text-slate-900 text-xl">C</div>';
              }} />
            </div>
            <span className="text-xl font-bold tracking-tight uppercase text-slate-100 hidden sm:block group-hover:text-amber-500 transition-colors">Chariow</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#simulateur" className="text-slate-400 hover:text-amber-500 text-sm font-medium transition-colors">Le Simulateur</a>
            <a href="#roadmap" className="text-slate-400 hover:text-amber-500 text-sm font-medium transition-colors">La Methode</a>
            <a href="#erreurs" className="text-slate-400 hover:text-amber-500 text-sm font-medium transition-colors">A Eviter</a>
            <a href="#communaute" className="text-amber-500 hover:text-amber-400 bg-amber-500/10 px-4 py-2 rounded text-sm font-bold border border-amber-500/30 transition-all">Accéder à l'Académie</a>
          </div>

          <button 
            className="md:hidden text-slate-100"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-[#0F172A] pt-24 px-4 flex flex-col gap-6 md:hidden">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-serif text-slate-100 hover:text-amber-500 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://africa-digital-shop.mychariow.shop"
            target="_blank"
            rel="noopener noreferrer" 
            className="w-full text-center px-6 py-4 mt-8 rounded bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-900 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] border border-yellow-300/50 font-bold uppercase tracking-widest text-sm"
          >
            Accéder à ma boutique
          </a>
        </div>
      )}
    </>
  );
}
