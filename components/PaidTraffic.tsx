import React from 'react';
import { CAMPAIGNS } from '../constants';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Megaphone, Target } from 'lucide-react';

// Simulated budget distribution based on the plan's focus
const DATA = [
  { name: 'Delivery (WhatsApp)', value: 60, color: '#D32F2F' }, // Higher volume usually
  { name: 'Rodízio (Aniversários)', value: 40, color: '#FBC02D' },
];

const PaidTraffic: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Cards Column */}
      <div className="lg:w-2/3 grid gap-6">
        {CAMPAIGNS.map((camp, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-md border-l-8 border-brand-red flex flex-col md:flex-row gap-6">
             <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 bg-red-50 rounded-full text-brand-red">
                {idx === 0 ? <Megaphone /> : <Target />}
             </div>
             <div className="flex-grow">
                <h3 className="text-xl font-bold text-brand-dark mb-2">{camp.title}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600">
                    <div className="bg-slate-50 p-3 rounded">
                        <span className="font-bold block text-slate-800">Objetivo:</span>
                        {camp.objective}
                    </div>
                    <div className="bg-slate-50 p-3 rounded">
                        <span className="font-bold block text-slate-800">Segmentação:</span>
                        {camp.segmentation}
                    </div>
                </div>
                <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-100">
                    <span className="font-bold text-brand-orange text-xs uppercase">Criativo Sugerido</span>
                    <p className="text-slate-800 mt-1 font-medium">"{camp.creative}"</p>
                </div>
                <div className="mt-4 flex justify-between items-center">
                    <span className="text-xs font-mono text-slate-400">CTA: {camp.cta}</span>
                    {camp.schedule && <span className="text-xs bg-slate-200 px-2 py-1 rounded text-slate-600">{camp.schedule}</span>}
                </div>
             </div>
          </div>
        ))}
        
        <div className="bg-brand-dark text-white p-6 rounded-xl mt-4">
             <h4 className="font-bold mb-2">Investimento Estimado</h4>
             <p className="text-3xl font-display text-brand-yellow">R$ 400 - R$ 800 <span className="text-sm text-gray-400 font-sans">/ mês</span></p>
        </div>
      </div>

      {/* Chart Column */}
      <div className="lg:w-1/3 bg-white p-6 rounded-xl shadow-lg border border-slate-100 flex flex-col items-center justify-center">
        <h3 className="text-lg font-bold text-slate-700 mb-4 w-full text-center">Distribuição de Verba Sugerida</h3>
        <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                    data={DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                >
                    {DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
            </ResponsiveContainer>
        </div>
        <p className="text-xs text-center text-slate-400 mt-4">
            A alocação deve ser ajustada semanalmente com base no ROAS (Retorno sobre Investimento).
        </p>
      </div>
    </div>
  );
};

export default PaidTraffic;