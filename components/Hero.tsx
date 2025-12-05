import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-brand-dark text-white pt-32 pb-20 px-4 overflow-hidden">
      {/* Abstract Pizza/Shape Background */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="absolute -right-20 -top-20 w-96 h-96 text-brand-red fill-current">
          <path fill="#D32F2F" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-5.3C93.5,8.6,82.2,21.5,70.6,31.4C59,41.3,47.1,48.2,35.2,55.4C23.3,62.6,11.4,70.1,-1.8,73.2C-15,76.3,-27.3,75,-38.1,68.9C-48.9,62.8,-58.2,51.9,-66.6,39.9C-75,27.9,-82.5,14.8,-83.4,1.1C-84.3,-12.6,-78.6,-26.9,-69.3,-38.3C-60,-49.7,-47.1,-58.2,-34.3,-66.2C-21.5,-74.2,-8.8,-81.7,3.9,-88.4C16.6,-95.1,30.5,-101,44.7,-76.4Z" transform="translate(100 100)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center">
        <div className="md:w-2/3">
          <span className="inline-block py-1 px-3 rounded-full bg-brand-yellow text-brand-dark font-bold text-sm mb-4 tracking-wider uppercase">
            Plano Estratégico 2024
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-4">
            LA BELLA <span className="text-brand-red">PIZZARIA</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light mb-8 max-w-2xl">
            Estratégia de mídia digital para consolidar "A Casa da Pizza Quadrada" em Assis Chateaubriand.
          </p>
          <div className="flex gap-4">
            <a href="#objectives" className="bg-brand-red hover:bg-brand-darkRed text-white px-8 py-3 rounded-lg font-bold transition-all shadow-lg flex items-center gap-2">
              Ver Estratégia <ArrowDown size={18} />
            </a>
          </div>
        </div>
        
        {/* Visual Element representing Square Pizza */}
        <div className="md:w-1/3 mt-10 md:mt-0 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 bg-brand-yellow rounded-xl rotate-3 shadow-2xl flex items-center justify-center border-8 border-brand-orange">
                <div className="text-brand-dark font-display font-bold text-4xl text-center leading-none">
                    PIZZA<br/>QUADRADA
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white text-brand-dark p-4 rounded-lg shadow-lg font-bold">
                    Diferencial Único
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;