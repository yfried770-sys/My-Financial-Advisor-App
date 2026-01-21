
import React from 'react';
import { TopPick } from '../types';

interface TopPicksProps {
  picks: TopPick[];
}

const TopPicks: React.FC<TopPicksProps> = ({ picks }) => {
  if (!picks.length) return null;

  const getRatingColor = (rating: string) => {
    switch(rating) {
      case 'Strong Buy': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'Buy': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      <div className="p-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
        <h3 className="text-sm font-bold flex items-center gap-2">
          <i className="fa-solid fa-fire text-amber-500 animate-pulse"></i>
          Next Week's High Appreciation Buys
        </h3>
        <span className="text-[10px] bg-blue-500/10 text-blue-500 border border-blue-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-widest">
          Top Alpha
        </span>
      </div>
      <div className="divide-y divide-slate-800">
        {picks.map((pick, i) => (
          <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-950/50 transition-colors group cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-950 rounded-lg flex items-center justify-center border border-slate-800 group-hover:border-blue-500/50 transition-colors">
                <span className="font-mono font-bold text-xs">{pick.ticker}</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-100">{pick.ticker}</span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${getRatingColor(pick.rating)}`}>
                    {pick.rating}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5 truncate max-w-[150px] md:max-w-[200px]">{pick.catalyst}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-emerald-400 font-mono font-bold">+{pick.expectedGain}</div>
              <div className="text-[10px] text-slate-600 uppercase font-bold">Proj. Gain</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopPicks;
