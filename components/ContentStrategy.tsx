import React from 'react';
import { Camera, Gift, Truck, Users } from 'lucide-react';
import { CONTENT_PILLARS } from '../constants';

const ICONS = [Camera, Gift, Truck, Users];

const ContentStrategy: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {CONTENT_PILLARS.map((pillar, idx) => {
        const Icon = ICONS[idx] || Camera;
        return (
          <div key={idx} className={`${pillar.color} p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow`}>
            <div className="flex justify-between items-start mb-4">
                <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-red">{pillar.subtitle}</span>
                    <h3 className="text-2xl font-display font-bold text-brand-dark mt-1">{pillar.title}</h3>
                </div>
                <div className="p-3 bg-white rounded-full shadow-sm text-brand-dark">
                    <Icon size={24} />
                </div>
            </div>
            <p className="text-lg font-medium text-slate-700 mb-6 italic">"{pillar.concept}"</p>
            <ul className="space-y-3">
              {pillar.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-600">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-red flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
};

export default ContentStrategy;