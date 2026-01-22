
import React from 'react';
import { TopPick } from '../types';

interface TopPicksProps {
  picks: TopPick[];
  currentTimeframe: string;
  onTimeframeChange: (timeframe: string) => void;
  onTickerClick: (ticker: string) => void;
  isLoading?: boolean;
}

const TopPicks: React.FC<TopPicksProps> = ({ 
  picks, 
  currentTimeframe, 
  onTimeframeChange, 
  onTickerClick,
  isLoading 
}) => {
  const timeframes = ["1 Week", "1 Month", "3 Months", "1 Year"];

  const getRatingColor = (rating: string) => {
    switch(rating) {
      case 'Strong Buy': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'Buy': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl transition-all" id="alpha-picks">
      <div className="p-4 border-b border-slate-800 bg-slate-950 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h3 className="text-sm font-bold flex items-center gap-2">
          <i className="fa-solid fa-fire text-amber-500 animate-pulse"></i>
          ROI Leaderboard
        </h3>
        
        <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => onTimeframeChange(tf)}
              disabled={isLoading}
              className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${
                currentTimeframe === tf 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                  : 'text-slate-500 hover:text-slate-300'
              } disabled:opacity-50`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="relative divide-y divide-slate-800 min-h-[300px]">
        {isLoading && (
          <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm z-10 flex items-center justify-center">
            <i className="fa-solid fa-circle-notch animate-spin text-blue-500 text-2xl"></i>
          </div>
        )}
        
        {picks.length === 0 && !isLoading ? (
          <div className="p-10 text-center text-slate-500 italic text-sm">
            No active picks for this window.
          </div>
        ) : (
          picks.map((pick, i) => (
            <div 
              key={i} 
              onClick={() => onTickerClick(pick.ticker)}
              className="p-4 flex items-center justify-between hover:bg-slate-950/50 transition-colors group cursor-pointer"
            >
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
                <div className="text-[10px] text-slate-600 uppercase font-bold">Proj. {pick.timeframe} ROI</div>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="p-3 bg-slate-950/50 text-[9px] text-slate-600 italic text-center border-t border-slate-800">
        * Past performance is not indicative of future results. Quantitative model estimates.
      </div>
    </div>
  );
};

export default TopPicks;
