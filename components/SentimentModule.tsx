
import React from 'react';
import { SentimentHeadline } from '../types';

interface SentimentModuleProps {
  score: number;
  breakdown: SentimentHeadline[];
}

const SentimentModule: React.FC<SentimentModuleProps> = ({ score, breakdown }) => {
  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <i className="fa-solid fa-circle-check text-emerald-400"></i>;
      case 'negative': return <i className="fa-solid fa-circle-exclamation text-rose-400"></i>;
      default: return <i className="fa-solid fa-circle-minus text-slate-500"></i>;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <i className="fa-solid fa-face-smile-beam text-blue-400"></i>
          Real-time Sentiment
        </h3>
        <div className="text-right">
          <span className="text-2xl font-black text-white">{score}</span>
          <span className="text-xs text-slate-500 font-bold ml-1">/100</span>
        </div>
      </div>

      <div className="w-full h-3 bg-slate-950 rounded-full mb-8 overflow-hidden flex">
        <div 
          className="h-full bg-rose-500 transition-all duration-1000" 
          style={{ width: `${100 - score}%` }}
        ></div>
        <div 
          className="h-full bg-emerald-500 transition-all duration-1000" 
          style={{ width: `${score}%` }}
        ></div>
      </div>

      <div className="space-y-4">
        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-2">Social & News Scanner</p>
        {breakdown.map((item, i) => (
          <div key={i} className="group p-3 bg-slate-950 rounded-xl border border-slate-800 hover:border-slate-700 transition-all">
            <div className="flex items-start gap-3">
              <div className="mt-0.5">{getSentimentIcon(item.sentiment)}</div>
              <div>
                <p className="text-sm text-slate-200 leading-snug group-hover:text-white transition-colors">{item.title}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[10px] bg-slate-900 px-2 py-0.5 rounded border border-slate-800 text-slate-400 font-mono">
                    {item.source}
                  </span>
                  <span className={`text-[10px] uppercase font-bold ${
                    item.sentiment === 'positive' ? 'text-emerald-500' : 
                    item.sentiment === 'negative' ? 'text-rose-500' : 'text-slate-500'
                  }`}>
                    {item.sentiment}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SentimentModule;
