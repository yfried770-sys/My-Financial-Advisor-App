
import React, { useState, useEffect, useRef } from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { analyzeMarket, getTopPicks } from './services/gemini';
import { StockPrediction, TopPick } from './types';
import IndicatorCard from './components/IndicatorCard';
import PredictionResult from './components/PredictionResult';
import TopPicks from './components/TopPicks';

const MOCK_HISTORICAL_DATA = [
  { time: '2019', price: 2900 },
  { time: '2020', price: 3400 },
  { time: '2021', price: 4200 },
  { time: '2022', price: 3800 },
  { time: '2023', price: 4600 },
  { time: '2024', price: 5400 },
];

const App: React.FC = () => {
  const [ticker, setTicker] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isPicksLoading, setIsPicksLoading] = useState(false);
  const [prediction, setPrediction] = useState<StockPrediction | null>(null);
  const [topPicks, setTopPicks] = useState<TopPick[]>([]);
  const [roiTimeframe, setRoiTimeframe] = useState('1 Week');
  const [error, setError] = useState<{message: string, type: 'error' | 'warning' | 'info'} | null>(null);
  const [showUltraModal, setShowUltraModal] = useState(false);
  
  const searchInputRef = useRef<HTMLInputElement>(null);

  const fetchPicks = async (tf: string) => {
    setIsPicksLoading(true);
    try {
      const picks = await getTopPicks(tf);
      setTopPicks(picks);
    } catch (err) {
      console.error(err);
    } finally {
      setIsPicksLoading(false);
    }
  };

  useEffect(() => {
    fetchPicks(roiTimeframe);
  }, [roiTimeframe]);

  const handleSearch = async (targetTicker?: string) => {
    const searchTicker = targetTicker || ticker;
    if (!searchTicker) return;

    setIsLoading(true);
    setError(null);
    try {
      const result = await analyzeMarket(searchTicker);
      setPrediction(result);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      console.error(err);
      switch(err.message) {
        case 'INVALID_API_KEY':
          setError({ 
            message: "Authentication failed. Please verify your API Key.", 
            type: 'error' 
          });
          break;
        case 'SAFETY_BLOCK':
          setError({ 
            message: "Content flagged by AI safety filters.", 
            type: 'warning' 
          });
          break;
        case 'RATE_LIMIT':
          setError({ 
            message: "Rate limit reached. Please wait a moment.", 
            type: 'warning' 
          });
          break;
        default:
          setError({ 
            message: "An unexpected error occurred. Please try again.", 
            type: 'error' 
          });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const onTickerClick = (t: string) => {
    setTicker(t);
    handleSearch(t);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAlphaPicksClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (prediction) setPrediction(null);
    setTimeout(() => scrollToSection('alpha-picks'), 100);
  };

  const handleMarketsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setPrediction(null);
    setTimeout(() => scrollToSection('markets-grid'), 100);
  };

  return (
    <div className="min-h-screen pb-20 relative">
      {/* Modal for Ultra */}
      {showUltraModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={() => setShowUltraModal(false)}></div>
          <div className="relative bg-slate-900 border border-slate-800 p-8 rounded-3xl max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/40">
              <i className="fa-solid fa-crown text-3xl text-white"></i>
            </div>
            <h2 className="text-2xl font-black mb-2">Upgrade to Ultra</h2>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Unlock proprietary institutional signals, real-time dark pool tracking, and direct API access to our prediction engine.
            </p>
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3 text-sm font-medium">
                <i className="fa-solid fa-check text-emerald-500"></i> Unlimited Daily Analyses
              </div>
              <div className="flex items-center gap-3 text-sm font-medium">
                <i className="fa-solid fa-check text-emerald-500"></i> SMS/Email Alpha Alerts
              </div>
              <div className="flex items-center gap-3 text-sm font-medium">
                <i className="fa-solid fa-check text-emerald-500"></i> Priority GPU Processing
              </div>
            </div>
            <button 
              onClick={() => {
                alert("This is a demo! In a real app, this would trigger a stripe checkout.");
                setShowUltraModal(false);
              }}
              className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20 mb-4"
            >
              Start 7-Day Free Trial
            </button>
            <button 
              onClick={() => setShowUltraModal(false)}
              className="w-full bg-transparent hover:bg-slate-800 py-3 rounded-xl font-bold text-slate-500 transition-all"
            >
              Maybe Later
            </button>
          </div>
        </div>
      )}

      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setPrediction(null); setTicker(''); setError(null); }}>
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-chart-line text-white text-sm"></i>
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              QuantAI
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#" onClick={handleMarketsClick} className="text-sm text-slate-400 hover:text-white transition-colors">Markets</a>
            <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('news-dashboard'); }} className="text-sm text-slate-400 hover:text-white transition-colors">Indicators</a>
            <a href="#" onClick={handleAlphaPicksClick} className="text-sm text-slate-400 hover:text-white transition-colors font-bold text-blue-400">Alpha Picks</a>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowUltraModal(true)}
              className="text-xs font-bold text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-md hover:border-slate-700 transition-all"
            >
              v1.5.0-ULTRA
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 mt-8 space-y-8">
        {/* Hero & Search */}
        <div className="relative overflow-hidden bg-slate-900 border border-slate-800 rounded-3xl p-8 lg:p-12">
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight leading-tight">
              Institutional Grade <span className="text-blue-500">Stock Intelligence</span>
            </h1>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Real-time sentiment scanning and macro-micro synthesis. Predicting the future of the market using Gemini 3 Pro.
            </p>
            
            <form onSubmit={(e) => { e.preventDefault(); handleSearch(); }} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-grow">
                <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"></i>
                <input 
                  type="text" 
                  ref={searchInputRef}
                  value={ticker}
                  onChange={(e) => setTicker(e.target.value)}
                  placeholder="Ticker (e.g. NVDA, TSLA, SPY)" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-mono uppercase"
                />
              </div>
              <button 
                type="submit"
                disabled={isLoading}
                className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 min-w-[180px]"
              >
                {isLoading ? (
                  <>
                    <i className="fa-solid fa-circle-notch animate-spin"></i>
                    Computing...
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-bolt"></i>
                    Analyze Stock
                  </>
                )}
              </button>
            </form>

            {error && (
              <div className={`mt-6 p-4 rounded-xl border flex items-start gap-3 animate-in fade-in slide-in-from-top-2 ${
                error.type === 'error' ? 'bg-rose-500/10 border-rose-500/50 text-rose-400' :
                error.type === 'warning' ? 'bg-amber-500/10 border-amber-500/50 text-amber-400' :
                'bg-blue-500/10 border-blue-500/50 text-blue-400'
              }`}>
                <i className={`fa-solid mt-1 ${
                  error.type === 'error' ? 'fa-circle-xmark' :
                  error.type === 'warning' ? 'fa-triangle-exclamation' :
                  'fa-circle-info'
                }`}></i>
                <div className="text-sm font-medium">{error.message}</div>
              </div>
            )}
          </div>

          <div className="hidden lg:block absolute right-0 top-0 w-1/3 h-full opacity-20 pointer-events-none">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_HISTORICAL_DATA}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="price" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPrice)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Prediction Display */}
        {prediction && (
          <div className="relative">
            <button 
              onClick={() => setPrediction(null)}
              className="absolute -top-4 -right-2 md:right-0 bg-slate-800 hover:bg-slate-700 p-2 rounded-full text-slate-400 hover:text-white transition-all z-10 border border-slate-700"
            >
              <i className="fa-solid fa-xmark px-1"></i>
            </button>
            <PredictionResult data={prediction} />
          </div>
        )}

        {/* Main Dashboard - Contextual visibility */}
        {!prediction && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="markets-grid">
                <IndicatorCard label="S&P 500 Index" value="5,986.31" change="1.24%" isPositive={true} />
                <IndicatorCard label="Consumer Price Index" value="3.1%" change="0.2%" isPositive={false} />
                <IndicatorCard label="10-Year Treasury" value="4.25%" change="0.05%" isPositive={true} />
                <IndicatorCard label="Crude Oil (WTI)" value="$78.42" change="2.11%" isPositive={false} />
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6" id="news-dashboard">
                <h3 className="text-lg font-bold mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <i className="fa-solid fa-newspaper text-slate-500"></i>
                    Global Macro Dashboard
                  </div>
                  <button className="text-[10px] font-bold text-blue-400 uppercase tracking-widest hover:underline">View All</button>
                </h3>
                <div className="space-y-4">
                  {[
                    { title: "Fed Minutes: No cuts expected until inflation hits 2% target", date: "45 mins ago", impact: "High" },
                    { title: "NVIDIA surges on Blackwell production ramp-up reports", date: "3 hours ago", impact: "High" },
                    { title: "Eurozone GDP growth slows as manufacturing sector cools", date: "6 hours ago", impact: "Medium" }
                  ].map((news, i) => (
                    <div key={i} className="flex gap-4 group cursor-pointer p-3 hover:bg-slate-950 rounded-xl transition-all border border-transparent hover:border-slate-800">
                      <div className="w-12 h-12 bg-slate-950 rounded-lg flex-shrink-0 flex items-center justify-center border border-slate-800">
                         <span className="text-[10px] font-bold text-blue-400 uppercase tracking-tighter">{news.impact}</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-200 group-hover:text-blue-400 transition-colors">{news.title}</h4>
                        <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold tracking-widest">{news.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-8">
              <TopPicks 
                picks={topPicks} 
                currentTimeframe={roiTimeframe}
                onTimeframeChange={setRoiTimeframe}
                onTickerClick={onTickerClick}
                isLoading={isPicksLoading}
              />
              
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Engine Diagnostics</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-[10px] mb-2 font-bold uppercase tracking-widest text-slate-500">
                      <span>Sentiment Engine</span>
                      <span className="text-blue-400">94.2%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 w-[94%] shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] mb-2 font-bold uppercase tracking-widest text-slate-500">
                      <span>Backtesting Accuracy</span>
                      <span className="text-purple-400">89.1%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 w-[89%] shadow-[0_0_8px_rgba(168,85,247,0.5)]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Floating Action Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-xl border border-white/10 px-6 py-4 rounded-full shadow-2xl flex items-center gap-8 z-50">
        <button 
          onClick={() => { setPrediction(null); setTicker(''); setError(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex flex-col items-center gap-1 group"
        >
          <i className={`fa-solid fa-house text-lg group-hover:-translate-y-0.5 transition-transform ${!prediction ? 'text-blue-500' : 'text-slate-400'}`}></i>
          <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
        </button>
        <button 
          onClick={() => alert("Vault access requires QuantAI Institutional credentials.")}
          className="flex flex-col items-center gap-1 group"
        >
          <i className="fa-solid fa-briefcase text-slate-400 text-lg group-hover:-translate-y-0.5 transition-transform"></i>
          <span className="text-[10px] font-bold uppercase tracking-widest">Vault</span>
        </button>
        <button 
          onClick={() => alert("Signal stream is live. Notifications sent via Telegram & Email.")}
          className="flex flex-col items-center gap-1 group"
        >
          <i className="fa-solid fa-bell text-slate-400 text-lg group-hover:-translate-y-0.5 transition-transform"></i>
          <span className="text-[10px] font-bold uppercase tracking-widest">Signals</span>
        </button>
        <div className="w-px h-6 bg-slate-700 mx-2"></div>
        <button 
          onClick={() => setShowUltraModal(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 rounded-full text-xs font-bold shadow-lg shadow-blue-500/20 active:scale-95 transition-transform"
        >
          <i className="fa-solid fa-bolt text-amber-400"></i>
          Upgrade to Ultra
        </button>
      </div>
    </div>
  );
};

export default App;
