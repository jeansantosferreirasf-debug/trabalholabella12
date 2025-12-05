import React from 'react';
import { WEEKLY_CALENDAR } from '../constants';

const CATEGORY_COLORS: Record<string, string> = {
    'Engajamento': 'bg-purple-100 text-purple-700 border-purple-200',
    'Produto': 'bg-red-100 text-red-700 border-red-200',
    'Promoção': 'bg-green-100 text-green-700 border-green-200',
    'Social': 'bg-blue-100 text-blue-700 border-blue-200',
    'Hard Sell': 'bg-orange-100 text-orange-700 border-orange-200',
    'Institucional': 'bg-gray-100 text-gray-700 border-gray-200',
};

const CalendarView: React.FC = () => {
  return (
    <div className="overflow-x-auto pb-4">
        <div className="min-w-[800px] grid grid-cols-7 gap-4">
            {WEEKLY_CALENDAR.map((day, idx) => (
                <div key={idx} className="flex flex-col">
                    <div className="bg-brand-dark text-white text-center py-2 rounded-t-lg font-bold uppercase text-sm">
                        {day.day}
                    </div>
                    <div className="bg-white p-4 h-full rounded-b-lg border border-slate-200 shadow-sm flex flex-col gap-2">
                        <span className={`text-xs px-2 py-1 rounded border font-bold w-fit ${CATEGORY_COLORS[day.category]}`}>
                            {day.category}
                        </span>
                        <p className="text-sm text-slate-700 leading-snug">
                            {day.description}
                        </p>
                    </div>
                </div>
            ))}
        </div>
        <div className="mt-8 bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
            <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Ação Contínua: WhatsApp
            </h4>
            <p className="text-slate-600">
                Lembre-se de alimentar as <strong>Listas de Transmissão</strong> às Quartas e Domingos (dias de pico de delivery) com as artes geradas para o feed.
            </p>
        </div>
    </div>
  );
};

export default CalendarView;