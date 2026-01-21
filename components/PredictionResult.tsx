
import React from 'react';
import { StockPrediction } from '../types';
import SentimentModule from './SentimentModule';

interface Props {
  data: StockPrediction;
}

const PredictionResult: React.FC<Props> = ({ data }) => {
  const getConfidenceGradient = (score: number) => {
    if (score < 70) return 'from-rose-500 to-orange-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]';
    if (score <= 90) return 'from-blue-500 to-purple-500 shadow-[0_0_8px_rgba(59,130,246,0.4)]';
    return 'from-emerald-500 to-cyan-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]';
  };

  const getRSIColor = (status: string) => {
    if (status === 'Oversold') return 'text-emerald-400';
    if (status === 'Overbought') return 'text-rose-400';
    return 'text-blue-400';
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Analysis & Reasoning */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-bold flex items-center gap-3">
                  {data.ticker}
                  <span className="text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-1 rounded uppercase tracking-widest font-bold">Historical Mode</span>
                </h2>
                <p className="text-slate-400">Decadal Cross-Analysis • {data.timeframe} Window</p>
              </div>
              <div className={`px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest ${
                data.sentiment === 'Bullish' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' :
                data.sentiment === 'Bearish' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/50' :
                'bg-blue-500/20 text-blue-400 border border-blue-500/50'
              }`}>
                {data.sentiment}
              </div>
            </div>

            {/* Historical Insights Panel */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
              {data.historicalInsights.map((insight, idx) => (
                <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800 border-l-2 border-l-blue-500">
                  <p className="text-[10px] text-slate-500 uppercase font-black tracking-tighter mb-1">{insight.period}</p>
                  <p className="text-lg font-bold text-white mb-1">{insight.performance}</p>
                  <p className="text-[11px] text-slate-400 leading-tight">{insight.context}</p>
                </div>
              ))}
            </div>

            {/* Technical Indicators Section */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <i className="fa-solid fa-gauge-high text-blue-400"></i>
                Momentum & Technicals
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex justify-between items-center">
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold">RSI (14)</p>
                    <p className={`text-xl font-mono font-bold ${getRSIColor(data.technicalIndicators.rsi.status)}`}>
                      {data.technicalIndicators.rsi.value}
                    </p>
                  </div>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                    data.technicalIndicators.rsi.status === 'Oversold' ? 'border-emerald-500/50 text-emerald-500' :
                    data.technicalIndicators.rsi.status === 'Overbought' ? 'border-rose-500/50 text-rose-500' :
                    'border-slate-700 text-slate-400'
                  }`}>
                    {data.technicalIndicators.rsi.status}
                  </span>
                </div>
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex justify-between items-center">
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold">MACD Signal</p>
                    <p className={`text-xl font-mono font-bold ${data.technicalIndicators.macd.signal === 'Bullish' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {data.technicalIndicators.macd.value}
                    </p>
                  </div>
                  <i className={`fa-solid ${data.technicalIndicators.macd.signal === 'Bullish' ? 'fa-arrow-trend-up text-emerald-500' : 'fa-arrow-trend-down text-rose-500'}`}></i>
                </div>
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex justify-between items-center">
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold">Bollinger Bands</p>
                    <p className="text-xl font-mono font-bold text-blue-400">
                      {data.technicalIndicators.bollingerBands.position}
                    </p>
                  </div>
                  {data.technicalIndicators.bollingerBands.squeeze && (
                    <span className="text-[10px] bg-amber-500/20 text-amber-500 px-1.5 py-0.5 rounded font-bold animate-pulse">SQUEEZE</span>
                  )}
                </div>
              </div>
            </div>

            <div className="prose prose-invert max-w-none mb-6">
              <h3 className="text-lg font-semibold text-slate-200 mb-2">Longitudinal Quant Reasoning</h3>
              <div className="text-slate-300 leading-relaxed whitespace-pre-wrap text-sm max-h-[500px] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-slate-700">
                {data.reasoning}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <i className="fa-solid fa-earth-americas text-blue-400"></i> Macro Catalysts (Long-term)
                </h4>
                <ul className="space-y-2">
                  {data.macroFactors.map((f, i) => (
                    <li key={i} className="text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]"></span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <i className="fa-solid fa-microchip text-purple-400"></i> Micro Fundamentals (Decadal)
                </h4>
                <ul className="space-y-2">
                  {data.microFactors.map((f, i) => (
                    <li key={i} className="text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full shadow-[0_0_8px_rgba(168,85,247,0.5)]"></span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <h4 className="text-sm font-bold text-slate-200 mb-4 flex items-center gap-2">
              <i className="fa-solid fa-link text-slate-500"></i> Historical Grounding & Data Sources
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {data.sources.map((src, i) => (
                <a 
                  key={i} 
                  href={src.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block p-3 bg-slate-950 rounded-lg border border-slate-800 hover:border-blue-500/50 transition-colors group"
                >
                  <p className="text-xs text-slate-300 font-medium truncate group-hover:text-blue-400">{src.title}</p>
                  <p className="text-[10px] text-slate-500 truncate mt-1">{src.uri}</p>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Key Metrics & Sentiment */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <i className="fa-solid fa-chart-line text-6xl"></i>
            </div>
            <p className="text-slate-400 text-sm font-medium mb-1">Decadal Price Prediction</p>
            <div className="text-4xl font-black text-white mb-2">
              ${data.predictedPrice.toFixed(2)}
            </div>
            <div className={`${data.predictedPrice > data.currentPrice ? 'text-emerald-400' : 'text-rose-400'} font-mono text-sm flex items-center gap-1`}>
              <i className={`fa-solid ${data.predictedPrice > data.currentPrice ? 'fa-caret-up' : 'fa-caret-down'}`}></i>
              {((data.predictedPrice / data.currentPrice - 1) * 100).toFixed(1)}% {data.predictedPrice > data.currentPrice ? 'Upside' : 'Downside'}
            </div>
            {/* Dynamic Confidence Bar */}
            <div className="w-full h-1.5 bg-slate-800 rounded-full mt-6 overflow-hidden">
               <div 
                className={`h-full bg-gradient-to-r transition-all duration-1000 ${getConfidenceGradient(data.confidence)}`} 
                style={{ width: `${data.confidence}%` }}
               ></div>
            </div>
            <p className="text-[10px] text-slate-500 mt-2 uppercase font-bold tracking-widest">
              Engine Confidence: {data.confidence.toFixed(0)}%
            </p>
          </div>

          <SentimentModule score={data.sentimentScore} breakdown={data.sentimentBreakdown} />
        </div>
      </div>
    </div>
  );
};

export default PredictionResult;
