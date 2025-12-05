import React, { useState, useEffect } from 'react';
import { MapPin, Target, Smartphone, CheckCircle2, Star, Share2 } from 'lucide-react';
import { NAV_ITEMS, OBJECTIVES, AUDIENCE_DATA } from './constants';
import Hero from './components/Hero';
import Section from './components/Section';
import ContentStrategy from './components/ContentStrategy';
import PaidTraffic from './components/PaidTraffic';
import CalendarView from './components/CalendarView';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('');

  // Scroll spy effect
  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_ITEMS.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        if (section && section.offsetTop <= scrollPosition && (section.offsetTop + section.offsetHeight) > scrollPosition) {
          setActiveSection(section.id);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-brand-red selection:text-white">
      
      {/* Sticky Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-sm z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="font-display font-bold text-xl text-brand-dark">
                LA BELLA <span className="text-brand-red">MÍDIA</span>
            </div>
            <div className="hidden md:flex gap-1">
                {NAV_ITEMS.map(item => (
                    <a 
                        key={item.id} 
                        href={`#${item.id}`}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                            activeSection === item.id 
                            ? 'bg-brand-red text-white' 
                            : 'text-slate-600 hover:text-brand-red hover:bg-red-50'
                        }`}
                    >
                        {item.label}
                    </a>
                ))}
            </div>
        </div>
      </nav>

      <Hero />

      <main>
        {/* OBJECTIVES */}
        <Section id="objectives" title="Objetivos Estratégicos" subtitle="O que queremos alcançar?">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {OBJECTIVES.map((obj, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl shadow-md border-t-4 border-brand-red group hover:-translate-y-1 transition-transform">
                        <div className="bg-red-50 w-12 h-12 rounded-lg flex items-center justify-center text-brand-red mb-4 group-hover:bg-brand-red group-hover:text-white transition-colors">
                            <obj.icon size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">{obj.title}</h3>
                        <p className="text-slate-600 text-sm mb-4 min-h-[40px]">{obj.meta}</p>
                        <div className="pt-4 border-t border-slate-100">
                            <span className="text-xs font-bold uppercase text-slate-400">Estratégia</span>
                            <p className="text-sm font-medium text-slate-800">{obj.strategy}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Section>

        {/* AUDIENCE */}
        <Section id="audience" title="Público-Alvo" subtitle="Quem é o cliente La Bella?">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row">
                <div className="bg-brand-dark text-white p-8 md:w-1/3 flex flex-col justify-center items-center text-center">
                    <MapPin size={48} className="text-brand-yellow mb-4" />
                    <h3 className="text-2xl font-display font-bold mb-2">Localização</h3>
                    <p className="text-lg text-gray-300">{AUDIENCE_DATA.geo}</p>
                    <div className="mt-8 w-full border-t border-gray-700 pt-6">
                         <span className="block text-sm text-gray-400 uppercase tracking-wider mb-2">Interesses</span>
                         <div className="flex flex-wrap gap-2 justify-center">
                            {['Fast Food', 'Pizza', 'Eventos', 'Família'].map(tag => (
                                <span key={tag} className="px-3 py-1 bg-gray-700 rounded-full text-xs">{tag}</span>
                            ))}
                         </div>
                    </div>
                </div>
                <div className="p-8 md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {AUDIENCE_DATA.profiles.map((profile, idx) => (
                        <div key={idx} className="flex gap-4 items-start">
                            <div className="p-3 bg-red-50 text-brand-red rounded-lg">
                                <profile.icon size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg">{profile.label}</h4>
                                <p className="text-slate-500 text-sm">{profile.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>

        {/* CONTENT */}
        <Section id="content" title="Estratégia de Conteúdo" subtitle="4 Pilares de Engajamento">
            <ContentStrategy />
        </Section>

        {/* PAID TRAFFIC */}
        <Section id="traffic" title="Tráfego Pago" subtitle="Investimento Inteligente">
            <PaidTraffic />
        </Section>

        {/* CALENDAR */}
        <Section id="calendar" title="Calendário Semanal" subtitle="Rotina de Publicações">
            <CalendarView />
        </Section>

        {/* EXTRA SECTIONS (GMB & PARTNERS) */}
        <Section id="partners" title="Expansão & Digital" subtitle="Google Meu Negócio e Parcerias">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-xl shadow-md relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Star size={100} />
                    </div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Star className="text-brand-yellow fill-brand-yellow" />
                        Google Meu Negócio
                    </h3>
                    <ul className="space-y-4">
                        <li className="flex gap-3">
                            <CheckCircle2 className="text-green-500 flex-shrink-0" />
                            <span className="text-slate-600"><strong>Atualização Visual:</strong> Fotos de alta qualidade das pizzas quadradas.</span>
                        </li>
                        <li className="flex gap-3">
                            <CheckCircle2 className="text-green-500 flex-shrink-0" />
                            <span className="text-slate-600"><strong>QR Code na Mesa:</strong> Incentive avaliações em troca de café/bombom.</span>
                        </li>
                        <li className="flex gap-3">
                            <CheckCircle2 className="text-green-500 flex-shrink-0" />
                            <span className="text-slate-600"><strong>SEO Local:</strong> Responder todas as avaliações com palavras-chave.</span>
                        </li>
                    </ul>
                </div>

                <div className="bg-brand-red text-white p-8 rounded-xl shadow-md">
                     <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Share2 />
                        Parcerias Locais
                    </h3>
                    <div className="space-y-4">
                        <div className="bg-white/10 p-4 rounded-lg">
                            <h4 className="font-bold text-brand-yellow">Academias</h4>
                            <p className="text-sm text-gray-200">Cupom "PÓS-TREINO" para delivery (opções com mais proteína/menos gordura se houver, ou apenas desconto geral).</p>
                        </div>
                        <div className="bg-white/10 p-4 rounded-lg">
                            <h4 className="font-bold text-brand-yellow">Eventos Corporativos</h4>
                            <p className="text-sm text-gray-200">Pacotes especiais para confraternizações de empresas de Assis.</p>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
                <span className="font-display font-bold text-2xl text-white">LA BELLA PIZZARIA</span>
                <p className="text-sm mt-1">A Casa da Pizza Quadrada</p>
            </div>
            <div className="text-sm">
                Plano de Mídia desenvolvido para Assis Chateaubriand.
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;